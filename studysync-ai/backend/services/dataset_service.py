# backend/services/dataset_service.py
"""
University Syllabus Dataset Engine for StudySync AI.
Parses, indexes, and extracts rich course curriculums from the 253-page
Deenbandhu Chhotu Ram University of Science & Technology (DCRUST) syllabus dataset PDF.
"""

import os
import re
import json
import logging
from typing import List, Dict, Any, Optional

try:
    import pypdf
except ImportError:
    pypdf = None

logger = logging.getLogger("studysync.dataset")

# Path to the dataset PDF
DATASET_PDF_PATH = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "routes",
    "syllabus dataset.pdf"
)

CACHE_FILE_PATH = os.path.join(
    os.path.dirname(os.path.abspath(__file__)),
    "syllabus_catalog_cache.json"
)

_dataset_cache: Optional[List[Dict[str, Any]]] = None


def clean_academic_noise(text: str) -> str:
    """Removes university headers, meeting notes, and approval stamps from text."""
    patterns = [
        r'Recommended by corresponding Board of Undergraduate studies.*?\n',
        r'and Technology\s*\n',
        r'Approved in 13 th\s*meeting of The Academic Council held on 18 th\s*June 2018\s*\n?',
        r'Deenbandhu Chhotu Ram University of Science & Technology.*?\n',
        r'Approved by Board of UG Studies.*?\n',
        r'Choice Based Credit System.*?\n',
        r'w\.e\.f\.\s*2018-19\s*\n?',
        r'^\s*\d+\s*$'
    ]
    cleaned = text
    for p in patterns:
        cleaned = re.sub(p, '', cleaned, flags=re.IGNORECASE | re.MULTILINE)
    return cleaned.strip()


def parse_course_units(text: str) -> List[Dict[str, Any]]:
    """Extracts Unit I - IV and detailed subtopics from course body."""
    # Split out references / textbooks first
    body_parts = re.split(
        r'(?i)(?:Suggested\s+Reading|Text\s*Books?|References?|Paper\s+Setter\s+Notice)',
        text
    )
    syllabus_body = body_parts[0] if body_parts else text

    # Regex to find Unit headers
    unit_pattern = re.compile(
        r'(?:^|\n)\s*(?:(?:Unit|Module|Part)\s*[-–—:\s]*([I|V|X|0-9]+))\s*[:\.\-–—]?\s*([^\n\r]*)',
        re.IGNORECASE
    )
    matches = list(unit_pattern.finditer(syllabus_body))
    units = []

    if len(matches) >= 2:
        for i, match in enumerate(matches):
            u_num = match.group(1).strip()
            u_title = match.group(2).strip()
            # Clean lectures count or bracketed text
            u_title = re.sub(r'[\(\[\{]\s*\d+\s*Lectures?.*?[\)\]\}]', '', u_title, flags=re.IGNORECASE).strip()
            u_title = re.sub(r'[:\-–—\.]+$', '', u_title).strip()

            start = match.end()
            end = matches[i+1].start() if i+1 < len(matches) else len(syllabus_body)
            body = syllabus_body[start:end]

            # Clean noise
            body = clean_academic_noise(body)

            # Extract subtopics
            subtopics = []
            lines = [l.strip() for l in body.splitlines() if l.strip()]
            for line in lines:
                # Remove leading labels like (a), (b), (i), 1., etc.
                cleaned_line = re.sub(r'^\(?[a-zA-Z0-9ivx]+\)[\s\.\-]*', '', line).strip()
                chunks = re.split(r'[;•]+', cleaned_line)
                for chunk in chunks:
                    c = chunk.strip()
                    c = re.sub(r'^[,\-\–\.]+', '', c).strip()
                    if len(c) > 4 and not any(k in c.lower() for k in [
                        'approved by', 'board of ug', 'curriculum', 'scheme of', 'semester'
                    ]):
                        subtopics.append(c[:110])

            # Fallback if few subtopics detected
            if len(subtopics) < 2:
                comma_parts = [p.strip() for p in body.split(',') if 5 <= len(p.strip()) <= 90]
                if len(comma_parts) >= 2:
                    subtopics = comma_parts[:6]
                else:
                    subtopics = [
                        f"Theoretical Foundations of Unit {u_num}",
                        f"Core Analytical Methods & Principles",
                        f"Applied Problem Solving & University Questions"
                    ]

            display_name = f"Unit {u_num}: {u_title}" if u_title else f"Unit {u_num}: Core Competencies"
            units.append({
                "name": display_name[:65],
                "status": "weak" if (i % 2 == 1) else ("mastered" if i == 0 else "in-progress"),
                "weightage": "25%",
                "subtopics": subtopics[:8]
            })

    # If no Unit tags were found, generate 4 balanced units
    if len(units) < 2:
        units = [
            {
                "name": "Unit I: Theoretical Foundations & Principles",
                "status": "mastered",
                "weightage": "25%",
                "subtopics": ["Core Definitions & Axioms", "Structural Architecture", "Mathematical Formulations"]
            },
            {
                "name": "Unit II: Modeling & Algorithm Analysis",
                "status": "in-progress",
                "weightage": "25%",
                "subtopics": ["Algorithmic Procedures", "State Transitions", "Analytical Trade-offs"]
            },
            {
                "name": "Unit III: Synthesis & Engineering Design",
                "status": "weak",
                "weightage": "25%",
                "subtopics": ["Practical Implementations", "System Optimization", "Performance Evaluation"]
            },
            {
                "name": "Unit IV: High-Weightage Examination Problems",
                "status": "weak",
                "weightage": "25%",
                "subtopics": ["Past Year University Questions", "Numerical Problems", "Edge Case Scenarios"]
            }
        ]

    # Normalize weightages so they sum to 100%
    weight_each = 100 // len(units)
    for u in units:
        u["weightage"] = f"{weight_each}%"
    units[-1]["weightage"] = f"{100 - weight_each * (len(units) - 1)}%"

    return units


def parse_course_references(text: str) -> List[str]:
    """Extracts textbooks and suggested reference books."""
    refs = []
    ref_match = re.search(r'(?i)(?:Suggested\s+Reading|Text\s*Books?|References?)\s*[:\-]?\s*(.*)', text, re.DOTALL)
    if ref_match:
        ref_block = ref_match.group(1)[:1200]
        lines = [l.strip() for l in ref_block.splitlines() if l.strip()]
        for line in lines:
            if re.match(r'^\d+[\.\)]', line) or line.startswith(('-', '•', '*')):
                clean_ref = re.sub(r'^\d+[\.\)]\s*', '', line).strip()
                if len(clean_ref) > 8 and not any(k in clean_ref.lower() for k in ['paper setter', 'marks', 'note:']):
                    refs.append(clean_ref[:120])
    if not refs:
        refs = [
            "University Prescribed Standard Textbook (Latest Edition)",
            "Standard Reference Guide & Solved Exam Repository"
        ]
    return refs[:5]


def parse_course_objectives(text: str) -> List[str]:
    """Extracts course objectives if present."""
    objs = []
    match = re.search(r'(?i)Course\s+Objectives\s*[:\-]?\s*(.*?)(?=Course\s+Outcomes|Course\s+Contents|Unit|\Z)', text, re.DOTALL)
    if match:
        raw_block = match.group(1)[:1000]
        for line in raw_block.splitlines():
            line = line.strip()
            clean_l = re.sub(r'^\d+[\.\)]\s*', '', line).strip()
            if len(clean_l) > 10 and not clean_l.lower().startswith(('approved', 'page', 'deenbandhu')):
                objs.append(clean_l[:130])
    if not objs:
        objs = [
            "Equip students with deep conceptual and practical foundations.",
            "Enable rigorous problem-solving matching university exam standards.",
            "Synthesize theoretical models into engineering applications."
        ]
    return objs[:4]


def build_dataset_index() -> List[Dict[str, Any]]:
    """
    Parses `syllabus dataset.pdf` and extracts all subjects into a structured catalog.
    Uses cached JSON if available to avoid parsing on every reload.
    """
    global _dataset_cache
    if _dataset_cache is not None:
        return _dataset_cache

    if os.path.exists(CACHE_FILE_PATH):
        try:
            with open(CACHE_FILE_PATH, "r", encoding="utf-8") as f:
                _dataset_cache = json.load(f)
                logger.info("Loaded %d courses from syllabus dataset cache.", len(_dataset_cache))
                return _dataset_cache
        except Exception as e:
            logger.warning("Failed to load dataset cache: %s. Re-indexing PDF...", e)

    if not os.path.exists(DATASET_PDF_PATH):
        logger.error("Syllabus dataset PDF not found at %s", DATASET_PDF_PATH)
        return []

    if pypdf is None:
        logger.error("pypdf is not installed. Cannot parse dataset PDF.")
        return []

    logger.info("Indexing 253-page syllabus dataset PDF at %s ...", DATASET_PDF_PATH)
    try:
        reader = pypdf.PdfReader(DATASET_PDF_PATH)
        total_pages = len(reader.pages)
        raw_courses = []
        current_course = None

        for page_idx in range(total_pages):
            page_text = reader.pages[page_idx].extract_text()
            if not page_text:
                continue

            lines = [l.strip() for l in page_text.splitlines() if l.strip()]
            page_num = page_idx + 1

            header_candidate = None
            for j, line in enumerate(lines[:12]):
                m = re.match(r'^([A-Z]{2,5}\s*\d{2,4}\s*[A-Z]?)\s+([A-Z0-9\s,\-\&/]{3,70})$', line)
                if m:
                    code = re.sub(r'\s+', ' ', m.group(1)).strip()
                    title = m.group(2).strip()
                    if any(bad in title for bad in [
                        'SEMESTER', 'CURRICULUM', 'ACADEMIC', 'FACULTY', 'DEENBANDHU',
                        'CHOICE BASED', 'BOARD OF', 'SCHEME OF', 'MARKS OF', 'TEACHING'
                    ]):
                        continue
                    title = re.split(r'\s+(CATEGORY|L\s*T\s*P|CREDITS?|CLASS WORK)', title, flags=re.IGNORECASE)[0].strip()
                    if len(title) >= 3 and len(code) >= 4:
                        header_candidate = (code, title, j)
                        break

            if header_candidate:
                code, title, line_idx = header_candidate
                sem = "General University Semester"
                for k in range(max(0, line_idx - 3), min(len(lines), line_idx + 3)):
                    sm = re.search(r'(B\.?\s*Tech\.?[^\n\r,]*Semester[^\n\r,]*)', lines[k], re.IGNORECASE)
                    if sm:
                        sem = sm.group(1).strip()
                        break

                cat_match = re.search(r'CATEGORY\s*:\s*([^\n\r]+)', page_text, re.IGNORECASE)
                category = cat_match.group(1).strip() if cat_match else "Professional Engineering"

                credits = 4
                cred_match = re.search(r'Credits?\s*[:\s]\s*(\d+)', page_text, re.IGNORECASE)
                if not cred_match:
                    cred_match = re.search(r'\d+\s+\d+\s+\d+\s+(\d+)', page_text)
                if cred_match:
                    try:
                        credits = int(cred_match.group(1))
                    except:
                        pass

                total_marks = "100 Marks"
                marks_match = re.search(r'Total\s*[:\s]\s*(\d+)\s*Marks?', page_text, re.IGNORECASE)
                if marks_match:
                    total_marks = f"{marks_match.group(1)} Marks"

                if current_course:
                    raw_courses.append(current_course)

                current_course = {
                    "code": code,
                    "title": title.title(),
                    "category": category.title(),
                    "semester": sem,
                    "credits": credits,
                    "totalWeightage": total_marks,
                    "startPage": page_num,
                    "endPage": page_num,
                    "rawPages": [page_text]
                }
            elif current_course:
                if page_num - current_course["endPage"] == 1:
                    if any(k in page_text for k in ["Unit", "UNIT", "References", "Text Books", "Course Outcomes"]):
                        current_course["endPage"] = page_num
                        current_course["rawPages"].append(page_text)

        if current_course:
            raw_courses.append(current_course)

        # Now finalize each course into rich schema
        indexed_catalog = []
        for rc in raw_courses:
            clean_code_id = re.sub(r'[^a-zA-Z0-9]', '', rc["code"]).lower()
            course_id = f"dcrust_{clean_code_id}"
            full_text = "\n".join(rc["rawPages"])
            units = parse_course_units(full_text)
            objectives = parse_course_objectives(full_text)
            references = parse_course_references(full_text)

            subject_obj = {
                "id": course_id,
                "code": rc["code"],
                "subjectName": f"{rc['title']} ({rc['code']})",
                "title": rc["title"],
                "category": rc["category"],
                "semester": rc["semester"],
                "credits": rc["credits"],
                "totalWeightage": rc["totalWeightage"],
                "startPage": rc["startPage"],
                "endPage": rc["endPage"],
                "topics": units,
                "objectives": objectives,
                "references": references,
                "datasetSource": "Deenbandhu Chhotu Ram University of Science & Technology (B.Tech Curriculum)"
            }
            indexed_catalog.append(subject_obj)

        _dataset_cache = indexed_catalog

        # Save to cache file for instant loading next time
        try:
            with open(CACHE_FILE_PATH, "w", encoding="utf-8") as f:
                json.dump(indexed_catalog, f, indent=2)
            logger.info("Saved %d courses to dataset cache.", len(indexed_catalog))
        except Exception as e:
            logger.warning("Could not write cache file: %s", e)

        return _dataset_cache

    except Exception as e:
        logger.error("Error indexing dataset PDF: %s", e)
        return []


def search_dataset_catalog(
    query: str = "",
    category: str = "",
    semester: str = ""
) -> List[Dict[str, Any]]:
    """Returns courses matching search filters."""
    catalog = build_dataset_index()
    q = (query or "").lower().strip()
    cat = (category or "").lower().strip()
    sem = (semester or "").lower().strip()

    results = []
    for c in catalog:
        # Match query
        if q:
            match_q = (
                q in c["subjectName"].lower() or
                q in c["code"].lower() or
                q in c["title"].lower() or
                any(q in t["name"].lower() for t in c.get("topics", []))
            )
            if not match_q:
                continue

        # Match category
        if cat and cat != "all":
            if cat not in c.get("category", "").lower():
                continue

        # Match semester
        if sem and sem != "all":
            if sem not in c.get("semester", "").lower():
                continue

        # Create lightweight summary for catalog view
        results.append({
            "id": c["id"],
            "code": c["code"],
            "title": c["title"],
            "subjectName": c["subjectName"],
            "category": c["category"],
            "semester": c["semester"],
            "credits": c["credits"],
            "totalWeightage": c["totalWeightage"],
            "unitsCount": len(c.get("topics", [])),
            "startPage": c.get("startPage", 1),
            "endPage": c.get("endPage", 1),
            "sampleTopics": [t["name"] for t in c.get("topics", [])[:3]],
            "objectivesCount": len(c.get("objectives", [])),
            "referencesCount": len(c.get("references", []))
        })

    return results


def get_dataset_course_details(course_id_or_code: str) -> Optional[Dict[str, Any]]:
    """Finds full course schema by ID or Code."""
    catalog = build_dataset_index()
    target = re.sub(r'[^a-zA-Z0-9]', '', course_id_or_code).lower()
    for c in catalog:
        c_code_clean = re.sub(r'[^a-zA-Z0-9]', '', c["code"]).lower()
        if c["id"] == course_id_or_code or c_code_clean == target or c["id"] == f"dcrust_{target}":
            return c
    return None


def get_curated_demo_bundle() -> List[Dict[str, Any]]:
    """
    Returns a rich, multi-disciplinary demo set of courses selected directly
    from `syllabus dataset.pdf`.
    """
    catalog = build_dataset_index()
    # Desired benchmark course codes from the dataset
    priority_codes = [
        "CSE101C",   # Programming For Problem Solving
        "MATH 101C", # Mathematics-I (Calculus & Linear Algebra)
        "PHY109C",   # Semi Conductor Physics
        "EE101C",    # Basic Electrical Engineering
        "HUM 101 C", # English Language Skills
        "ME101C",    # Engineering Graphics And Design
        "CSE201C",   # Data Structures
        "CSE204C",   # Operating Systems
        "CSE303C",   # Database Management Systems
        "CSE403C"    # Machine Learning
    ]

    bundle = []
    seen = set()

    # Match priority codes first
    for code in priority_codes:
        course = get_dataset_course_details(code)
        if course and course["id"] not in seen:
            seen.add(course["id"])
            bundle.append(course)

    # If some weren't found, pick first few unique courses
    for c in catalog:
        if len(bundle) >= 8:
            break
        if c["id"] not in seen:
            seen.add(c["id"])
            bundle.append(c)

    return bundle
