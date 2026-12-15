# backend/routes/roadmap.py
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional
from database import store

router = APIRouter(prefix="/api/roadmap", tags=["Personalized Roadmap"])

class ToggleMilestoneRequest(BaseModel):
    weekIndex: int
    milestoneId: str
    syllabusId: Optional[str] = None

@router.get("/")
def get_roadmap(syllabusId: Optional[str] = None):
    active_syl = store.get_active_syllabus()
    if syllabusId:
        active_syl = next(
            (syllabus for syllabus in store.get_all_syllabi() if syllabus["id"] == syllabusId),
            None,
        )
        if not active_syl:
            raise HTTPException(status_code=404, detail="Curriculum not found")
    weeks = store.get_active_roadmap(active_syl["id"])
    if weeks is None:
        raise HTTPException(status_code=404, detail="Curriculum not found")
    return {
        "status": "active",
        "subjectName": active_syl.get("subjectName", "University Curriculum"),
        "currentWeek": "Week 1",
        "routeTheme": f"Academic GPS - {active_syl.get('subjectName')} Honors Sprint",
        "weeks": weeks
    }

@router.post("/toggle-milestone")
def toggle_milestone(req: ToggleMilestoneRequest):
    weeks = store.get_active_roadmap(req.syllabusId)
    if weeks is None:
        raise HTTPException(status_code=404, detail="Curriculum not found")
    if 0 <= req.weekIndex < len(weeks):
        for m in weeks[req.weekIndex].get("milestones", []):
            if m["id"] == req.milestoneId:
                m["done"] = not m["done"]
                return {"message": "Milestone status updated", "milestone": m}
    return {"message": "Milestone not found"}
