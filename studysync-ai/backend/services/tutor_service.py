import json
import logging

from services.gemini_service import GEMINI_MODEL, gemini_client

logger = logging.getLogger("studysync.tutor")


def answer_student_question(question, topic, subject):
    if not gemini_client:
        raise RuntimeError("AI tutor is unavailable until GEMINI_API_KEY is configured.")

    prompt = f"""
You are StudySync's patient exam-preparation tutor.
Subject: {subject or "the student's active curriculum"}
Topic: {topic or "not specified"}
Student question: {question}

Explain the idea clearly at the student's level, show the reasoning in short steps,
and include one small example when it helps. If the question is ambiguous, state
your assumption. Do not invent citations or claim to have searched the web. Remind
the student to verify important exam details against their official syllabus.
"""
    try:
        response = gemini_client.models.generate_content(
            model=GEMINI_MODEL,
            contents=prompt,
        )
    except Exception as error:
        logger.error("Gemini tutor response failed for topic %s: %s", topic, error)
        raise RuntimeError("The AI tutor could not answer right now. Please try again.") from error

    answer = (response.text or "").strip()
    if not answer:
        raise RuntimeError("The AI tutor returned an empty answer. Please try again.")
    return answer


def generate_study_lesson(subject, topic, lesson, subtopics, learner_level):
    if not gemini_client:
        raise RuntimeError("AI study guides are unavailable until GEMINI_API_KEY is configured.")

    prompt = f"""
Create a concise, accurate study guide for this learner.
Subject: {subject}
Course or syllabus topic: {topic}
Lesson focus: {lesson}
Learner level: {learner_level or "general"}
Syllabus points for this course: {json.dumps(subtopics, ensure_ascii=False)}

Teach the lesson rather than restating its title. Explain the core ideas in
clear steps, connect them to the listed syllabus points, and include a concrete,
subject-specific worked example. Do not invent exam requirements, citations,
or source links. If a detail depends on a convention or assumption, state it.

Return only valid JSON with exactly this shape:
{{
  "overview": "A short, specific introduction to this lesson.",
  "learningObjectives": ["Three to five observable learning objectives."],
  "sections": [
    {{
      "title": "Concept title",
      "explanation": "A clear explanation grounded in the topic.",
      "example": "A worked or applied example with reasoning."
    }}
  ],
  "keyTakeaways": ["Three to five concise takeaways."],
  "selfCheck": [
    {{
      "question": "A question that checks understanding.",
      "answer": "A concise, correct answer with reasoning."
    }}
  ]
}}
Include two or three sections and exactly three self-check questions.
"""
    try:
        response = gemini_client.models.generate_content(
            model=GEMINI_MODEL,
            contents=prompt,
            config={"response_mime_type": "application/json"},
        )
        lesson_data = json.loads((response.text or "").strip())
    except Exception as error:
        logger.error("Study guide generation failed for %s / %s: %s", subject, lesson, error)
        raise RuntimeError("The study guide could not be generated right now. Please try again.") from error

    if not isinstance(lesson_data, dict):
        raise RuntimeError("The study guide response was invalid. Please try again.")

    text_fields = ["overview"]
    list_fields = ["learningObjectives", "keyTakeaways"]
    if (
        any(not isinstance(lesson_data.get(field), str) or not lesson_data[field].strip() for field in text_fields)
        or any(
            not isinstance(lesson_data.get(field), list)
            or not 3 <= len(lesson_data[field]) <= 5
            or any(not isinstance(item, str) or not item.strip() for item in lesson_data[field])
            for field in list_fields
        )
        or not isinstance(lesson_data.get("sections"), list)
        or not 2 <= len(lesson_data["sections"]) <= 3
        or any(
            not isinstance(section, dict)
            or any(
                not isinstance(section.get(field), str) or not section[field].strip()
                for field in ("title", "explanation", "example")
            )
            for section in lesson_data["sections"]
        )
        or not isinstance(lesson_data.get("selfCheck"), list)
        or len(lesson_data["selfCheck"]) != 3
        or any(
            not isinstance(item, dict)
            or any(
                not isinstance(item.get(field), str) or not item[field].strip()
                for field in ("question", "answer")
            )
            for item in lesson_data["selfCheck"]
        )
    ):
        raise RuntimeError("The study guide response was incomplete. Please try again.")

    return lesson_data
