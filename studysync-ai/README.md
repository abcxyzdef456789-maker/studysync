# StudySync AI — Academic GPS 🎓🛰️

> **Know what to study. Know your weak areas. Know when you're exam-ready.**

StudySync AI is a modern full-stack web application built for university engineering students. It transforms ambiguous syllabi and stressful exam preparation into an autonomous **Academic GPS** navigation system that pinpoints weak topics, generates dynamic diagnostic quizzes, tracks cognitive Learning DNA, and computes predictive exam readiness with mathematical confidence.

---

## 🎨 Theme & Design Aesthetics
- **Theme:** Academic GPS
- **Primary Color:** `#0F172A` (Deep Slate / Dark Mode Accent)
- **Secondary Color:** `#2563EB` (GPS Navigator Blue)
- **Accent Color:** `#F59E0B` (Alert Amber)
- **Success Color:** `#10B981` (Mastery Emerald)
- **Background Color:** `#F8FAFC` (Clean Modern SaaS Canvas)
- **UI Elements:** Glassmorphism cards, glowing status nodes, animated GPS waypoint routes, circular progress gauges, Recharts analytical dashboards, and celebration confetti.

---

## 🚀 Key Features

1. **Authentication & Quick Demo Access:**
   - Login & Registration with preloaded 1-click **Demo Persona for Rahul Kumar** (CS 5th Semester).
2. **Academic GPS Dashboard:**
   - Real-time **Exam Readiness Score (84%)**, Progress Overview (75%), Weak Topics counter, Upcoming Flight Plan Tasks, and Quick Action buttons.
3. **Smart Syllabus Upload & AI Extractor:**
   - PDF & text upload parsed by Gemini AI into structured cards showing course modules, subtopics, and exam marks distribution.
4. **Assessment Module & AI Quiz Generator:**
   - 5-MCQ diagnostic quizzes per topic with Easy / Medium / Hard difficulty levels, instant evaluation, and topic-wise score updates.
5. **Learning DNA Profile:**
   - Visualizes cognitive topology: Learning Speed (80%), Attention Endurance (75%), and Consistency Index (70%) with Radar charts and Strengths vs Weaknesses mapping.
6. **Turn-by-Turn GPS Study Roadmap:**
   - Interactive waypoint milestones from Week 1 (Transactions drill) to Week 4 (Mock exam simulation) with completion checkboxes.
7. **Curated Resource Library:**
   - Curated high-yield video lectures, cheat-sheets, lecture notes, and practice question sheets linked to weak syllabus nodes.
8. **Recharts Analytics Dashboard:**
   - Subject Mastery benchmark, weekly readiness velocity vs study hours, topic-level performance, and chronological quiz scores.
9. **Exam Readiness & Grade Predictor:**
   - Circular SVG gauge, Expected Marks (78/100), Pass Probability (92%), and risk topic diagnostics.
10. **Student Case Study (Rahul Kumar):**
    - High-impact before-vs-after comparison demonstrating score transformation:
      - Transactions: `30%` ➜ `79%` (`+49%`)
      - Normalization: `35%` ➜ `82%` (`+47%`)
      - Overall Exam Readiness: `48%` ➜ `84%`

---

## 🏗️ Architecture & Tech Stack

```text
studysync-ai/
├── frontend/                     # React + Vite + Tailwind CSS + Lucide + Recharts + Framer Motion
│   ├── src/
│   │   ├── api.js                # API integration client with local fallback
│   │   ├── context/AuthContext   # Global student profile state & demo switcher
│   │   ├── components/           # Navbar, Sidebar, Navigation
│   │   ├── pages/                # 11 Pages: Home, Dashboard, Assessment, Roadmap, DNA, etc.
│   │   ├── App.jsx               # React Router navigation tree
│   │   └── index.css             # Glassmorphism and GPS route styling
│   └── tailwind.config.js        # Custom brand color tokens
│
└── backend/                      # FastAPI (Python) + MongoDB + Gemini AI
    ├── main.py                   # FastAPI server & CORS configuration
    ├── database.py               # MongoDB connector with auto-fallback
    ├── mock_data.py              # Preloaded demo datasets for Rahul Kumar
    ├── services/gemini_service   # Gemini 1.5/2.0 API prompt routines
    └── routes/                   # Modular endpoints for syllabus, quiz, dna, predictor
```

---

## ⚡ Quick Start Instructions

### 1. Backend (FastAPI)
```bash
cd backend
pip install -r requirements.txt
python -m uvicorn main:app --reload --port 8000
```
*API will run on `http://localhost:8000` (Swagger docs available at `http://localhost:8000/docs`).*

*(Optional)* Set your Gemini API key in `backend/.env`:
```env
GEMINI_API_KEY=your_gemini_api_key_here
MONGODB_URI=mongodb://localhost:27017
```

### 2. Frontend (React + Vite)
```bash
cd frontend
npm install
npm run dev
```
*Frontend will run on `http://localhost:5173`.*

---

## 🧪 Demo Student Profile
- **Name:** Rahul Kumar
- **Semester:** 5th Semester
- **Branch:** Computer Science & Engineering
- **Target Exam:** Database Management Systems (CS-501)
- **Initial Baseline Score:** 48% (At-Risk)
- **Current GPS Readiness:** 84% (Distinction Projection)
- **Weak Topics Focus:** Normalization (1NF - BCNF), Transactions (2PL & Serializability)
