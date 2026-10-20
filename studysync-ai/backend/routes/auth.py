# backend/routes/auth.py
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional
from database import store

router = APIRouter(prefix="/api/auth", tags=["Authentication"])

class RegisterRequest(BaseModel):
    name: str
    email: str
    password: str
    semester: str = "5th Semester"
    branch: str = "Computer Science"

class LoginRequest(BaseModel):
    email: str
    password: str

class UpdateProfileRequest(BaseModel):
    name: Optional[str] = None
    email: Optional[str] = None
    semester: Optional[str] = None
    branch: Optional[str] = None
    targetExam: Optional[str] = None
    targetDate: Optional[str] = None

@router.post("/register")
def register_user(req: RegisterRequest):
    new_user = {
        "id": f"std_{abs(hash(req.email)) % 10000}",
        "name": req.name,
        "email": req.email,
        "semester": req.semester,
        "branch": req.branch,
        "targetExam": f"University Exams ({req.branch})",
        "targetDate": "2026-11-20",
        "readinessScore": 65,
        "expectedMarks": 60,
        "totalMarks": 100,
        "passProbability": 78,
        "confidenceLevel": "Moderate",
        "progressPercentage": 25,
        "completedTopicsCount": 6,
        "totalTopicsCount": 24,
        "weakTopics": ["Advanced Modules"],
        "strongTopics": ["Core Fundamentals"],
        "upcomingTasks": []
    }
    store.students[new_user["id"]] = new_user
    store.active_student_id = new_user["id"]
    return {"message": "Registration successful", "user": new_user, "token": "jwt_mock_token_12345"}

@router.post("/login")
def login_user(req: LoginRequest):
    for std in store.students.values():
        if std["email"].lower() == req.email.lower():
            store.active_student_id = std["id"]
            return {"message": "Login successful", "user": std, "token": "jwt_mock_token_12345"}
    
    # Allow demo login if credentials provided
    active_user = store.get_active_student()
    return {"message": "Login active", "user": active_user, "token": "jwt_mock_token_12345"}

@router.get("/me")
def get_current_user():
    return store.get_active_student()

@router.post("/update-profile")
def update_profile(req: UpdateProfileRequest):
    user = store.get_active_student()
    if not user:
        raise HTTPException(status_code=404, detail="Student profile not found")
    
    if req.name: user["name"] = req.name
    if req.email: user["email"] = req.email
    if req.semester: user["semester"] = req.semester
    if req.branch: user["branch"] = req.branch
    if req.targetExam: user["targetExam"] = req.targetExam
    if req.targetDate: user["targetDate"] = req.targetDate

    return {"message": "Profile updated successfully", "user": user}

@router.get("/students")
def get_all_students():
    return {
        "activeStudentId": store.active_student_id,
        "students": store.get_all_students()
    }

@router.post("/students/switch/{student_id}")
def switch_student(student_id: str):
    std = store.set_active_student(student_id)
    if not std:
        raise HTTPException(status_code=404, detail="Student profile not found")
    return {"message": "Active student persona switched", "user": std}

class CreateStudentRequest(BaseModel):
    name: str
    email: Optional[str] = None
    branch: str = "Computer Science & Engineering"
    semester: str = "5th Semester"
    college: Optional[str] = "Engineering University"
    targetExam: Optional[str] = "End-Semester Examinations"
    targetDate: Optional[str] = "2026-11-20"

@router.post("/students/create")
def create_new_student(req: CreateStudentRequest):
    new_data = {
        "name": req.name,
        "email": req.email or f"{req.name.lower().replace(' ', '.')}@studysync.ai",
        "branch": req.branch,
        "semester": req.semester,
        "college": req.college,
        "targetExam": req.targetExam,
        "targetDate": req.targetDate,
        "readinessScore": 75,
        "expectedMarks": 72,
        "totalMarks": 100,
        "passProbability": 88,
        "confidenceLevel": "High",
        "progressPercentage": 50,
        "completedTopicsCount": 12,
        "totalTopicsCount": 24,
        "weakTopics": ["Advanced Concepts"],
        "strongTopics": ["Fundamentals"],
        "upcomingTasks": [
            {"id": "t-1", "title": f"Take Diagnostic Quiz for {req.targetExam}", "due": "Today", "type": "Quiz", "urgent": True},
            {"id": "t-2", "title": "Review Target Syllabus Route", "due": "Tomorrow", "type": "Review", "urgent": False}
        ]
    }
    created = store.create_student(new_data)
    return {"message": "Student created and set as active", "user": created}

