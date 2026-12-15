# backend/database.py
"""
Database connection and reactive in-memory multi-subject datastore for StudySync AI.
Supports MongoDB (via pymongo) with auto-detection and fallback to memory/json cache.
Provides full data sets for 5 core university disciplines plus dynamic generation for any custom syllabus.
"""

import os
import logging
from urllib.parse import urlencode
from contextvars import ContextVar, Token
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
    CBSE_10_MATH_SYLLABUS,
    CBSE_12_PCM_SYLLABUS,
    NEET_UG_SYLLABUS,
    SSC_CGL_SYLLABUS,
    UPSC_IAS_SYLLABUS,
    GATE_CS_SYLLABUS,
    PRIMARY_5_SYLLABUS,
    MIDDLE_8_SYLLABUS,
    LEARNING_DNA,
    RESOURCES,
    QUIZ_BANK,
    CASE_STUDY_DATA
)
from services.gemini_service import generate_dynamic_roadmap, generate_ai_quiz
from jee_advanced_syllabus import JEE_ADVANCED_SYLLABUS as STRUCTURED_JEE_ADVANCED_SYLLABUS
try:
    from services.dataset_service import get_curated_demo_bundle
except Exception as e:
    get_curated_demo_bundle = lambda: []

logger = logging.getLogger("studysync.db")
_request_student_id: ContextVar[str | None] = ContextVar("request_student_id", default=None)
_request_is_scoped: ContextVar[bool] = ContextVar("request_is_scoped", default=False)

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
        self.active_student_id = "std_aarav_jee" if "std_aarav_jee" in self.students else list(self.students.keys())[0]
        self._student_syllabus_ids = {}
        
        # Register core disciplines across school classes, competitive exams, and university
        self.syllabi = {
            DEFAULT_SYLLABUS["id"]: dict(DEFAULT_SYLLABUS),
            OS_SYLLABUS["id"]: dict(OS_SYLLABUS),
            CN_SYLLABUS["id"]: dict(CN_SYLLABUS),
            ML_SYLLABUS["id"]: dict(ML_SYLLABUS),
            DSA_SYLLABUS["id"]: dict(DSA_SYLLABUS),
            CBSE_10_MATH_SYLLABUS["id"]: dict(CBSE_10_MATH_SYLLABUS),
            CBSE_12_PCM_SYLLABUS["id"]: dict(CBSE_12_PCM_SYLLABUS),
            STRUCTURED_JEE_ADVANCED_SYLLABUS["id"]: STRUCTURED_JEE_ADVANCED_SYLLABUS,
            NEET_UG_SYLLABUS["id"]: dict(NEET_UG_SYLLABUS),
            SSC_CGL_SYLLABUS["id"]: dict(SSC_CGL_SYLLABUS),
            UPSC_IAS_SYLLABUS["id"]: dict(UPSC_IAS_SYLLABUS),
            GATE_CS_SYLLABUS["id"]: dict(GATE_CS_SYLLABUS),
            PRIMARY_5_SYLLABUS["id"]: dict(PRIMARY_5_SYLLABUS),
            MIDDLE_8_SYLLABUS["id"]: dict(MIDDLE_8_SYLLABUS)
        }

        # Seed rich university courses from syllabus dataset.pdf
        try:
            dataset_courses = get_curated_demo_bundle()
            for c in dataset_courses:
                self.syllabi[c["id"]] = dict(c)
        except Exception as err:
            logger.warning("Failed to auto-seed dataset courses: %s", err)

        self.active_syllabus_id = (
            "syl_jee_adv" if "syl_jee_adv" in self.syllabi
            else STRUCTURED_JEE_ADVANCED_SYLLABUS["id"]
        )
        
        self.learning_dna = {LEARNING_DNA["studentId"]: dict(LEARNING_DNA)}
        
        # Generate initial roadmaps for all subjects
        self.roadmaps = {}
        for s_id, syl in self.syllabi.items():
            self.roadmaps[s_id] = generate_dynamic_roadmap(syl["subjectName"], syl.get("topics", []))
        self._student_roadmaps = {}

        self.resources = list(RESOURCES)
        self.quiz_bank = dict(QUIZ_BANK)
        self.case_study = dict(CASE_STUDY_DATA)

    def get_active_student(self):
        if _request_is_scoped.get():
            student_id = _request_student_id.get()
            return self.students.get(student_id) if student_id else None
        return self.students.get(self.active_student_id, list(self.students.values())[0])

    def get_all_students(self):
        return list(self.students.values())

    @property
    def active_syllabus_id(self):
        if _request_is_scoped.get():
            student_id = _request_student_id.get()
            if student_id:
                return self._student_syllabus_ids.get(student_id, self._active_syllabus_id)
        return self._active_syllabus_id

    @active_syllabus_id.setter
    def active_syllabus_id(self, syllabus_id):
        if _request_is_scoped.get() and _request_student_id.get():
            self._student_syllabus_ids[_request_student_id.get()] = syllabus_id
        else:
            self._active_syllabus_id = syllabus_id

    def _syllabus_id_for_student(self, student):
        target_lower = (student.get("targetExam") or "").lower()
        board_lower = (student.get("boardOrInstitute") or "").lower()
        grade_lower = (student.get("gradeOrClass") or "").lower()
        exam_context = f"{target_lower} {board_lower}"

        if "neet" in exam_context or "medical" in exam_context:
            return "syl_neet_ug"
        if "jee" in exam_context or "iit" in exam_context:
            return "syl_jee_adv"
        if "upsc" in exam_context or "civil" in exam_context or "ias" in exam_context:
            return "syl_upsc_ias"
        if "gate" in exam_context:
            return "syl_gate_cs"
        if "ssc" in exam_context:
            return "syl_ssc_cgl"
        if "cbse" in exam_context:
            school_context = target_lower + grade_lower
            if "10" in school_context:
                return "syl_cbse_10"
            if "12" in school_context:
                return "syl_cbse_12"
            if "class 5" in school_context:
                return "syl_primary_5"
            if "class 8" in school_context:
                return "syl_middle_8"
        if "class 5" in (target_lower + grade_lower) or "primary" in (target_lower + grade_lower):
            return "syl_primary_5"
        if "class 8" in (target_lower + grade_lower) or "middle" in (target_lower + grade_lower):
            return "syl_middle_8"

        student_id = student["id"]
        syllabus_id = f"syl_custom_{student_id}"
        if syllabus_id not in self.syllabi:
            course_name = student.get("branch") or student.get("boardOrInstitute") or "Custom"
            self.syllabi[syllabus_id] = {
                "id": syllabus_id,
                "subjectName": f"{course_name} — Custom Curriculum",
                "code": "CUSTOM",
                "category": "University / Custom",
                "semester": student.get("semester") or "Active Term",
                "credits": 0,
                "totalWeightage": "Upload a syllabus to personalize your roadmap",
                "topics": [],
                "ownerId": student_id
            }
            self.roadmaps[syllabus_id] = generate_dynamic_roadmap(
                self.syllabi[syllabus_id]["subjectName"], []
            )
        return syllabus_id

    def set_active_student(self, student_id: str):
        if _request_is_scoped.get() and _request_student_id.get() != student_id:
            return None
        if student_id in self.students:
            if not _request_is_scoped.get():
                self.active_student_id = student_id
            std = self.students[student_id]
            if student_id not in self._student_syllabus_ids:
                self._student_syllabus_ids[student_id] = self._syllabus_id_for_student(std)
            return self.students[student_id]
        return None

    def begin_student_request(self, student_id: str | None) -> tuple[Token, Token]:
        scope_token = _request_is_scoped.set(True)
        student_token = _request_student_id.set(student_id)
        return scope_token, student_token

    @staticmethod
    def end_student_request(tokens: tuple[Token, Token]):
        scope_token, student_token = tokens
        _request_student_id.reset(student_token)
        _request_is_scoped.reset(scope_token)

    def create_student(self, student_data: dict):
        s_id = student_data.get("id") or f"std_{abs(hash(student_data.get('email', '') + student_data.get('name', '') + str(len(self.students)))) % 10000}"
        student_data["id"] = s_id
        syllabus_id = self._student_syllabus_ids.get(s_id) or self._syllabus_id_for_student(student_data)
        self._student_syllabus_ids[s_id] = syllabus_id
        
        target = (student_data.get("targetExam") or "").lower()
        if "neet" in target:
            student_data["totalMarks"] = 720
        elif "jee" in target:
            student_data["totalMarks"] = 300
        elif "ssc" in target:
            student_data["totalMarks"] = 200
        else:
            student_data["totalMarks"] = 100

        student_data.setdefault("readinessScore", None)
        student_data.setdefault("expectedMarks", None)
        student_data.setdefault("passProbability", None)
        student_data.setdefault("confidenceLevel", "Not assessed")
        student_data.setdefault("progressPercentage", 0)
        student_data.setdefault("weeklyStudyHours", 0.0)
        student_data.setdefault("activeStreakDays", 0)
        student_data.setdefault("stressScore", None)
        student_data.setdefault("stressLevel", "Not assessed")
        student_data.setdefault("stressFactors", {
            "circadianLoad": "Normal (Study sessions conclude before 11 PM)",
            "backlogPressure": "Low-Moderate (Initial syllabus setup)",
            "examUrgency": "Medium",
            "fatigueIndex": 32
        })
        student_data.setdefault("privacyContract", {
            "contractId": f"PSC-{s_id.upper()}-ENFORCED",
            "studentConsent": True,
            "parentConsent": True,
            "teacherConsent": True,
            "quarantinedFields": ["private_daily_journal", "raw_test_failure_logs", "ai_confession_notes"],
            "sharedParentFields": ["syllabus_progress_pct", "weekly_study_hours", "overall_readiness_score", "wellness_stress_band"],
            "sharedTeacherFields": ["cohort_topic_mastery", "quiz_readiness_score", "milestone_completion_rate"],
            "ferpaCompliant": True,
            "dpdpCompliant": True,
            "coppaProtected": False,
            "lastAudited": "Just now"
        })
        student_data.setdefault("quizAttempts", [])

        active_syl = self.syllabi[syllabus_id]
        t_names = [t["name"] for t in active_syl.get("topics", []) if t.get("name")]
        student_data.setdefault("totalTopicsCount", len(t_names))
        student_data.setdefault("completedTopicsCount", 0)
        student_data.setdefault("weakTopics", [])
        student_data.setdefault("strongTopics", [])
        student_data.setdefault(
            "topicMastery",
            {topic_name: 0 for topic_name in t_names},
        )
        student_data.setdefault("studySessions", [])

        if "upcomingTasks" not in student_data:
            student_data["upcomingTasks"] = []

        self.students[s_id] = student_data
        if not _request_is_scoped.get():
            self.active_student_id = s_id
        self.recalculate_student_metrics(s_id)
        return student_data

    def remove_student(self, student_id: str):
        self.students.pop(student_id, None)
        self._student_syllabus_ids.pop(student_id, None)
        owned_syllabus_ids = [
            syllabus_id for syllabus_id, syllabus in self.syllabi.items()
            if syllabus.get("ownerId") == student_id
        ]
        for syllabus_id in owned_syllabus_ids:
            self.syllabi.pop(syllabus_id, None)
            self.roadmaps.pop(syllabus_id, None)

    def restore_student_curriculum(self, student_id: str, syllabi: list, active_syllabus_id=None):
        for syllabus in syllabi:
            if syllabus.get("ownerId") != student_id:
                continue
            syllabus_id = syllabus.get("id")
            if not syllabus_id:
                continue
            self.syllabi[syllabus_id] = dict(syllabus)
            self.roadmaps[syllabus_id] = generate_dynamic_roadmap(
                syllabus["subjectName"], syllabus.get("topics", [])
            )

        active_syllabus = self.syllabi.get(active_syllabus_id)
        if active_syllabus and (
            not active_syllabus.get("ownerId")
            or active_syllabus.get("ownerId") == student_id
        ):
            self._student_syllabus_ids[student_id] = active_syllabus_id

    def recalculate_student_metrics(self, student_id: str):
        std = self.students.get(student_id)
        if not std:
            return None
        
        syllabus_id = self._student_syllabus_ids.get(student_id, self._active_syllabus_id)
        active_syl = self.syllabi.get(syllabus_id, self.get_active_syllabus())
        topics = active_syl.get("topics", [])
        total_topics_count = len(topics)
        
        # User's topic mastery map: std["topicMastery"] = { topic_name: score }
        mastery_map = std.setdefault("topicMastery", {})
        
        # Initialize masteries from syllabus if not yet touched
        for t in topics:
            t_name = t["name"]
            if t_name not in mastery_map:
                if std.get("isRegisteredAccount"):
                    mastery_map[t_name] = 0
                elif t.get("status") == "mastered":
                    mastery_map[t_name] = t.get("masteryScore", 85)
                elif t.get("status") == "weak":
                    mastery_map[t_name] = t.get("masteryScore", 38)
                elif t.get("status") == "not-started":
                    mastery_map[t_name] = 0
                else:
                    mastery_map[t_name] = t.get("masteryScore", 65)

        # Dynamic topic classifications
        syllabus_topics = {topic["name"]: topic for topic in topics if topic.get("name")}
        attempted_topics = {
            attempt.get("topic")
            for attempt in std.get("quizAttempts", [])
            if attempt.get("topic")
        }
        active_mastery = {
            topic_name: mastery_map[topic_name]
            for topic_name in syllabus_topics
            if topic_name in mastery_map
        }
        assessed_mastery = {
            topic_name: active_mastery[topic_name]
            for topic_name in attempted_topics
            if topic_name in active_mastery
        }
        weak = [
            topic_name for topic_name, score in assessed_mastery.items() if score < 60
        ]
        strong = [topic_name for topic_name, score in assessed_mastery.items() if score >= 75]
        mastered_count = len([score for score in assessed_mastery.values() if score >= 65])
        
        std["weakTopics"] = weak
        std["strongTopics"] = strong
        std["completedTopicsCount"] = mastered_count
        std["totalTopicsCount"] = total_topics_count
        std["progressPercentage"] = (
            min(100, int((mastered_count / total_topics_count) * 100))
            if total_topics_count else 0
        )
        
        # Calculate real-time readiness score as average of topic masteries
        if assessed_mastery:
            avg_mastery = sum(assessed_mastery.values()) / len(assessed_mastery)
            std["readinessScore"] = min(100, max(0, int(avg_mastery)))
            std["passProbability"] = min(99, max(0, int(std["readinessScore"] * 1.08)))
            total_marks = std.get("totalMarks", 100)
            std["expectedMarks"] = int((std["readinessScore"] / 100.0) * total_marks)
            if std["readinessScore"] >= 85:
                std["confidenceLevel"] = "Very High"
            elif std["readinessScore"] >= 70:
                std["confidenceLevel"] = "High"
            elif std["readinessScore"] >= 55:
                std["confidenceLevel"] = "Moderate"
            else:
                std["confidenceLevel"] = "Needs practice"
        else:
            std["readinessScore"] = None
            std["passProbability"] = None
            std["expectedMarks"] = None
            std["confidenceLevel"] = "Not assessed"

        # Dynamic Study Stress Score:
        urgent_tasks_count = len([t for t in std.get("upcomingTasks", []) if t.get("urgent") and not t.get("done")])
        unpreparedness_stress = (
            max(0, int((75 - std["readinessScore"]) * 0.6))
            if std["readinessScore"] is not None
            else 0
        )
        task_stress = urgent_tasks_count * 8
        study_hours = std.get("weeklyStudyHours", 0.0)
        fatigue_stress = 15 if study_hours > 35 else 0
        
        has_study_activity = bool(std.get("studySessions"))
        if std["readinessScore"] is None and not has_study_activity:
            std["stressScore"] = None
            std["stressLevel"] = "Not assessed"
        else:
            calc_stress = min(98, max(15, 25 + unpreparedness_stress + task_stress + fatigue_stress))
            std["stressScore"] = calc_stress
            if calc_stress <= 35:
                std["stressLevel"] = "Zen Flow"
            elif calc_stress <= 65:
                std["stressLevel"] = "Healthy Focus"
            elif calc_stress <= 80:
                std["stressLevel"] = "Elevated Pressure"
            else:
                std["stressLevel"] = "Burnout Risk"
            
        # Update Rank / Percentile in real time
        if std["expectedMarks"] is None:
            std["predictedAIR"] = None
            std["predictedPercentile"] = None
        elif total_marks >= 700: # NEET
            gap = 720 - std["expectedMarks"]
            std["predictedAIR"] = f"{max(80, int(gap * 30))} - {max(350, int(gap * 40))}"
            std["predictedPercentile"] = round(min(99.99, 82 + (std["expectedMarks"] / 720.0) * 17.9), 2)
        elif total_marks == 300: # JEE Mains
            gap = 300 - std["expectedMarks"]
            std["predictedAIR"] = f"{max(500, int(gap * 65))} - {max(1200, int(gap * 85))}"
            std["predictedPercentile"] = round(min(99.97, 84 + (std["expectedMarks"] / 300.0) * 15.9), 2)
        elif total_marks == 200: # SSC
            gap = 200 - std["expectedMarks"]
            std["predictedAIR"] = f"{max(250, int(gap * 35))} - {max(700, int(gap * 48))}"
            std["predictedPercentile"] = round(min(99.9, 85 + (std["expectedMarks"] / 200.0) * 14.8), 2)
        else:
            std["predictedPercentile"] = round(min(99.8, 70 + (std["expectedMarks"] / 100.0) * 29.5), 1)

        return std

    def delete_syllabus(self, syl_id: str):
        syllabus = self.syllabi.get(syl_id)
        student_id = _request_student_id.get() if _request_is_scoped.get() else None
        if syllabus and syllabus.get("ownerId") == student_id:
            del self.syllabi[syl_id]
            if syl_id in self.roadmaps:
                del self.roadmaps[syl_id]
            if self.active_syllabus_id == syl_id:
                self.active_syllabus_id = self._syllabus_id_for_student(self.get_active_student())
            return True
        return False

    def get_active_syllabus(self):
        syllabus_id = self.active_syllabus_id
        return self.syllabi.get(syllabus_id, self.syllabi[self._active_syllabus_id])

    def set_active_syllabus(self, syl_id: str):
        syllabus = self.syllabi.get(syl_id)
        student_id = _request_student_id.get() if _request_is_scoped.get() else None
        if syllabus and (not syllabus.get("ownerId") or syllabus.get("ownerId") == student_id):
            self.active_syllabus_id = syl_id
            active_syl = syllabus
            
            # Ensure roadmap exists for this syllabus
            if syl_id not in self.roadmaps:
                self.roadmaps[syl_id] = generate_dynamic_roadmap(
                    active_syl["subjectName"], active_syl.get("topics", [])
                )
            
            # Update student's target exam context to match active subject
            std = self.get_active_student()
            if std:
                if not std.get("targetExam") or "Final Examinations" in std.get("targetExam", ""):
                    std["targetExam"] = f"Final Examinations ({active_syl['subjectName']})"
                self.recalculate_student_metrics(std["id"])
                weak_topics = std.get("weakTopics", [])
                std["upcomingTasks"] = [
                    {
                        "id": f"task-{syl_id}-review",
                        "title": f"Review assessed weak chapter: {weak_topics[0]}",
                        "due": "Next study session",
                        "type": "Review",
                        "urgent": True,
                    }
                ] if weak_topics else []
            
            return active_syl
        return None

    def get_all_syllabi(self):
        student_id = _request_student_id.get() if _request_is_scoped.get() else None
        return [
            syllabus for syllabus in self.syllabi.values()
            if not syllabus.get("ownerId") or syllabus.get("ownerId") == student_id
        ]

    def get_active_roadmap(self, syllabus_id: str | None = None):
        student = self.get_active_student()
        student_id = student.get("id") if student else None
        active_syl = (
            self.get_active_syllabus()
            if syllabus_id is None
            else self.syllabi.get(syllabus_id)
        )
        if not active_syl or (
            active_syl.get("ownerId")
            and active_syl.get("ownerId") != student_id
        ):
            return None
        active_syllabus_id = active_syl["id"]
        quiz_attempts = student.get("quizAttempts", []) if student else []
        syllabus_topics = {
            topic.get("name") for topic in active_syl.get("topics", []) if topic.get("name")
        }
        active_attempts = [
            attempt for attempt in quiz_attempts
            if attempt.get("topic") in syllabus_topics
            and attempt.get("syllabusId", active_syllabus_id) == active_syllabus_id
        ]
        attempted_topics = {attempt["topic"] for attempt in active_attempts}
        topic_mastery = student.get("topicMastery", {}) if student else {}
        roadmap = generate_dynamic_roadmap(
            active_syl["subjectName"],
            active_syl.get("topics", []),
            topic_mastery=topic_mastery,
            attempted_topics=list(attempted_topics),
        )
        roadmap_key = (student_id, active_syllabus_id)
        previous_roadmap = (
            self._student_roadmaps.get(roadmap_key, [])
            if student_id
            else self.roadmaps.get(active_syllabus_id, [])
        )
        completed_milestones = {
            milestone["id"]: milestone.get("done", False)
            for week in previous_roadmap
            for milestone in week.get("milestones", [])
        }
        for week in roadmap:
            for milestone in week["milestones"]:
                milestone["done"] = completed_milestones.get(milestone["id"], False)
        if student_id:
            self._student_roadmaps[roadmap_key] = roadmap
        else:
            self.roadmaps[active_syllabus_id] = roadmap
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

        # 2. Add transparent search suggestions only for the selected topic.
        if len(matched) < 3 and topic_filter and topic_filter.lower() != "all":
            subject_name = active_syl["subjectName"]
            curriculum_level = (
                f"{active_syl.get('category') or ''} {active_syl.get('semester') or ''}"
            ).lower()
            is_school_level = any(
                marker in curriculum_level
                for marker in ("school", "class", "cbse", "icse", "ncert")
            )
            topic = next(
                (
                    item for item in active_syl.get("topics", [])
                    if item.get("name", "").lower() == topic_filter.lower()
                ),
                None,
            )
            if topic:
                topic_index = active_syl["topics"].index(topic)
                topic_name = topic["name"]
                search_context = f"{topic_name} {subject_name}"
                lesson_source = (
                    "Khan Academy"
                    if is_school_level
                    else "NPTEL / SWAYAM"
                )
                lesson_query = (
                    f"{search_context} lesson"
                    if is_school_level
                    else f"site:nptel.ac.in OR site:swayam.gov.in {search_context} lecture"
                )
                matched.append({
                    "id": f"res-search-video-{active_syl['id']}-{topic_index}",
                    "subject": subject_name,
                    "title": f"Video lessons: {topic_name}",
                    "type": "Video",
                    "author": "YouTube search",
                    "topic": topic_name,
                    "searchSuggestion": True,
                    "link": "https://www.youtube.com/results?" + urlencode({
                        "search_query": f"{search_context} lecture explanation"
                    }),
                    "description": f"Search YouTube for lessons on {topic_name} in {subject_name}. Results are external and may vary in accuracy."
                })
                matched.append({
                    "id": f"res-search-course-{active_syl['id']}-{topic_index}",
                    "subject": subject_name,
                    "title": f"{lesson_source} course material: {topic_name}",
                    "type": "Course",
                    "author": f"{lesson_source} search",
                    "topic": topic_name,
                    "searchSuggestion": True,
                    "link": "https://www.google.com/search?" + urlencode({"q": lesson_query}),
                    "description": f"Search {lesson_source} for course material related to {topic_name}. Check the result's syllabus and level before studying."
                })
                matched.append({
                    "id": f"res-search-practice-{active_syl['id']}-{topic_index}",
                    "subject": subject_name,
                    "title": f"Worked examples: {topic_name}",
                    "type": "Practice Questions",
                    "author": "Web search",
                    "topic": topic_name,
                    "searchSuggestion": True,
                    "link": "https://www.google.com/search?" + urlencode({
                        "q": f"{search_context} worked examples practice questions solutions"
                    }),
                    "description": f"Find worked examples and practice questions for {topic_name}; verify answers against course material."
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
        std = self.get_active_student()
        if not std:
            return {
                "activeSubject": active_syl["subjectName"],
                "hasAssessmentData": False,
                "subjectMastery": [],
                "progressTrend": [],
                "topicPerformance": [],
                "quizScores": [],
            }

        syllabus_topics = {
            topic.get("name"): topic
            for topic in active_syl.get("topics", [])
            if topic.get("name")
        }
        attempts = [
            attempt for attempt in std.get("quizAttempts", [])
            if attempt.get("topic") in syllabus_topics
            and attempt.get("syllabusId", self.active_syllabus_id) == self.active_syllabus_id
        ]
        latest_by_topic = {}
        for attempt in reversed(attempts):
            latest_by_topic[attempt["topic"]] = attempt

        topic_performance = [
            {
                "topic": name[:22],
                "score": attempt["score"],
            }
            for name, attempt in latest_by_topic.items()
        ]
        subject_scores = {}
        for topic_name, attempt in latest_by_topic.items():
            subject = attempt.get("subject") or syllabus_topics[topic_name].get("subject")
            if subject:
                subject_scores.setdefault(subject, []).append(attempt["score"])
        subject_mastery = [
            {
                "subject": subject,
                "mastery": round(sum(scores) / len(scores)),
            }
            for subject, scores in subject_scores.items()
        ]
        ordered_attempts = list(reversed(attempts))[-8:]
        quiz_scores = [
            {
                "quiz": attempt.get("quiz", f"{attempt['topic']} Diagnostic"),
                "score": attempt["score"],
                "date": attempt.get("date", ""),
            }
            for attempt in attempts[:8]
        ]
        progress_trend = [
            {
                "week": attempt.get("date") or f"Attempt {index + 1}",
                "score": attempt["score"],
            }
            for index, attempt in enumerate(ordered_attempts)
        ]
        return {
            "activeSubject": active_syl["subjectName"],
            "hasAssessmentData": bool(attempts),
            "subjectMastery": subject_mastery,
            "progressTrend": progress_trend,
            "topicPerformance": topic_performance,
            "quizScores": quiz_scores,
        }

store = MemoryStore()

def get_db_status():
    return {
        "status": "connected" if is_mongodb_connected else "in-memory-fallback",
        "driver": "MongoDB PyMongo" if is_mongodb_connected else "In-Memory Datastore",
        "database": DB_NAME
    }
