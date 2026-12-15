from datetime import datetime, timezone

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field, field_validator

from account_store import accounts
from database import store

router = APIRouter(prefix="/api/learning", tags=["Learning Hub"])


class CompleteLessonRequest(BaseModel):
    course: str = Field(min_length=1, max_length=120)
    lessonIndex: int = Field(ge=0, le=100)


class LeaderboardConsentRequest(BaseModel):
    enabled: bool
    displayName: str = Field(default="Learner", min_length=1, max_length=24)

    @field_validator("displayName")
    @classmethod
    def validate_display_name(cls, value):
        cleaned = value.strip()
        if not cleaned or any(ord(character) < 32 for character in cleaned):
            raise ValueError("Choose a non-empty display name without control characters")
        return cleaned


def _require_student():
    student = store.get_active_student()
    if not student:
        raise HTTPException(status_code=401, detail="Sign in to use the learning hub")
    return student


def _learning_progress(student, syllabus_id):
    events = student.get("learningCompletions", [])
    completed_ids = [
        event["lessonId"]
        for event in events
        if isinstance(event, dict)
        and event.get("syllabusId") == syllabus_id
        and event.get("lessonId")
    ]
    enrollments = student.get("courseEnrollments", [])
    enrolled_course_ids = [
        enrollment["course"]
        for enrollment in enrollments
        if isinstance(enrollment, dict)
        and enrollment.get("syllabusId") == syllabus_id
        and enrollment.get("course")
    ]
    study_days = set()
    for event in events:
        if not isinstance(event, dict):
            continue
        try:
            completed_at = datetime.fromisoformat(event.get("dateIso", ""))
        except (TypeError, ValueError):
            continue
        study_days.add(completed_at.date().isoformat())
    return {
        "completedLessonIds": list(dict.fromkeys(completed_ids)),
        "enrolledCourseIds": list(dict.fromkeys(enrolled_course_ids)),
        "studyDays": sorted(study_days),
    }


@router.get("/progress")
def get_learning_progress():
    student = _require_student()
    syllabus = store.get_active_syllabus()
    return _learning_progress(student, syllabus["id"])


class EnrollCourseRequest(BaseModel):
    course: str = Field(min_length=1, max_length=120)


@router.post("/enroll")
def enroll_in_course(req: EnrollCourseRequest):
    student = _require_student()
    syllabus = store.get_active_syllabus()
    if not any(topic.get("name") == req.course for topic in syllabus.get("topics", [])):
        raise HTTPException(status_code=404, detail="Choose a course from your active curriculum")

    enrollments = student.setdefault("courseEnrollments", [])
    if not any(
        enrollment.get("syllabusId") == syllabus["id"] and enrollment.get("course") == req.course
        for enrollment in enrollments
    ):
        enrollments.append({
            "syllabusId": syllabus["id"],
            "course": req.course,
        })
    return _learning_progress(student, syllabus["id"])


@router.post("/complete")
def complete_lesson(req: CompleteLessonRequest):
    student = _require_student()
    syllabus = store.get_active_syllabus()
    topic = next(
        (item for item in syllabus.get("topics", []) if item.get("name") == req.course),
        None,
    )
    if not topic:
        raise HTTPException(status_code=404, detail="Choose a course from your active curriculum")

    lessons = topic.get("subtopics") or ["Core concepts"]
    if req.lessonIndex >= len(lessons):
        raise HTTPException(status_code=400, detail="That lesson is not part of this course")

    lesson_id = f"{req.course}:{req.lessonIndex}"
    completions = student.setdefault("learningCompletions", [])
    if not any(
        isinstance(event, dict)
        and event.get("syllabusId") == syllabus["id"]
        and event.get("lessonId") == lesson_id
        for event in completions
    ):
        completions.append({
            "syllabusId": syllabus["id"],
            "lessonId": lesson_id,
            "dateIso": datetime.now().astimezone().isoformat(),
        })

    return _learning_progress(student, syllabus["id"])


@router.get("/leaderboard")
def get_learning_leaderboard():
    student = _require_student()
    return {
        "optedIn": student.get("leaderboardOptIn") is True,
        "displayName": student.get("leaderboardName", "Learner"),
        "entries": accounts.get_weekly_learning_leaderboard(student["id"], student),
    }


@router.put("/leaderboard/consent")
def update_leaderboard_consent(req: LeaderboardConsentRequest):
    student = _require_student()
    student["leaderboardOptIn"] = req.enabled
    if req.enabled:
        student["leaderboardName"] = req.displayName
    return {
        "optedIn": student["leaderboardOptIn"],
        "displayName": student.get("leaderboardName", "Learner"),
        "entries": accounts.get_weekly_learning_leaderboard(student["id"], student),
    }
