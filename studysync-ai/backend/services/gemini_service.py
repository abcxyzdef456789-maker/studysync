# backend/services/gemini_service.py
"""
Gemini AI Service integration for StudySync AI Academic GPS.
Handles Syllabus extraction, AI Quiz Generation, and Dynamic Study Roadmap Generation.
Uses the supported Gemini SDK and keeps quiz questions scoped to their subject and chapter.
Syllabus extraction retains its local NLP fallback when AI is unavailable.
"""

import os
import re
import json
import logging
from typing import List, Dict, Any, Optional

try:
    from google import genai
except ImportError:
    genai = None

from mock_data import QUIZ_BANK

logger = logging.getLogger("studysync.gemini")

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
GEMINI_MODEL = os.getenv("GEMINI_MODEL", "gemini-3.8-flash")
gemini_client = (
    genai.Client(
        api_key=GEMINI_API_KEY,
        http_options=genai.types.HttpOptions(timeout=15_000),
    )
    if GEMINI_API_KEY and genai
    else None
)

if gemini_client:
    logger.info("Gemini AI API configured with model %s.", GEMINI_MODEL)


def parse_syllabus_nlp(syllabus_text: str, subject_name: str) -> Dict[str, Any]:
    """
    Intelligent NLP and rule-based parser that accurately extracts course modules,
    topics, subtopics, and exam weightings from raw syllabus text or PDF dump.
    """
    clean_text = syllabus_text.strip()
    if not clean_text:
        return {
            "subjectName": subject_name or "Curriculum Outline",
            "topics": [
                {
                    "name": "Fundamentals & Core Concepts",
                    "status": "mastered",
                    "weightage": "25%",
                    "subtopics": ["Definitions & Architecture", "Key Principles", "Baseline Methodology"]
                },
                {
                    "name": "Intermediate Theory & Analysis",
                    "status": "in-progress",
                    "weightage": "25%",
                    "subtopics": ["Mathematical Models", "Analytical Methods", "Core Algorithms"]
                },
                {
                    "name": "Advanced Applications & Design",
                    "status": "weak",
                    "weightage": "30%",
                    "subtopics": ["System Synthesis", "Optimization Strategies", "Design Trade-offs"]
                },
                {
                    "name": "Case Studies & Exam Problems",
                    "status": "weak",
                    "weightage": "20%",
                    "subtopics": ["Comprehensive Problem Solving", "Edge Cases", "Past Exam Patterns"]
                }
            ]
        }

    # 1. Try to detect Subject Name if not explicitly set or generic
    detected_subject = subject_name
    lines = [line.strip() for line in clean_text.splitlines() if line.strip()]
    
    subject_match = re.search(r'(?i)(?:course\s*(?:title|name)?|subject|module)\s*[:\-]\s*([^\n\r]+)', clean_text)
    if subject_match:
        cand = subject_match.group(1).strip()
        if len(cand) > 3 and len(cand) < 80:
            detected_subject = cand
    elif (not subject_name or "DBMS" in subject_name) and len(lines) > 0 and len(lines[0]) < 70 and not lines[0].lower().startswith("unit"):
        # First short line might be the title
        detected_subject = lines[0]

    # 2. Split into units/modules using regex pattern
    # Matches: "Unit 1: ...", "MODULE I - ...", "Chapter 3: ...", "1. Title", etc.
    unit_pattern = re.compile(
        r'(?:^|\n)\s*(?:(?:Unit|Module|Chapter|Part)\s*(?:[0-9ivxlc]+|[a-z]+)[\s:\.\-]+|[0-9]{1,2}[\.\-]\s+)([^\n\r]+)',
        re.IGNORECASE
    )
    
    matches = list(unit_pattern.finditer(clean_text))
    extracted_topics = []

    if len(matches) >= 2:
        for i, match in enumerate(matches):
            unit_title = match.group(1).strip()
            # Clean title
            unit_title = re.sub(r'[\(\[\{].*?[\)\]\}]', '', unit_title).strip()
            if not unit_title or len(unit_title) < 2:
                unit_title = f"Module {i + 1}"

            start_pos = match.end()
            end_pos = matches[i + 1].start() if i + 1 < len(matches) else len(clean_text)
            body = clean_text[start_pos:end_pos].strip()

            # Extract subtopics from body (splitting by bullets, commas, semicolons, or lines)
            subtopics = []
            raw_subs = re.split(r'[\n;•\*\-\–]+|(?:\d+\.\d+\s+)', body)
            for s in raw_subs:
                s_clean = s.strip()
                s_clean = re.sub(r'^[0-9\.\-\)\s]+', '', s_clean).strip()
                if 4 <= len(s_clean) <= 90 and not s_clean.lower().startswith(("reference", "textbook", "hours")):
                    subtopics.append(s_clean)

            if len(subtopics) < 2:
                # Fallback subtopics split by comma
                comma_parts = [p.strip() for p in body.split(',') if 4 <= len(p.strip()) <= 80]
                if len(comma_parts) >= 2:
                    subtopics = comma_parts[:5]
                else:
                    subtopics = [
                        f"{unit_title} Core Principles",
                        f"{unit_title} Analytical Methods",
                        f"{unit_title} Practical Implementation"
                    ]

            extracted_topics.append({
                "name": unit_title[:60],
                "status": "weak" if i % 2 == 1 else ("mastered" if i == 0 else "in-progress"),
                "weightage": "",
                "subtopics": subtopics[:6]
            })

    # If no unit headers were found, split by lines or paragraphs
    if len(extracted_topics) < 2:
        meaningful_lines = [l for l in lines if len(l) > 6 and not l.lower().startswith(('course', 'syllabus', 'instructor', 'prerequisite'))]
        if len(meaningful_lines) >= 3:
            # Chunk lines into 3-5 modules
            chunk_size = max(1, len(meaningful_lines) // 4)
            for idx in range(0, min(len(meaningful_lines), 20), chunk_size):
                chunk = meaningful_lines[idx:idx + chunk_size]
                if not chunk:
                    continue
                header = chunk[0]
                # If header has comma or dash, take first part
                main_title = header.split(':')[0].split('-')[0].strip()[:50]
                subs = []
                for cl in chunk:
                    for sub in re.split(r'[,;•\-]+', cl):
                        sc = sub.strip()
                        if 4 <= len(sc) <= 80:
                            subs.append(sc)
                extracted_topics.append({
                    "name": main_title if main_title else f"Topic {len(extracted_topics) + 1}",
                    "status": "weak" if len(extracted_topics) % 2 == 1 else "in-progress",
                    "weightage": "",
                    "subtopics": (subs[1:6] if len(subs) > 1 else [f"{main_title} Principles", f"{main_title} Applications"])
                })

    # If still not enough, split comma-separated list
    if len(extracted_topics) < 2:
        comma_items = [item.strip() for item in clean_text.split(',') if len(item.strip()) > 3]
        if len(comma_items) >= 2:
            for i, item in enumerate(comma_items[:6]):
                extracted_topics.append({
                    "name": item[:50],
                    "status": "weak" if i % 2 == 1 else "in-progress",
                    "weightage": "",
                    "subtopics": [f"{item} Foundations", f"{item} Architecture", f"{item} Practice Problems"]
                })

    # Ensure at least 3 topics
    if len(extracted_topics) < 2:
        extracted_topics = [
            {"name": f"{detected_subject} Fundamentals", "status": "mastered", "weightage": "30%", "subtopics": ["Basics & Syntax", "Core Architectural Logic", "Theoretical Framework"]},
            {"name": f"{detected_subject} Advanced Concepts", "status": "weak", "weightage": "40%", "subtopics": ["Optimization Strategies", "Design Patterns", "Complex Algorithms"]},
            {"name": f"{detected_subject} System Integration & Testing", "status": "in-progress", "weightage": "30%", "subtopics": ["Real-world Deployment", "Performance Tuning", "Exam Questions"]}
        ]

    # Calculate balanced weightages
    num_topics = len(extracted_topics)
    base_weight = 100 // num_topics
    remainder = 100 % num_topics
    for idx, t in enumerate(extracted_topics):
        wt = base_weight + (remainder if idx == 0 else 0)
        t["weightage"] = f"{wt}%"

    return {
        "subjectName": detected_subject,
        "topics": extracted_topics
    }


def extract_syllabus_with_ai(syllabus_text: str, subject_name: str = "DBMS") -> Dict[str, Any]:
    """
    Extracts Subject Name, Topics, and Subtopics using Gemini or intelligent NLP parser.
    """
    if gemini_client and syllabus_text.strip():
        try:
            prompt = f"""
            You are an Academic Curriculum Expert. Analyze this syllabus content for subject '{subject_name}':
            \"\"\"{syllabus_text[:4000]}\"\"\"

            Extract structured JSON strictly with this schema:
            {{
              "subjectName": "{subject_name}",
              "topics": [
                {{
                  "name": "Topic Title",
                  "status": "weak" or "mastered" or "in-progress",
                  "weightage": "20%",
                  "subtopics": ["Subtopic 1", "Subtopic 2", "Subtopic 3"]
                }}
              ]
            }}
            Return ONLY raw valid JSON, no markdown formatting.
            """
            response = gemini_client.models.generate_content(
                model=GEMINI_MODEL,
                contents=prompt,
            )
            clean_text = response.text.strip().replace("```json", "").replace("```", "")
            parsed = json.loads(clean_text)
            if parsed and parsed.get("topics") and len(parsed["topics"]) > 0:
                return parsed
        except Exception as e:
            logger.error("Gemini syllabus extraction error: %s. Using smart NLP parser.", e)

    # Use robust NLP rule-based parser on the actual user text!
    return parse_syllabus_nlp(syllabus_text, subject_name)


def generate_dynamic_roadmap(
    subject_name: str,
    topics: List[Dict[str, Any]],
    topic_mastery: Optional[Dict[str, int]] = None,
    attempted_topics: Optional[List[str]] = None,
) -> List[Dict[str, Any]]:
    """
    Builds a complete, chapter-based roadmap for structured curricula.
    """
    if not topics:
        return []

    topic_mastery = topic_mastery or {}
    attempted_topic_set = set(attempted_topics or [])
    roadmap_items = []
    if any(topic.get("unit") for topic in topics):
        grouped_topics = {}
        for topic in topics:
            group_key = (topic.get("subject", ""), topic.get("unit") or topic.get("name", ""))
            grouped_topics.setdefault(group_key, []).append(topic)
        for (subject, unit), unit_topics in grouped_topics.items():
            batches = []
            batch = []
            batch_hours = 0
            for chapter in unit_topics:
                chapter_hours = chapter.get("studyHours", 8)
                if batch and batch_hours + chapter_hours > 16:
                    batches.append((batch, batch_hours))
                    batch = []
                    batch_hours = 0
                batch.append(chapter)
                batch_hours += chapter_hours
            if batch:
                batches.append((batch, batch_hours))

            for part, (batch_topics, study_hours) in enumerate(batches, start=1):
                chapter_names = [
                    topic["name"] for topic in batch_topics if topic.get("name")
                ]
                unit_title = f"{subject}: {unit}" if subject else unit
                if len(batches) > 1:
                    unit_title = f"{unit_title} (Part {part})"
                scores = [
                    topic_mastery[topic["name"]]
                    for topic in batch_topics
                    if topic.get("name") in attempted_topic_set
                    and topic.get("name") in topic_mastery
                ]
                roadmap_items.append({
                    "name": unit_title,
                    "chapters": chapter_names,
                    "subtopics": chapter_names + [
                        subtopic
                        for topic in batch_topics
                        for subtopic in topic.get("subtopics", [])
                    ],
                    "studyHours": study_hours,
                    "priorityScore": min(scores) if scores else None,
                })
    else:
        roadmap_items = [
            {
                **topic,
                "chapters": [topic.get("name")] if topic.get("name") else [],
                "priorityScore": topic_mastery.get(topic.get("name"))
                if topic.get("name") in attempted_topic_set
                else None,
            }
            for topic in topics
        ]

    roadmap_items = sorted(
        enumerate(roadmap_items),
        key=lambda item: (
            item[1].get("priorityScore") is None,
            item[1].get("priorityScore", 0),
            item[0],
        ),
    )
    roadmap_items = [item for _, item in roadmap_items]
    weeks = []
    colors = ["#EF4444", "#F59E0B", "#3B82F6", "#10B981", "#8B5CF6", "#EC4899"]

    for idx, topic in enumerate(roadmap_items):
        week_num = idx + 1
        t_name = topic.get("name", f"Module {week_num}")
        subtopics = topic.get("subtopics", [])
        status = "current" if idx == 0 else "upcoming"
        color = colors[idx % len(colors)]
        priority_score = topic.get("priorityScore")
        priority = (
            "Not assessed" if priority_score is None
            else "Critical" if priority_score < 60
            else "High" if priority_score < 75
            else "Reinforcement"
        )
        route_key = re.sub(r"[^a-z0-9]+", "-", t_name.lower()).strip("-")

        m_list = []
        m_list.append({
            "id": f"m_{route_key}_1",
            "title": f"Master core definitions and theoretical foundation of {t_name}",
            "done": False
        })

        if subtopics:
            sub_sample = ", ".join(subtopics[:2])
            m_list.append({
                "id": f"m_{route_key}_2",
                "title": f"Drill key subtopics: {sub_sample}",
                "done": False
            })

        m_list.append({
            "id": f"m_{route_key}_3",
            "title": f"Solve 10 university examination / numerical problems for {t_name}",
            "done": False
        })

        m_list.append({
            "id": f"m_{route_key}_4",
            "title": f"Pass {t_name} Diagnostic Quiz on StudySync with >= 80% accuracy",
            "done": False
        })

        weeks.append({
            "week": f"Week {week_num}",
            "title": f"{t_name} Deep Dive & Mastery",
            "description": f"Targeted study schedule for {subject_name}: Focus on {t_name} concepts, subtopics, and high-frequency exam questions.",
            "chapters": topic.get("chapters", []),
            "status": status,
            "estimatedHours": topic.get("studyHours", 8),
            "priority": priority,
            "routeColor": color,
            "milestones": m_list
        })

    return weeks


def generate_ai_quiz(
    topic: str,
    difficulty: str = "Medium",
    count: int = 5,
    subject: str = "General",
    subtopics: Optional[List[str]] = None,
    related_concepts: Optional[List[str]] = None,
    exam_name: str = "IIT-JEE Advanced",
) -> List[Dict[str, Any]]:
    """
    Generates subject-scoped MCQs, uses a matching curated set, or checks syllabus alignment.
    """
    if topic in QUIZ_BANK:
        return QUIZ_BANK[topic][:count]

    generation_error = None
    if gemini_client:
        try:
            subtopic_context = ", ".join(subtopics or [])
            prompt = f"""
            Create exactly {count} original multiple-choice questions for {subject} in {exam_name}.
            Chapter: '{topic}'. Difficulty: '{difficulty}'.
            Stay strictly within this chapter and its listed syllabus points: {subtopic_context or topic}.
            Use accurate subject-specific facts and calculations. Do not mix questions from another subject.
            Make each question distinct, give exactly four plausible options, one unambiguous correct answer,
            and a concise worked explanation. Do not use generic study-skills or computer-science questions.

            Return strictly a JSON array of objects with schema:
            [
              {{
                "id": "q-1",
                "topic": "{topic}",
                "question": "Question statement?",
                "options": ["Option A", "Option B", "Option C", "Option D"],
                "correctAnswer": 0,
                "explanation": "Clear explanation of why this option is correct."
              }}
            ]
            Return ONLY raw valid JSON, no markdown formatting.
            """
            response = gemini_client.models.generate_content(
                model=GEMINI_MODEL,
                contents=prompt,
                config={"response_mime_type": "application/json"},
            )
            clean_text = response.text.strip().replace("```json", "").replace("```", "")
            questions = json.loads(clean_text)
            if not isinstance(questions, list) or len(questions) != count:
                raise ValueError(f"Expected {count} quiz questions")
            for index, question in enumerate(questions):
                if (
                    not isinstance(question, dict)
                    or not isinstance(question.get("question"), str)
                    or len(question.get("options", [])) != 4
                    or not isinstance(question.get("correctAnswer"), int)
                    or question["correctAnswer"] not in range(4)
                ):
                    raise ValueError(f"Quiz question {index + 1} has an invalid shape")
                question["id"] = f"q-{index + 1}"
                question["topic"] = topic
                question["subject"] = subject
            return questions
        except Exception as e:
            logger.error("Gemini quiz generation failed for %s / %s: %s", subject, topic, e)
            generation_error = e

    concepts = list(dict.fromkeys(
        concept.strip()
        for concept in (subtopics or [])
        if isinstance(concept, str) and concept.strip()
    ))
    if not concepts:
        concepts = [topic]
    distractors = list(dict.fromkeys(
        concept.strip()
        for concept in (related_concepts or [])
        if isinstance(concept, str)
        and concept.strip()
        and concept.strip() not in concepts
    ))
    if len(distractors) < 3:
        reason = "The curriculum does not contain enough related concepts for a four-option fallback quiz."
        if generation_error:
            raise RuntimeError(f"{reason} AI generation also failed.") from generation_error
        raise RuntimeError(reason)

    fallback_count = min(count, len(concepts))
    questions = []
    for index, concept in enumerate(concepts[:fallback_count]):
        choices = [concept]
        for offset in range(len(distractors)):
            candidate = distractors[(index * 3 + offset) % len(distractors)]
            if candidate not in choices:
                choices.append(candidate)
            if len(choices) == 4:
                break

        correct_answer = index % len(choices)
        choices[0], choices[correct_answer] = choices[correct_answer], choices[0]
        questions.append({
            "id": f"q-syllabus-{index + 1}",
            "topic": topic,
            "subject": subject,
            "question": f"Which concept is listed under '{topic}' in this curriculum?",
            "options": choices,
            "correctAnswer": correct_answer,
            "explanation": f"The curriculum lists '{concept}' under '{topic}'.",
            "_assessmentMode": "syllabus_fallback",
        })

    return questions
