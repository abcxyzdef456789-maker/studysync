# backend/routes/dna.py
from fastapi import APIRouter
from pydantic import BaseModel
from typing import Optional, List, Dict, Any
from database import store

router = APIRouter(prefix="/api/dna", tags=["Learning DNA"])

class UpdateDNARequest(BaseModel):
    primaryLearningStyle: Optional[str] = None
    learningSpeed: Optional[int] = None
    attentionScore: Optional[int] = None
    consistencyScore: Optional[int] = None
    preferredTime: Optional[str] = None
    optimalSessionDuration: Optional[str] = None
    radarMetrics: Optional[List[Dict[str, Any]]] = None

@router.get("/")
def get_learning_dna():
    std = store.get_active_student()
    std_id = std.get("id", "std_rahul_001")
    if std_id not in store.learning_dna:
        # Clone default DNA for new student
        default_dna = list(store.learning_dna.values())[0]
        store.learning_dna[std_id] = dict(default_dna)
        store.learning_dna[std_id]["studentId"] = std_id
    return store.learning_dna[std_id]

@router.post("/update")
def update_learning_dna(req: UpdateDNARequest):
    std = store.get_active_student()
    std_id = std.get("id", "std_rahul_001")
    dna = store.learning_dna.setdefault(std_id, dict(list(store.learning_dna.values())[0]))
    
    if req.primaryLearningStyle: dna["primaryLearningStyle"] = req.primaryLearningStyle
    if req.learningSpeed is not None: dna["learningSpeed"] = req.learningSpeed
    if req.attentionScore is not None: dna["attentionScore"] = req.attentionScore
    if req.consistencyScore is not None: dna["consistencyScore"] = req.consistencyScore
    if req.preferredTime: dna["preferredTime"] = req.preferredTime
    if req.optimalSessionDuration: dna["optimalSessionDuration"] = req.optimalSessionDuration
    if req.radarMetrics: dna["radarMetrics"] = req.radarMetrics

    return {"message": "Learning DNA updated successfully", "dna": dna}

@router.post("/recalibrate")
def recalibrate_dna():
    std = store.get_active_student()
    std_id = std.get("id", "std_rahul_001")
    dna = store.learning_dna.setdefault(std_id, dict(list(store.learning_dna.values())[0]))
    
    dna["learningSpeed"] = min(100, dna.get("learningSpeed", 75) + 3)
    dna["attentionScore"] = min(100, dna.get("attentionScore", 70) + 4)
    dna["consistencyScore"] = min(100, dna.get("consistencyScore", 65) + 5)
    dna["retentionRate"] = min(100, dna.get("retentionRate", 78) + 2)
    
    # Recalibrate radar metrics
    for m in dna.get("radarMetrics", []):
        m["score"] = min(98, m.get("score", 70) + 2)

    return {"message": "Learning DNA recalibrated with latest assessment telemetry", "dna": dna}
