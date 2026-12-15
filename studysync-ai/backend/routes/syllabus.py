# backend/routes/syllabus.py
import io
import re
import uuid
from fastapi import APIRouter, UploadFile, File, Form, HTTPException
from typing import Optional
from account_store import accounts
from database import store
from services.gemini_service import (
    extract_syllabus_with_ai,
    generate_dynamic_roadmap,
    generate_ai_quiz
)

try:
    import pypdf
except ImportError:
    pypdf = None

from services.dataset_service import (
    search_dataset_catalog,
    get_dataset_course_details,
    get_curated_demo_bundle
)

router = APIRouter(prefix="/api/syllabus", tags=["Syllabus"])

@router.get("/")
def get_current_syllabus():
    return store.get_active_syllabus()

@router.get("/list")
def list_all_syllabi():
    return {
        "activeId": store.active_syllabus_id,
        "syllabi": store.get_all_syllabi()
    }

@router.get("/dataset/catalog")
def get_dataset_catalog(
    q: Optional[str] = None,
    category: Optional[str] = None,
    semester: Optional[str] = None
):
    """Searches and browses 90+ subjects indexed from syllabus dataset.pdf."""
    results = search_dataset_catalog(query=q or "", category=category or "", semester=semester or "")
    return {
        "dataset": "Deenbandhu Chhotu Ram University of Science & Technology (DCRUST) - 253 Page Syllabus Dataset",
        "total": len(results),
        "courses": results
    }

@router.get("/dataset/course/{course_id}")
def get_dataset_course(course_id: str):
    """Fetches full syllabus details of a specific course from syllabus dataset.pdf."""
    course = get_dataset_course_details(course_id)
    if not course:
        raise HTTPException(status_code=404, detail="Course not found in syllabus dataset")
    return course

@router.post("/dataset/import/{course_id}")
def import_course_from_dataset(course_id: str):
    """Imports a course from the dataset PDF into active curricula and updates GPS roadmap."""
    course = get_dataset_course_details(course_id)
    if not course:
        raise HTTPException(status_code=404, detail="Course not found in syllabus dataset")

    syl_id = course["id"]
    store.syllabi[syl_id] = course
    store.set_active_syllabus(syl_id)

    # Dynamic roadmap
    roadmap = generate_dynamic_roadmap(course["subjectName"], course.get("topics", []))
    store.roadmaps[syl_id] = roadmap

    return {
        "message": f"Successfully imported '{course['subjectName']}' from syllabus dataset into your Academic GPS!",
        "syllabus": course,
        "activeId": syl_id
    }

@router.post("/dataset/load-demo")
def load_dataset_demo_suite():
    """Loads a premier multi-subject suite directly from syllabus dataset.pdf into active subjects."""
    demo_courses = get_curated_demo_bundle()
    imported_ids = []
    for c in demo_courses:
        c_id = c["id"]
        store.syllabi[c_id] = c
        imported_ids.append(c_id)
        if c_id not in store.roadmaps:
            store.roadmaps[c_id] = generate_dynamic_roadmap(c["subjectName"], c.get("topics", []))

    # Set the first demo course (e.g. Programming for Problem Solving) as active
    if imported_ids:
        store.set_active_syllabus(imported_ids[0])
    return {
        "message": f"Loaded {len(imported_ids)} university courses from syllabus dataset.pdf into your Academic GPS!",
        "activeId": store.active_syllabus_id,
        "activeSyllabus": store.get_active_syllabus(),
        "totalSyllabi": len(store.syllabi),
        "importedCourses": [c["subjectName"] for c in demo_courses]
    }

@router.post("/select/{syl_id}")
def select_active_syllabus(syl_id: str):
    syl = store.set_active_syllabus(syl_id)
    if not syl:
        raise HTTPException(status_code=404, detail="Syllabus not found")
    student = store.get_active_student()
    if student:
        store.recalculate_student_metrics(student["id"])

    return {
        "message": "Active syllabus switched and aligned",
        "syllabus": syl,
        "activeStudent": student
    }

@router.delete("/delete/{syl_id}")
def delete_syllabus_item(syl_id: str):
    student = store.get_active_student()
    success = store.delete_syllabus(syl_id)
    if not success:
        raise HTTPException(status_code=404, detail="Syllabus not found or cannot delete default")
    if student:
        accounts.delete_syllabus(student["id"], syl_id)
    return {"message": "Syllabus deleted successfully", "activeId": store.active_syllabus_id}

from pydantic import BaseModel
class CustomSyllabusTopic(BaseModel):
    name: str
    status: Optional[str] = "weak"
    weightage: Optional[str] = "20%"
    subtopics: Optional[list] = []

class CustomSyllabusRequest(BaseModel):
    subjectName: str
    code: Optional[str] = None
    semester: Optional[str] = "5th Semester"
    credits: Optional[int] = 4
    totalWeightage: Optional[str] = "100 Marks"
    topics: list[CustomSyllabusTopic]

@router.post("/custom")
def add_custom_structured_syllabus(req: CustomSyllabusRequest):
    student = store.get_active_student()
    if not student:
        raise HTTPException(status_code=401, detail="Sign in to save a custom syllabus")

    syl_id = f"syl_{uuid.uuid4().hex}"
    topics_list = [t.dict() for t in req.topics]
    new_syl = {
        "id": syl_id,
        "subjectName": req.subjectName,
        "code": req.code or f"SUB-{abs(hash(req.subjectName)) % 900 + 100}",
        "semester": req.semester or "5th Semester",
        "credits": req.credits or 4,
        "totalWeightage": req.totalWeightage or "100 Marks",
        "topics": topics_list,
        "ownerId": student["id"]
    }
    accounts.save_syllabus(student["id"], new_syl)
    store.syllabi[syl_id] = new_syl
    store.active_syllabus_id = syl_id
    dynamic_roadmap = generate_dynamic_roadmap(req.subjectName, topics_list)
    store.roadmaps[syl_id] = dynamic_roadmap
    return {"message": "Custom syllabus configured and set as active GPS", "syllabus": new_syl, "activeId": syl_id}


@router.post("/extract")
async def extract_syllabus(
    file: Optional[UploadFile] = File(None),
    rawText: Optional[str] = Form(None),
    subjectName: Optional[str] = Form(None)
):
    student = store.get_active_student()
    if not student:
        raise HTTPException(status_code=401, detail="Sign in to save an uploaded syllabus")

    content = ""
    detected_name = subjectName or ""

    # 1. Process uploaded file if provided
    if file:
        file_bytes = await file.read()
        filename_lower = file.filename.lower() if file.filename else ""
        
        # If user did not provide a specific subject name, derive from filename
        if not detected_name or detected_name.strip() == "":
            clean_fname = re.sub(r'[\-_]', ' ', file.filename.rsplit('.', 1)[0])
            clean_fname = re.sub(r'(?i)syllabus|curriculum|outline', '', clean_fname).strip()
            if len(clean_fname) > 2:
                detected_name = clean_fname.title()
            else:
                detected_name = "Uploaded Curriculum"

        if filename_lower.endswith(".pdf") and pypdf is not None:
            try:
                reader = pypdf.PdfReader(io.BytesIO(file_bytes))
                pages_text = []
                for p in reader.pages:
                    txt = p.extract_text()
                    if txt:
                        pages_text.append(txt)
                content = "\n".join(pages_text)
            except Exception as e:
                content = f"PDF read error: {e}"
        else:
            try:
                content = file_bytes.decode("utf-8", errors="ignore")
            except Exception:
                content = f"Uploaded file: {file.filename}"

    # 2. Or use rawText if provided
    if rawText and rawText.strip():
        if content:
            content = f"{content}\n\n{rawText}"
        else:
            content = rawText

    if not detected_name or detected_name.strip() == "":
        detected_name = "Custom University Course"

    # 3. Extract topics with AI / Smart NLP parser
    extracted = extract_syllabus_with_ai(content, detected_name)
    final_subject_name = extracted.get("subjectName") or detected_name
    topics = extracted.get("topics", [])

    syl_id = f"syl_{uuid.uuid4().hex}"
    new_syl = {
        "id": syl_id,
        "subjectName": final_subject_name,
        "code": f"SUB-{abs(hash(final_subject_name)) % 900 + 100}",
        "semester": "Active Term",
        "credits": 4,
        "totalWeightage": "100 Marks",
        "topics": topics,
        "ownerId": student["id"]
    }

    # Store new syllabus & set as active
    accounts.save_syllabus(student["id"], new_syl)
    store.syllabi[syl_id] = new_syl
    store.active_syllabus_id = syl_id

    # Dynamically generate and store roadmap for this syllabus
    dynamic_roadmap = generate_dynamic_roadmap(final_subject_name, topics)
    store.roadmaps[syl_id] = dynamic_roadmap

    return {
        "message": "Syllabus extracted successfully and set as active GPS curriculum",
        "syllabus": new_syl,
        "activeId": syl_id
    }

@router.get("/dataset/course/{course_id}/quiz")
def get_course_quiz(course_id: str, count: int = 5):
    """
    Returns an AI‑generated quiz for the specified course.
    """
    course = get_dataset_course_details(course_id)
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
    course_topics = course.get("topics", [])
    if not course_topics:
        raise HTTPException(status_code=404, detail="This course has no chapters available for quizzes")
    # Gather existing quizzes from the store or generate on‑fly
    quiz = []
    for t in course.get("topics", []):
        t_name = t.get("name")
        if t_name and t_name in store.quiz_bank:
            quiz.append(store.quiz_bank[t_name])
        if len(quiz) >= count:
            break
    # If not enough quizzes, generate new ones dynamically
    while len(quiz) < count:
        import random
        unit = random.choice(course_topics)
        try:
            related_concepts = [
                concept
                for other_unit in course_topics
                if other_unit.get("name") != unit.get("name")
                for concept in [
                    other_unit.get("name", ""),
                    *other_unit.get("subtopics", []),
                ]
            ]
            q = generate_ai_quiz(
                unit["name"],
                "Medium",
                5,
                subject=unit.get("subject") or course["subjectName"],
                subtopics=unit.get("subtopics", []),
                related_concepts=related_concepts,
                exam_name=course["subjectName"],
            )
        except RuntimeError as exc:
            raise HTTPException(status_code=503, detail=str(exc)) from exc
        quiz.append(q)
    return {"courseId": course_id, "quiz": quiz[:count]}
