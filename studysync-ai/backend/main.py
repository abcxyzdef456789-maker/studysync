# backend/main.py
"""
StudySync AI - Academic GPS Backend
FastAPI server connecting MongoDB, Gemini AI, and student assessment engines.
"""

import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from account_store import accounts
from database import get_db_status
from database import store
from routes import auth, syllabus, assessment, dna, roadmap, predictor, resources, analytics, parent_teacher, learning, tutor

app = FastAPI(
    title="StudySync AI - Academic GPS & Cognitive Security API",
    description="Intelligent diagnostic engine, privacy vault, and universal exam marks predictor across CBSE, HBSE, ICSE, IIT-JEE, NEET, SSC, and Universities.",
    version="2.0.0"
)

cors_origins = [
    origin.strip()
    for origin in os.getenv(
        "CORS_ORIGINS",
        "http://localhost:5173,http://127.0.0.1:5173",
    ).split(",")
    if origin.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.middleware("http")
async def bind_student_session(request, call_next):
    authorization = request.headers.get("authorization", "")
    token = authorization.removeprefix("Bearer ").strip()
    session = accounts.get_session(token)
    student_id = session["student_id"] if session else None
    if session:
        if student_id not in store.students:
            store.create_student(session["profile"])
            store.restore_student_curriculum(
                student_id,
                accounts.get_syllabi(student_id),
                session["profile"].get("activeSyllabusId"),
            )

    context_tokens = store.begin_student_request(student_id)
    try:
        response = await call_next(request)
        if session and request.method in {"POST", "PUT", "PATCH", "DELETE"}:
            student = store.students.get(student_id)
            if student:
                student["activeSyllabusId"] = store.active_syllabus_id
                accounts.update_profile(student_id, student)
        return response
    finally:
        store.end_student_request(context_tokens)

# Register route modules
app.include_router(auth.router)
app.include_router(syllabus.router)
app.include_router(assessment.router)
app.include_router(dna.router)
app.include_router(roadmap.router)
app.include_router(predictor.router)
app.include_router(resources.router)
app.include_router(analytics.router)
app.include_router(parent_teacher.router)
app.include_router(learning.router)
app.include_router(tutor.router)

@app.get("/")
def root():
    return {
        "service": "StudySync AI - Academic GPS",
        "tagline": "Know what to study. Know your weak areas. Know when you're exam-ready.",
        "version": "1.0.0",
        "database": get_db_status(),
        "endpoints": [
            "/api/auth/me",
            "/api/syllabus",
            "/api/assessment/generate",
            "/api/dna",
            "/api/roadmap",
            "/api/predictor",
            "/api/resources",
            "/api/analytics"
        ]
    }

@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "db": get_db_status()
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
