# backend/database.py
"""
Database connection and reactive in-memory multi-subject datastore for StudySync AI.
Supports MongoDB (via pymongo) with auto-detection and fallback to memory/json cache.
Provides full data sets for 5 core university disciplines plus dynamic generation for any custom syllabus.
"""

import os
import logging
from pymongo import MongoClient
from pymongo.errors import ConnectionFailure, ServerSelectionTimeoutError
from mock_data import (
    STUDENT_PROFILE,
    STUDENT_PROFILES,
    DEFAULT_SYLLABUS,
    OS_SYLLABUS,
    CN_SYLLABUS,
    ML_SYLLABUS,
    DSA_SYLLABUS,
    LEARNING_DNA,
    RESOURCES,
    QUIZ_BANK,
    CASE_STUDY_DATA,
    ANALYTICS_DATA
)
from services.gemini_service import generate_dynamic_roadmap, generate_ai_quiz
try:
    from services.dataset_service import get_curated_demo_bundle
except Exception as e:
    get_curated_demo_bundle = lambda: []

logger = logging.getLogger("studysync.db")

MONGODB_URI = os.getenv("MONGODB_URI", "mongodb://localhost:27017")
DB_NAME = os.getenv("DB_NAME", "studysync_ai")

mongo_client = None
mongo_db = None
is_mongodb_connected = False

try:
    mongo_client = MongoClient(MONGODB_URI, serverSelectionTimeoutMS=1500)
    mongo_client.admin.command('ping')
    mongo_db = mongo_client[DB_NAME]
    is_mongodb_connected = True
    logger.info("Successfully connected to MongoDB at %s", MONGODB_URI)
except Exception as e:
    logger.warning("MongoDB not active locally: %s. Using high-performance Memory/Cache Store.", e)
    is_mongodb_connected = False


class MemoryStore:
    """In-memory reactive repository compatible with MongoDB schemas."""
    def __init__(self):
        self.students = {k: dict(v) for k, v in STUDENT_PROFILES.items()}
        self.active_student_id = "std_rahul_001"
        
        # Register core disciplines
        self.syllabi = {
            DEFAULT_SYLLABUS["id"]: dict(DEFAULT_SYLLABUS),
            OS_SYLLABUS["id"]: dict(OS_SYLLABUS),
            CN_SYLLABUS["id"]: dict(CN_SYLLABUS),
            ML_SYLLABUS["id"]: dict(ML_SYLLABUS),
            DSA_SYLLABUS["id"]: dict(DSA_SYLLABUS)
        }

        # Seed rich university courses from syllabus dataset.pdf
        try:
            dataset_courses = get_curated_demo_bundle()
            for c in dataset_courses:
                self.syllabi[c["id"]] = dict(c)
        except Exception as err:
            logger.warning("Failed to auto-seed dataset courses: %s", err)

        self.active_syllabus_id = "dcrust_cse101c" if "dcrust_cse101c" in self.syllabi else OS_SYLLABUS["id"]
        
        self.learning_dna = {LEARNING_DNA["studentId"]: dict(LEARNING_DNA)}
        
        # Generate initial roadmaps for all subjects
        self.roadmaps = {}
        for s_id, syl in self.syllabi.items():
            self.roadmaps[s_id] = generate_dynamic_roadmap(syl["subjectName"], syl.get("topics", []))

        self.resources = list(RESOURCES)
        self.quiz_bank = dict(QUIZ_BANK)
        self.case_study = dict(CASE_STUDY_DATA)
        self.analytics = dict(ANALYTICS_DATA)

    def get_active_student(self):
        return self.students.get(self.active_student_id, list(self.students.values())[0])

    def get_all_students(self):
        return list(self.students.values())

    def set_active_student(self, student_id: str):
        if student_id in self.students:
            self.active_student_id = student_id
            return self.students[student_id]
        return None

    def create_student(self, student_data: dict):
        s_id = student_data.get("id") or f"std_{abs(hash(student_data.get('name', '') + str(len(self.students)))) % 10000}"
        student_data["id"] = s_id
        if "readinessScore" not in student_data:
            student_data["readinessScore"] = 72
        if "expectedMarks" not in student_data:
            student_data["expectedMarks"] = 68
        if "totalMarks" not in student_data:
            student_data["totalMarks"] = 100
        if "passProbability" not in student_data:
            student_data["passProbability"] = 85
        if "confidenceLevel" not in student_data:
            student_data["confidenceLevel"] = "Moderate"
        if "upcomingTasks" not in student_data:
            student_data["upcomingTasks"] = [
                {"id": f"t-new-1", "title": "Take Diagnostic Assessment Quiz", "due": "Today, 8:00 PM", "type": "Quiz", "urgent": True},
                {"id": f"t-new-2", "title": "Review Active Subject Milestones", "due": "Tomorrow, 10:00 AM", "type": "Review", "urgent": False}
            ]
        self.students[s_id] = student_data
        self.active_student_id = s_id
        return student_data

    def delete_syllabus(self, syl_id: str):
        if syl_id in self.syllabi:
            del self.syllabi[syl_id]
            if syl_id in self.roadmaps:
                del self.roadmaps[syl_id]
            if self.active_syllabus_id == syl_id and self.syllabi:
                self.active_syllabus_id = list(self.syllabi.keys())[0]
            return True
        return False

    def get_active_syllabus(self):
        return self.syllabi.get(self.active_syllabus_id, list(self.syllabi.values())[0])

    def set_active_syllabus(self, syl_id: str):
        if syl_id in self.syllabi:
            self.active_syllabus_id = syl_id
            active_syl = self.syllabi[syl_id]
            
            # Ensure roadmap exists for this syllabus
            if syl_id not in self.roadmaps:
                self.roadmaps[syl_id] = generate_dynamic_roadmap(
                    active_syl["subjectName"], active_syl.get("topics", [])
                )
            
            # Update student's target exam context to match active subject
            std = self.get_active_student()
            if std:
                std["targetExam"] = f"Final Examinations ({active_syl['subjectName']})"
                weak = [t["name"] for t in active_syl.get("topics", []) if t.get("status") == "weak"]
                strong = [t["name"] for t in active_syl.get("topics", []) if t.get("status") == "mastered"]
                std["weakTopics"] = weak if weak else [active_syl["topics"][0]["name"]]
                std["strongTopics"] = strong if strong else ["Foundations"]
                
                # Dynamic upcoming tasks
                std["upcomingTasks"] = [
                    {
                        "id": f"task-dyn-1",
                        "title": f"Revise Critical Concepts in {std['weakTopics'][0] if std['weakTopics'] else 'Core Module'}",
                        "due": "Today, 6:00 PM",
                        "type": "Review",
                        "urgent": True
                    },
                    {
                        "id": f"task-dyn-2",
                        "title": f"Complete 5-Question Diagnostic Assessment Quiz",
                        "due": "Today, 9:00 PM",
                        "type": "Quiz",
                        "urgent": False
                    },
                    {
                        "id": f"task-dyn-3",
                        "title": f"Practice High-Weightage Problem Decomposition Set",
                        "due": "Tomorrow, 11:00 AM",
                        "type": "Practice",
                        "urgent": False
                    }
                ]
            
            return active_syl
        return None

    def get_all_syllabi(self):
        return list(self.syllabi.values())

    def get_active_roadmap(self):
        if self.active_syllabus_id in self.roadmaps:
            return self.roadmaps[self.active_syllabus_id]
        active_syl = self.get_active_syllabus()
        roadmap = generate_dynamic_roadmap(active_syl["subjectName"], active_syl.get("topics", []))
        self.roadmaps[self.active_syllabus_id] = roadmap
        return roadmap

    def get_resources_for_active(self, topic_filter=None, type_filter=None):
        active_syl = self.get_active_syllabus()
        syl_name_lower = active_syl["subjectName"].lower()
        
        # 1. Look for direct subject matches
        matched = []
        for r in self.resources:
            r_subj = r.get("subject", "").lower()
            if r_subj and (r_subj in syl_name_lower or syl_name_lower in r_subj):
                matched.append(r)
            elif any(t["name"].lower() in r.get("topic", "").lower() for t in active_syl.get("topics", [])):
                matched.append(r)

        # 2. If custom syllabus has no specific pre-stored resources, dynamically generate rich ones!
        if len(matched) < 3:
            for idx, t in enumerate(active_syl.get("topics", [])):
                t_name = t.get("name", "Module")
                encoded_search = t_name.replace(" ", "+")
                matched.append({
                    "id": f"res-dyn-{idx}-1",
                    "subject": active_syl["subjectName"],
                    "title": f"{t_name} Masterclass & Conceptual Drill",
                    "type": "Video",
                    "duration": f"{35 + (idx * 5)} mins",
                    "author": "University OpenCourseWare",
                    "topic": t_name,
                    "difficulty": "Intermediate",
                    "rating": 4.9,
                    "link": f"https://www.youtube.com/results?search_query={encoded_search}+{active_syl['subjectName'].replace(' ', '+')}",
                    "description": f"Comprehensive lecture exploring theoretical foundations, core theorems, and practical exam problems for {t_name}."
                })
                matched.append({
                    "id": f"res-dyn-{idx}-2",
                    "subject": active_syl["subjectName"],
                    "title": f"{t_name} Revision Handbook & Formula Sheet",
                    "type": "PDF Cheat Sheet",
                    "pages": f"{8 + idx} Pages PDF",
                    "author": "StudySync Academic Team",
                    "topic": t_name,
                    "difficulty": "Hard" if t.get("status") == "weak" else "Medium",
                    "rating": 4.8,
                    "link": f"https://www.google.com/search?q={encoded_search}+cheat+sheet+handbook+pdf",
                    "description": f"Curated key formulas, proof summaries, and rapid revision notes for {t_name}."
                })

        # Apply filters
        items = matched
        if topic_filter and topic_filter.lower() != "all":
            items = [r for r in items if topic_filter.lower() in r.get("topic", "").lower()]
        if type_filter and type_filter.lower() != "all":
            items = [r for r in items if type_filter.lower() == r.get("type", "").lower()]

        return items

    def get_analytics_for_active(self):
        active_syl = self.get_active_syllabus()
        
        # Build dynamic topic performance from active topics
        topic_perf = []
        for t in active_syl.get("topics", []):
            score = t.get("masteryScore")
            if score is None:
                score = 42 if t.get("status") == "weak" else (90 if t.get("status") == "mastered" else 70)
            topic_perf.append({
                "topic": t.get("name", "Module")[:22],
                "score": score,
                "classAvg": max(45, score - 12)
            })

        analytics_copy = dict(self.analytics)
        analytics_copy["topicPerformance"] = topic_perf
        analytics_copy["activeSubject"] = active_syl["subjectName"]
        return analytics_copy

store = MemoryStore()

def get_db_status():
    return {
        "status": "connected" if is_mongodb_connected else "in-memory-fallback",
        "driver": "MongoDB PyMongo" if is_mongodb_connected else "In-Memory Datastore",
        "database": DB_NAME
    }
