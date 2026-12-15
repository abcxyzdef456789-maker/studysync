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
   - Subject- and chapter-scoped 5-MCQ diagnostic quizzes with Easy / Medium / Hard difficulty levels, instant evaluation, and topic-wise score updates.
   - IIT-JEE Advanced uses a separate 2026 syllabus for Physics (23 chapters), Chemistry (36 chapters), and Mathematics (16 chapters); JEE Main coverage is not implied.
5. **Learning DNA Profile:**
   - Visualizes cognitive topology: Learning Speed (80%), Attention Endurance (75%), and Consistency Index (70%) with Radar charts and Strengths vs Weaknesses mapping.
6. **Turn-by-Turn GPS Study Roadmap:**
   - Builds waypoints from the active syllabus, prioritizes chapters with low diagnostic scores, and keeps milestone progress per student and curriculum.
7. **Curated Resource Library:**
   - Topic-matched YouTube and Khan Academy lessons, NPTEL/SWAYAM courses, open-PDF discovery, Google Books previews, OpenStax and NCERT textbook catalogs, and practice searches; resource links stay with their publishers.
8. **Recharts Analytics Dashboard:**
   - Shows actual assessment scores and chapter mastery for the active syllabus. Analytics remain empty until the student completes a diagnostic; no demo scores or peer benchmarks are presented as personal results.
9. **Universal Exam Marks & Rank Predictor (CBSE, HBSE, ICSE, JEE, NEET, SSC, Classes 1-12, Universities):**
   - True Bayesian multi-factor simulation: official scale marks (300 for JEE, 720 for NEET, 200 for SSC, 100 for Boards/Unis), All India Rank (AIR) ranges, percentile forecaster, cutoff probabilities for top colleges (IITs, AIIMS, NITs, DU), and interactive What-If scenario sliders.
10. **Parent & Teacher Oversight Portal (Dual Stakeholder):**
    - **Parent Mode:** Ward curriculum progress, Study Stress Score guardrail, attendance consistency, and AI Constructive Parent Guidance Advisor.
    - **Teacher & Coaching Mode:** Multi-class cohort selector (CBSE Class 10/12, HBSE Class 10/12, ICSE, JEE Advanced Super-30, NEET Elite, SSC, University), cohort performance heatmap, topic vulnerability heatmap, at-risk student intervention triggers.
11. **Study Stress Score & Cognitive Wellness Guardrail:**
    - Real-time anxiety and fatigue score (0-100) monitoring circadian night spikes, backlog velocity, and exam urgency.
    - Interactive 4-7-8 Mindful Breathing guide and 1-Click automated workload rebalancing.
12. **Student Case Study (Rahul Kumar):**
    - High-impact before-vs-after comparison demonstrating score transformation:
      - Transactions: `30%` ➜ `79%` (`+49%`)
      - Normalization: `35%` ➜ `82%` (`+47%`)
      - Overall Exam Readiness: `48%` ➜ `84%`
13. **Learning Hub:**
    - Syllabus-based course catalog, lesson tracking, and daily five-question practice linked to the existing assessment engine.
    - YouTube video embeds from student-provided video URLs, with Google and YouTube search links; original content remains hosted by its creators.
    - Gemini-powered doubt support and an optional anonymous leaderboard ranked by lessons completed in the last seven days.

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
    ├── jee_advanced_syllabus.py  # Subject-separated JEE Advanced 2026 curriculum
    ├── services/gemini_service   # Gemini API prompts and curriculum-aware quizzes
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

Set a Gemini API key in `backend/.env` to enable AI-generated quizzes, syllabus extraction, tutor answers, and on-demand study guides in the Learning Hub. AI features report an error when the key is unavailable rather than showing unrelated or fabricated content.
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

### Demo login
A default student account is created automatically on first backend startup so you can log in immediately without registering:
- Email: `rahul.kumar@studysync.ai`
- Password: `StudySync123!`

If the API is temporarily unavailable, the frontend now falls back to this demo session so the sign-in flow still works for local testing.

### Deploy for use on other devices (GitHub Pages + Render)

GitHub Pages hosts the frontend; it does not run the FastAPI backend. This repository includes a Render Blueprint (`render.yaml`) for the backend and a GitHub Actions workflow for the frontend.

1. In Render, create a Blueprint from this repository and apply `render.yaml`. The backend service uses a paid Render instance and persistent disk so it does not sleep and local account data survives restarts.
2. Set `MONGODB_URI` for the Render service to a MongoDB deployment URI (for example, MongoDB Atlas) so study progress is persistent. Set `GEMINI_API_KEY` if you want AI-generated features.
3. After the Render service is healthy, copy its public URL and add `/api` to it (for example, `https://studysync-api.onrender.com/api`).
4. In GitHub, open **Settings → Secrets and variables → Actions → Variables** and create `VITE_API_BASE_URL` with that full API URL.
5. In **Settings → Pages**, set the source to **GitHub Actions**. Push to `main` or manually run the **Deploy frontend to GitHub Pages** workflow.

The GitHub Actions build checks that `VITE_API_BASE_URL` is set to an HTTPS URL ending in `/api`; the Render backend is configured to allow requests from this GitHub Pages site. The Vite `/api` proxy is only for local development; `localhost` is not reachable by other devices.

---

## 🧪 Demo Student Profile
- **Name:** Rahul Kumar
- **Semester:** 5th Semester
- **Branch:** Computer Science & Engineering
- **Target Exam:** Database Management Systems (CS-501)
- **Initial Baseline Score:** 48% (At-Risk)
- **Current GPS Readiness:** 84% (Distinction Projection)
- **Weak Topics Focus:** Normalization (1NF - BCNF), Transactions (2PL & Serializability)
