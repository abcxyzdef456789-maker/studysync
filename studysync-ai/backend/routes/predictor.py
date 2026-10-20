# backend/routes/predictor.py
from fastapi import APIRouter
from pydantic import BaseModel
from typing import Optional
from database import store

router = APIRouter(prefix="/api/predictor", tags=["Exam Predictor & Case Study"])

class SimulateRequest(BaseModel):
    dailyStudyHours: float = 2.5
    quizzesCompleted: int = 5
    focusTopic: Optional[str] = None

@router.get("/")
def get_prediction():
    std = store.get_active_student()
    active_syl = store.get_active_syllabus()
    
    # Calculate risk topics from active syllabus
    weak_topics = [t for t in active_syl.get("topics", []) if t.get("status") == "weak"]
    risk_topics = []
    for wt in weak_topics:
        risk_topics.append({
            "topic": wt.get("name"),
            "risk": "High",
            "currentScore": f"35% wt ({wt.get('weightage', '25%')})",
            "priority": "High Priority Review"
        })
    if not risk_topics:
        for t in active_syl.get("topics", [])[:2]:
            risk_topics.append({
                "topic": t.get("name"),
                "risk": "Moderate",
                "currentScore": f"65% wt ({t.get('weightage', '20%')})",
                "priority": "Reinforce Concept"
            })

    return {
        "studentName": std.get("name", "Student"),
        "subjectName": active_syl.get("subjectName", "University Course"),
        "targetExam": std.get("targetExam", f"Final Examination ({active_syl.get('subjectName')})"),
        "readinessScore": std.get("readinessScore", 82),
        "expectedScore": f"{std.get('expectedMarks', 76)}/{std.get('totalMarks', 100)}",
        "expectedScoreValue": std.get("expectedMarks", 76),
        "totalScoreValue": std.get("totalMarks", 100),
        "passProbability": std.get("passProbability", 90),
        "confidenceLevel": std.get("confidenceLevel", "High"),
        "riskTopics": risk_topics,
        "projectedGrade": "A (Distinction)" if std.get("readinessScore", 80) >= 80 else "B+ (First Class)",
        "simulationDate": "2026-10-18"
    }

@router.post("/simulate")
def simulate_score(req: SimulateRequest):
    std = store.get_active_student()
    base_score = std.get("expectedMarks", 75)
    
    # Hour multiplier: +3.5 marks per daily study hour above 1.5h
    hours_boost = (req.dailyStudyHours - 1.5) * 4.0
    # Quiz multiplier: +1.5 marks per quiz completed
    quiz_boost = req.quizzesCompleted * 1.5
    
    simulated_score = min(98, max(45, int(base_score + hours_boost + quiz_boost)))
    simulated_readiness = min(99, max(50, int(simulated_score * 1.05)))
    
    if simulated_score >= 90:
        grade = "A+ (Honors Distinction)"
    elif simulated_score >= 80:
        grade = "A (First Class with Distinction)"
    elif simulated_score >= 70:
        grade = "B+ (First Class)"
    else:
        grade = "B (Pass Grade)"

    return {
        "dailyStudyHours": req.dailyStudyHours,
        "quizzesCompleted": req.quizzesCompleted,
        "focusTopic": req.focusTopic,
        "simulatedScore": simulated_score,
        "simulatedReadiness": simulated_readiness,
        "projectedGrade": grade,
        "deltaScore": f"+{simulated_score - base_score}%" if simulated_score >= base_score else f"{simulated_score - base_score}%",
        "passProbability": min(99, max(60, simulated_readiness + 5)),
        "recommendation": "Optimal trajectory! Maintain this daily pace to secure honors standing." if simulated_score >= 85 else "Consider adding 30-45 mins daily to cross the distinction threshold."
    }

@router.get("/case-study")
def get_case_study():
    active_syl = store.get_active_syllabus()
    std = store.get_active_student()
    case = dict(store.case_study)
    case["student"] = std.get("name", "Student")
    case["subject"] = active_syl.get("subjectName", "University Curriculum")
    
    # Generate realistic comparison bars for active subject's topics
    topics = active_syl.get("topics", [])
    if topics:
        case["comparison"] = [
            {
                "topic": t.get("name", "Module")[:22],
                "before": 35 if t.get("status") == "weak" else 65,
                "after": 82 if t.get("status") == "weak" else 92,
                "change": "+47%" if t.get("status") == "weak" else "+27%"
            }
            for t in topics[:4]
        ]
        weak_name = next((t["name"] for t in topics if t.get("status") == "weak"), topics[0]["name"])
        case["highlights"] = [
            f"Overcame critical difficulty in {weak_name} through targeted micro-diagnostic drills.",
            f"Turn-by-turn Academic GPS accelerated score trajectory from baseline to distinction standing.",
            f"Mastered core exam weightings for {active_syl['subjectName']}, projecting top honors."
        ]

    return case
