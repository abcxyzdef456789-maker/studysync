# backend/routes/assessment.py
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field
from typing import List, Dict, Any, Optional
from database import store
from services.gemini_service import generate_ai_quiz

router = APIRouter(prefix="/api/assessment", tags=["Assessment & Quizzes"])

class QuizRequest(BaseModel):
    topic: str
    syllabusId: Optional[str] = None
    subject: Optional[str] = None
    difficulty: str = "Medium"
    count: int = Field(default=5, ge=1, le=20)

class SubmitAnswersRequest(BaseModel):
    topic: str
    syllabusId: Optional[str] = None
    answers: Dict[str, int] # question_id -> selected_option_index


def _quiz_cache_key(student_id, syllabus_id, subject, topic):
    return f"{student_id}:{syllabus_id}:{subject}:{topic}"


def _active_topic(topic_name, syllabus_id=None):
    if syllabus_id is not None and not store.set_active_syllabus(syllabus_id):
        raise HTTPException(status_code=404, detail="Curriculum not found")
    syllabus = store.get_active_syllabus()
    topic = next(
        (item for item in syllabus.get("topics", []) if item.get("name") == topic_name),
        None,
    )
    return syllabus, topic


@router.get("/topics")
def get_available_quiz_topics():
    # Strictly return topics from the currently active syllabus
    active_syl = store.get_active_syllabus()
    syl_topics = [t["name"] for t in active_syl.get("topics", []) if t.get("name")]
    return syl_topics

@router.post("/generate")
def create_quiz(req: QuizRequest):
    student = store.get_active_student()
    if not student:
        raise HTTPException(status_code=401, detail="Sign in to generate an assessment")
    active_syllabus, topic = _active_topic(req.topic, req.syllabusId)
    if not topic:
        raise HTTPException(status_code=404, detail="Choose a chapter from your active syllabus")

    subject = topic.get("subject") or active_syllabus.get("subjectName", "General")
    if req.subject and req.subject != subject:
        raise HTTPException(status_code=400, detail="The selected chapter does not belong to that subject")

    related_concepts = [
        concept
        for syllabus_topic in active_syllabus.get("topics", [])
        if syllabus_topic.get("name") != req.topic
        for concept in [
            syllabus_topic.get("name", ""),
            *syllabus_topic.get("subtopics", []),
        ]
    ]
    try:
        questions = generate_ai_quiz(
            req.topic,
            req.difficulty,
            req.count,
            subject=subject,
            subtopics=topic.get("subtopics", []),
            related_concepts=related_concepts,
            exam_name=active_syllabus.get("subjectName", "General"),
        )
    except RuntimeError as exc:
        raise HTTPException(
            status_code=503,
            detail=f"Could not generate an accurate quiz. {exc}",
        ) from exc
    store.quiz_bank[_quiz_cache_key(
        student["id"], active_syllabus["id"], subject, req.topic
    )] = questions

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
        "subject": subject,
        "difficulty": req.difficulty,
        "totalQuestions": len(client_questions),
        "questions": client_questions,
        "assessmentMode": (
            "syllabus_fallback"
            if questions and questions[0].get("_assessmentMode") == "syllabus_fallback"
            else "standard"
        ),
    }

@router.post("/submit")
def submit_quiz_answers(req: SubmitAnswersRequest):
    student = store.get_active_student()
    if not student:
        raise HTTPException(status_code=401, detail="Sign in to submit an assessment")
    active_syllabus, topic = _active_topic(req.topic, req.syllabusId)
    if not topic:
        raise HTTPException(status_code=404, detail="This chapter is not in your active syllabus")
    subject = topic.get("subject") or active_syllabus.get("subjectName", "General")
    cache_key = _quiz_cache_key(student["id"], active_syllabus["id"], subject, req.topic)
    topic_questions = store.quiz_bank.get(cache_key)
    if not topic_questions:
        raise HTTPException(status_code=409, detail="Generate this chapter's quiz before submitting answers")

    q_map = {q["id"]: q for q in topic_questions}
    if set(req.answers) != set(q_map):
        raise HTTPException(status_code=400, detail="Answer every question in this quiz before submitting")
    if any(choice not in range(4) for choice in req.answers.values()):
        raise HTTPException(status_code=400, detail="Quiz answers must select one of the four options")
    
    assessment_mode = topic_questions[0].get("_assessmentMode", "standard")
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
    from datetime import datetime
    now_str = datetime.now().strftime("%b %d, %I:%M %p")

    # Update active student profile dynamically in real time
    std = store.get_active_student()
    if std and assessment_mode != "syllabus_fallback":
        # 1. Update topic mastery map
        std.setdefault("topicMastery", {})[req.topic] = percentage

        # 2. Record this actual attempt in student history
        std.setdefault("quizAttempts", []).insert(0, {
            "quiz": f"{req.topic} Diagnostic",
            "topic": req.topic,
            "subject": subject,
            "syllabusId": active_syllabus["id"],
            "score": percentage,
            "correct": correct_count,
            "total": total,
            "date": now_str
        })

        # 3. Add or remove weak/strong topic classification
        weak_list = std.setdefault("weakTopics", [])
        strong_list = std.setdefault("strongTopics", [])
        if percentage < 60:
            if req.topic not in weak_list:
                weak_list.append(req.topic)
            if req.topic in strong_list:
                strong_list.remove(req.topic)
        elif percentage >= 75:
            if req.topic in weak_list:
                weak_list.remove(req.topic)
            if req.topic not in strong_list:
                strong_list.append(req.topic)

        # 4. Trigger real-time mathematical recalculation across entire profile
        store.recalculate_student_metrics(std["id"])
        std["quizAttempts"][0]["readinessScore"] = std["readinessScore"]

    return {
        "topic": req.topic,
        "assessmentMode": assessment_mode,
        "totalQuestions": total,
        "correctCount": correct_count,
        "scorePercentage": percentage,
        "passed": percentage >= 60 if assessment_mode != "syllabus_fallback" else None,
        "topicBreakdown": {req.topic: percentage} if assessment_mode != "syllabus_fallback" else {},
        "realTimeImpact": {
            "newReadinessScore": std.get("readinessScore") if std else percentage,
            "newExpectedMarks": std.get("expectedMarks") if std else percentage,
            "totalMarks": std.get("totalMarks") if std else 100,
            "newStressScore": std.get("stressScore") if std else 35,
            "newStressLevel": std.get("stressLevel") if std else "Healthy Focus",
            "newPredictedAIR": std.get("predictedAIR") if std else None,
            "newPercentile": std.get("predictedPercentile") if std else None
        },
        "profileUpdate": {
            "readinessScore": std.get("readinessScore"),
            "expectedMarks": std.get("expectedMarks"),
            "totalMarks": std.get("totalMarks"),
            "passProbability": std.get("passProbability"),
            "progressPercentage": std.get("progressPercentage"),
            "completedTopicsCount": std.get("completedTopicsCount"),
            "totalTopicsCount": std.get("totalTopicsCount"),
            "topicMastery": std.get("topicMastery", {}),
            "weakTopics": std.get("weakTopics", []),
            "strongTopics": std.get("strongTopics", []),
            "quizAttempts": std.get("quizAttempts", [])[:8],
            "predictedAIR": std.get("predictedAIR"),
            "predictedPercentile": std.get("predictedPercentile"),
        } if std else {},
        "detailedFeedback": feedback,
        "recommendation": (
            "This syllabus-based check confirms curriculum alignment only; it does not measure subject mastery."
            if assessment_mode == "syllabus_fallback"
            else "Great mastery demonstrated! Your real-time readiness and predicted marks have climbed."
            if percentage >= 75
            else "Diagnostic vulnerability recorded: this topic is added to your high-priority revision queue."
        )
    }
