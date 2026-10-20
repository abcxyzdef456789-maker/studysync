# backend/routes/resources.py
from fastapi import APIRouter, Query
from pydantic import BaseModel
from typing import Optional
from database import store

router = APIRouter(prefix="/api/resources", tags=["Resource Recommendations"])

class AddResourceRequest(BaseModel):
    title: str
    type: str = "Video"
    topic: str
    link: str
    author: Optional[str] = "Student Community"
    description: Optional[str] = ""

@router.get("/")
def get_resources(topic: Optional[str] = Query(None), resourceType: Optional[str] = Query(None)):
    active_syl = store.get_active_syllabus()
    items = store.get_resources_for_active(topic_filter=topic, type_filter=resourceType)
    return {
        "subject": active_syl.get("subjectName", "University Course"),
        "total": len(items),
        "resources": items
    }

@router.post("/add")
def add_custom_resource(req: AddResourceRequest):
    active_syl = store.get_active_syllabus()
    new_res = {
        "id": f"res-custom-{len(store.resources) + 1}",
        "subject": active_syl["subjectName"],
        "title": req.title,
        "type": req.type,
        "author": req.author or "Custom Resource",
        "topic": req.topic,
        "difficulty": "Intermediate",
        "rating": 5.0,
        "link": req.link,
        "description": req.description or f"Custom learning material for {req.topic}"
    }
    store.resources.insert(0, new_res)
    return {"message": "Resource added successfully", "resource": new_res}
