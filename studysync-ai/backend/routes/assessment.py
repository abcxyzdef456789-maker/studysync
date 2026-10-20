# backend/routes/assessment.py
from fastapi import APIRouter
from pydantic import BaseModel
from typing import List, Dict, Any, Optional
from database import store
from services.gemini_service import generate_ai_quiz

router = APIRouter(prefix="/api/assessment", tags=["Assessment & Quizzes"])

class QuizRequest(BaseModel):
    topic: str = "Transactions"
    difficulty: str = "Medium"
    count: int = 5

class SubmitAnswersRequest(BaseModel):
    topic: str
    answers: Dict[str, int] # question_id -> selected_option_index

@router.get("/topics")
def get_available_quiz_topics():
    # Return topics from the currently active syllabus first, plus any other quiz bank keys
    active_syl = store.get_active_syllabus()
    syl_topics = [t["name"] for t in active_syl.get("topics", []) if t.get("name")]
    all_topics = list(dict.fromkeys(syl_topics + list(store.quiz_bank.keys())))
    return all_topics

@router.post("/generate")
def create_quiz(req: QuizRequest):
    questions = generate_ai_quiz(req.topic, req.difficulty, req.count)
    # Store questions in quiz bank so submission can validate answers
    store.quiz_bank[req.topic] = questions

    # Hide the correctAnswer index from initial test presentation to prevent client inspection cheats
    client_questions = []
    for q in questions:
        client_questions.append({
            "id": q.get("id"),
            "topic": q.get("topic", req.topic),
            "question": q.get("question"),
            "options": q.get("options", []),
            "difficulty": req.difficulty
        })
    return {
        "topic": req.topic,
        "difficulty": req.difficulty,
        "totalQuestions": len(client_questions),
        "questions": client_questions
    }

@router.post("/submit")
def submit_quiz_answers(req: SubmitAnswersRequest):
    topic_questions = store.quiz_bank.get(req.topic, [])
    if not topic_questions:
        # Fallback generate questions if not cached
        topic_questions = generate_ai_quiz(req.topic, "Medium", 5)
        store.quiz_bank[req.topic] = topic_questions

    q_map = {q["id"]: q for q in topic_questions}
    
    total = len(topic_questions)
    correct_count = 0
    feedback = []

    for q_id, q_data in q_map.items():
        user_choice = req.answers.get(q_id)
        is_correct = (user_choice == q_data["correctAnswer"])
        if is_correct:
            correct_count += 1
        
        feedback.append({
            "id": q_id,
            "question": q_data["question"],
            "options": q_data["options"],
            "userChoice": user_choice,
            "correctChoice": q_data["correctAnswer"],
            "isCorrect": is_correct,
            "explanation": q_data.get("explanation", "")
        })
    
    percentage = int((correct_count / total * 100)) if total > 0 else 0
    
    # Update active student profile dynamically
    std = store.get_active_student()
    if std and percentage >= 75:
        if req.topic in std.get("weakTopics", []):
            std["weakTopics"].remove(req.topic)
        if req.topic not in std.get("strongTopics", []):
            std.setdefault("strongTopics", []).append(req.topic)
        std["readinessScore"] = min(100, std.get("readinessScore", 80) + 3)
        std["expectedMarks"] = min(100, std.get("expectedMarks", 75) + 2)

    return {
        "topic": req.topic,
        "totalQuestions": total,
        "correctCount": correct_count,
        "scorePercentage": percentage,
        "passed": percentage >= 60,
        "topicBreakdown": {
            req.topic: percentage
        },
        "detailedFeedback": feedback,
        "recommendation": "Great mastery demonstrated! Ready to advance." if percentage >= 80 else "Re-visit key concepts in resource library and review explanation notes."
    }
