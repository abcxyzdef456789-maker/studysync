# backend/mock_data.py
"""
StudySync AI - Academic GPS Rich Multi-Subject Datasets
Comprehensive syllabi, question banks, resources, and analytics for:
1. Database Management Systems (CS-501)
2. Operating Systems (CS-503)
3. Computer Networks (CS-502)
4. Machine Learning & AI (CS-601)
5. Data Structures & Algorithms (CS-301)
"""

STUDENT_PROFILES = {
    "std_rahul_001": {
        "id": "std_rahul_001",
        "name": "Rahul Kumar",
        "email": "rahul.kumar@studysync.ai",
        "tier": "University / Degree",
        "gradeOrClass": "5th Semester (B.Tech)",
        "boardOrInstitute": "National Institute of Technology (NIT)",
        "semester": "5th Semester",
        "branch": "Computer Science & Engineering",
        "college": "National Institute of Technology",
        "targetExam": "University End-Semester Finals (DBMS & OS Core)",
        "targetDate": "2026-11-20",
        "readinessScore": 84,
        "expectedMarks": 78,
        "totalMarks": 100,
        "passProbability": 92,
        "confidenceLevel": "High",
        "progressPercentage": 75,
        "completedTopicsCount": 18,
        "totalTopicsCount": 24,
        "weakTopics": ["Normalization", "Transactions"],
        "strongTopics": ["SQL", "ER Model", "Relational Algebra"],
        "stressScore": 42,
        "stressLevel": "Healthy Focus",
        "stressFactors": {
            "circadianLoad": "Low (0.5 hrs late night)",
            "backlogPressure": "Moderate (2 modules pending)",
            "examUrgency": "High (27 days left)",
            "fatigueIndex": 38
        },
        "privacyContract": {
            "contractId": "PSC-NIT-2026-ENFORCED",
            "studentConsent": True,
            "parentConsent": True,
            "teacherConsent": True,
            "quarantinedFields": ["private_daily_journal", "raw_test_failure_logs", "ai_confession_notes"],
            "sharedParentFields": ["syllabus_progress_pct", "weekly_study_hours", "overall_readiness_score", "wellness_stress_band"],
            "sharedTeacherFields": ["cohort_topic_mastery", "quiz_readiness_score", "milestone_completion_rate"],
            "ferpaCompliant": True,
            "dpdpCompliant": True,
            "coppaProtected": False,
            "lastAudited": "2026-10-24 10:45 AM"
        },
        "upcomingTasks": [
            {"id": "task-1", "title": "Revise Critical Concurrency Control & ACID Protocols", "due": "Today, 6:00 PM", "type": "Review", "urgent": True},
            {"id": "task-2", "title": "Complete 5-Question Diagnostic Assessment Quiz", "due": "Today, 9:00 PM", "type": "Quiz", "urgent": False},
            {"id": "task-3", "title": "Practice High-Weightage Problem Decomposition Exercise", "due": "Tomorrow, 11:00 AM", "type": "Practice", "urgent": False}
        ]
    },
    "std_aarav_jee": {
        "id": "std_aarav_jee",
        "name": "Aarav Singhania",
        "email": "aarav.singhania@studysync.ai",
        "tier": "Competitive Exam / Coaching",
        "gradeOrClass": "Class 12 & Dropper Batch",
        "boardOrInstitute": "Allen Kota / FIITJEE Super-30",
        "semester": "Class 12 (PCM)",
        "branch": "IIT-JEE (Mains + Advanced)",
        "college": "Allen Career Institute & CBSE Board",
        "targetExam": "IIT-JEE Advanced & Mains 2027",
        "targetDate": "2027-01-24",
        "readinessScore": 88,
        "expectedMarks": 268,
        "totalMarks": 300,
        "predictedAIR": "1,450 - 2,100",
        "predictedPercentile": 99.35,
        "passProbability": 96,
        "confidenceLevel": "High",
        "progressPercentage": 82,
        "completedTopicsCount": 38,
        "totalTopicsCount": 46,
        "weakTopics": ["Rotational Dynamics", "Organic Reaction Mechanisms"],
        "strongTopics": ["Calculus", "Electrostatics", "Thermodynamics"],
        "stressScore": 76,
        "stressLevel": "Elevated Pressure",
        "stressFactors": {
            "circadianLoad": "High (3.2 hrs late night study past 1 AM)",
            "backlogPressure": "High (Daily 40-problem problem set)",
            "examUrgency": "Critical (Mock test sprint)",
            "fatigueIndex": 74
        },
        "privacyContract": {
            "contractId": "PSC-JEE-9912-ENFORCED",
            "studentConsent": True,
            "parentConsent": True,
            "teacherConsent": True,
            "quarantinedFields": ["private_daily_journal", "raw_test_failure_logs", "emotional_checkins"],
            "sharedParentFields": ["syllabus_progress_pct", "weekly_study_hours", "overall_readiness_score", "wellness_stress_band"],
            "sharedTeacherFields": ["cohort_topic_mastery", "quiz_readiness_score", "mock_percentile_band"],
            "ferpaCompliant": True,
            "dpdpCompliant": True,
            "coppaProtected": False,
            "lastAudited": "2026-10-24 11:15 AM"
        },
        "upcomingTasks": [
            {"id": "t-jee-1", "title": "Solve 15 Advanced Rotational Collision Numericals", "due": "Today, 5:00 PM", "type": "Practice", "urgent": True},
            {"id": "t-jee-2", "title": "Review Electrophilic Aromatic Substitution Mechanisms", "due": "Tonight, 9:00 PM", "type": "Review", "urgent": False},
            {"id": "t-jee-3", "title": "Take 30-Min Restorative Mindful Break (Stress Guardrail)", "due": "Tonight, 10:30 PM", "type": "Wellness", "urgent": True}
        ]
    },
    "std_diya_neet": {
        "id": "std_diya_neet",
        "name": "Diya Sengupta",
        "email": "diya.sengupta@studysync.ai",
        "tier": "Competitive Exam / Medical",
        "gradeOrClass": "Class 12 (PCB)",
        "boardOrInstitute": "Aakash Institute / ICSE & CBSE",
        "semester": "Class 12 (PCB)",
        "branch": "NEET-UG Medical Entrance",
        "college": "Aakash Medical Premier League",
        "targetExam": "NEET-UG 2026 (720 Marks)",
        "targetDate": "2026-05-04",
        "readinessScore": 91,
        "expectedMarks": 678,
        "totalMarks": 720,
        "predictedAIR": "850 - 1,320",
        "predictedPercentile": 99.78,
        "passProbability": 98,
        "confidenceLevel": "Very High",
        "progressPercentage": 86,
        "completedTopicsCount": 54,
        "totalTopicsCount": 62,
        "weakTopics": ["Optics Ray Diagrams", "Plant Respiration ATP Cycle"],
        "strongTopics": ["Human Physiology", "Genetics & Evolution", "Chemical Equilibrium"],
        "stressScore": 58,
        "stressLevel": "Moderate Strain",
        "stressFactors": {
            "circadianLoad": "Moderate (1.5 hrs late night)",
            "backlogPressure": "Controlled (4 chapters in revision cycle)",
            "examUrgency": "High (Weekly full-length mock)",
            "fatigueIndex": 55
        },
        "privacyContract": {
            "contractId": "PSC-NEET-7731-ENFORCED",
            "studentConsent": True,
            "parentConsent": True,
            "teacherConsent": True,
            "quarantinedFields": ["private_daily_journal", "raw_test_failure_logs", "anxiety_metrics"],
            "sharedParentFields": ["syllabus_progress_pct", "weekly_study_hours", "overall_readiness_score", "wellness_stress_band"],
            "sharedTeacherFields": ["cohort_topic_mastery", "quiz_readiness_score", "milestone_completion_rate"],
            "ferpaCompliant": True,
            "dpdpCompliant": True,
            "coppaProtected": False,
            "lastAudited": "2026-10-24 09:20 AM"
        },
        "upcomingTasks": [
            {"id": "t-neet-1", "title": "Complete NCERT Deep Dive on Human Endocrine Glands", "due": "Today, 4:30 PM", "type": "Review", "urgent": True},
            {"id": "t-neet-2", "title": "Diagnostic Speed Test: 45 Botany Questions in 35 mins", "due": "Today, 8:00 PM", "type": "Quiz", "urgent": False}
        ]
    },
    "std_manish_hbse": {
        "id": "std_manish_hbse",
        "name": "Manish Malik",
        "email": "manish.malik@studysync.ai",
        "tier": "School Board (State Board)",
        "gradeOrClass": "Class 10 Board",
        "boardOrInstitute": "HBSE (Haryana Board of School Education)",
        "semester": "Class 10th",
        "branch": "Matriculation (Science & Math)",
        "college": "Govt Model Sanskriti Senior Secondary, Rohtak",
        "targetExam": "HBSE Class 10 Board Examinations 2026",
        "targetDate": "2026-03-01",
        "readinessScore": 86,
        "expectedMarks": 88,
        "totalMarks": 100,
        "passProbability": 95,
        "confidenceLevel": "High",
        "progressPercentage": 79,
        "completedTopicsCount": 26,
        "totalTopicsCount": 32,
        "weakTopics": ["Trigonometry Identities", "Light Reflection & Refraction"],
        "strongTopics": ["Quadratic Equations", "Chemical Reactions", "Life Processes"],
        "stressScore": 34,
        "stressLevel": "Zen Flow",
        "stressFactors": {
            "circadianLoad": "Low (Regular sleep schedule 10 PM - 6 AM)",
            "backlogPressure": "Low (Consistent daily 3 hours)",
            "examUrgency": "Medium (4 months to board exam)",
            "fatigueIndex": 30
        },
        "privacyContract": {
            "contractId": "PSC-HBSE-4029-ENFORCED",
            "studentConsent": True,
            "parentConsent": True,
            "teacherConsent": True,
            "quarantinedFields": ["private_daily_journal", "personal_notes"],
            "sharedParentFields": ["syllabus_progress_pct", "weekly_study_hours", "overall_readiness_score", "wellness_stress_band"],
            "sharedTeacherFields": ["cohort_topic_mastery", "quiz_readiness_score", "homework_completion"],
            "ferpaCompliant": True,
            "dpdpCompliant": True,
            "coppaProtected": False,
            "lastAudited": "2026-10-24 10:10 AM"
        },
        "upcomingTasks": [
            {"id": "t-hbse-1", "title": "Solve 10 Previous Year HBSE Board Trigonometry Questions", "due": "Today, 6:00 PM", "type": "Practice", "urgent": True},
            {"id": "t-hbse-2", "title": "Review Ray Diagrams for Concave Mirror & Convex Lens", "due": "Tomorrow, 9:00 AM", "type": "Review", "urgent": False}
        ]
    },
    "std_sneha_cbse": {
        "id": "std_sneha_cbse",
        "name": "Sneha Rao",
        "email": "sneha.rao@studysync.ai",
        "tier": "School Board (National)",
        "gradeOrClass": "Class 12 Board & CUET",
        "boardOrInstitute": "CBSE (Central Board of Secondary Education)",
        "semester": "Class 12th (Science)",
        "branch": "Physics, Chemistry, Math & English",
        "college": "Delhi Public School (R.K. Puram)",
        "targetExam": "CBSE Class 12 Board Exam & CUET UG 2026",
        "targetDate": "2026-02-28",
        "readinessScore": 92,
        "expectedMarks": 95,
        "totalMarks": 100,
        "passProbability": 99,
        "confidenceLevel": "Very High",
        "progressPercentage": 89,
        "completedTopicsCount": 34,
        "totalTopicsCount": 38,
        "weakTopics": ["Three Dimensional Geometry", "Electromagnetic Waves"],
        "strongTopics": ["Definite Integrals", "Current Electricity", "Aldehydes & Ketones"],
        "stressScore": 48,
        "stressLevel": "Healthy Focus",
        "stressFactors": {
            "circadianLoad": "Low-Moderate (1 hr late night)",
            "backlogPressure": "Low (Practicing Sample Papers)",
            "examUrgency": "High (Pre-Board 1 in 15 days)",
            "fatigueIndex": 44
        },
        "privacyContract": {
            "contractId": "PSC-CBSE-5510-ENFORCED",
            "studentConsent": True,
            "parentConsent": True,
            "teacherConsent": True,
            "quarantinedFields": ["private_daily_journal", "draft_creative_essays"],
            "sharedParentFields": ["syllabus_progress_pct", "weekly_study_hours", "overall_readiness_score", "wellness_stress_band"],
            "sharedTeacherFields": ["cohort_topic_mastery", "quiz_readiness_score", "preboard_readiness"],
            "ferpaCompliant": True,
            "dpdpCompliant": True,
            "coppaProtected": False,
            "lastAudited": "2026-10-24 11:00 AM"
        },
        "upcomingTasks": [
            {"id": "t-cbse-1", "title": "Solve 2024 CBSE Official Sample Paper Section C & D", "due": "Today, 5:30 PM", "type": "Practice", "urgent": True},
            {"id": "t-cbse-2", "title": "Formula Sheet Revision: Vectors and Shortest Distance", "due": "Tomorrow, 8:00 AM", "type": "Review", "urgent": False}
        ]
    },
    "std_vikram_ssc": {
        "id": "std_vikram_ssc",
        "name": "Vikram Rathore",
        "email": "vikram.rathore@studysync.ai",
        "tier": "Government & Competitive",
        "gradeOrClass": "Graduate Level Exam",
        "boardOrInstitute": "Staff Selection Commission (SSC)",
        "semester": "Graduate Aspirant",
        "branch": "SSC CGL (Tier 1 & Tier 2)",
        "college": "Career Power / Paramount Institute",
        "targetExam": "SSC CGL 2026 Examination (Tier 1)",
        "targetDate": "2026-09-15",
        "readinessScore": 81,
        "expectedMarks": 164,
        "totalMarks": 200,
        "passProbability": 90,
        "confidenceLevel": "High",
        "progressPercentage": 72,
        "completedTopicsCount": 42,
        "totalTopicsCount": 58,
        "weakTopics": ["Advanced Geometry Theorems", "Medieval Indian History"],
        "strongTopics": ["Percentage & Profit Loss", "Coding-Decoding", "English Comprehension"],
        "stressScore": 54,
        "stressLevel": "Moderate Strain",
        "stressFactors": {
            "circadianLoad": "Moderate (Full-time aspirant preparation)",
            "backlogPressure": "Moderate (Current Affairs backlog)",
            "examUrgency": "Medium (Routine tier mock drills)",
            "fatigueIndex": 50
        },
        "privacyContract": {
            "contractId": "PSC-SSC-3184-ENFORCED",
            "studentConsent": True,
            "parentConsent": False,
            "teacherConsent": True,
            "quarantinedFields": ["private_daily_journal", "raw_test_failure_logs"],
            "sharedParentFields": ["syllabus_progress_pct", "overall_readiness_score"],
            "sharedTeacherFields": ["cohort_topic_mastery", "quiz_readiness_score", "mock_percentile_band"],
            "ferpaCompliant": True,
            "dpdpCompliant": True,
            "coppaProtected": False,
            "lastAudited": "2026-10-24 08:30 AM"
        },
        "upcomingTasks": [
            {"id": "t-ssc-1", "title": "Complete 25-Question Quantitative Aptitude Speed Test", "due": "Today, 7:00 PM", "type": "Quiz", "urgent": True},
            {"id": "t-ssc-2", "title": "Revise Articles & Amendments of Indian Constitution", "due": "Tomorrow, 10:00 AM", "type": "Review", "urgent": False}
        ]
    },
    "std_ishaan_icse": {
        "id": "std_ishaan_icse",
        "name": "Ishaan Gupta",
        "email": "ishaan.gupta@studysync.ai",
        "tier": "School Board (Junior / Middle)",
        "gradeOrClass": "Class 7 (ICSE Board)",
        "boardOrInstitute": "ICSE (Council for Indian School Certificate Examinations)",
        "semester": "Class 7th",
        "branch": "General Sciences, Math & English",
        "college": "The Heritage School",
        "targetExam": "Term 2 Comprehensive ICSE Class 7 Finals",
        "targetDate": "2026-12-10",
        "readinessScore": 89,
        "expectedMarks": 92,
        "totalMarks": 100,
        "passProbability": 97,
        "confidenceLevel": "Very High",
        "progressPercentage": 84,
        "completedTopicsCount": 21,
        "totalTopicsCount": 25,
        "weakTopics": ["Fractions & Rational Numbers", "Photosynthesis Chemical Equations"],
        "strongTopics": ["Geometry Lines & Angles", "Cell Structure", "English Grammar"],
        "stressScore": 28,
        "stressLevel": "Zen Flow",
        "stressFactors": {
            "circadianLoad": "Zero (Strict 9 PM bedtime enforced)",
            "backlogPressure": "Zero (Balanced homework pace)",
            "examUrgency": "Low (Play-based learning incorporated)",
            "fatigueIndex": 22
        },
        "privacyContract": {
            "contractId": "PSC-COPPA-7011-MINOR-SHIELD",
            "studentConsent": True,
            "parentConsent": True,
            "teacherConsent": True,
            "quarantinedFields": ["all_biometric_signals", "private_daily_journal", "unsupervised_chat_history"],
            "sharedParentFields": ["syllabus_progress_pct", "weekly_study_hours", "overall_readiness_score", "wellness_stress_band", "bedtime_compliance"],
            "sharedTeacherFields": ["cohort_topic_mastery", "quiz_readiness_score", "class_participation"],
            "ferpaCompliant": True,
            "dpdpCompliant": True,
            "coppaProtected": True,
            "lastAudited": "2026-10-24 10:00 AM"
        },
        "upcomingTasks": [
            {"id": "t-ishaan-1", "title": "Interactive Science Diagram: Label Animal Cell Organelles", "due": "Today, 5:00 PM", "type": "Review", "urgent": False},
            {"id": "t-ishaan-2", "title": "Maths Fun Quiz: 10 Linear Equations in One Variable", "due": "Tomorrow, 4:30 PM", "type": "Quiz", "urgent": False}
        ]
    },
    "std_ananya_upsc": {
        "id": "std_ananya_upsc",
        "name": "Ananya Deshmukh",
        "email": "ananya.deshmukh@studysync.ai",
        "tier": "Competitive / Civil Services",
        "gradeOrClass": "UPSC Civil Services Aspirant",
        "boardOrInstitute": "UPSC (Union Public Service Commission)",
        "semester": "Civil Services Prelims & Mains",
        "branch": "General Studies (GS I-IV) & CSAT",
        "college": "Vajiram & Ravi / Drishti IAS Cohort",
        "targetExam": "UPSC Civil Services Examination 2026 (IAS/IPS)",
        "targetDate": "2026-05-24",
        "readinessScore": 87,
        "expectedMarks": 116,
        "totalMarks": 200,
        "predictedAIR": "180 - 420",
        "predictedPercentile": 99.82,
        "passProbability": 93,
        "confidenceLevel": "High",
        "progressPercentage": 81,
        "completedTopicsCount": 58,
        "totalTopicsCount": 72,
        "weakTopics": ["Ancient Art & Culture", "Macroeconomic Fiscal Policies"],
        "strongTopics": ["Indian Polity & Constitution", "Modern Indian History", "Environment & Ecology"],
        "stressScore": 62,
        "stressLevel": "Moderate Strain",
        "stressFactors": {
            "circadianLoad": "Moderate (Current affairs early morning sprint)",
            "backlogPressure": "Moderate (Monthly Yojana & Kurukshetra review)",
            "examUrgency": "High (UPSC Prelims Countdown)",
            "fatigueIndex": 58
        },
        "privacyContract": {
            "contractId": "PSC-UPSC-8841-ENFORCED",
            "studentConsent": True,
            "parentConsent": True,
            "teacherConsent": True,
            "quarantinedFields": ["private_daily_journal", "raw_test_failure_logs", "essay_brainstorming"],
            "sharedParentFields": ["syllabus_progress_pct", "weekly_study_hours", "overall_readiness_score", "wellness_stress_band"],
            "sharedTeacherFields": ["cohort_topic_mastery", "quiz_readiness_score", "mock_percentile_band"],
            "ferpaCompliant": True,
            "dpdpCompliant": True,
            "coppaProtected": False,
            "lastAudited": "2026-10-24 09:40 AM"
        },
        "upcomingTasks": [
            {"id": "t-upsc-1", "title": "Analyze 15 PYQs on Temple Architecture & Bhakti Movements", "due": "Today, 6:00 PM", "type": "Review", "urgent": True},
            {"id": "t-upsc-2", "title": "Solve 20 CSAT Logical Reasoning & Reading Comprehension questions", "due": "Tonight, 9:30 PM", "type": "Practice", "urgent": False}
        ]
    },
    "std_rohan_gate": {
        "id": "std_rohan_gate",
        "name": "Rohan Verma",
        "email": "rohan.verma@studysync.ai",
        "tier": "Competitive / Engineering",
        "gradeOrClass": "Final Year B.Tech / GATE Aspirant",
        "boardOrInstitute": "GATE (Graduate Aptitude Test in Engineering)",
        "semester": "GATE CS/IT 2026",
        "branch": "Computer Science & Engineering",
        "college": "Made Easy / ACE Engineering Academy",
        "targetExam": "GATE CS 2026 (100 Marks)",
        "targetDate": "2026-02-08",
        "readinessScore": 85,
        "expectedMarks": 74,
        "totalMarks": 100,
        "predictedAIR": "280 - 550",
        "predictedPercentile": 99.45,
        "passProbability": 96,
        "confidenceLevel": "High",
        "progressPercentage": 83,
        "completedTopicsCount": 44,
        "totalTopicsCount": 52,
        "weakTopics": ["Turing Machine Decidability", "Pipeline Hazard Stall Calculations"],
        "strongTopics": ["Data Structures & Algorithms", "DBMS & SQL", "Operating Systems"],
        "stressScore": 50,
        "stressLevel": "Healthy Focus",
        "stressFactors": {
            "circadianLoad": "Low (Focused 4 hours structured sessions)",
            "backlogPressure": "Low (All standard revision notes completed)",
            "examUrgency": "High (Full-length subject test series)",
            "fatigueIndex": 46
        },
        "privacyContract": {
            "contractId": "PSC-GATE-1903-ENFORCED",
            "studentConsent": True,
            "parentConsent": True,
            "teacherConsent": True,
            "quarantinedFields": ["private_daily_journal", "raw_test_failure_logs"],
            "sharedParentFields": ["syllabus_progress_pct", "weekly_study_hours", "overall_readiness_score", "wellness_stress_band"],
            "sharedTeacherFields": ["cohort_topic_mastery", "quiz_readiness_score", "mock_percentile_band"],
            "ferpaCompliant": True,
            "dpdpCompliant": True,
            "coppaProtected": False,
            "lastAudited": "2026-10-24 10:30 AM"
        },
        "upcomingTasks": [
            {"id": "t-gate-1", "title": "Solve 10 Previous Year GATE questions on Rice's Theorem & Reductions", "due": "Today, 5:30 PM", "type": "Practice", "urgent": True},
            {"id": "t-gate-2", "title": "Calculate Instruction Pipeline Speedup with Branch Penalty", "due": "Tomorrow, 10:00 AM", "type": "Review", "urgent": False}
        ]
    },
    "std_kabir_class5": {
        "id": "std_kabir_class5",
        "name": "Kabir Mehta",
        "email": "kabir.mehta@studysync.ai",
        "tier": "Primary School (Class 1-5)",
        "gradeOrClass": "Class 5 (Primary)",
        "boardOrInstitute": "CBSE Board (Primary Wing)",
        "semester": "Class 5th Annual",
        "branch": "Maths, Environmental Studies (EVS) & English",
        "college": "Springdales School, New Delhi",
        "targetExam": "Class 5 Annual Comprehensive Examinations 2026",
        "targetDate": "2026-03-10",
        "readinessScore": 92,
        "expectedMarks": 94,
        "totalMarks": 100,
        "passProbability": 99,
        "confidenceLevel": "Very High",
        "progressPercentage": 88,
        "completedTopicsCount": 22,
        "totalTopicsCount": 25,
        "weakTopics": ["Fractions & Decimals Division", "Map Reading & Cardinal Directions"],
        "strongTopics": ["Shapes & Angles", "Plant Life & Seeds", "Story Comprehension"],
        "stressScore": 22,
        "stressLevel": "Zen Flow",
        "stressFactors": {
            "circadianLoad": "Zero (Strict 8:30 PM bedtime)",
            "backlogPressure": "Zero (Playful gamified drills)",
            "examUrgency": "Low (Formative rubric evaluation)",
            "fatigueIndex": 18
        },
        "privacyContract": {
            "contractId": "PSC-COPPA-5012-CHILD-SAFE",
            "studentConsent": True,
            "parentConsent": True,
            "teacherConsent": True,
            "quarantinedFields": ["all_biometric_signals", "private_daily_journal", "all_chat_records"],
            "sharedParentFields": ["syllabus_progress_pct", "weekly_study_hours", "overall_readiness_score", "wellness_stress_band"],
            "sharedTeacherFields": ["cohort_topic_mastery", "quiz_readiness_score", "homework_completion"],
            "ferpaCompliant": True,
            "dpdpCompliant": True,
            "coppaProtected": True,
            "lastAudited": "2026-10-24 09:00 AM"
        },
        "upcomingTasks": [
            {"id": "t-kabir-1", "title": "Interactive Pizza Slices: Practice Simple Fraction Additions", "due": "Today, 4:00 PM", "type": "Practice", "urgent": False},
            {"id": "t-kabir-2", "title": "Fun EVS Quiz: Animal Senses and Habitats", "due": "Tomorrow, 4:00 PM", "type": "Quiz", "urgent": False}
        ]
    }
}

STUDENT_PROFILE = STUDENT_PROFILES["std_rahul_001"]


CASE_STUDY_DATA = {
    "student": "Rahul Kumar",
    "subject": "Database Management Systems (DBMS)",
    "overallBefore": 48,
    "overallAfter": 84,
    "comparison": [
        {"topic": "ER Model", "before": 80, "after": 90, "change": "+10%"},
        {"topic": "SQL", "before": 85, "after": 92, "change": "+7%"},
        {"topic": "Normalization", "before": 35, "after": 82, "change": "+47%"},
        {"topic": "Transactions", "before": 30, "after": 79, "change": "+49%"}
    ],
    "highlights": [
        "Eliminated critical vulnerability in Concurrency Control within 11 days.",
        "Mastered 3NF & BCNF loss-less decomposition algorithms, raising score by 47%.",
        "Overall exam readiness increased from 48% (at risk) to 84% (honors projection)."
    ]
}

# -------------------------------------------------------------
# 5 COMPREHENSIVE CURRICULAR SYLLABI
# -------------------------------------------------------------

DEFAULT_SYLLABUS = {
    "id": "syl_dbms_101",
    "subjectName": "Database Management Systems (CS-501)",
    "code": "CS-501",
    "semester": "5th Semester",
    "credits": 4,
    "totalWeightage": "100 Marks",
    "topics": [
        {
            "id": "t-dbms-1",
            "name": "ER Model & Database Architecture",
            "status": "mastered",
            "masteryScore": 90,
            "weightage": "15%",
            "subtopics": [
                "Entity Sets, Weak Entities, Key Constraints",
                "Relationship Sets, Degrees & Cardinality Ratios",
                "Specialization, Generalization & Aggregation",
                "Conversion of ER Schemas into Relational Tables"
            ]
        },
        {
            "id": "t-dbms-2",
            "name": "Relational Algebra & Calculus",
            "status": "mastered",
            "masteryScore": 88,
            "weightage": "15%",
            "subtopics": [
                "Select, Project, Cartesian Product, Division",
                "Set Operations: Union, Intersection, Set Difference",
                "Theta, Equi, Natural and Outer Joins",
                "Tuple & Domain Relational Calculus Invariants"
            ]
        },
        {
            "id": "t-dbms-3",
            "name": "SQL & Query Optimization",
            "status": "mastered",
            "masteryScore": 92,
            "weightage": "25%",
            "subtopics": [
                "DDL, DML, DCL & Complex Nested Subqueries",
                "Group By, Having, Window Functions & CTEs",
                "Views, Triggers, Indexes & Query Cost Plans",
                "Transaction Control Commands (Commit, Rollback, Savepoint)"
            ]
        },
        {
            "id": "t-dbms-4",
            "name": "Normalization & Schema Refinement",
            "status": "weak",
            "masteryScore": 35,
            "weightage": "20%",
            "subtopics": [
                "Functional Dependencies & Armstrong's Axioms",
                "Candidate Keys & Minimal Covers of FDs",
                "1NF, 2NF, 3NF and Boyce-Codd (BCNF) Normal Forms",
                "Lossless Join Decomposition & Dependency Preservation Tests"
            ]
        },
        {
            "id": "t-dbms-5",
            "name": "Transactions & Concurrency Control",
            "status": "weak",
            "masteryScore": 30,
            "weightage": "25%",
            "subtopics": [
                "ACID Properties & Transaction State Diagrams",
                "Conflict & View Serializability Precedence Graphs",
                "Lock-Based Protocols: Strict & Rigorous 2PL",
                "Deadlock Prevention, Banker's Concept & Write-Ahead Logging (WAL)"
            ]
        }
    ]
}

OS_SYLLABUS = {
    "id": "syl_os_103",
    "subjectName": "Operating Systems (CS-503)",
    "code": "CS-503",
    "semester": "5th Semester",
    "credits": 4,
    "totalWeightage": "100 Marks",
    "topics": [
        {
            "id": "t-os-1",
            "name": "Process Management & CPU Scheduling",
            "status": "mastered",
            "masteryScore": 88,
            "weightage": "20%",
            "subtopics": [
                "Process Control Block (PCB) & Context Switching",
                "Process States, Forking & IPC Mechanism",
                "Preemptive vs Non-Preemptive Scheduling",
                "FCFS, SJF, Priority, Round Robin & Multi-Level Queue Scheduling"
            ]
        },
        {
            "id": "t-os-2",
            "name": "Process Synchronization & Concurrency",
            "status": "weak",
            "masteryScore": 42,
            "weightage": "25%",
            "subtopics": [
                "Critical Section Problem & Race Conditions",
                "Peterson's Algorithm & Hardware Synchronization (TestAndSet)",
                "Counting & Binary Semaphores, Mutex Locks",
                "Classic Problems: Bounded-Buffer, Readers-Writers, Dining Philosophers"
            ]
        },
        {
            "id": "t-os-3",
            "name": "Deadlocks & Avoidance Algorithms",
            "status": "weak",
            "masteryScore": 38,
            "weightage": "20%",
            "subtopics": [
                "4 Coffman Conditions for Deadlock",
                "Resource Allocation Graph (RAG) & Cycle Detection",
                "Banker's Algorithm: Safety & Resource-Request Algorithms",
                "Deadlock Recovery: Process Termination & Resource Preemption"
            ]
        },
        {
            "id": "t-os-4",
            "name": "Memory Management & Virtual Memory",
            "status": "in-progress",
            "masteryScore": 65,
            "weightage": "20%",
            "subtopics": [
                "Logical vs Physical Address Space, MMU & Dynamic Loading",
                "Paging Hardware, Translation Lookaside Buffer (TLB)",
                "Segmentation with Paging & Multi-Level Page Tables",
                "Demand Paging, Page Faults, Page Replacement: FIFO, LRU, Optimal & Thrashing"
            ]
        },
        {
            "id": "t-os-5",
            "name": "File Systems & Storage Management",
            "status": "mastered",
            "masteryScore": 85,
            "weightage": "15%",
            "subtopics": [
                "File Control Block (Inodes), Directory Structures",
                "Allocation Methods: Contiguous, Linked & Indexed",
                "Free Space Management: Bit Vectors, Linked Lists",
                "Disk Scheduling: FCFS, SSTF, SCAN, C-SCAN & LOOK"
            ]
        }
    ]
}

CN_SYLLABUS = {
    "id": "syl_cn_102",
    "subjectName": "Computer Networks (CS-502)",
    "code": "CS-502",
    "semester": "5th Semester",
    "credits": 4,
    "totalWeightage": "100 Marks",
    "topics": [
        {
            "id": "t-cn-1",
            "name": "OSI & TCP/IP Layered Architecture",
            "status": "mastered",
            "masteryScore": 92,
            "weightage": "15%",
            "subtopics": [
                "7-Layer OSI Reference Model vs TCP/IP Suite",
                "Encapsulation, De-encapsulation & Service Primitives",
                "Physical Layer Media: Guided vs Unguided",
                "Transmission Impairments: Attenuation, Distortion & Noise"
            ]
        },
        {
            "id": "t-cn-2",
            "name": "Data Link Layer & Flow Control",
            "status": "mastered",
            "masteryScore": 86,
            "weightage": "20%",
            "subtopics": [
                "Framing Techniques: Byte & Bit Stuffing",
                "Error Detection & Correction: CRC (Polynomial Codes), Hamming Codes",
                "Flow Control: Stop-and-Wait, Go-Back-N, Selective Repeat",
                "MAC Protocols: Pure ALOHA, Slotted ALOHA, CSMA/CD, CSMA/CA"
            ]
        },
        {
            "id": "t-cn-3",
            "name": "Network Layer & Routing Protocols",
            "status": "weak",
            "masteryScore": 45,
            "weightage": "25%",
            "subtopics": [
                "IPv4 vs IPv6 Addressing, Subnetting & CIDR Calculation",
                "ARP, RARP, ICMP, DHCP & NAT Protocols",
                "Distance Vector (Bellman-Ford) & Count-to-Infinity Problem",
                "Link State Routing (Dijkstra) & BGP/OSPF Architectures"
            ]
        },
        {
            "id": "t-cn-4",
            "name": "Transport Layer & TCP Congestion Control",
            "status": "weak",
            "masteryScore": 40,
            "weightage": "25%",
            "subtopics": [
                "TCP vs UDP Comparison & Port Addressing",
                "TCP 3-Way Handshake, Connection Teardown & State Transition",
                "Flow Control via Sliding Window with Advertised Window",
                "Congestion Control: Slow Start, Congestion Avoidance, Fast Retransmit, Fast Recovery"
            ]
        },
        {
            "id": "t-cn-5",
            "name": "Application Layer & Network Security",
            "status": "in-progress",
            "masteryScore": 70,
            "weightage": "15%",
            "subtopics": [
                "DNS Hierarchical Resolution & Record Types",
                "HTTP/1.1 vs HTTP/2 vs HTTP/3 Persistent Sockets",
                "Symmetric vs Asymmetric Cryptography (DES, AES, RSA)",
                "Digital Signatures, SSL/TLS Handshake & Firewalls"
            ]
        }
    ]
}

ML_SYLLABUS = {
    "id": "syl_ml_104",
    "subjectName": "Machine Learning & AI (CS-601)",
    "code": "CS-601",
    "semester": "6th Semester",
    "credits": 4,
    "totalWeightage": "100 Marks",
    "topics": [
        {
            "id": "t-ml-1",
            "name": "Supervised Learning & Linear Models",
            "status": "mastered",
            "masteryScore": 85,
            "weightage": "20%",
            "subtopics": [
                "Linear Regression, Cost Function (MSE), Gradient Descent",
                "Multivariate Regression & Learning Rate Optimization",
                "Logistic Regression, Log-Odds & Sigmoid Activation",
                "Regularization: L1 Lasso (Feature Sparsity) vs L2 Ridge"
            ]
        },
        {
            "id": "t-ml-2",
            "name": "Classification & Tree-Based Ensembles",
            "status": "in-progress",
            "masteryScore": 72,
            "weightage": "25%",
            "subtopics": [
                "Decision Trees: Entropy, Information Gain, Gini Impurity",
                "Pruning Techniques to Prevent Overfitting",
                "Random Forests & Bootstrap Aggregating (Bagging)",
                "Boosting Algorithms: AdaBoost, Gradient Boosting, XGBoost"
            ]
        },
        {
            "id": "t-ml-3",
            "name": "Deep Learning & Neural Networks",
            "status": "weak",
            "masteryScore": 40,
            "weightage": "25%",
            "subtopics": [
                "Perceptrons & Multi-Layer Perceptrons (MLP)",
                "Activation Functions: Sigmoid, Tanh, ReLU, LeakyReLU, Softmax",
                "Backpropagation & Computation Graphs (Chain Rule)",
                "Vanishing/Exploding Gradients, Dropout, Batch Normalization"
            ]
        },
        {
            "id": "t-ml-4",
            "name": "Unsupervised Learning & Clustering",
            "status": "mastered",
            "masteryScore": 88,
            "weightage": "15%",
            "subtopics": [
                "K-Means Clustering & Elbow Method for Optimal K",
                "Hierarchical Clustering & Dendrogram Interpretation",
                "Dimensionality Reduction: Principal Component Analysis (PCA)",
                "Singular Value Decomposition (SVD) & t-SNE Foundations"
            ]
        },
        {
            "id": "t-ml-5",
            "name": "Model Evaluation & Validation Metrics",
            "status": "in-progress",
            "masteryScore": 68,
            "weightage": "15%",
            "subtopics": [
                "Confusion Matrix: Precision, Recall, Specificity, F1-Score",
                "ROC Curves & Area Under the Curve (AUC)",
                "Bias-Variance Tradeoff & K-Fold Cross Validation",
                "Hyperparameter Tuning: Grid Search vs Random Search"
            ]
        }
    ]
}

DSA_SYLLABUS = {
    "id": "syl_dsa_105",
    "subjectName": "Data Structures & Algorithms (CS-301)",
    "code": "CS-301",
    "semester": "3rd Semester",
    "credits": 4,
    "totalWeightage": "100 Marks",
    "topics": [
        {
            "id": "t-dsa-1",
            "name": "Arrays, Strings & Linked Lists",
            "status": "mastered",
            "masteryScore": 95,
            "weightage": "15%",
            "subtopics": [
                "Two-Pointer Technique & Sliding Window Optimization",
                "Prefix Sums & Kadane's Algorithm for Maximum Subarray",
                "Singly, Doubly & Circular Linked List Reversal",
                "Floyd's Cycle-Finding Algorithm (Tortoise and Hare)"
            ]
        },
        {
            "id": "t-dsa-2",
            "name": "Stacks, Queues & Recursion",
            "status": "mastered",
            "masteryScore": 90,
            "weightage": "15%",
            "subtopics": [
                "Monotonic Stacks & Next Greater Element Problem",
                "Infix, Prefix and Postfix Expression Conversion",
                "Circular Queue & Deque Implementation",
                "Recursion Trees, Master Theorem & Backtracking Patterns"
            ]
        },
        {
            "id": "t-dsa-3",
            "name": "Trees, Binary Search & Heaps",
            "status": "in-progress",
            "masteryScore": 70,
            "weightage": "25%",
            "subtopics": [
                "Binary Tree Traversals (Inorder, Preorder, Postorder, Level-Order)",
                "Binary Search Trees (BST): Insertion, Deletion, Validation",
                "Self-Balancing Trees: AVL Tree Rotations & Red-Black Trees",
                "Min-Heap, Max-Heap, Heapify & HeapSort Algorithm"
            ]
        },
        {
            "id": "t-dsa-4",
            "name": "Graph Algorithms & Shortest Paths",
            "status": "weak",
            "masteryScore": 38,
            "weightage": "25%",
            "subtopics": [
                "Graph Representation: Adjacency Matrix vs Adjacency List",
                "BFS & DFS: Connected Components, Cycle Detection",
                "Dijkstra's Shortest Path Algorithm (Priority Queue)",
                "Bellman-Ford, Floyd-Warshall & Minimum Spanning Trees (Kruskal, Prim)"
            ]
        },
        {
            "id": "t-dsa-5",
            "name": "Dynamic Programming & Greedy Approaches",
            "status": "weak",
            "masteryScore": 32,
            "weightage": "20%",
            "subtopics": [
                "Memoization (Top-Down) vs Tabulation (Bottom-Up)",
                "0/1 Knapsack Problem & Unbounded Knapsack",
                "Longest Common Subsequence (LCS) & Longest Increasing Subsequence (LIS)",
                "Matrix Chain Multiplication & Interval Scheduling"
            ]
        }
    ]
}

# -------------------------------------------------------------
# UNIVERSAL MULTI-BOARD & COMPETITIVE EXAM SYLLABI
# -------------------------------------------------------------

CBSE_10_MATH_SYLLABUS = {
    "id": "syl_cbse_10",
    "subjectName": "Class 10 CBSE - Mathematics & Science Core",
    "code": "CBSE-10-CORE",
    "semester": "Class 10th Board",
    "credits": 5,
    "totalWeightage": "100 Marks",
    "topics": [
        {
            "id": "t-cbse10-1",
            "name": "Quadratic Equations & Arithmetic Progressions",
            "status": "mastered",
            "masteryScore": 92,
            "weightage": "20%",
            "subtopics": ["Roots by Factorization & Quadratic Formula", "Discriminant Nature of Roots", "nth Term of an AP & Sum of n Terms", "Real-Life AP Word Problems"]
        },
        {
            "id": "t-cbse10-2",
            "name": "Trigonometry & Heights and Distances",
            "status": "weak",
            "masteryScore": 42,
            "weightage": "25%",
            "subtopics": ["Trigonometric Ratios & Specific Angles (30, 45, 60)", "Pythagorean Trigonometric Identities", "Angle of Elevation and Depression", "Multi-Step Height and Distance Proofs"]
        },
        {
            "id": "t-cbse10-3",
            "name": "Chemical Reactions, Acids & Bases",
            "status": "mastered",
            "masteryScore": 88,
            "weightage": "20%",
            "subtopics": ["Balancing Chemical Equations & Redox Reactions", "Acids, Bases & Universal pH Scale", "Baking Soda, Washing Soda, Bleaching Powder & POP", "Corrosion & Rancidity Prevention"]
        },
        {
            "id": "t-cbse10-4",
            "name": "Light Reflection & Refraction",
            "status": "weak",
            "masteryScore": 38,
            "weightage": "20%",
            "subtopics": ["Spherical Mirrors & Ray Diagrams", "Mirror Formula & Linear Magnification", "Snell's Law of Refraction & Refractive Index", "Lens Formula & Power of Lens in Dioptres"]
        },
        {
            "id": "t-cbse10-5",
            "name": "Life Processes & Heredity",
            "status": "in-progress",
            "masteryScore": 75,
            "weightage": "15%",
            "subtopics": ["Nutrition in Plants & Human Digestive System", "Respiration & Double Circulation of Blood", "Excretion in Humans & Nephron Structure", "Mendel's Monohybrid & Dihybrid Cross Laws"]
        }
    ]
}

CBSE_12_PCM_SYLLABUS = {
    "id": "syl_cbse_12",
    "subjectName": "Class 12 CBSE - Physics & Chemistry Core",
    "code": "CBSE-12-PCM",
    "semester": "Class 12th Board",
    "credits": 5,
    "totalWeightage": "100 Marks",
    "topics": [
        {
            "id": "t-cbse12-1",
            "name": "Electrostatics & Current Electricity",
            "status": "mastered",
            "masteryScore": 90,
            "weightage": "25%",
            "subtopics": ["Coulomb's Law & Gauss's Theorem Applications", "Capacitance & Dielectric Polarisation", "Kirchhoff's Laws & Wheatstone Bridge Principle", "Temperature Dependence of Resistivity & Drift Velocity"]
        },
        {
            "id": "t-cbse12-2",
            "name": "Optics (Ray & Wave Optics)",
            "status": "weak",
            "masteryScore": 45,
            "weightage": "25%",
            "subtopics": ["Lens Maker's Formula & Prism Dispersion", "Astronomical Telescope & Compound Microscope", "Huygens' Principle & Wavefront Refraction Proof", "Young's Double Slit Interference & Single Slit Diffraction"]
        },
        {
            "id": "t-cbse12-3",
            "name": "Calculus (Integrals & Differential Equations)",
            "status": "mastered",
            "masteryScore": 86,
            "weightage": "25%",
            "subtopics": ["Definite Integrals & Fundamental Theorem of Calculus", "Properties of Definite Integrals", "Area Under Simple Curves (Parabolas & Circles)", "Linear Differential Equations & Integrating Factor (IF)"]
        },
        {
            "id": "t-cbse12-4",
            "name": "Organic Chemistry (Aldehydes, Ketones & Amines)",
            "status": "weak",
            "masteryScore": 40,
            "weightage": "25%",
            "subtopics": ["Nucleophilic Addition Reactions Mechanism", "Aldol Condensation & Cannizzaro Reaction", "Diazonium Salts Synthetic Utility", "Distinction Tests (Tollens', Fehling's, Carbylamine)"]
        }
    ]
}

NEET_UG_SYLLABUS = {
    "id": "syl_neet_ug",
    "subjectName": "NEET-UG Medical Entrance - Biology, Chemistry & Physics",
    "code": "NEET-UG-PCB",
    "semester": "Medical Entrance",
    "credits": 6,
    "totalWeightage": "720 Marks",
    "objectives": [
        "Master the complete NEET syllabus across Biology, Chemistry, and Physics with strong conceptual clarity.",
        "Prioritize high-yield NCERT-based learning for physiology, genetics, organic chemistry, and mechanics.",
        "Build speed and accuracy with practice strategies for MCQ solving, application-based questions, and revision cycles."
    ],
    "modules": [
        {"module": "Biology - Human Physiology", "weightage": "25%", "focus": ["Body systems", "homeostasis", "endocrine regulation", "breathing and circulation"]},
        {"module": "Biology - Genetics & Evolution", "weightage": "20%", "focus": ["Mendelian inheritance", "DNA processes", "genetic disorders", "selection and evolution"]},
        {"module": "Biology - Plant Physiology", "weightage": "15%", "focus": ["Photosynthesis", "respiration", "growth regulators", "transpiration"]},
        {"module": "Chemistry - Physical Chemistry", "weightage": "15%", "focus": ["solutions", "equilibrium", "electrochemistry", "thermodynamics"]},
        {"module": "Chemistry - Organic Chemistry", "weightage": "15%", "focus": ["hydrocarbons", "biomolecules", "functional groups", "reaction mechanisms"]},
        {"module": "Physics - Mechanics & Optics", "weightage": "10%", "focus": ["motion", "work-energy", "optics", "wave phenomena"]}
    ],
    "topics": [
        {
            "id": "t-neet-1",
            "name": "Human Physiology & Organ Systems",
            "status": "mastered",
            "masteryScore": 94,
            "weightage": "25%",
            "subtopics": ["Cardiac Cycle, ECG & Blood Pressure Regulation", "Mechanism of Breathing & Gas Exchange in Alveoli", "Urine Formation via Counter-Current Mechanism", "Endocrine Hormones (Pituitary, Thyroid, Adrenal)"]
        },
        {
            "id": "t-neet-2",
            "name": "Genetics, Molecular Basis & Evolution",
            "status": "mastered",
            "masteryScore": 90,
            "weightage": "25%",
            "subtopics": ["Mendelian Dihybrid Inheritance & Chromosomal Disorders", "DNA Replication, Transcription & Genetic Code", "Operon Model (Lac Operon in E. coli)", "Hardy-Weinberg Principle & Natural Selection Patterns"]
        },
        {
            "id": "t-neet-3",
            "name": "Plant Physiology & Photosynthesis",
            "status": "weak",
            "masteryScore": 48,
            "weightage": "20%",
            "subtopics": ["Light Reactions: Cyclic vs Non-Cyclic Photophosphorylation", "Calvin Cycle (C3) vs Hatch-Slack (C4) Pathway", "Kreb's Cycle (TCA) & Electron Transport Chain (ETC)", "Plant Growth Regulators: Auxins, Gibberellins, ABA"]
        },
        {
            "id": "t-neet-4",
            "name": "Physical & Organic Chemistry for Medical",
            "status": "in-progress",
            "masteryScore": 72,
            "weightage": "15%",
            "subtopics": ["Chemical Equilibrium & Le Chatelier's Principle", "Buffer Solutions & Solubility Product (Ksp)", "Biomolecules: Amino Acids, Peptide Bonds, Nucleic Acids", "Classification of Elements & Periodic Trends in Radius"]
        },
        {
            "id": "t-neet-5",
            "name": "Medical Physics (Optics, Mechanics & Modern Physics)",
            "status": "weak",
            "masteryScore": 42,
            "weightage": "15%",
            "subtopics": ["Photoelectric Effect & de Broglie Wavelength", "Bohr Atomic Model Energy Levels in Hydrogen", "Compound Microscope Magnification & Prism Dispersion", "Semiconductor Diodes: Rectifiers & Zener Regulators"]
        },
        {
            "id": "t-neet-6",
            "name": "Human Reproduction & Development",
            "status": "in-progress",
            "masteryScore": 70,
            "weightage": "12%",
            "subtopics": ["Gametogenesis and menstrual cycle", "Fertilization and embryonic development", "Reproductive health and contraceptive methods", "Genetic disorders and inheritance patterns"]
        },
        {
            "id": "t-neet-7",
            "name": "Ecology, Environment & Biotechnology",
            "status": "in-progress",
            "masteryScore": 68,
            "weightage": "10%",
            "subtopics": ["Ecosystem dynamics and food chains", "Biodiversity and conservation", "Biotechnology: recombinant DNA and gene cloning", "Microbes in medicine and environment"]
        }
    ],
    "references": [
        "NCERT Biology, Chemistry & Physics (Class XI-XII)",
        "NEET official syllabus and previous-year chapters",
        "NTA mock tests and chapter-wise MCQ archives",
        "Key revision notes for physiology, genetics, and physical chemistry"
    ]
}

SSC_CGL_SYLLABUS = {
    "id": "syl_ssc_cgl",
    "subjectName": "SSC CGL (Tier 1 & Tier 2) - Quantitative, Reasoning & English",
    "code": "SSC-CGL-CORE",
    "semester": "Graduate Competitive",
    "credits": 5,
    "totalWeightage": "200 Marks (Tier 1)",
    "topics": [
        {
            "id": "t-ssc-1",
            "name": "Quantitative Aptitude (Arithmetic & Algebra)",
            "status": "mastered",
            "masteryScore": 88,
            "weightage": "30%",
            "subtopics": ["Percentage, Profit, Loss & Successive Discounts", "Time & Work, Pipes & Cisterns Efficiency Ratios", "Time, Speed & Distance (Trains, Boats & Streams)", "Algebraic Identities & Linear Systems"]
        },
        {
            "id": "t-ssc-2",
            "name": "Advanced Geometry, Trigonometry & Mensuration",
            "status": "weak",
            "masteryScore": 46,
            "weightage": "25%",
            "subtopics": ["Circle Theorems (Tangents, Chords, Cyclic Quads)", "Triangle Congruence, Similarity & Centroid Properties", "Heights and Distances & Trigonometric Identities", "Volume and Surface Area of Frustum, Cones & Spheres"]
        },
        {
            "id": "t-ssc-3",
            "name": "General Intelligence & Logical Reasoning",
            "status": "mastered",
            "masteryScore": 92,
            "weightage": "25%",
            "subtopics": ["Analogy, Classification & Number Series Patterns", "Syllogism (Venn Diagram & Truth Matrix Methods)", "Coding-Decoding & Blood Relations Tree", "Non-Verbal Pattern Folding & Dice Cubes"]
        },
        {
            "id": "t-ssc-4",
            "name": "English Comprehension & General Awareness",
            "status": "in-progress",
            "masteryScore": 70,
            "weightage": "20%",
            "subtopics": ["Spotting Errors (Subject-Verb Agreement, Prepositions)", "Idioms, Phrases, One-Word Substitutions & Antonyms", "Indian Constitution (Articles, Fundamental Rights)", "General Science & Indian Economic Indicators"]
        }
    ]
}

UPSC_IAS_SYLLABUS = {
    "id": "syl_upsc_ias",
    "subjectName": "UPSC Civil Services (IAS/IPS) - General Studies & CSAT",
    "code": "UPSC-CSE-GS",
    "semester": "Civil Services Prelims",
    "credits": 6,
    "totalWeightage": "200 Marks (GS) + 200 (CSAT)",
    "objectives": [
        "Cover the full UPSC CSE GS syllabus with balanced preparation across polity, history, geography, economy, environment, and current affairs.",
        "Strengthen answer writing and conceptual retention for static and dynamic subjects relevant to civil service prelims and mains.",
        "Develop CSAT and analytical capability through reasoning, comprehension, and data interpretation practice."
    ],
    "modules": [
        {"module": "Indian Polity & Governance", "weightage": "20%", "focus": ["Constitution", "parliament", "federalism", "judiciary", "governance"]},
        {"module": "Modern History", "weightage": "15%", "focus": ["freedom struggle", "reform movements", "colonial administration", "post-independence history"]},
        {"module": "Geography & Environment", "weightage": "20%", "focus": ["physical geography", "resources", "climate", "ecology", "disasters"]},
        {"module": "Economy & Budgeting", "weightage": "15%", "focus": ["GDP", "inflation", "fiscal policy", "banking", "agriculture", "social sector"]},
        {"module": "Science & Technology", "weightage": "10%", "focus": ["space technology", "AI", "biotech", "energy", "defence"]},
        {"module": "International Relations", "weightage": "10%", "focus": ["bilateral relations", "global institutions", "security issues", "diplomacy"]},
        {"module": "Ethics, Integrity & Aptitude", "weightage": "10%", "focus": ["values", "case studies", "public service ethics", "emotional intelligence"]}
    ],
    "topics": [
        {
            "id": "t-upsc-1",
            "name": "Indian Polity & Constitutional Governance",
            "status": "mastered",
            "masteryScore": 90,
            "weightage": "25%",
            "subtopics": ["Preamble, Fundamental Rights & DPSP Harmonious Construction", "Parliamentary Procedures, Money Bills & Joint Sessions", "Federal Structure, Inter-State Water Disputes & 7th Schedule", "Judicial Review, Basic Structure Doctrine & Writs"]
        },
        {
            "id": "t-upsc-2",
            "name": "Modern Indian History & Freedom Struggle",
            "status": "mastered",
            "masteryScore": 86,
            "weightage": "20%",
            "subtopics": ["1857 Revolt & British Administrative Shifts", "Socio-Religious Reform Movements (Raja Ram Mohan Roy, Arya Samaj)", "Gandhian Mass Movements (Non-Cooperation, Civil Disobedience, Quit India)", "Government of India Acts (1909, 1919, 1935)"]
        },
        {
            "id": "t-upsc-3",
            "name": "Ancient & Medieval Art, Culture & Architecture",
            "status": "weak",
            "masteryScore": 42,
            "weightage": "20%",
            "subtopics": ["Indus Valley Terracotta, Town Planning & Seals", "Nagara, Dravida & Vesara Temple Architecture", "Buddhist Stupas, Chaityas & Gandhara School of Art", "Mughal Architecture, Paintings & Bhakti/Sufi Literature"]
        },
        {
            "id": "t-upsc-4",
            "name": "Indian Economy, Fiscal Policy & Budgeting",
            "status": "weak",
            "masteryScore": 46,
            "weightage": "20%",
            "subtopics": ["Monetary Policy Committee (MPC) & Repo Rate Transmission", "Fiscal Deficit, FRBM Act & GST Council Architecture", "Balance of Payments (BoP), Current Account Deficit & Forex Reserves", "Inclusive Growth, Poverty Indices (MPI) & Agriculture Minimum Support Price (MSP)"]
        },
        {
            "id": "t-upsc-5",
            "name": "Environment, Biodiversity & Ecology",
            "status": "in-progress",
            "masteryScore": 76,
            "weightage": "15%",
            "subtopics": ["Ramsar Wetlands, Biosphere Reserves & National Parks", "Climate Change Treaties: UNFCCC, Paris Agreement & COP Goals", "Wildlife Protection Act 1972 & IUCN Red List Statuses", "Biodiversity Hotspots in India (Western Ghats, Eastern Himalayas)"]
        },
        {
            "id": "t-upsc-6",
            "name": "Geography of India & World",
            "status": "in-progress",
            "masteryScore": 71,
            "weightage": "18%",
            "subtopics": ["Physical geography, monsoon, and climate patterns", "Resource distribution and geospatial issues", "World geography and map-based analysis", "Natural hazards and disaster preparedness"]
        },
        {
            "id": "t-upsc-7",
            "name": "Science, Technology & Security",
            "status": "in-progress",
            "masteryScore": 69,
            "weightage": "12%",
            "subtopics": ["Space technology, satellites, and ISRO missions", "AI, cybersecurity, and digital governance", "Biotechnology, genomics, and health innovation", "Defence, energy, and strategic technology overview"]
        },
        {
            "id": "t-upsc-8",
            "name": "Ethics, Integrity & CSAT",
            "status": "in-progress",
            "masteryScore": 73,
            "weightage": "10%",
            "subtopics": ["Case studies, public service values, and integrity", "Logical reasoning and analytical ability", "Reading comprehension and data interpretation", "Decision-making under ethical and administrative dilemmas"]
        }
    ],
    "references": [
        "NCERTs for polity, geography, economy, and modern history",
        "UPSC CSE prelims and mains syllabus documents",
        "Government reports: Economic Survey, Budget, NITI Aayog notes",
        "The Hindu and PIB for current affairs synthesis"
    ]
}

GATE_CS_SYLLABUS = {
    "id": "syl_gate_cs",
    "subjectName": "GATE Computer Science & IT (CS Core)",
    "code": "GATE-CS-IT",
    "semester": "Engineering Entrance",
    "credits": 6,
    "totalWeightage": "100 Marks",
    "objectives": [
        "Master the full GATE CS syllabus across aptitude, mathematics, and core CS subjects.",
        "Build rigorous problem-solving ability for high-weightage topics like Algorithms, TOC, OS, DBMS, and CN.",
        "Strengthen conceptual clarity, formula recall, and exam-oriented revision for final-year engineering aspirants."
    ],
    "modules": [
        {"module": "General Aptitude", "weightage": "15%", "focus": ["Quantitative aptitude", "Logical reasoning", "Data interpretation", "Verbal ability"]},
        {"module": "Engineering Mathematics", "weightage": "15%", "focus": ["Discrete mathematics", "Probability", "Linear algebra", "Calculus and graphs"]},
        {"module": "Digital Logic", "weightage": "10%", "focus": ["Boolean algebra", "K-map", "Combinational and sequential circuits", "Number systems"]},
        {"module": "Computer Organization & Architecture", "weightage": "10%", "focus": ["Pipelining", "Cache", "Instruction sets", "Memory hierarchy"]},
        {"module": "Programming & Data Structures", "weightage": "15%", "focus": ["Arrays", "Stacks", "Queues", "Trees", "Hashing"]},
        {"module": "Algorithms", "weightage": "15%", "focus": ["Greedy", "Divide and conquer", "Dynamic programming", "Graph algorithms"]},
        {"module": "Theory of Computation", "weightage": "10%", "focus": ["Automata", "Regular languages", "CFGs", "Decidability"]},
        {"module": "Compiler Design", "weightage": "8%", "focus": ["Lexical analysis", "Parsing", "Syntax trees", "Code generation"]},
        {"module": "Operating Systems", "weightage": "10%", "focus": ["Scheduling", "Synchronization", "Deadlock", "Virtual memory"]},
        {"module": "Databases", "weightage": "8%", "focus": ["ER modeling", "SQL", "Normalization", "Transactions"]},
        {"module": "Computer Networks", "weightage": "10%", "focus": ["OSI/TCP-IP", "Routing", "TCP/UDP", "Application layer"]}
    ],
    "topics": [
        {
            "id": "t-gate-1",
            "name": "General Aptitude",
            "status": "in-progress",
            "masteryScore": 78,
            "weightage": "15%",
            "subtopics": ["Percentages, ratios, averages, and number systems", "Probability, permutations, combinations, and sequences", "Data interpretation and logical reasoning patterns", "Verbal ability: grammar, vocabulary, and reading comprehension"]
        },
        {
            "id": "t-gate-2",
            "name": "Engineering Mathematics",
            "status": "in-progress",
            "masteryScore": 74,
            "weightage": "15%",
            "subtopics": ["Discrete mathematics: sets, relations, functions, and graph theory", "Probability distributions and expectation", "Linear algebra: matrices, determinants, eigenvalues, and vector spaces", "Calculus: limits, derivatives, integrals, and optimization"]
        },
        {
            "id": "t-gate-3",
            "name": "Digital Logic",
            "status": "weak",
            "masteryScore": 52,
            "weightage": "10%",
            "subtopics": ["Boolean algebra, logic minimization, and Karnaugh maps", "Combinational circuits: adders, comparators, and multiplexers", "Sequential circuits: latches, flip-flops, counters, and registers", "Number systems, codes, and logic families"]
        },
        {
            "id": "t-gate-4",
            "name": "Computer Organization & Architecture",
            "status": "weak",
            "masteryScore": 56,
            "weightage": "10%",
            "subtopics": ["Instruction formats, addressing modes, and register transfer", "Instruction pipelining, hazards, and performance analysis", "Cache memory mapping and memory hierarchy optimization", "I/O organization, interrupts, and DMA"]
        },
        {
            "id": "t-gate-5",
            "name": "Programming & Data Structures",
            "status": "mastered",
            "masteryScore": 89,
            "weightage": "15%",
            "subtopics": ["Arrays, strings, linked lists, and stacks", "Queues, deques, trees, heaps, and hash tables", "Recursion, backtracking, and tree traversals", "Searching, sorting, and space-time complexity trade-offs"]
        },
        {
            "id": "t-gate-6",
            "name": "Algorithms",
            "status": "mastered",
            "masteryScore": 91,
            "weightage": "15%",
            "subtopics": ["Divide-and-conquer and greedy algorithms", "Dynamic programming: knapsack, LCS, and shortest paths", "Graph algorithms: BFS, DFS, MST, and shortest path", "NP-complete notions, reduction, and algorithmic proofs"]
        },
        {
            "id": "t-gate-7",
            "name": "Theory of Computation",
            "status": "weak",
            "masteryScore": 48,
            "weightage": "10%",
            "subtopics": ["Finite automata, regular expressions, and equivalence classes", "Context-free grammars, pushdown automata, and parsing", "Turing machines, decidability, and undecidability", "Pumping lemma and reduction-based proofs"]
        },
        {
            "id": "t-gate-8",
            "name": "Compiler Design",
            "status": "in-progress",
            "masteryScore": 66,
            "weightage": "8%",
            "subtopics": ["Lexical analysis, tokenization, and finite automata for scanning", "Parsing techniques: LL(1), LR(0), SLR(1), and LALR(1)", "Syntax-directed translation and semantic analysis", "Intermediate code generation, optimization, and target code generation"]
        },
        {
            "id": "t-gate-9",
            "name": "Operating Systems",
            "status": "mastered",
            "masteryScore": 88,
            "weightage": "10%",
            "subtopics": ["Process management, CPU scheduling, and multithreading", "Synchronization primitives, deadlocks, and resource allocation", "Memory management: paging, segmentation, and virtual memory", "File systems, I/O, and protection mechanisms"]
        },
        {
            "id": "t-gate-10",
            "name": "Databases",
            "status": "in-progress",
            "masteryScore": 77,
            "weightage": "8%",
            "subtopics": ["ER modeling, relational schema, and integrity constraints", "Relational algebra, SQL, and query optimization", "Normalization, functional dependencies, and decomposition", "Transactions, concurrency control, and recovery"]
        },
        {
            "id": "t-gate-11",
            "name": "Computer Networks",
            "status": "in-progress",
            "masteryScore": 73,
            "weightage": "10%",
            "subtopics": ["ISO-OSI and TCP/IP layered models", "Data link layer: framing, error control, and MAC protocols", "Network layer: IP addressing, routing, and congestion control", "Transport and application layers: TCP, UDP, DNS, and HTTP"]
        }
    ],
    "references": [
        "GATE official exam pattern and syllabus documentation",
        "NPTEL CS core courses: TOC, OS, DBMS, CN, Compiler Design",
        "Computer Science: An Overview by J. Glenn Brookshear",
        "Introduction to Algorithms — Cormen, Leiserson, Rivest, Stein",
        "Operating System Concepts — Silberschatz, Galvin, Gagne",
        "Database System Concepts — Korth, Silberschatz, Sudarshan",
        "Data Communications and Networking — Forouzan"
    ]
}

PRIMARY_5_SYLLABUS = {
    "id": "syl_primary_5",
    "subjectName": "Primary School (Classes 1-5) - Mathematics & Environmental Studies",
    "code": "PRI-CLASS-5",
    "semester": "Class 5th Annual",
    "credits": 4,
    "totalWeightage": "100 Marks",
    "topics": [
        {
            "id": "t-pri-1",
            "name": "Numbers, Place Value & Basic Operations",
            "status": "mastered",
            "masteryScore": 96,
            "weightage": "25%",
            "subtopics": ["7-Digit Numbers Reading, Writing & Place Value", "Addition, Subtraction & Long Division with Remainders", "Multiples, Factors, HCF & LCM by Factor Trees", "Roman Numerals up to C (100)"]
        },
        {
            "id": "t-pri-2",
            "name": "Fractions, Decimals & Money Math",
            "status": "weak",
            "masteryScore": 55,
            "weightage": "25%",
            "subtopics": ["Proper, Improper & Mixed Fractions Addition", "Decimals in Daily Life: Rupees, Paise, Metres & Centimetres", "Simple Word Problems on Buying & Selling", "Time Calculations (12-hour vs 24-hour Railway Clocks)"]
        },
        {
            "id": "t-pri-3",
            "name": "Environmental Studies: Plant & Animal Kingdom",
            "status": "mastered",
            "masteryScore": 92,
            "weightage": "25%",
            "subtopics": ["Super Senses of Animals (Sight, Smell, Hearing)", "Seed Dispersal by Wind, Water and Animals", "Food Chains & Producers, Consumers, Decomposers", "Water Cycle, Conservation & Rainwater Harvesting"]
        },
        {
            "id": "t-pri-4",
            "name": "Geography, Maps & Everyday Science",
            "status": "in-progress",
            "masteryScore": 75,
            "weightage": "25%",
            "subtopics": ["Cardinal Directions (North, South, East, West) & Map Symbols", "States and Union Territories of India", "States of Matter: Solid, Liquid, Gas & Solution Experiments", "Health, Hygiene & Balanced Diet Food Groups"]
        }
    ]
}

MIDDLE_8_SYLLABUS = {
    "id": "syl_middle_8",
    "subjectName": "Middle School (Classes 6-8) - Integrated Science & Math",
    "code": "MID-CLASS-8",
    "semester": "Class 8th Annual",
    "credits": 5,
    "totalWeightage": "100 Marks",
    "topics": [
        {
            "id": "t-mid-1",
            "name": "Rational Numbers, Linear Equations & Geometry",
            "status": "mastered",
            "masteryScore": 88,
            "weightage": "25%",
            "subtopics": ["Properties of Rational Numbers (Closure, Commutative, Associative)", "Solving Linear Equations in One Variable with Fractions", "Understanding Quadrilaterals: Parallelogram, Rhombus, Trapezium", "Square Roots by Prime Factorisation & Long Division Method"]
        },
        {
            "id": "t-mid-2",
            "name": "Comparing Quantities & Algebraic Expressions",
            "status": "weak",
            "masteryScore": 50,
            "weightage": "25%",
            "subtopics": ["Percentage, Discount, Sales Tax / GST Calculations", "Compound Interest Formula & Annual vs Semi-Annual Compounding", "Multiplication of Polynomials & Standard Algebraic Identities", "Factorisation using Splitting the Middle Term"]
        },
        {
            "id": "t-mid-3",
            "name": "Physics: Force, Pressure & Sound",
            "status": "in-progress",
            "masteryScore": 76,
            "weightage": "25%",
            "subtopics": ["Contact vs Non-Contact Forces (Friction, Electrostatic, Gravity)", "Atmospheric Pressure & Barometer Working", "Sound Propagation through Solids, Liquids and Gases", "Amplitude, Frequency, Pitch & Noise Pollution Hazards"]
        },
        {
            "id": "t-mid-4",
            "name": "Biology & Chemistry: Cell Structure & Metals/Non-Metals",
            "status": "mastered",
            "masteryScore": 90,
            "weightage": "25%",
            "subtopics": ["Plant Cell vs Animal Cell (Cell Wall, Plastids, Vacuoles)", "Microorganisms: Friendly Bacteria vs Harmful Pathogens", "Physical & Chemical Properties of Metals (Malleability, Ductility)", "Reactions of Metals with Acids and Oxygen (Reactivity Series)"]
        }
    ]
}

# -------------------------------------------------------------
# LEARNING DNA & PERSONA PROFILES
# -------------------------------------------------------------

LEARNING_DNA = {
    "studentId": "std_rahul_001",
    "primaryLearningStyle": "Visual & Active Problem Solving",
    "learningSpeed": 84,
    "attentionScore": 76,
    "consistencyScore": 72,
    "retentionRate": 81,
    "preferredTime": "Evening (6:00 PM - 10:00 PM)",
    "optimalSessionDuration": "45 Minutes (Pomodoro)",
    "radarMetrics": [
        {"metric": "Conceptual Grasp", "score": 85},
        {"metric": "Analytical Speed", "score": 78},
        {"metric": "Exam Stamina", "score": 70},
        {"metric": "Syntax Accuracy", "score": 92},
        {"metric": "Error Diagnosis", "score": 82},
        {"metric": "Retention", "score": 80}
    ],
    "history": [
        {"day": "Day 1", "speed": 60, "attention": 50, "consistency": 40},
        {"day": "Day 4", "speed": 68, "attention": 60, "consistency": 55},
        {"day": "Day 8", "speed": 75, "attention": 70, "consistency": 65},
        {"day": "Day 12", "speed": 84, "attention": 76, "consistency": 72}
    ]
}

# -------------------------------------------------------------
# MULTI-SUBJECT QUIZ BANK
# -------------------------------------------------------------

QUIZ_BANK = {
    # UPSC Civil Services
    "Indian Polity & Constitutional Governance": [
        {
            "id": "q-upsc-polity-1",
            "topic": "Indian Polity & Constitutional Governance",
            "question": "Which Article of the Constitution provides the right to move the Supreme Court for enforcement of Fundamental Rights?",
            "options": ["Article 14", "Article 19", "Article 32", "Article 226"],
            "correctAnswer": 2,
            "explanation": "Article 32 guarantees the right to constitutional remedies in the Supreme Court for enforcement of Fundamental Rights. Article 226 gives High Courts a broader writ jurisdiction."
        },
        {
            "id": "q-upsc-polity-2",
            "topic": "Indian Polity & Constitutional Governance",
            "question": "When the Lok Sabha passes a Money Bill, how long may the Rajya Sabha retain it before returning it with recommendations?",
            "options": ["7 days", "14 days", "30 days", "Until the next joint sitting"],
            "correctAnswer": 1,
            "explanation": "Under Article 109, the Rajya Sabha must return a Money Bill within 14 days. The Lok Sabha may accept or reject its recommendations."
        },
        {
            "id": "q-upsc-polity-3",
            "topic": "Indian Polity & Constitutional Governance",
            "question": "Which Supreme Court judgment established that Parliament cannot use its amending power to destroy the Constitution's basic structure?",
            "options": [
                "Golaknath v. State of Punjab",
                "Kesavananda Bharati v. State of Kerala",
                "Maneka Gandhi v. Union of India",
                "Minerva Mills v. Union of India"
            ],
            "correctAnswer": 1,
            "explanation": "The 1973 Kesavananda Bharati judgment held that Parliament may amend the Constitution under Article 368 but cannot alter its basic structure."
        },
        {
            "id": "q-upsc-polity-4",
            "topic": "Indian Polity & Constitutional Governance",
            "question": "Which statement about the Directive Principles of State Policy is correct?",
            "options": [
                "They are enforceable by courts in the same way as Fundamental Rights.",
                "They are non-justiciable, but Article 37 declares them fundamental in the governance of the country.",
                "They apply only to state governments, not the Union.",
                "They may be amended only through a constitutional amendment."
            ],
            "correctAnswer": 1,
            "explanation": "Article 37 makes the Directive Principles non-justiciable while requiring the State to apply them in making laws and recognizing them as fundamental to governance."
        },
        {
            "id": "q-upsc-polity-5",
            "topic": "Indian Polity & Constitutional Governance",
            "question": "Which writ may a court issue to require that a person who is detained be brought before it to examine the legality of the detention?",
            "options": ["Mandamus", "Certiorari", "Prohibition", "Habeas corpus"],
            "correctAnswer": 3,
            "explanation": "Habeas corpus requires the detaining authority to produce the detained person before the court so that the legality of the detention can be examined."
        }
    ],
    "Modern Indian History & Freedom Struggle": [
        {
            "id": "q-upsc-history-1",
            "topic": "Modern Indian History & Freedom Struggle",
            "question": "Which feature did the Government of India Act, 1919 introduce in the provinces?",
            "options": [
                "Provincial autonomy",
                "Dyarchy, with subjects divided between transferred and reserved categories",
                "A federal court with original jurisdiction",
                "Universal adult franchise"
            ],
            "correctAnswer": 1,
            "explanation": "The 1919 Act introduced dyarchy in the provinces, dividing provincial subjects into transferred and reserved categories."
        },
        {
            "id": "q-upsc-history-2",
            "topic": "Modern Indian History & Freedom Struggle",
            "question": "The immediate trigger associated with the outbreak of the Revolt of 1857 was:",
            "options": [
                "The annexation of Awadh",
                "The introduction of the greased Enfield rifle cartridges",
                "The abolition of the Mughal emperor's title",
                "The General Service Enlistment Act"
            ],
            "correctAnswer": 1,
            "explanation": "The cartridge controversy—cartridges believed to be greased with cow and pig fat—triggered the uprising among sepoys, against a wider background of grievances."
        },
        {
            "id": "q-upsc-history-3",
            "topic": "Modern Indian History & Freedom Struggle",
            "question": "At which session did the Indian National Congress declare Purna Swaraj as its goal?",
            "options": ["Calcutta, 1906", "Lucknow, 1916", "Lahore, 1929", "Karachi, 1931"],
            "correctAnswer": 2,
            "explanation": "At its Lahore session in December 1929, presided over by Jawaharlal Nehru, the Congress adopted the goal of Purna Swaraj."
        },
        {
            "id": "q-upsc-history-4",
            "topic": "Modern Indian History & Freedom Struggle",
            "question": "The Quit India resolution was adopted by the All India Congress Committee in August 1942 at:",
            "options": ["Lahore", "Bombay", "Calcutta", "Allahabad"],
            "correctAnswer": 1,
            "explanation": "The All India Congress Committee adopted the Quit India resolution in Bombay on 8 August 1942; Gandhi called for the people to 'Do or Die'."
        },
        {
            "id": "q-upsc-history-5",
            "topic": "Modern Indian History & Freedom Struggle",
            "question": "Which provision is most closely associated with the Government of India Act, 1935?",
            "options": [
                "Introduction of dyarchy in the provinces",
                "Provincial autonomy and a proposed all-India federation",
                "Creation of the Constituent Assembly",
                "Introduction of separate electorates for the first time"
            ],
            "correctAnswer": 1,
            "explanation": "The 1935 Act introduced provincial autonomy and proposed an all-India federation, which did not come into operation."
        }
    ],
    "Ancient & Medieval Art, Culture & Architecture": [
        {
            "id": "q-upsc-culture-1",
            "topic": "Ancient & Medieval Art, Culture & Architecture",
            "question": "The Great Stupa at Sanchi is generally associated with its original commissioning under:",
            "options": ["Kanishka", "Ashoka", "Harshavardhana", "Chandragupta II"],
            "correctAnswer": 1,
            "explanation": "The original stupa is traditionally associated with Mauryan emperor Ashoka; later additions and enlargements shaped the monument visible today."
        },
        {
            "id": "q-upsc-culture-2",
            "topic": "Ancient & Medieval Art, Culture & Architecture",
            "question": "A curvilinear shikhara over the sanctum is a characteristic feature commonly associated with which temple style?",
            "options": ["Nagara", "Dravida", "Vesara only", "Indo-Islamic"],
            "correctAnswer": 0,
            "explanation": "The Nagara style of North India is commonly characterized by a curvilinear shikhara above the garbhagriha."
        },
        {
            "id": "q-upsc-culture-3",
            "topic": "Ancient & Medieval Art, Culture & Architecture",
            "question": "Gandhara Buddhist sculpture is especially known for combining Buddhist themes with strong influences from:",
            "options": ["Greek and Roman artistic traditions", "Chola bronze casting alone", "Mughal miniature painting", "Persian calligraphy alone"],
            "correctAnswer": 0,
            "explanation": "Gandhara art, developed in the north-west, is noted for Greco-Roman stylistic influence, including naturalistic forms and drapery."
        },
        {
            "id": "q-upsc-culture-4",
            "topic": "Ancient & Medieval Art, Culture & Architecture",
            "question": "Which statement best describes the broad distinction between a Buddhist chaitya and a vihara?",
            "options": [
                "A chaitya was a prayer hall, while a vihara was primarily a monastic residence.",
                "A chaitya was a royal court, while a vihara was a market.",
                "Both terms refer exclusively to Hindu temple towers.",
                "A vihara was a stupa relic chamber, while a chaitya was a water tank."
            ],
            "correctAnswer": 0,
            "explanation": "In Buddhist rock-cut architecture, chaityas generally served as prayer or worship halls, while viharas served as monasteries or residences."
        },
        {
            "id": "q-upsc-culture-5",
            "topic": "Ancient & Medieval Art, Culture & Architecture",
            "question": "The Bhakti and Sufi traditions in medieval India shared which broad characteristic?",
            "options": [
                "Emphasis on personal devotion and spiritual experience",
                "Rejection of all vernacular languages",
                "Exclusive reliance on royal patronage",
                "A common rule that devotional practice required court service"
            ],
            "correctAnswer": 0,
            "explanation": "Many Bhakti and Sufi traditions emphasized personal devotion, spiritual experience, and accessible forms of teaching, though they were diverse movements."
        }
    ],
    "Indian Economy, Fiscal Policy & Budgeting": [
        {
            "id": "q-upsc-economy-1",
            "topic": "Indian Economy, Fiscal Policy & Budgeting",
            "question": "Fiscal deficit is broadly measured as total government expenditure minus:",
            "options": [
                "Revenue receipts only",
                "Total receipts excluding borrowings",
                "Tax revenue only",
                "Interest payments"
            ],
            "correctAnswer": 1,
            "explanation": "Fiscal deficit represents the gap between total expenditure and total receipts excluding borrowings; it indicates the government's borrowing requirement."
        },
        {
            "id": "q-upsc-economy-2",
            "topic": "Indian Economy, Fiscal Policy & Budgeting",
            "question": "The Monetary Policy Committee's primary statutory mandate under the RBI Act is to:",
            "options": [
                "Set the Union government's annual tax rates",
                "Maintain price stability while keeping in mind the objective of growth",
                "Approve all state government budgets",
                "Determine the exchange rate at a fixed level"
            ],
            "correctAnswer": 1,
            "explanation": "The amended RBI Act provides for a flexible inflation-targeting framework: the MPC determines the policy rate needed to achieve the inflation target while keeping growth in mind."
        },
        {
            "id": "q-upsc-economy-3",
            "topic": "Indian Economy, Fiscal Policy & Budgeting",
            "question": "Which constitutional Article provides for the Finance Commission?",
            "options": ["Article 110", "Article 148", "Article 280", "Article 324"],
            "correctAnswer": 2,
            "explanation": "Article 280 provides for the President to constitute a Finance Commission, generally every five years or earlier."
        },
        {
            "id": "q-upsc-economy-4",
            "topic": "Indian Economy, Fiscal Policy & Budgeting",
            "question": "Under the repo arrangement, the Reserve Bank of India generally:",
            "options": [
                "Lends funds to banks against eligible securities",
                "Collects income tax directly from households",
                "Guarantees every corporate bond",
                "Sets the expenditure ceiling for state budgets"
            ],
            "correctAnswer": 0,
            "explanation": "The repo rate is the rate at which the RBI lends short-term funds to banks against eligible collateral under the liquidity framework."
        },
        {
            "id": "q-upsc-economy-5",
            "topic": "Indian Economy, Fiscal Policy & Budgeting",
            "question": "The GST Council is established under which constitutional Article?",
            "options": ["Article 263", "Article 279A", "Article 280", "Article 301"],
            "correctAnswer": 1,
            "explanation": "Article 279A provides for the GST Council, a constitutional forum comprising Union and state representatives."
        }
    ],
    "Environment, Biodiversity & Ecology": [
        {
            "id": "q-upsc-environment-1",
            "topic": "Environment, Biodiversity & Ecology",
            "question": "The Ramsar Convention is an international treaty primarily concerned with:",
            "options": [
                "Conservation and wise use of wetlands",
                "Trade in endangered wildlife specimens",
                "Control of transboundary air pollution",
                "Protection of the ozone layer"
            ],
            "correctAnswer": 0,
            "explanation": "The Ramsar Convention provides an international framework for the conservation and wise use of wetlands."
        },
        {
            "id": "q-upsc-environment-2",
            "topic": "Environment, Biodiversity & Ecology",
            "question": "Under the widely used Conservation International criteria, a biodiversity hotspot must have at least 1,500 endemic vascular plant species and have lost at least what share of its original natural vegetation?",
            "options": ["30%", "50%", "70%", "90%"],
            "correctAnswer": 2,
            "explanation": "The criteria require at least 1,500 endemic vascular plant species and loss of at least 70% of the area's original natural vegetation."
        },
        {
            "id": "q-upsc-environment-3",
            "topic": "Environment, Biodiversity & Ecology",
            "question": "The Convention on Biological Diversity (CBD) has how many principal objectives?",
            "options": [
                "One: wildlife trade regulation",
                "Two: forest protection and carbon pricing",
                "Three: conservation, sustainable use, and fair benefit-sharing",
                "Four: including a global ban on all resource use"
            ],
            "correctAnswer": 2,
            "explanation": "The CBD's three objectives are conservation of biological diversity, sustainable use of its components, and fair and equitable sharing of benefits from genetic resources."
        },
        {
            "id": "q-upsc-environment-4",
            "topic": "Environment, Biodiversity & Ecology",
            "question": "The IUCN Red List primarily provides:",
            "options": [
                "A global assessment of the extinction risk of species",
                "A binding list of protected areas in every country",
                "A schedule of India's national parks",
                "A permit system for international wildlife trade"
            ],
            "correctAnswer": 0,
            "explanation": "The IUCN Red List assesses species' global extinction risk; it is not itself a domestic law or a national protected-area register."
        },
        {
            "id": "q-upsc-environment-5",
            "topic": "Environment, Biodiversity & Ecology",
            "question": "The Wildlife (Protection) Act, 1972 is a key Indian law providing for:",
            "options": [
                "Protection of wild animals, birds, and plants, with provisions for protected areas",
                "Regulation of all agricultural fertilizer use",
                "International control of greenhouse-gas emissions",
                "The constitutional creation of the Central Pollution Control Board"
            ],
            "correctAnswer": 0,
            "explanation": "The Act provides a legal framework for protection of specified wildlife and plants, and for protected areas such as sanctuaries and national parks."
        }
    ],

    # DBMS
    "Transactions": [
        {
            "id": "q-tx-1",
            "topic": "Transactions",
            "question": "Which ACID property guarantees that a transaction's operations are either all committed or completely rolled back?",
            "options": ["Atomicity", "Consistency", "Isolation", "Durability"],
            "correctAnswer": 0,
            "explanation": "Atomicity states that all operations of a transaction must either complete successfully or have no effect at all (all-or-nothing principle)."
        },
        {
            "id": "q-tx-2",
            "topic": "Transactions",
            "question": "In conflict serializability, two actions are considered in conflict if they belong to different transactions, access the same item, and at least one is a:",
            "options": ["Read operation", "Write operation", "Abort operation", "Commit operation"],
            "correctAnswer": 1,
            "explanation": "Two operations conflict if they are ordered by different transactions on the same data item and at least one is a Write (W-R, R-W, or W-W)."
        },
        {
            "id": "q-tx-3",
            "topic": "Transactions",
            "question": "What is the primary guarantee provided by the Strict Two-Phase Locking (Strict 2PL) protocol?",
            "options": [
                "It eliminates all deadlocks completely without waiting",
                "It prevents cascading aborts by holding all exclusive locks until transaction commit",
                "It guarantees maximum concurrency with zero lock contention",
                "It allows transactions to release write locks during the shrinking phase"
            ],
            "correctAnswer": 1,
            "explanation": "Strict 2PL prevents cascading rollbacks by holding all exclusive (X) locks until the transaction ends (commit or abort)."
        },
        {
            "id": "q-tx-4",
            "topic": "Transactions",
            "question": "Which graph-based method is employed to test whether a given concurrent schedule is Conflict Serializable?",
            "options": ["Wait-For Graph", "Precedence (Serialization) Graph", "Resource Allocation Graph", "State Transition Graph"],
            "correctAnswer": 1,
            "explanation": "A schedule is conflict serializable if and only if its precedence graph contains no directed cycles."
        },
        {
            "id": "q-tx-5",
            "topic": "Transactions",
            "question": "Under Write-Ahead Logging (WAL), what must be written to stable storage before a dirty data page is flushed to disk?",
            "options": [
                "The corresponding log record containing undo/redo entries",
                "The entire operating system kernel buffer pool",
                "A full database checkpoint dump",
                "An index reconstruction table"
            ],
            "correctAnswer": 0,
            "explanation": "WAL rules mandate that log records describing a change must reach persistent storage before the modified data page is written to disk."
        }
    ],
    "Normalization": [
        {
            "id": "q-nm-1",
            "topic": "Normalization",
            "question": "A relation is in Second Normal Form (2NF) if and only if it is in 1NF and contains no:",
            "options": [
                "Transitive dependencies",
                "Partial functional dependencies on any candidate key",
                "Multi-valued dependencies",
                "Non-prime attributes"
            ],
            "correctAnswer": 1,
            "explanation": "2NF requires that no non-prime attribute is functionally dependent on a proper subset of any candidate key."
        },
        {
            "id": "q-nm-2",
            "topic": "Normalization",
            "question": "For a relation R to be in Boyce-Codd Normal Form (BCNF), for every non-trivial functional dependency X -> Y, X must be a:",
            "options": ["Primary key only", "Superkey of R", "Single atomic attribute", "Foreign key to another table"],
            "correctAnswer": 1,
            "explanation": "In BCNF, every determinant X in non-trivial FD X -> Y must strictly be a superkey of the relation."
        },
        {
            "id": "q-nm-3",
            "topic": "Normalization",
            "question": "Which property can ALWAYS be preserved during 3NF decomposition, but is NOT always achievable in BCNF?",
            "options": ["Lossless Join", "Dependency Preservation", "Elimination of all nulls", "Zero storage overhead"],
            "correctAnswer": 1,
            "explanation": "3NF synthesis always guarantees both Lossless Join and Dependency Preservation. BCNF guarantees Lossless Join but cannot always preserve FDs."
        },
        {
            "id": "q-nm-4",
            "topic": "Normalization",
            "question": "Given Armstrong's Axioms, which inference rule states that if X -> Y and Y -> Z, then X -> Z?",
            "options": ["Augmentation", "Reflexivity", "Transitivity", "Decomposition"],
            "correctAnswer": 2,
            "explanation": "The Transitivity rule states that if X determines Y and Y determines Z, then X determines Z."
        },
        {
            "id": "q-nm-5",
            "topic": "Normalization",
            "question": "What is the primary operational disadvantage of excessive over-normalization in high-throughput transactional systems?",
            "options": [
                "High storage footprint due to duplicated strings",
                "High join computational overhead when reconstructing records for queries",
                "Inability to define foreign key constraints",
                "Increased probability of insertion anomalies"
            ],
            "correctAnswer": 1,
            "explanation": "Over-normalizing splits data across many tables, forcing frequent expensive multi-table JOIN operations that hurt query read latency."
        }
    ],

    # OPERATING SYSTEMS
    "Process Management & CPU Scheduling": [
        {
            "id": "q-os-1",
            "topic": "Process Management & CPU Scheduling",
            "question": "What CPU scheduling algorithm gives the minimum average waiting time for a given set of processes with known burst times?",
            "options": ["First-Come First-Served (FCFS)", "Shortest Job First (SJF)", "Round Robin (RR)", "Priority Scheduling"],
            "correctAnswer": 1,
            "explanation": "SJF (and its preemptive version SRTF) is mathematically provable to yield the minimum average waiting time."
        },
        {
            "id": "q-os-2",
            "topic": "Process Management & CPU Scheduling",
            "question": "In Round Robin scheduling, what happens if the time quantum is chosen to be extremely large?",
            "options": [
                "It degenerates into First-Come First-Served (FCFS)",
                "The CPU experiences frequent context-switch thrashing",
                "Every process experiences starvation",
                "The system response time becomes instantaneous"
            ],
            "correctAnswer": 0,
            "explanation": "If the time slice is larger than the longest burst time, no process is preempted, making it behave identically to FCFS."
        },
        {
            "id": "q-os-3",
            "topic": "Process Management & CPU Scheduling",
            "question": "Which of the following information is NOT typically stored in a Process Control Block (PCB)?",
            "options": [
                "Process State & Program Counter",
                "CPU Register values",
                "List of all users currently logged into the web server",
                "Memory management information (base/limit registers or page tables)"
            ],
            "correctAnswer": 2,
            "explanation": "PCB stores process-specific state (PC, registers, state, open files, memory maps), not global server user lists."
        },
        {
            "id": "q-os-4",
            "topic": "Process Management & CPU Scheduling",
            "question": "What is the primary overhead associated with frequent CPU context switching?",
            "options": [
                "Saving and restoring registers, flushing TLB, and cache invalidation",
                "Physical degradation of hard drive spindle bearings",
                "Recompilation of source code during execution",
                "Reinstallation of operating system device drivers"
            ],
            "correctAnswer": 0,
            "explanation": "Context switching incurs CPU time saving/restoring register state and costs from CPU cache pollution and TLB invalidation."
        },
        {
            "id": "q-os-5",
            "topic": "Process Management & CPU Scheduling",
            "question": "Which scheduling algorithm was specifically designed to prevent low-priority process starvation?",
            "options": ["Multi-Level Feedback Queue with Aging", "Non-preemptive Priority without Aging", "Strict FCFS", "Random Selection"],
            "correctAnswer": 0,
            "explanation": "Aging gradually increases the priority of processes that wait in the system for a long time, preventing starvation."
        }
    ],
    "Process Synchronization & Concurrency": [
        {
            "id": "q-sync-1",
            "topic": "Process Synchronization & Concurrency",
            "question": "Which three requirements must any valid solution to the Critical Section problem strictly satisfy?",
            "options": [
                "Mutual Exclusion, Progress, and Bounded Waiting",
                "Atomicity, Consistency, and Durability",
                "Serializability, Deadlock, and Paging",
                "High Speed, Low Memory, and Encryption"
            ],
            "correctAnswer": 0,
            "explanation": "Any correct critical section solution must guarantee Mutual Exclusion, Progress, and Bounded Waiting."
        },
        {
            "id": "q-sync-2",
            "topic": "Process Synchronization & Concurrency",
            "question": "What is the key difference between a Binary Semaphore and a Mutex Lock?",
            "options": [
                "A Mutex has ownership semantics (only the locking thread can unlock it), while a Semaphore can be signaled by any thread",
                "Semaphores only operate on 64-bit architectures",
                "Mutex locks can only take values between 0 and 100",
                "Semaphores are strictly implemented in hardware microcode"
            ],
            "correctAnswer": 0,
            "explanation": "A mutex can only be released by the thread that acquired it. A semaphore has no ownership and is a signaling mechanism."
        },
        {
            "id": "q-sync-3",
            "topic": "Process Synchronization & Concurrency",
            "question": "In Peterson's solution for two processes, what shared variables are used to ensure mutual exclusion?",
            "options": [
                "int turn; boolean flag[2];",
                "int mutex; int counter;",
                "semaphore S; condition_var cv;",
                "file descriptor array"
            ],
            "correctAnswer": 0,
            "explanation": "Peterson's algorithm relies on 'turn' (whose turn it is) and 'flag[2]' (intent of a process to enter the critical section)."
        },
        {
            "id": "q-sync-4",
            "topic": "Process Synchronization & Concurrency",
            "question": "What happens when wait() (or P operation) is invoked on a counting semaphore whose current integer value is 0?",
            "options": [
                "The invoking process is blocked and placed in the semaphore's wait queue",
                "The semaphore value becomes -1 and the process continues immediately",
                "The operating system restarts the kernel",
                "The process terminates with an illegal instruction exception"
            ],
            "correctAnswer": 0,
            "explanation": "When value <= 0, wait() decrements and blocks the calling process until another process calls signal() (V operation)."
        },
        {
            "id": "q-sync-5",
            "topic": "Process Synchronization & Concurrency",
            "question": "In the Classic Dining Philosophers problem, what condition causes a deadlock if all 5 philosophers act simultaneously?",
            "options": [
                "Every philosopher simultaneously picks up their left chopstick and waits for the right chopstick",
                "A philosopher drops a chopstick on the floor",
                "All philosophers decide to think indefinitely",
                "The spaghetti runs out of the shared bowl"
            ],
            "correctAnswer": 0,
            "explanation": "If every philosopher grabs their left fork concurrently, a circular wait occurs where each holds one fork and waits for the next."
        }
    ],
    "Deadlocks & Avoidance Algorithms": [
        {
            "id": "q-dl-1",
            "topic": "Deadlocks & Avoidance Algorithms",
            "question": "Which of the following is NOT one of the 4 Coffman conditions required for a deadlock to exist?",
            "options": [
                "Mutual Exclusion",
                "Hold and Wait",
                "Preemption Allowed",
                "Circular Wait"
            ],
            "correctAnswer": 2,
            "explanation": "The 4 conditions are Mutual Exclusion, Hold and Wait, NO Preemption, and Circular Wait. If preemption is allowed, deadlocks cannot occur."
        },
        {
            "id": "q-dl-2",
            "topic": "Deadlocks & Avoidance Algorithms",
            "question": "What is the core principle of Dijkstra's Banker's Algorithm for deadlock avoidance?",
            "options": [
                "Allocate resources only if the resulting system state remains in a SAFE state",
                "Kill the lowest-priority process whenever resource contention exceeds 80%",
                "Format memory banks periodically to prevent resource circularities",
                "Deny all resource requests until all prior processes finish"
            ],
            "correctAnswer": 0,
            "explanation": "Banker's Algorithm tests if allocating resources will leave the system in a safe state (a sequence exists where all processes can finish)."
        },
        {
            "id": "q-dl-3",
            "topic": "Deadlocks & Avoidance Algorithms",
            "question": "In a Resource Allocation Graph (RAG) where each resource type has ONLY ONE instance, what does the presence of a cycle signify?",
            "options": [
                "A deadlock definitely exists",
                "A deadlock might exist if another cycle appears",
                "The system is guaranteed to be in a safe state",
                "The CPU has entered an infinite spinlock"
            ],
            "correctAnswer": 0,
            "explanation": "For single-instance resource systems, a cycle in the RAG is both necessary and sufficient for a deadlock."
        },
        {
            "id": "q-dl-4",
            "topic": "Deadlocks & Avoidance Algorithms",
            "question": "How can the 'Circular Wait' condition be mathematically prevented in system design?",
            "options": [
                "By imposing a strict global total ordering on all resource types and requiring processes to request in increasing order",
                "By allocating unlimited RAM to every user process",
                "By disabling multitasking and running one program at a time",
                "By ignoring lock acquisitions"
            ],
            "correctAnswer": 0,
            "explanation": "Imposing a linear resource ordering F: R -> N and requiring requests in strictly increasing numerical order breaks circular wait."
        },
        {
            "id": "q-dl-5",
            "topic": "Deadlocks & Avoidance Algorithms",
            "question": "What is the key disadvantage of Deadlock Prevention compared to Deadlock Detection & Recovery?",
            "options": [
                "Prevention leads to lower device utilization and reduced system throughput",
                "Prevention consumes 100% of the CPU execution cycle",
                "Prevention cannot be coded in modern operating systems",
                "Prevention causes memory leak exceptions"
            ],
            "correctAnswer": 0,
            "explanation": "Deadlock prevention restricts how resources are requested, which artificially lowers concurrency and resource utilization."
        }
    ],

    # COMPUTER NETWORKS
    "Network Layer & Routing Protocols": [
        {
            "id": "q-net-1",
            "topic": "Network Layer & Routing Protocols",
            "question": "What is the network address for the host IP 192.168.10.74 with subnet mask 255.255.255.192 (/26)?",
            "options": ["192.168.10.0", "192.168.10.64", "192.168.10.128", "192.168.10.72"],
            "correctAnswer": 1,
            "explanation": "74 in binary is 01001010. Mask 192 is 11000000. Bitwise AND gives 01000000 = 64, so network address is 192.168.10.64."
        },
        {
            "id": "q-net-2",
            "topic": "Network Layer & Routing Protocols",
            "question": "Which algorithm is utilized by the Open Shortest Path First (OSPF) Link-State routing protocol?",
            "options": ["Bellman-Ford Algorithm", "Dijkstra's Shortest Path Algorithm", "Floyd-Warshall Algorithm", "Kruskal's Algorithm"],
            "correctAnswer": 1,
            "explanation": "OSPF is a link-state routing protocol that runs Dijkstra's algorithm to compute the shortest path tree from each router."
        },
        {
            "id": "q-net-3",
            "topic": "Network Layer & Routing Protocols",
            "question": "What classic problem occurs in Distance Vector routing protocols like RIP when a network link fails?",
            "options": ["Count-to-Infinity Problem", "Buffer Overflow", "SYN Flood", "Packet Fragmentation"],
            "correctAnswer": 0,
            "explanation": "Distance Vector routing suffers from slow convergence and routing loops called the count-to-infinity problem when links break."
        },
        {
            "id": "q-net-4",
            "topic": "Network Layer & Routing Protocols",
            "question": "Which protocol is responsible for resolving a known IPv4 address to a physical MAC address on a local area network?",
            "options": ["DNS", "DHCP", "ARP (Address Resolution Protocol)", "NAT"],
            "correctAnswer": 2,
            "explanation": "ARP broadcasts a request on the local link to find the MAC address corresponding to a target IP address."
        },
        {
            "id": "q-net-5",
            "topic": "Network Layer & Routing Protocols",
            "question": "In IPv4 header fields, what is the role of Time to Live (TTL)?",
            "options": [
                "It specifies the timestamp when the packet was created",
                "It prevents packets from circulating indefinitely in routing loops by decrementing at every hop",
                "It sets the maximum download speed of the TCP connection",
                "It measures the latency between client and server"
            ],
            "correctAnswer": 1,
            "explanation": "Each router decrements the TTL by 1. When TTL reaches 0, the packet is discarded and an ICMP Time Exceeded message is sent."
        }
    ],

    # MACHINE LEARNING
    "Deep Learning & Neural Networks": [
        {
            "id": "q-dl-nn-1",
            "topic": "Deep Learning & Neural Networks",
            "question": "Why is the ReLU (Rectified Linear Unit) activation function preferred over Sigmoid in deep neural networks?",
            "options": [
                "It mitigates the vanishing gradient problem for positive inputs and computes faster",
                "It guarantees output bounded strictly between 0 and 1",
                "It automatically prunes redundant weights during initialization",
                "It eliminates the need for backpropagation"
            ],
            "correctAnswer": 0,
            "explanation": "Sigmoid saturates for large values (derivative near 0), causing vanishing gradients. ReLU has constant derivative of 1 for x > 0."
        },
        {
            "id": "q-dl-nn-2",
            "topic": "Deep Learning & Neural Networks",
            "question": "What is the primary role of the Backpropagation algorithm in training multi-layer perceptrons?",
            "options": [
                "Applying the calculus chain rule to calculate gradients of the loss with respect to each weight",
                "Sorting training input examples alphabetically",
                "Compressing PNG image files before inference",
                "Translating high-level Python code to binary machine instructions"
            ],
            "correctAnswer": 0,
            "explanation": "Backpropagation computes the partial derivative (gradient) of the loss function with respect to each network parameter via chain rule."
        },
        {
            "id": "q-dl-nn-3",
            "topic": "Deep Learning & Neural Networks",
            "question": "Which regularization technique randomly deactivates a fraction of neurons during training to prevent co-adaptation?",
            "options": ["Batch Normalization", "Dropout", "Early Stopping", "Gradient Clipping"],
            "correctAnswer": 1,
            "explanation": "Dropout randomly sets a percentage of neuron activations to zero during training, preventing individual neurons from co-adapting."
        },
        {
            "id": "q-dl-nn-4",
            "topic": "Deep Learning & Neural Networks",
            "question": "Which loss function is universally paired with Softmax output activation for multi-class classification?",
            "options": ["Mean Squared Error (MSE)", "Categorical Cross-Entropy", "Hinge Loss", "Huber Loss"],
            "correctAnswer": 1,
            "explanation": "Categorical cross-entropy measures the distance between the true distribution and predicted Softmax probabilities."
        },
        {
            "id": "q-dl-nn-5",
            "topic": "Deep Learning & Neural Networks",
            "question": "What is the primary motivation for introducing Batch Normalization in deep network architectures?",
            "options": [
                "To stabilize training by normalizing intermediate layer activations to zero mean and unit variance",
                "To decrease the dataset size by downsampling image pixels",
                "To encrypt weights against adversarial attacks",
                "To convert convolutional layers into recurrent layers"
            ],
            "correctAnswer": 0,
            "explanation": "Batch Normalization reduces internal covariate shift by standardizing layer inputs across mini-batches."
        }
    ],

    # DATA STRUCTURES & ALGORITHMS
    "Stacks, Queues & Recursion": [
        {
            "id": "q-dsa-stack-1",
            "topic": "Stacks, Queues & Recursion",
            "question": "For the array [4, 5, 2, 25], what is the next greater element for the value 2?",
            "options": ["4", "5", "25", "-1"],
            "correctAnswer": 2,
            "explanation": "Scanning right from 2, the first larger value is 25. A monotonic stack finds next-greater values in O(n) time."
        },
        {
            "id": "q-dsa-stack-2",
            "topic": "Stacks, Queues & Recursion",
            "question": "What is the postfix form of the infix expression (A + B) * C - D?",
            "options": ["AB+C*D-", "ABC+D-*", "AB+CD-*", "A+B*C-D"],
            "correctAnswer": 0,
            "explanation": "Evaluate the parenthesized sum first (AB+), multiply by C (AB+C*), then subtract D (AB+C*D-)."
        },
        {
            "id": "q-dsa-stack-3",
            "topic": "Stacks, Queues & Recursion",
            "question": "A circular queue uses an array of capacity 8 and stores its rear index as the last occupied slot. What index follows rear when inserting the next item?",
            "options": ["rear + 1", "(rear + 1) % 8", "(rear - 1) % 8", "rear % 7"],
            "correctAnswer": 1,
            "explanation": "The modulo operation wraps the next index to 0 after index 7, so the next slot is (rear + 1) % capacity."
        },
        {
            "id": "q-dsa-stack-4",
            "topic": "Stacks, Queues & Recursion",
            "question": "Using the Master Theorem, what is the asymptotic solution to T(n) = 2T(n/2) + n?",
            "options": ["Theta(log n)", "Theta(n)", "Theta(n log n)", "Theta(n^2)"],
            "correctAnswer": 2,
            "explanation": "Here a = 2, b = 2, and f(n) = n = Theta(n^(log_b a)). The balanced case gives T(n) = Theta(n log n)."
        },
        {
            "id": "q-dsa-stack-5",
            "topic": "Stacks, Queues & Recursion",
            "question": "A backtracking algorithm generates every permutation of n distinct items. How many complete permutations does it produce?",
            "options": ["n", "2^n", "n!", "n log n"],
            "correctAnswer": 2,
            "explanation": "The first position has n choices, the next n-1, and so on, giving n × (n-1) × ... × 1 = n! permutations."
        }
    ],
    "Arrays, Strings & Linked Lists": [
        {
            "id": "q-dsa-arrays-1",
            "topic": "Arrays, Strings & Linked Lists",
            "question": "For the array [2, 1, 5, 1, 3, 2], what is the maximum sum of any contiguous subarray of length 3?",
            "options": ["8", "7", "9", "10"],
            "correctAnswer": 2,
            "explanation": "The length-3 windows have sums 8, 7, 9, and 6. The maximum is 9, from [5, 1, 3]."
        },
        {
            "id": "q-dsa-arrays-2",
            "topic": "Arrays, Strings & Linked Lists",
            "question": "Given the array [3, -2, 4, 1, -1], what is the sum of elements from index 1 through index 3, inclusive, using prefix sums?",
            "options": ["2", "3", "4", "5"],
            "correctAnswer": 1,
            "explanation": "The requested sum is -2 + 4 + 1 = 3. With prefix sums P, the inclusive range sum is P[4] - P[1]."
        },
        {
            "id": "q-dsa-arrays-3",
            "topic": "Arrays, Strings & Linked Lists",
            "question": "What is the maximum-sum contiguous subarray of [-2, 1, -3, 4, -1, 2, 1, -5, 4]?",
            "options": ["[1, -3, 4], with sum 2", "[4, -1, 2, 1], with sum 6", "[4, -1, 2, 1, -5, 4], with sum 5", "[1, -3, 4, -1, 2, 1], with sum 4"],
            "correctAnswer": 1,
            "explanation": "Kadane's algorithm identifies [4, -1, 2, 1], whose sum is 6, as the maximum-sum contiguous subarray."
        },
        {
            "id": "q-dsa-arrays-4",
            "topic": "Arrays, Strings & Linked Lists",
            "question": "Which pointer update order correctly reverses a singly linked list iteratively without losing access to the remaining nodes?",
            "options": [
                "Set current.next to previous, then advance previous to current and current to the saved next node",
                "Advance current to current.next, then set current.next to previous",
                "Swap the values of the head and tail repeatedly without changing links",
                "Set previous.next to current.next, then move previous to current.next"
            ],
            "correctAnswer": 0,
            "explanation": "Save current.next before changing the link, point current.next to previous, then advance both pointers. This visits each node once using O(1) extra space."
        },
        {
            "id": "q-dsa-arrays-5",
            "topic": "Arrays, Strings & Linked Lists",
            "question": "In Floyd's cycle-finding algorithm, how do the slow and fast pointers move during cycle detection?",
            "options": [
                "Both move one node at a time",
                "Slow moves one node and fast moves two nodes at a time",
                "Slow moves two nodes and fast moves one node at a time",
                "Both move two nodes at a time"
            ],
            "correctAnswer": 1,
            "explanation": "The slow pointer advances one node while the fast pointer advances two. If a cycle exists, the fast pointer eventually meets the slow pointer."
        }
    ],
    "Graph Algorithms & Shortest Paths": [
        {
            "id": "q-gr-1",
            "topic": "Graph Algorithms & Shortest Paths",
            "question": "What is the time complexity of Dijkstra's algorithm implemented with a Min-Heap (priority queue) for graph G=(V, E)?",
            "options": ["O(V^2)", "O((V + E) log V)", "O(V * E)", "O(E^2)"],
            "correctAnswer": 1,
            "explanation": "Using a binary min-heap priority queue, extracting min takes O(V log V) and edge relaxations take O(E log V), yielding O((V + E) log V)."
        },
        {
            "id": "q-gr-2",
            "topic": "Graph Algorithms & Shortest Paths",
            "question": "Why does Dijkstra's algorithm fail on graphs containing negative edge weights?",
            "options": [
                "It greedily assumes that adding more edges to a settled shortest path can never decrease its total length",
                "It causes a stack overflow in recursive queue traversal",
                "Negative numbers cannot be stored in binary heaps",
                "It only works on directed acyclic graphs"
            ],
            "correctAnswer": 0,
            "explanation": "Dijkstra's assumes once a node is visited, its distance is finalized. Negative weights violate this monotonic non-decreasing property."
        },
        {
            "id": "q-gr-3",
            "topic": "Graph Algorithms & Shortest Paths",
            "question": "Which algorithm is capable of computing single-source shortest paths on graphs with negative edge weights and detecting negative cycles?",
            "options": ["Bellman-Ford Algorithm", "Breadth-First Search (BFS)", "Prim's Algorithm", "Kruskal's Algorithm"],
            "correctAnswer": 0,
            "explanation": "Bellman-Ford relaxes all E edges V-1 times. A V-th iteration that still updates distances confirms a negative cycle."
        },
        {
            "id": "q-gr-4",
            "topic": "Graph Algorithms & Shortest Paths",
            "question": "In a directed graph, what does Topological Sorting produce?",
            "options": [
                "A linear ordering of vertices such that for every directed edge u -> v, vertex u comes before v",
                "A minimum spanning tree connecting all nodes with least weight",
                "The Eulerian path visiting every edge exactly once",
                "A list of strongly connected components sorted by degree"
            ],
            "correctAnswer": 0,
            "explanation": "Topological sort orders DAG vertices linearly such that directed edges only point from earlier to later elements."
        },
        {
            "id": "q-gr-5",
            "topic": "Graph Algorithms & Shortest Paths",
            "question": "What data structure is utilized in Kruskal's algorithm to detect cycles efficiently when adding edges?",
            "options": ["Disjoint Set Union (Union-Find) with path compression", "Fibonacci Heap", "Suffix Automaton", "Circular Linked List"],
            "correctAnswer": 0,
            "explanation": "Kruskal's sorts edges by weight and uses Disjoint Set Union (DSU) to check in near O(1) if endpoints belong to the same component."
        }
    ]
}

# -------------------------------------------------------------
# MULTI-SUBJECT ACADEMIC RESOURCES LIBRARY
# -------------------------------------------------------------

RESOURCES = [
    # DBMS
    {
        "id": "res-db-1",
        "subject": "Database Management Systems (CS-501)",
        "title": "Transactions & Concurrency Control Crash Course",
        "type": "Video",
        "duration": "45 mins",
        "author": "Dr. S. K. Sharma (IIT Delhi)",
        "topic": "Transactions",
        "difficulty": "Intermediate",
        "rating": 4.9,
        "link": "https://www.youtube.com/results?search_query=concurrency+control+dbms+conflict+serializability",
        "description": "Step-by-step resolution of precedence graphs and testing conflict serializability with clear diagrams."
    },
    {
        "id": "res-db-2",
        "subject": "Database Management Systems (CS-501)",
        "title": "Normalization From 1NF to BCNF: Master Guide",
        "type": "Notes",
        "pages": "18 Pages PDF",
        "author": "StudySync Academic Team",
        "topic": "Normalization",
        "difficulty": "Hard",
        "rating": 4.8,
        "link": "https://www.google.com/search?q=normalization+1nf+2nf+3nf+bcnf+cheat+sheet+pdf",
        "description": "All Armstrong's axioms explained with shortcut tricks to identify candidate keys and test lossless join."
    },
    {
        "id": "res-db-3",
        "subject": "Database Management Systems (CS-501)",
        "title": "SQL Subqueries & Window Functions Drill Sheet",
        "type": "Practice Questions",
        "problems": "35 Problems",
        "author": "DBMS Mastery Lab",
        "topic": "SQL",
        "difficulty": "Intermediate",
        "rating": 4.9,
        "link": "https://www.youtube.com/results?search_query=sql+nested+subqueries+window+functions+gate",
        "description": "Real university exam problems on nested subqueries, grouping, and correlated subqueries with test answers."
    },

    # OPERATING SYSTEMS
    {
        "id": "res-os-1",
        "subject": "Operating Systems (CS-503)",
        "title": "CPU Scheduling Algorithms Complete Visual Walkthrough",
        "type": "Video",
        "duration": "50 mins",
        "author": "NPTEL & Gate Smashers",
        "topic": "Process Management & CPU Scheduling",
        "difficulty": "Intermediate",
        "rating": 4.9,
        "link": "https://www.youtube.com/results?search_query=cpu+scheduling+algorithms+gate+smashers+round+robin",
        "description": "Solve FCFS, SJF, SRTF, and Round Robin Gantt charts with exact turnaround and waiting time formulas."
    },
    {
        "id": "res-os-2",
        "subject": "Operating Systems (CS-503)",
        "title": "Peterson's Solution, Semaphores & Mutex Deep Dive",
        "type": "Notes",
        "pages": "22 Pages PDF",
        "author": "OS Engineering Group",
        "topic": "Process Synchronization & Concurrency",
        "difficulty": "Hard",
        "rating": 4.9,
        "link": "https://www.google.com/search?q=process+synchronization+semaphores+peterson+algorithm+pdf",
        "description": "Rigorous proofs of mutual exclusion, progress, and bounded waiting in synchronization mechanisms."
    },
    {
        "id": "res-os-3",
        "subject": "Operating Systems (CS-503)",
        "title": "Banker's Algorithm & Resource Allocation Graph Solved Examples",
        "type": "Practice Questions",
        "problems": "25 Exam Questions",
        "author": "Prof. Silberschatz Companion",
        "topic": "Deadlocks & Avoidance Algorithms",
        "difficulty": "Hard",
        "rating": 4.8,
        "link": "https://www.youtube.com/results?search_query=bankers+algorithm+solved+example+operating+system",
        "description": "Step-by-step matrix calculation of Need matrix, Available resources, and Safety Sequences."
    },
    {
        "id": "res-os-4",
        "subject": "Operating Systems (CS-503)",
        "title": "Virtual Memory, Paging & Page Replacement Algorithms",
        "type": "PDF Cheat Sheet",
        "pages": "6 Pages Quick Ref",
        "author": "StudySync Academic Team",
        "topic": "Memory Management & Virtual Memory",
        "difficulty": "Intermediate",
        "rating": 4.7,
        "link": "https://www.google.com/search?q=virtual+memory+paging+tlb+page+replacement+cheat+sheet",
        "description": "Comparison tables for FIFO, LRU, Optimal page faults and TLB hit/miss address translations."
    },

    # COMPUTER NETWORKS
    {
        "id": "res-cn-1",
        "subject": "Computer Networks (CS-502)",
        "title": "Subnetting & CIDR Mastery in 30 Minutes",
        "type": "Video",
        "duration": "32 mins",
        "author": "NetworkChuck & Professor Messer",
        "topic": "Network Layer & Routing Protocols",
        "difficulty": "Intermediate",
        "rating": 4.9,
        "link": "https://www.youtube.com/results?search_query=subnetting+mastery+cidr+notation+fast+math",
        "description": "Instant mental math techniques to compute network IDs, broadcast IPs, and usable host counts."
    },
    {
        "id": "res-cn-2",
        "subject": "Computer Networks (CS-502)",
        "title": "TCP 3-Way Handshake & Congestion Control Mechanics",
        "type": "Notes",
        "pages": "16 Pages PDF",
        "author": "Internet Protocol Working Group",
        "topic": "Transport Layer & TCP Congestion Control",
        "difficulty": "Hard",
        "rating": 4.8,
        "link": "https://www.google.com/search?q=tcp+3+way+handshake+congestion+control+slow+start+pdf",
        "description": "State machines for SYN/ACK sequences, slow start threshold doubling, and fast retransmit triggers."
    },
    {
        "id": "res-cn-3",
        "subject": "Computer Networks (CS-502)",
        "title": "Dijkstra vs Bellman-Ford Routing Protocols Practice Sheet",
        "type": "Practice Questions",
        "problems": "20 Problems",
        "author": "Kurose & Ross Problem Lab",
        "topic": "Network Layer & Routing Protocols",
        "difficulty": "Intermediate",
        "rating": 4.7,
        "link": "https://www.youtube.com/results?search_query=dijkstra+bellman+ford+distance+vector+routing+gate",
        "description": "Routing table convergence problems and count-to-infinity split horizon solutions."
    },

    # MACHINE LEARNING
    {
        "id": "res-ml-1",
        "subject": "Machine Learning & AI (CS-601)",
        "title": "Neural Networks & Backpropagation from Scratch",
        "type": "Video",
        "duration": "60 mins",
        "author": "3Blue1Brown / Andrej Karpathy",
        "topic": "Deep Learning & Neural Networks",
        "difficulty": "Hard",
        "rating": 5.0,
        "link": "https://www.youtube.com/results?search_query=neural+networks+backpropagation+calculus+3blue1brown",
        "description": "Intuitive geometric and calculus visualization of gradient descent and weight update chain rules."
    },
    {
        "id": "res-ml-2",
        "subject": "Machine Learning & AI (CS-601)",
        "title": "Classification Metrics & ROC-AUC Curves Handbook",
        "type": "PDF Cheat Sheet",
        "pages": "8 Pages",
        "author": "AI Research Standards",
        "topic": "Model Evaluation & Validation Metrics",
        "difficulty": "Intermediate",
        "rating": 4.9,
        "link": "https://www.google.com/search?q=confusion+matrix+precision+recall+roc+auc+cheat+sheet+pdf",
        "description": "Clear formulas for precision, recall, specificity, F1, and cost-benefit trade-offs."
    },

    # DATA STRUCTURES & ALGORITHMS
    {
        "id": "res-dsa-1",
        "subject": "Data Structures & Algorithms (CS-301)",
        "title": "Graph Traversal & Dijkstra Shortest Path Patterns",
        "type": "Video",
        "duration": "48 mins",
        "author": "William Fiset / Abdul Bari",
        "topic": "Graph Algorithms & Shortest Paths",
        "difficulty": "Hard",
        "rating": 4.9,
        "link": "https://www.youtube.com/results?search_query=dijkstra+algorithm+abdul+bari+graph+theory",
        "description": "Animated trace of adjacency list representations and priority queue state transitions."
    },
    {
        "id": "res-dsa-2",
        "subject": "Data Structures & Algorithms (CS-301)",
        "title": "Dynamic Programming Patterns: Knapsack, LCS & Interval Trees",
        "type": "Notes",
        "pages": "30 Pages",
        "author": "Competitive Programming Lab",
        "topic": "Dynamic Programming & Greedy Approaches",
        "difficulty": "Hard",
        "rating": 4.9,
        "link": "https://www.google.com/search?q=dynamic+programming+patterns+knapsack+lcs+pdf+cheat+sheet",
        "description": "State transition formulas and 2D tabulation grid shortcuts for DP interview problems."
    }
]

# -------------------------------------------------------------
# MULTI-SUBJECT ANALYTICS BENCHMARKS
# -------------------------------------------------------------

ANALYTICS_DATA = {
    "subjectMastery": [
        {"subject": "Database Management Systems (CS-501)", "mastery": 84, "benchmark": 70},
        {"subject": "Operating Systems (CS-503)", "mastery": 79, "benchmark": 72},
        {"subject": "Computer Networks (CS-502)", "mastery": 76, "benchmark": 68},
        {"subject": "Machine Learning & AI (CS-601)", "mastery": 82, "benchmark": 75},
        {"subject": "Data Structures & Algorithms (CS-301)", "mastery": 74, "benchmark": 70}
    ],
    "progressTrend": [
        {"week": "W1", "readiness": 48, "target": 60, "studyHours": 14},
        {"week": "W2", "readiness": 58, "target": 68, "studyHours": 18},
        {"week": "W3", "readiness": 70, "target": 75, "studyHours": 22},
        {"week": "W4", "readiness": 84, "target": 80, "studyHours": 20}
    ],
    "topicPerformance": [
        {"topic": "Process Scheduling", "score": 88, "classAvg": 72},
        {"topic": "Semaphores & Locks", "score": 42, "classAvg": 55},
        {"topic": "Banker's Deadlocks", "score": 38, "classAvg": 50},
        {"topic": "Virtual Memory Paging", "score": 65, "classAvg": 60},
        {"topic": "Storage & Inodes", "score": 85, "classAvg": 74}
    ],
    "quizScores": [
        {"quiz": "Assessment 1", "score": 90, "date": "Oct 04"},
        {"quiz": "Assessment 2", "score": 92, "date": "Oct 08"},
        {"quiz": "Assessment 3", "score": 85, "date": "Oct 11"},
        {"quiz": "Diagnostic Drill", "score": 40, "date": "Oct 14"},
        {"quiz": "Re-Evaluation Sprint", "score": 84, "date": "Oct 18"}
    ]
}
