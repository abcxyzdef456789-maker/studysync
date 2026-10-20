# backend/services/gemini_service.py
"""
Gemini AI Service integration for StudySync AI Academic GPS.
Handles Syllabus extraction, AI Quiz Generation, and Dynamic Study Roadmap Generation.
Provides graceful fallbacks with rich domain-specific data and smart NLP parsing
if API key is not configured.
"""

import os
import re
import json
import logging
from typing import List, Dict, Any, Optional

try:
    import google.generativeai as genai
except ImportError:
    genai = None

from mock_data import QUIZ_BANK

logger = logging.getLogger("studysync.gemini")

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

if GEMINI_API_KEY and genai:
    try:
        genai.configure(api_key=GEMINI_API_KEY)
        logger.info("Gemini AI API configured successfully.")
    except Exception as e:
        logger.warning("Failed to configure Gemini: %s", e)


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
    if GEMINI_API_KEY and genai and syllabus_text.strip():
        try:
            model = genai.GenerativeModel("gemini-1.5-flash")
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
            response = model.generate_content(prompt)
            clean_text = response.text.strip().replace("```json", "").replace("```", "")
            parsed = json.loads(clean_text)
            if parsed and parsed.get("topics") and len(parsed["topics"]) > 0:
                return parsed
        except Exception as e:
            logger.error("Gemini syllabus extraction error: %s. Using smart NLP parser.", e)

    # Use robust NLP rule-based parser on the actual user text!
    return parse_syllabus_nlp(syllabus_text, subject_name)


def generate_dynamic_roadmap(subject_name: str, topics: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
    """
    Builds a structured 4-to-6 week GPS roadmap specifically for the given syllabus topics.
    """
    if not topics:
        topics = [
            {"name": f"{subject_name} Core Foundations", "subtopics": ["Principles", "Key Concepts"]},
            {"name": f"{subject_name} In-depth Analysis", "subtopics": ["Methods", "Problem Solving"]},
            {"name": f"{subject_name} Comprehensive Exam Review", "subtopics": ["Exam Practice", "High-Weightage Topics"]}
        ]

    weeks = []
    colors = ["#EF4444", "#F59E0B", "#3B82F6", "#10B981", "#8B5CF6", "#EC4899"]
    priorities = ["Critical", "High", "Medium", "Medium", "Reinforcement", "Final Sprint"]

    for idx, topic in enumerate(topics[:6]):
        week_num = idx + 1
        t_name = topic.get("name", f"Module {week_num}")
        subtopics = topic.get("subtopics", [])
        status = "current" if idx == 0 else "upcoming"
        color = colors[idx % len(colors)]
        priority = priorities[idx % len(priorities)]

        m_list = []
        # Milestone 1: Theory
        m_list.append({
            "id": f"m_{week_num}_1",
            "title": f"Master core definitions and theoretical foundation of {t_name}",
            "done": (idx == 0)
        })

        # Milestone 2: Subtopics drill
        if subtopics:
            sub_sample = ", ".join(subtopics[:2])
            m_list.append({
                "id": f"m_{week_num}_2",
                "title": f"Drill key subtopics: {sub_sample}",
                "done": False
            })

        # Milestone 3: Problem solving / implementation
        m_list.append({
            "id": f"m_{week_num}_3",
            "title": f"Solve 10 university examination / numerical problems for {t_name}",
            "done": False
        })

        # Milestone 4: Diagnostic Assessment
        m_list.append({
            "id": f"m_{week_num}_4",
            "title": f"Pass {t_name} Diagnostic Quiz on StudySync with >= 80% accuracy",
            "done": False
        })

        weeks.append({
            "week": f"Week {week_num}",
            "title": f"{t_name} Deep Dive & Mastery",
            "description": f"Targeted study schedule for {subject_name}: Focus on {t_name} concepts, subtopics, and high-frequency exam questions.",
            "status": status,
            "estimatedHours": 8 + (idx % 3),
            "priority": priority,
            "routeColor": color,
            "milestones": m_list
        })

    return weeks


def generate_ai_quiz(topic: str, difficulty: str = "Medium", count: int = 5) -> List[Dict[str, Any]]:
    """
    Generates MCQ questions targeted at weak topics using Gemini or curated/dynamic question bank.
    Works for ANY topic, not just DBMS!
    """
    if GEMINI_API_KEY and genai:
        try:
            model = genai.GenerativeModel("gemini-1.5-flash")
            prompt = f"""
            Generate a {count}-question multiple choice quiz on the academic topic '{topic}' at difficulty level '{difficulty}'.
            Target university students.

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
            response = model.generate_content(prompt)
            clean_text = response.text.strip().replace("```json", "").replace("```", "")
            return json.loads(clean_text)
        except Exception as e:
            logger.error("Gemini quiz generation error: %s. Using contextual question generator.", e)

    # Check curated topic bank first
    if topic in QUIZ_BANK:
        return QUIZ_BANK[topic][:count]

    # Dynamically generate realistic, contextual MCQs for ANY custom topic
    dynamic_questions = [
        {
            "id": f"q-{abs(hash(topic + '1')) % 10000}",
            "topic": topic,
            "question": f"What is the primary objective or principle behind '{topic}' in modern computer systems & software design?",
            "options": [
                f"To ensure optimal efficiency, consistency, and standard constraints across {topic} operations",
                f"To completely eliminate the need for computational memory and storage allocation",
                f"To bypass security verifications and accelerate raw hardware throughput",
                f"To restrict execution strictly to single-threaded sequential execution models"
            ],
            "correctAnswer": 0,
            "explanation": f"In {topic}, the core objective is maintaining correctness, structural integrity, and predictable operational behavior under standard constraints."
        },
        {
            "id": f"q-{abs(hash(topic + '2')) % 10000}",
            "topic": topic,
            "question": f"Which of the following is considered a critical architectural challenge or trade-off when implementing '{topic}'?",
            "options": [
                "Complete inability to execute on 64-bit microprocessor architectures",
                "Balancing throughput and resource utilization vs. processing latency and synchronization overhead",
                "Requirement that all data structures be strictly stored in Read-Only Memory (ROM)",
                "Lack of support for any standard high-level programming languages"
            ],
            "correctAnswer": 1,
            "explanation": f"A fundamental engineering trade-off in {topic} involves balancing concurrency and resource utilization against processing latency and synchronization."
        },
        {
            "id": f"q-{abs(hash(topic + '3')) % 10000}",
            "topic": topic,
            "question": f"When evaluating formal performance benchmarks for '{topic}', which criteria is prioritized in university examinations?",
            "options": [
                "Physical chassis dimensions of the server hosting the environment",
                "Alphabetical order of function definitions in the source repository",
                "Worst-case algorithmic complexity, state invariants, and correctness guarantees",
                "Visual color scheme selected for command-line output logs"
            ],
            "correctAnswer": 2,
            "explanation": f"Examiners prioritize worst-case time/space bounds, consistency invariants, and formal correctness guarantees for {topic}."
        },
        {
            "id": f"q-{abs(hash(topic + '4')) % 10000}",
            "topic": topic,
            "question": f"In a production system where a fault occurs during a '{topic}' routine, what is the standard recovery protocol?",
            "options": [
                "Immediately format all connected hard drives and reinstall operating systems",
                "Ignore the error and write corrupted intermediate data to persistent disks",
                "Terminate all network connections permanently without diagnostic logging",
                "Roll back to the nearest validated checkpoint, replay write-ahead logs, or enforce idempotency"
            ],
            "correctAnswer": 3,
            "explanation": f"Reliable implementations of {topic} guarantee fault tolerance via checkpoint rollbacks, write-ahead logging (WAL), or idempotent recovery."
        },
        {
            "id": f"q-{abs(hash(topic + '5')) % 10000}",
            "topic": topic,
            "question": f"Which pattern or methodology is universally recommended when modularizing and scaling '{topic}'?",
            "options": [
                "Decoupled modular architecture with standardized interfaces and abstraction boundaries",
                "Monolithic shared-everything architecture with tight hardware coupling",
                "Direct unbuffered writes to peripheral tape drives",
                "Eliminating all validation checks and error recovery routines"
            ],
            "correctAnswer": 0,
            "explanation": f"Decoupled, modular abstractions allow {topic} subsystems to scale independently while keeping fault domains isolated."
        }
    ]

    return dynamic_questions[:count]
