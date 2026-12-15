from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field, field_validator

from database import store
from services.tutor_service import answer_student_question, generate_study_lesson

router = APIRouter(prefix="/api/tutor", tags=["AI Tutor"])


class TutorQuestionRequest(BaseModel):
    question: str = Field(min_length=1, max_length=2000)
    topic: str = Field(default="", max_length=120)
    subject: str = Field(default="", max_length=120)

    @field_validator("question", "topic", "subject")
    @classmethod
    def trim_text(cls, value):
        return value.strip()


class StudyLessonRequest(BaseModel):
    course: str = Field(min_length=1, max_length=120)
    lesson: str = Field(min_length=1, max_length=200)

    @field_validator("course", "lesson")
    @classmethod
    def trim_text(cls, value):
        return value.strip()


@router.post("/ask")
def ask_tutor(req: TutorQuestionRequest):
    if not store.get_active_student():
        raise HTTPException(status_code=401, detail="Sign in to ask the AI tutor")
    if not req.question:
        raise HTTPException(status_code=422, detail="Enter a question for the AI tutor")
    try:
        answer = answer_student_question(req.question, req.topic, req.subject)
    except RuntimeError as error:
        raise HTTPException(status_code=503, detail=str(error)) from error
    return {"answer": answer}


@router.post("/lesson")
def create_study_lesson(req: StudyLessonRequest):
    student = store.get_active_student()
    if not student:
        raise HTTPException(status_code=401, detail="Sign in to generate a study guide")

    syllabus = store.get_active_syllabus()
    course = next(
        (topic for topic in syllabus.get("topics", []) if topic.get("name") == req.course),
        None,
    )
    if not course:
        raise HTTPException(status_code=404, detail="Choose a course from your active curriculum")

    subtopics = course.get("subtopics") or ["Core concepts"]
    if req.lesson not in subtopics:
        raise HTTPException(status_code=400, detail="Choose a lesson from this course")

    try:
        lesson = generate_study_lesson(
            subject=course.get("subject") or syllabus.get("subjectName", "General"),
            topic=req.course,
            lesson=req.lesson,
            subtopics=subtopics,
            learner_level=student.get("gradeOrClass") or student.get("semester"),
        )
    except RuntimeError as error:
        raise HTTPException(status_code=503, detail=str(error)) from error
    return {"course": req.course, "lesson": req.lesson, "studyGuide": lesson}
