// frontend/src/api.js
const API_BASE = "/api";

export async function fetchFromApi(endpoint, options = {}) {
  try {
    const res = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {})
      }
    });
    if (!res.ok) {
      throw new Error(`API Error: ${res.statusText}`);
    }
    return await res.json();
  } catch (err) {
    console.warn(`[StudySync API Fallback] ${endpoint} failed, providing local demo state.`, err);
    return null;
  }
}

// Fallback student profile data
export const FALLBACK_STUDENT = {
  id: "std_rahul_001",
  name: "Rahul Kumar",
  email: "rahul.kumar@studysync.ai",
  semester: "5th Semester",
  branch: "Computer Science & Engineering",
  targetExam: "End-Semester University Exams (DBMS & Systems Core)",
  targetDate: "2026-11-20",
  readinessScore: 84,
  expectedMarks: 78,
  totalMarks: 100,
  passProbability: 92,
  confidenceLevel: "High",
  progressPercentage: 75,
  completedTopicsCount: 18,
  totalTopicsCount: 24,
  weakTopics: ["Normalization", "Transactions"],
  strongTopics: ["SQL", "ER Model", "Relational Algebra"],
  upcomingTasks: [
    { id: "task-1", title: "Revise 2NF vs 3NF Decomposition Rules", due: "Today, 6:00 PM", type: "Review", urgent: true },
    { id: "task-2", title: "Complete 5-Question Quiz on Two-Phase Locking", due: "Today, 9:00 PM", type: "Quiz", urgent: false },
    { id: "task-3", title: "Practice SQL Subqueries & Join Optimization", due: "Tomorrow, 11:00 AM", type: "Practice", urgent: false }
  ]
};
