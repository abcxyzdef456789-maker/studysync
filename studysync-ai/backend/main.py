# backend/main.py
"""
StudySync AI - Academic GPS Backend
FastAPI server connecting MongoDB, Gemini AI, and student assessment engines.
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import get_db_status
from routes import auth, syllabus, assessment, dna, roadmap, predictor, resources, analytics

app = FastAPI(
    title="StudySync AI - Academic GPS API",
    description="Intelligent diagnostic engine and personalized learning navigator for university students.",
    version="1.0.0"
)

# Enable CORS for React frontend (Vite port 5173, etc.)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register route modules
app.include_router(auth.router)
app.include_router(syllabus.router)
app.include_router(assessment.router)
app.include_router(dna.router)
app.include_router(roadmap.router)
app.include_router(predictor.router)
app.include_router(resources.router)
app.include_router(analytics.router)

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
