# backend/routes/roadmap.py
from fastapi import APIRouter
from pydantic import BaseModel
from database import store

router = APIRouter(prefix="/api/roadmap", tags=["Personalized Roadmap"])

class ToggleMilestoneRequest(BaseModel):
    weekIndex: int
    milestoneId: str

@router.get("/")
def get_roadmap():
    active_syl = store.get_active_syllabus()
    weeks = store.get_active_roadmap()
    return {
        "status": "active",
        "subjectName": active_syl.get("subjectName", "University Curriculum"),
        "currentWeek": "Week 1",
        "routeTheme": f"Academic GPS - {active_syl.get('subjectName')} Honors Sprint",
        "weeks": weeks
    }

@router.post("/toggle-milestone")
def toggle_milestone(req: ToggleMilestoneRequest):
    weeks = store.get_active_roadmap()
    if 0 <= req.weekIndex < len(weeks):
        for m in weeks[req.weekIndex].get("milestones", []):
            if m["id"] == req.milestoneId:
                m["done"] = not m["done"]
                return {"message": "Milestone status updated", "milestone": m}
    return {"message": "Milestone not found"}
