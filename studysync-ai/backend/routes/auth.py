# backend/routes/auth.py
"""
StudySync AI - Dynamic Authentication & Student Real-Time Lifecycle
Allows any student, parent, or educator to register, log in, switch context,
and dynamically compute real-time readiness, stress score, and mark projections.
"""

import re
import sqlite3
import uuid
from fastapi import APIRouter, HTTPException, Request
from pydantic import BaseModel, Field, field_validator
from typing import Optional
from account_store import accounts
from database import store

router = APIRouter(prefix="/api/auth", tags=["Authentication & Profile"])


def normalize_email(value: str) -> str:
    email = value.strip().lower()
    if not re.fullmatch(r"[^@\s]+@[^@\s]+\.[^@\s]+", email):
        raise ValueError("Enter a valid email address")
    return email


class RegisterRequest(BaseModel):
    name: str
    email: str
    password: str = Field(min_length=8)
    gradeOrClass: Optional[str] = "Class 12 (Science)"
    boardOrInstitute: Optional[str] = "CBSE Board"
    branch: Optional[str] = "General Curriculum"
    semester: Optional[str] = "Active Term"
    targetExam: Optional[str] = None
    targetDate: Optional[str] = "2026-12-15"

    @field_validator("email")
    @classmethod
    def validate_email(cls, value):
        return normalize_email(value)

    @field_validator("name")
    @classmethod
    def validate_name(cls, value):
        if not value.strip():
            raise ValueError("Enter your name")
        return value.strip()


class LoginRequest(BaseModel):
    email: str
    password: str

    @field_validator("email")
    @classmethod
    def validate_email(cls, value):
        return normalize_email(value)

class UpdateProfileRequest(BaseModel):
    name: Optional[str] = None
    email: Optional[str] = None
    gradeOrClass: Optional[str] = None
    boardOrInstitute: Optional[str] = None
    semester: Optional[str] = None
    branch: Optional[str] = None
    targetExam: Optional[str] = None
    targetDate: Optional[str] = None

class ToggleTaskRequest(BaseModel):
    taskId: str
    done: Optional[bool] = None

class LogStudySessionRequest(BaseModel):
    minutes: int = Field(default=45, ge=1, le=600)
    topic: Optional[str] = None
    syllabusId: Optional[str] = None
    isLateNight: Optional[bool] = False

@router.post("/register")
def register_user(req: RegisterRequest):
    # Determine default target exam if omitted
    exam_target = req.targetExam
    if not exam_target:
        board_lower = (req.boardOrInstitute or "").lower()
        if "jee" in board_lower or "iit" in board_lower:
            exam_target = "IIT-JEE Advanced & Mains 2027"
        elif "neet" in board_lower or "medical" in board_lower:
            exam_target = "NEET-UG Medical 2026"
        elif "ssc" in board_lower:
            exam_target = "SSC CGL 2026 Examination"
        elif "hbse" in board_lower:
            exam_target = f"HBSE {req.gradeOrClass or 'Class 10'} Board Examination"
        elif "icse" in board_lower:
            exam_target = f"ICSE {req.gradeOrClass or 'Class 10'} Board Examination"
        elif "cbse" in board_lower:
            exam_target = f"CBSE {req.gradeOrClass or 'Class 12'} Board Examination"
        else:
            exam_target = f"Final Examinations ({req.branch or req.boardOrInstitute})"

    new_student_data = {
        "id": f"std_{uuid.uuid4().hex}",
        "name": req.name,
        "email": req.email,
        "gradeOrClass": req.gradeOrClass,
        "boardOrInstitute": req.boardOrInstitute,
        "branch": req.branch,
        "semester": req.semester or req.gradeOrClass,
        "targetExam": exam_target,
        "targetDate": req.targetDate or "2026-12-15",
        "isRegisteredAccount": True,
    }

    user = store.create_student(new_student_data)
    try:
        token = accounts.create_account(req.email, req.password, user)
    except sqlite3.IntegrityError as exc:
        store.remove_student(user["id"])
        raise HTTPException(status_code=409, detail="An account with this email already exists") from exc
    return {
        "message": "Student account created successfully",
        "user": user,
        "token": token
    }

@router.post("/login")
def login_user(req: LoginRequest):
    token = accounts.authenticate(req.email, req.password)
    if not token:
        raise HTTPException(status_code=401, detail="Email or password is incorrect")

    session = accounts.get_session(token)
    user = store.students.get(session["student_id"])
    if not user:
        user = store.create_student(session["profile"])
    store.restore_student_curriculum(
        session["student_id"],
        accounts.get_syllabi(session["student_id"]),
        session["profile"].get("activeSyllabusId"),
    )
    store.recalculate_student_metrics(user["id"])
    accounts.update_profile(user["id"], user)
    return {"message": "Login successful", "user": user, "token": token}

@router.get("/me")
def get_current_user():
    std = store.get_active_student()
    if std:
        store.recalculate_student_metrics(std["id"])
    return std

@router.post("/logout")
def logout_user(request: Request):
    authorization = request.headers.get("authorization", "")
    token = authorization.removeprefix("Bearer ").strip()
    accounts.revoke_session(token)
    return {"success": True}

@router.post("/update-profile")
def update_profile(req: UpdateProfileRequest):
    user = store.get_active_student()
    if not user:
        raise HTTPException(status_code=401, detail="Sign in to update your profile")
    
    if req.name: user["name"] = req.name
    if req.email: user["email"] = req.email
    if req.gradeOrClass: user["gradeOrClass"] = req.gradeOrClass
    if req.boardOrInstitute: user["boardOrInstitute"] = req.boardOrInstitute
    if req.semester: user["semester"] = req.semester
    if req.branch: user["branch"] = req.branch
    if req.targetExam:
        user["targetExam"] = req.targetExam
        target_lower = req.targetExam.lower()
        if "neet" in target_lower:
            user["totalMarks"] = 720
        elif "jee" in target_lower:
            user["totalMarks"] = 300
        elif "ssc" in target_lower:
            user["totalMarks"] = 200
        elif "upsc" in target_lower:
            user["totalMarks"] = 200
        elif "gate" in target_lower:
            user["totalMarks"] = 100
        elif "class 1" in target_lower or "class 2" in target_lower or "class 3" in target_lower or "class 4" in target_lower or "class 5" in target_lower:
            user["totalMarks"] = 50
        else:
            user["totalMarks"] = 100
    if req.targetDate: user["targetDate"] = req.targetDate

    store.recalculate_student_metrics(user["id"])
    accounts.update_profile(user["id"], user)
    return {"message": "Profile updated in real-time", "user": user}

@router.get("/students")
def get_all_students():
    student = store.get_active_student()
    if not student:
        raise HTTPException(status_code=401, detail="Sign in to view your profile")
    store.recalculate_student_metrics(student["id"])
    return {
        "activeStudentId": student["id"],
        "students": [student]
    }

@router.post("/students/switch/{student_id}")
def switch_student(student_id: str):
    current_student = store.get_active_student()
    if not current_student:
        raise HTTPException(status_code=401, detail="Sign in to access your profile")
    if current_student["id"] != student_id:
        raise HTTPException(status_code=403, detail="You can only access your own profile")
    std = store.set_active_student(student_id)
    if not std:
        raise HTTPException(status_code=404, detail="Student profile not found")
    store.recalculate_student_metrics(student_id)
    return {
        "message": "Active student context switched",
        "user": std,
        "activeSyllabusId": store.active_syllabus_id,
        "activeSyllabus": store.get_active_syllabus()
    }

@router.post("/tasks/toggle")
def toggle_task(req: ToggleTaskRequest):
    std = store.get_active_student()
    if not std:
        raise HTTPException(status_code=404, detail="Student not found")
    
    tasks = std.get("upcomingTasks", [])
    found = False
    for t in tasks:
        if t.get("id") == req.taskId:
            new_state = req.done if req.done is not None else not t.get("done", False)
            t["done"] = new_state
            found = True
            break
            
    # Recalculate stress score in real time (clearing urgent task drops stress)
    store.recalculate_student_metrics(std["id"])
    return {
        "success": True,
        "taskId": req.taskId,
        "tasks": tasks,
        "newStressScore": std.get("stressScore"),
        "newStressLevel": std.get("stressLevel")
    }

@router.post("/log-study")
def log_study_session(req: LogStudySessionRequest):
    std = store.get_active_student()
    if not std:
        raise HTTPException(status_code=404, detail="Student not found")

    if req.syllabusId:
        active_syllabus = store.set_active_syllabus(req.syllabusId)
        if not active_syllabus:
            raise HTTPException(status_code=404, detail="Curriculum not found")
    else:
        active_syllabus = store.get_active_syllabus()
    if req.topic and not any(
        topic.get("name") == req.topic
        for topic in active_syllabus.get("topics", [])
    ):
        raise HTTPException(
            status_code=400,
            detail="Study sessions must reference a topic in the selected curriculum",
        )

    hrs = req.minutes / 60.0
    current_hrs = std.get("weeklyStudyHours", 0.0)
    std["weeklyStudyHours"] = round(current_hrs + hrs, 1)
    from datetime import datetime
    std.setdefault("studySessions", []).insert(0, {
        "minutes": req.minutes,
        "topic": req.topic,
        "syllabusId": active_syllabus["id"],
        "date": datetime.now().strftime("%b %d, %I:%M %p"),
        "isLateNight": bool(req.isLateNight),
    })
    if req.isLateNight:
        std.setdefault("stressFactors", {})["circadianLoad"] = "Late-night study session recorded"
    else:
        std.setdefault("stressFactors", {})["circadianLoad"] = "Daytime study session recorded"

    store.recalculate_student_metrics(std["id"])
    return {
        "success": True,
        "loggedMinutes": req.minutes,
        "weeklyStudyHours": std["weeklyStudyHours"],
        "studySessions": std.get("studySessions", [])[:20],
        "readinessScore": std["readinessScore"],
        "stressScore": std["stressScore"],
        "stressLevel": std["stressLevel"]
    }
