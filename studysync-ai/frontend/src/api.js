// frontend/src/api.js
const API_BASE = (import.meta.env.VITE_API_BASE_URL || "/api").replace(/\/+$/, "");
const BACKEND_UNAVAILABLE_MESSAGE =
  "StudySync's API is unavailable. For local development, start it with `python -m uvicorn main:app --reload --port 8000` from the backend folder. For a deployed site, set the GitHub Actions variable VITE_API_BASE_URL to your running backend's API URL (ending in /api), then redeploy.";

const DEMO_SYLLABUS = {
  id: "syl_gate_cs_fallback",
  subjectName: "GATE Computer Science & IT (CS Core)",
  code: "GATE-CS-IT",
  category: "Competitive Exam / Engineering",
  semester: "GATE CS / IT",
  credits: 6,
  totalWeightage: "100 Marks",
  objectives: [
    "Build conceptual mastery across General Aptitude, Engineering Mathematics, and core CS domains.",
    "Prepare systematically for high-weightage sections such as Algorithms, TOC, OS, Databases, and Computer Networks.",
    "Strengthen revision discipline with topic-wise problem solving and exam-focused syllabus mapping."
  ],
  modules: [
    { module: "General Aptitude", weightage: "15%", focus: ["Quantitative reasoning", "Logical ability", "Data interpretation", "Verbal aptitude"] },
    { module: "Engineering Mathematics", weightage: "15%", focus: ["Discrete math", "Probability", "Linear algebra", "Calculus & graph theory"] },
    { module: "Digital Logic", weightage: "10%", focus: ["Boolean algebra", "K-map", "combinational circuits", "sequential circuits"] },
    { module: "Computer Organization & Architecture", weightage: "10%", focus: ["Pipelining", "Cache", "memory hierarchy", "I/O & interrupts"] },
    { module: "Programming & Data Structures", weightage: "15%", focus: ["Arrays", "Trees", "Graphs", "Hashing", "Stacks & Queues"] },
    { module: "Algorithms", weightage: "15%", focus: ["Greedy", "Dynamic programming", "Graph algorithms", "Complexity analysis"] },
    { module: "Theory of Computation", weightage: "10%", focus: ["Automata", "Regular languages", "CFGs", "Decidability"] },
    { module: "Compiler Design", weightage: "8%", focus: ["Lexing", "Parsing", "Semantic analysis", "Code generation"] },
    { module: "Operating Systems", weightage: "10%", focus: ["Scheduling", "Synchronization", "Deadlocks", "Virtual memory"] },
    { module: "Databases", weightage: "8%", focus: ["ER model", "SQL", "Normalization", "Transactions"] },
    { module: "Computer Networks", weightage: "10%", focus: ["OSI/TCP-IP", "Routing", "Congestion control", "TCP/UDP"] }
  ],
  topics: [
    { id: "gate-apt", name: "General Aptitude", status: "in-progress", masteryScore: 78, weightage: "15%", subtopics: ["Percentages, ratios, averages, and number systems", "Probability, permutations, combinations, and sequences", "Data interpretation and logical reasoning patterns", "Verbal ability: grammar, vocabulary, and comprehension"] },
    { id: "gate-math", name: "Engineering Mathematics", status: "in-progress", masteryScore: 74, weightage: "15%", subtopics: ["Discrete mathematics: sets, relations, and functions", "Probability, distributions, expectation, and variance", "Linear algebra: matrices, determinants, eigenvalues", "Calculus, graph theory, and optimization"] },
    { id: "gate-dl", name: "Digital Logic", status: "weak", masteryScore: 52, weightage: "10%", subtopics: ["Boolean algebra and minimization", "Karnaugh maps and circuit simplification", "Combinational and sequential circuits", "Number systems, codes, and logic families"] },
    { id: "gate-coa", name: "Computer Organization & Architecture", status: "weak", masteryScore: 56, weightage: "10%", subtopics: ["Instruction sets, formats, and addressing modes", "Pipelining, hazards, and speedup", "Cache organization and memory hierarchy", "I/O, DMA, and interrupts"] },
    { id: "gate-ds", name: "Programming & Data Structures", status: "mastered", masteryScore: 89, weightage: "15%", subtopics: ["Stacks, queues, linked lists, trees", "Heaps, hashing, and hash tables", "Searching, sorting, and recursion", "Backtracking and complexity trade-offs"] },
    { id: "gate-algo", name: "Algorithms", status: "mastered", masteryScore: 91, weightage: "15%", subtopics: ["Greedy techniques and divide-and-conquer", "Dynamic programming and memoization", "Graph algorithms: BFS, DFS, MST, shortest paths", "NP-class and reduction-based reasoning"] },
    { id: "gate-toc", name: "Theory of Computation", status: "weak", masteryScore: 48, weightage: "10%", subtopics: ["DFA, NFA, regular expressions, and minimization", "CFGs, PDA, and parsing concepts", "Turing machines and decidability", "Pumping lemma and undecidability proofs"] },
    { id: "gate-compiler", name: "Compiler Design", status: "in-progress", masteryScore: 66, weightage: "8%", subtopics: ["Lexical analysis and tokenization", "Parsing with LL(1), LR(0), and LALR(1)", "Syntax-directed translation and semantic analysis", "Intermediate code generation and optimization"] },
    { id: "gate-os", name: "Operating Systems", status: "mastered", masteryScore: 88, weightage: "10%", subtopics: ["Process scheduling and multithreading", "Synchronization, semaphores, and deadlocks", "Memory management and paging", "File systems, I/O, and protection"] },
    { id: "gate-dbms", name: "Databases", status: "in-progress", masteryScore: 77, weightage: "8%", subtopics: ["ER model, relational schema, and normalization", "Relational algebra and SQL queries", "Functional dependencies and BCNF", "Transactions, concurrency controls, and recovery"] },
    { id: "gate-cn", name: "Computer Networks", status: "in-progress", masteryScore: 73, weightage: "10%", subtopics: ["OSI/TCP-IP layered architecture", "Framing, error detection, and MAC protocols", "IP addressing, routing, and congestion control", "TCP, UDP, DNS, and application-layer protocols"] }
  ],
  references: [
    "GATE official syllabus & exam pattern",
    "NPTEL CS core courses — TOC, OS, DBMS, CN, Compiler Design",
    "Introduction to Algorithms — CLRS",
    "Operating System Concepts — Silberschatz et al.",
    "Database System Concepts — Korth & Sudarshan",
    "Computer Networking — Forouzan",
    "Discrete Mathematics and Its Applications — Rosen"
  ]
};

const DEMO_RESOURCES = [
  { id: "resource-gate-1", title: "General Aptitude Bootcamp", type: "Video", topic: "General Aptitude", description: "Quant reasoning, arithmetic shortcuts, and verbal practice for GATE-style questions.", author: "NPTEL / Coaching Archive", link: "https://nptel.ac.in/" },
  { id: "resource-gate-2", title: "Engineering Mathematics Quick Sheets", type: "PDF", topic: "Engineering Mathematics", description: "High-yield formulas for probability, linear algebra, graph theory, and calculus.", author: "StudySync", link: "https://www.geeksforgeeks.org/engineering-mathematics/" },
  { id: "resource-gate-3", title: "Digital Logic Refresher", type: "Notes", topic: "Digital Logic", description: "Boolean minimization, K-map methods, and sequential circuit intuition.", author: "Academic Notes", link: "https://www.geeksforgeeks.org/digital-logic/" },
  { id: "resource-gate-4", title: "COA Crash Course", type: "Video", topic: "Computer Organization & Architecture", description: "Pipelining, memory hierarchy, and performance analysis in easy-to-revise chunks.", author: "NPTEL", link: "https://nptel.ac.in/" },
  { id: "resource-gate-5", title: "Data Structures Practice Set", type: "Practice", topic: "Programming & Data Structures", description: "Core problems on arrays, trees, graphs, stacks, and hash tables.", author: "Interview Practice", link: "https://www.hackerrank.com/domains/data-structures" },
  { id: "resource-gate-6", title: "Algorithms Mastery Pack", type: "Guide", topic: "Algorithms", description: "Dynamic programming, greedy proofs, and graph problem strategies for GATE.", author: "Algorithm Guide", link: "https://www.geeksforgeeks.org/fundamentals-of-algorithms/" },
  { id: "resource-gate-7", title: "TOC Revision Notes", type: "PDF", topic: "Theory of Computation", description: "Automata, CFGs, and undecidability in exam-ready format.", author: "Theory Guide", link: "https://www.tutorialspoint.com/theory_of_computation/" },
  { id: "resource-gate-8", title: "Compiler Design Essentials", type: "Notes", topic: "Compiler Design", description: "Lexical analysis, parsing strategies, and code generation essentials.", author: "Compiler Lab", link: "https://www.javatpoint.com/compiler-design-tutorial" },
  { id: "resource-gate-9", title: "Operating Systems Deep Dive", type: "Video", topic: "Operating Systems", description: "Scheduling, synchronization, deadlock, and memory management problem patterns.", author: "NPTEL / IIT Lectures", link: "https://nptel.ac.in/" },
  { id: "resource-gate-10", title: "DBMS Questions & Revision", type: "Practice", topic: "Databases", description: "Normalization, SQL, transactions, and concurrency case-based practice.", author: "StudySync", link: "https://www.w3schools.com/sql/" },
  { id: "resource-gate-11", title: "Computer Networks Formula Sheet", type: "Guide", topic: "Computer Networks", description: "Layered architecture, routing algorithms, TCP/IP theory, and common numericals.", author: "Networking Academy", link: "https://www.geeksforgeeks.org/computer-network-tutorials/" }
];

const DEMO_AUTH_USER = {
  id: "std_rahul_001",
  name: "Rahul Kumar",
  email: "rahul.kumar@studysync.ai",
  gradeOrClass: "5th Semester (B.Tech)",
  boardOrInstitute: "National Institute of Technology (NIT)",
  semester: "5th Semester",
  branch: "Computer Science & Engineering",
  targetExam: "University End-Semester Finals (DBMS & OS Core)",
  targetDate: "2026-11-20",
  readinessScore: 84,
  progressPercentage: 75,
  stressScore: 42,
  stressLevel: "Healthy Focus",
  upcomingTasks: [
    { id: "task-1", title: "Revise Concurrency Control & ACID Protocols", due: "Today, 6:00 PM", type: "Review", urgent: true },
    { id: "task-2", title: "Solve 5-Question DBMS Diagnostic Quiz", due: "Today, 9:00 PM", type: "Quiz", urgent: false }
  ]
};

const DEMO_FALLBACKS = {
  "/auth/me": DEMO_AUTH_USER,
  "/syllabus": DEMO_SYLLABUS,
  "/syllabus/list": {
    activeId: DEMO_SYLLABUS.id,
    syllabi: [
      DEMO_SYLLABUS,
      {
        ...DEMO_SYLLABUS,
        id: "syl_os_203",
        subjectName: "Operating Systems (CS-503)",
        code: "CS-503",
        category: "University / Engineering",
        semester: "5th Semester",
        topics: [
          { id: "os-1", name: "Process & Thread Management", status: "mastered", masteryScore: 89, weightage: "25%", subtopics: ["Scheduling", "Context Switching", "IPC", "Thread Models"] },
          { id: "os-2", name: "Memory Management", status: "in-progress", masteryScore: 74, weightage: "25%", subtopics: ["Paging", "Virtual Memory", "Page Replacement", "Segmentation"] },
          { id: "os-3", name: "Deadlocks & Synchronization", status: "weak", masteryScore: 60, weightage: "25%", subtopics: ["Semaphores", "Mutexes", "Resource Allocation", "Prevention"] },
          { id: "os-4", name: "File System & I/O", status: "mastered", masteryScore: 86, weightage: "25%", subtopics: ["Directory Structure", "Disk Scheduling", "Caching", "File Allocation"] }
        ]
      },
      {
        id: "syl_jee_adv_demo",
        subjectName: "JEE Advanced Physics, Chemistry & Mathematics",
        code: "JEE-ADV-PCM",
        category: "Competitive Exam / Engineering",
        semester: "JEE Advanced",
        credits: 6,
        totalWeightage: "360 Marks",
        objectives: ["Master core mechanics, electrostatics, and modern physics.", "Build exam-oriented problem solving in physical chemistry and calculus.", "Strengthen advanced reasoning in coordinate geometry, calculus, and matrices."],
        modules: [
          { module: "Physics", weightage: "35%", focus: ["Mechanics", "Electricity & magnetism", "Optics", "Modern physics"] },
          { module: "Chemistry", weightage: "30%", focus: ["Physical chemistry", "Organic chemistry", "Inorganic chemistry"] },
          { module: "Mathematics", weightage: "35%", focus: ["Calculus", "Algebra", "Vectors", "Coordinate geometry"] }
        ],
        topics: [
          { id: "jee-phy", name: "Advanced Physics", status: "in-progress", masteryScore: 81, weightage: "35%", subtopics: ["Kinematics & laws of motion", "Electrostatics & current electricity", "Optics & wave phenomena", "Modern physics & semiconductors"] },
          { id: "jee-che", name: "Chemistry Core", status: "in-progress", masteryScore: 78, weightage: "30%", subtopics: ["Chemical equilibrium", "Atomic structure", "Organic reaction mechanisms", "Coordination compounds"] },
          { id: "jee-math", name: "Mathematics Mastery", status: "mastered", masteryScore: 88, weightage: "35%", subtopics: ["Differential equations", "Matrices & determinants", "Complex numbers", "Conic sections & probability"] }
        ]
      },
      {
        id: "syl_neet_demo",
        subjectName: "NEET-UG Medical Entrance",
        code: "NEET-UG-PCB",
        category: "Competitive Exam / Medical",
        semester: "NEET UG",
        credits: 6,
        totalWeightage: "720 Marks",
        objectives: ["Improve NCERT-based MCQ accuracy in Biology, Chemistry and Physics.", "Prioritize high-yield human physiology, genetics, and reaction mechanisms.", "Increase speed and concept retention for NEET-style problem solving."],
        modules: [
          { module: "Biology", weightage: "50%", focus: ["Human physiology", "Genetics", "Plant physiology", "Reproduction"] },
          { module: "Chemistry", weightage: "30%", focus: ["Physical chemistry", "Organic chemistry", "Inorganic chemistry"] },
          { module: "Physics", weightage: "20%", focus: ["Mechanics", "Optics", "Modern physics", "Current electricity"] }
        ],
        topics: [
          { id: "neet-bio", name: "Biology Essentials", status: "mastered", masteryScore: 90, weightage: "50%", subtopics: ["Human physiology", "Genetics & evolution", "Plant physiology", "Ecology & reproduction"] },
          { id: "neet-chem", name: "Chemistry Core", status: "in-progress", masteryScore: 73, weightage: "30%", subtopics: ["Equilibrium", "Biomolecules", "Hydrocarbons", "Coordination chemistry"] },
          { id: "neet-phy", name: "Medical Physics", status: "weak", masteryScore: 55, weightage: "20%", subtopics: ["Mechanics and work-energy", "Ray and wave optics", "Modern physics", "Current electricity"] }
        ]
      },
      {
        id: "syl_upsc_demo",
        subjectName: "UPSC Civil Services GS & CSAT",
        code: "UPSC-CSE",
        category: "Competitive Exam / Government",
        semester: "Civil Services Prelims",
        credits: 6,
        totalWeightage: "400 Marks",
        objectives: ["Strengthen polity, history, geography, economy, and environment knowledge.", "Build current-affairs synthesis and answer-writing confidence.", "Improve CSAT reasoning, comprehension, and analytical interpretation."],
        modules: [
          { module: "Polity", weightage: "20%", focus: ["Constitution", "parliament", "judiciary", "federalism"] },
          { module: "History", weightage: "15%", focus: ["Freedom struggle", "reforms", "social movements", "modern India"] },
          { module: "Geography & Environment", weightage: "20%", focus: ["Climate", "resources", "ecology", "disaster management"] },
          { module: "Economy", weightage: "15%", focus: ["Fiscal policy", "inflation", "banking", "development"] },
          { module: "Science & Technology", weightage: "10%", focus: ["Space", "AI", "biotech", "energy"] },
          { module: "CSAT & Ethics", weightage: "20%", focus: ["Reasoning", "reading comprehension", "ethics", "case studies"] }
        ],
        topics: [
          { id: "upsc-polity", name: "Indian Polity & Governance", status: "mastered", masteryScore: 90, weightage: "20%", subtopics: ["Constitution", "Parliament", "Fundamental rights", "Judiciary"] },
          { id: "upsc-history", name: "Modern Indian History", status: "mastered", masteryScore: 86, weightage: "15%", subtopics: ["Freedom struggle", "Reform movements", "Colonial economy", "National movement"] },
          { id: "upsc-geo", name: "Geography & Environment", status: "in-progress", masteryScore: 75, weightage: "20%", subtopics: ["Monsoon", "Resources", "Climate", "Biodiversity & ecology"] },
          { id: "upsc-econ", name: "Economy & Budgeting", status: "in-progress", masteryScore: 69, weightage: "15%", subtopics: ["Inflation", "GDP", "Budget", "Fiscal deficit", "Banking"] },
          { id: "upsc-tech", name: "Science & Technology", status: "weak", masteryScore: 60, weightage: "10%", subtopics: ["Space", "AI", "Biotech", "Energy & security"] },
          { id: "upsc-csat", name: "CSAT & Ethics", status: "in-progress", masteryScore: 74, weightage: "20%", subtopics: ["Logical reasoning", "Reading comprehension", "Data interpretation", "Ethics case studies"] }
        ]
      }
    ]
  },
  "/resources": { resources: DEMO_RESOURCES, total: DEMO_RESOURCES.length },
  "/auth/students": { activeStudentId: "std_rahul_001", students: [
    DEMO_AUTH_USER,
    ...["Aarav Singhania", "Diya Sengupta", "Sneha Rao"].map((name, index) => ({
      id: `std_demo_${index + 1}`,
      name,
      email: `${name.toLowerCase().replace(/\s+/g, ".")}@studysync.ai`,
      gradeOrClass: index === 0 ? "Class 12 (PCM)" : "Class 12 (PCB)",
      branch: index === 0 ? "Engineering" : "Medical",
      targetExam: index === 0 ? "JEE Advanced" : "NEET UG",
      targetDate: "2026-12-15"
    }))
  ] }
};

export async function requestFromApi(endpoint, options = {}) {
  const isFormData = typeof FormData !== "undefined" && options.body instanceof FormData;
  const headers = {
    ...(!isFormData ? { "Content-Type": "application/json" } : {}),
    ...(options.headers || {})
  };
  const token = localStorage.getItem("studysync_token");
  if (token && !["/auth/login", "/auth/register"].includes(endpoint)) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers
  });

  const responseBody = await response.text();
  if ([502, 503, 504].includes(response.status)) {
    const error = new Error(`${BACKEND_UNAVAILABLE_MESSAGE} (HTTP ${response.status})`);
    error.status = response.status;
    throw error;
  }

  let data = null;
  try {
    if (responseBody) data = JSON.parse(responseBody);
  } catch {
    throw new Error(`The server returned an invalid response (HTTP ${response.status}).`);
  }

  if (!response.ok) {
    const detail = typeof data?.detail === "string" ? data.detail : null;
    const error = new Error(detail || data?.message || `Request failed (${response.status})`);
    error.status = response.status;
    throw error;
  }
  return data;
}

export async function fetchFromApi(endpoint, options = {}) {
  try {
    return await requestFromApi(endpoint, options);
  } catch (err) {
    const fallback = DEMO_FALLBACKS[endpoint]
      || (endpoint.startsWith("/syllabus") ? DEMO_FALLBACKS["/syllabus"] : null)
      || (endpoint.startsWith("/resources") ? DEMO_FALLBACKS["/resources"] : null)
      || (endpoint.startsWith("/auth/") ? DEMO_FALLBACKS["/auth/me"] : null);

    if (fallback) {
      console.warn(`[StudySync API Fallback] ${endpoint} unavailable. Showing an enhanced offline demo response.`, err);
      return fallback;
    }

    console.warn(`[StudySync API Fallback] ${endpoint} unavailable.`, err);
    return null;
  }
}

// Universal Real-Time Student Profiles across School Classes & Competitive Exams
export const REAL_STUDENT_PRESETS = [
  {
    id: "std_aarav_jee",
    name: "Aarav Singhania",
    email: "aarav.singhania@studysync.ai",
    tier: "Competitive / Engineering",
    gradeOrClass: "Class 12 (PCM)",
    boardOrInstitute: "IIT-JEE (Mains & Advanced)",
    branch: "Physics, Chemistry & Mathematics",
    targetExam: "IIT-JEE Advanced 2027",
    targetDate: "2027-01-24",
    readinessScore: 88,
    expectedMarks: 268,
    totalMarks: 300,
    predictedAIR: "1,450 - 2,100",
    predictedPercentile: 99.35,
    passProbability: 96,
    progressPercentage: 82,
    completedTopicsCount: 38,
    totalTopicsCount: 46,
    weakTopics: ["Rotational Rigid Body Dynamics", "Organic Reaction Mechanisms"],
    strongTopics: ["Calculus", "Electrostatics", "Thermodynamics"],
    stressScore: 72,
    stressLevel: "Elevated Pressure",
    stressFactors: { circadianLoad: "Moderate", backlogPressure: "High", examUrgency: "High", fatigueIndex: 68 },
    privacyContract: {
      contractId: "PSC-JEE-9912",
      studentConsent: true,
      parentConsent: true,
      teacherConsent: true,
      quarantinedFields: ["private_daily_journal", "raw_test_failure_logs"],
      sharedParentFields: ["syllabus_progress_pct", "weekly_study_hours", "overall_readiness_score", "wellness_stress_band"],
      sharedTeacherFields: ["cohort_topic_mastery", "quiz_readiness_score", "mock_percentile_band"],
      ferpaCompliant: true,
      dpdpCompliant: true,
      coppaProtected: false,
      lastAudited: "2026-10-30 11:00 AM"
    },
    upcomingTasks: [
      { id: "task-1", title: "Solve 15 Advanced Rotational Collision Numericals", due: "Today, 5:00 PM", type: "Practice", urgent: true },
      { id: "task-2", title: "Review Electrophilic Aromatic Substitution Mechanisms", due: "Tonight, 9:00 PM", type: "Review", urgent: false }
    ]
  },
  {
    id: "std_diya_neet",
    name: "Diya Sengupta",
    email: "diya.sengupta@studysync.ai",
    tier: "Competitive / Medical",
    gradeOrClass: "Class 12 (PCB)",
    boardOrInstitute: "NEET-UG Medical Entrance",
    branch: "Biology, Chemistry & Physics",
    targetExam: "NEET-UG 2026 (720 Marks)",
    targetDate: "2026-05-04",
    readinessScore: 91,
    expectedMarks: 678,
    totalMarks: 720,
    predictedAIR: "850 - 1,320",
    predictedPercentile: 99.78,
    passProbability: 98,
    progressPercentage: 86,
    completedTopicsCount: 54,
    totalTopicsCount: 62,
    weakTopics: ["Plant Physiology & Photosynthesis", "Medical Physics Optics"],
    strongTopics: ["Human Physiology", "Genetics & Evolution", "Chemical Equilibrium"],
    stressScore: 54,
    stressLevel: "Healthy Focus",
    stressFactors: { circadianLoad: "Low", backlogPressure: "Moderate", examUrgency: "High", fatigueIndex: 48 },
    privacyContract: {
      contractId: "PSC-NEET-7731",
      studentConsent: true,
      parentConsent: true,
      teacherConsent: true,
      quarantinedFields: ["private_daily_journal", "raw_test_failure_logs"],
      sharedParentFields: ["syllabus_progress_pct", "weekly_study_hours", "overall_readiness_score", "wellness_stress_band"],
      sharedTeacherFields: ["cohort_topic_mastery", "quiz_readiness_score", "milestone_completion_rate"],
      ferpaCompliant: true,
      dpdpCompliant: true,
      coppaProtected: false,
      lastAudited: "2026-10-30 09:30 AM"
    },
    upcomingTasks: [
      { id: "task-1", title: "NCERT Deep Dive: Endocrine Gland Regulators", due: "Today, 4:30 PM", type: "Review", urgent: true },
      { id: "task-2", title: "45 Botany Diagnostic Questions Speed Drill", due: "Today, 8:00 PM", type: "Quiz", urgent: false }
    ]
  },
  {
    id: "std_sneha_cbse",
    name: "Sneha Rao",
    email: "sneha.rao@studysync.ai",
    tier: "School Board (National)",
    gradeOrClass: "Class 12 Board",
    boardOrInstitute: "CBSE (Central Board of Secondary Education)",
    branch: "Physics, Chemistry & Math",
    targetExam: "CBSE Class 12 Board Exam 2026",
    targetDate: "2026-02-28",
    readinessScore: 92,
    expectedMarks: 95,
    totalMarks: 100,
    predictedPercentile: 99.5,
    passProbability: 99,
    progressPercentage: 89,
    completedTopicsCount: 34,
    totalTopicsCount: 38,
    weakTopics: ["Optics (Ray & Wave Optics)", "Organic Chemistry Aldehydes"],
    strongTopics: ["Electrostatics", "Calculus Integrals"],
    stressScore: 44,
    stressLevel: "Healthy Focus",
    stressFactors: { circadianLoad: "Low", backlogPressure: "Low", examUrgency: "Moderate", fatigueIndex: 38 },
    privacyContract: {
      contractId: "PSC-CBSE-5510",
      studentConsent: true,
      parentConsent: true,
      teacherConsent: true,
      quarantinedFields: ["private_daily_journal"],
      sharedParentFields: ["syllabus_progress_pct", "weekly_study_hours", "overall_readiness_score", "wellness_stress_band"],
      sharedTeacherFields: ["cohort_topic_mastery", "quiz_readiness_score", "preboard_readiness"],
      ferpaCompliant: true,
      dpdpCompliant: true,
      coppaProtected: false,
      lastAudited: "2026-10-30 10:00 AM"
    },
    upcomingTasks: [
      { id: "task-1", title: "Solve CBSE Official Sample Paper Calculus Section", due: "Today, 5:30 PM", type: "Practice", urgent: true },
      { id: "task-2", title: "Revise Lens Maker's Formula & Wavefront Proofs", due: "Tomorrow, 8:00 AM", type: "Review", urgent: false }
    ]
  },
  {
    id: "std_manish_hbse",
    name: "Manish Malik",
    email: "manish.malik@studysync.ai",
    tier: "School Board (State Board)",
    gradeOrClass: "Class 10 Board",
    boardOrInstitute: "HBSE (Haryana Board of School Education)",
    branch: "Mathematics & Science Core",
    targetExam: "HBSE Class 10 Board Examinations 2026",
    targetDate: "2026-03-01",
    readinessScore: 86,
    expectedMarks: 88,
    totalMarks: 100,
    passProbability: 95,
    progressPercentage: 79,
    completedTopicsCount: 26,
    totalTopicsCount: 32,
    weakTopics: ["Trigonometry & Heights and Distances", "Light Reflection & Refraction"],
    strongTopics: ["Quadratic Equations", "Chemical Reactions"],
    stressScore: 34,
    stressLevel: "Zen Flow",
    stressFactors: { circadianLoad: "Low", backlogPressure: "Low", examUrgency: "Medium", fatigueIndex: 30 },
    privacyContract: {
      contractId: "PSC-HBSE-4029",
      studentConsent: true,
      parentConsent: true,
      teacherConsent: true,
      quarantinedFields: ["private_daily_journal"],
      sharedParentFields: ["syllabus_progress_pct", "weekly_study_hours", "overall_readiness_score", "wellness_stress_band"],
      sharedTeacherFields: ["cohort_topic_mastery", "quiz_readiness_score", "homework_completion"],
      ferpaCompliant: true,
      dpdpCompliant: true,
      coppaProtected: false,
      lastAudited: "2026-10-30 08:45 AM"
    },
    upcomingTasks: [
      { id: "task-1", title: "Practice 10 Previous Year Trigonometry Questions", due: "Today, 6:00 PM", type: "Practice", urgent: true },
      { id: "task-2", title: "Ray Diagrams Revision for Concave Mirror", due: "Tomorrow, 9:00 AM", type: "Review", urgent: false }
    ]
  },
  {
    id: "std_ananya_upsc",
    name: "Ananya Deshmukh",
    email: "ananya.deshmukh@studysync.ai",
    tier: "Competitive / Civil Services",
    gradeOrClass: "UPSC Civil Services Aspirant",
    boardOrInstitute: "UPSC (Union Public Service Commission)",
    branch: "General Studies (GS I-IV) & CSAT",
    targetExam: "UPSC Civil Services Examination 2026 (IAS/IPS)",
    targetDate: "2026-05-24",
    readinessScore: 87,
    expectedMarks: 116,
    totalMarks: 200,
    predictedAIR: "180 - 420",
    predictedPercentile: 99.82,
    passProbability: 93,
    progressPercentage: 81,
    completedTopicsCount: 58,
    totalTopicsCount: 72,
    weakTopics: ["Ancient & Medieval Art, Culture & Architecture", "Indian Economy & Fiscal Policy"],
    strongTopics: ["Indian Polity & Governance", "Modern Indian History"],
    stressScore: 60,
    stressLevel: "Moderate Strain",
    stressFactors: { circadianLoad: "Moderate", backlogPressure: "Moderate", examUrgency: "High", fatigueIndex: 56 },
    privacyContract: {
      contractId: "PSC-UPSC-8841",
      studentConsent: true,
      parentConsent: true,
      teacherConsent: true,
      quarantinedFields: ["private_daily_journal"],
      sharedParentFields: ["syllabus_progress_pct", "weekly_study_hours", "overall_readiness_score", "wellness_stress_band"],
      sharedTeacherFields: ["cohort_topic_mastery", "quiz_readiness_score"],
      ferpaCompliant: true,
      dpdpCompliant: true,
      coppaProtected: false,
      lastAudited: "2026-10-30 09:00 AM"
    },
    upcomingTasks: [
      { id: "task-1", title: "Review 15 PYQs on Temple Architecture & Nagara Style", due: "Today, 6:00 PM", type: "Review", urgent: true },
      { id: "task-2", title: "Solve 20 CSAT Analytical Reasoning Questions", due: "Tonight, 9:30 PM", type: "Practice", urgent: false }
    ]
  },
  {
    id: "std_rohan_gate",
    name: "Rohan Verma",
    email: "rohan.verma@studysync.ai",
    tier: "Competitive / Engineering",
    gradeOrClass: "Final Year B.Tech / GATE",
    boardOrInstitute: "GATE (Graduate Aptitude Test in Engineering)",
    branch: "Computer Science & IT",
    targetExam: "GATE CS 2026 (100 Marks)",
    targetDate: "2026-02-08",
    readinessScore: 85,
    expectedMarks: 74,
    totalMarks: 100,
    predictedAIR: "280 - 550",
    predictedPercentile: 99.45,
    passProbability: 96,
    progressPercentage: 83,
    completedTopicsCount: 44,
    totalTopicsCount: 52,
    weakTopics: ["Theory of Computation & Automata", "Computer Architecture & Organization"],
    strongTopics: ["Data Structures & Algorithms", "Operating Systems"],
    stressScore: 50,
    stressLevel: "Healthy Focus",
    stressFactors: { circadianLoad: "Low", backlogPressure: "Low", examUrgency: "High", fatigueIndex: 44 },
    privacyContract: {
      contractId: "PSC-GATE-1903",
      studentConsent: true,
      parentConsent: true,
      teacherConsent: true,
      quarantinedFields: ["private_daily_journal"],
      sharedParentFields: ["syllabus_progress_pct", "weekly_study_hours", "overall_readiness_score", "wellness_stress_band"],
      sharedTeacherFields: ["cohort_topic_mastery", "quiz_readiness_score"],
      ferpaCompliant: true,
      dpdpCompliant: true,
      coppaProtected: false,
      lastAudited: "2026-10-30 10:15 AM"
    },
    upcomingTasks: [
      { id: "task-1", title: "Solve 10 GATE PYQs on Pumping Lemma & Turing Decidability", due: "Today, 5:30 PM", type: "Practice", urgent: true },
      { id: "task-2", title: "Pipelining Hazard Stall Cycle Calculations", due: "Tomorrow, 10:00 AM", type: "Review", urgent: false }
    ]
  },
  {
    id: "std_kabir_class5",
    name: "Kabir Mehta",
    email: "kabir.mehta@studysync.ai",
    tier: "Primary School (Class 1-5)",
    gradeOrClass: "Class 5 (Primary)",
    boardOrInstitute: "CBSE Board (Primary Wing)",
    branch: "Maths, EVS & English",
    targetExam: "Class 5 Annual Comprehensive Examinations 2026",
    targetDate: "2026-03-10",
    readinessScore: 92,
    expectedMarks: 94,
    totalMarks: 100,
    passProbability: 99,
    progressPercentage: 88,
    completedTopicsCount: 22,
    totalTopicsCount: 25,
    weakTopics: ["Fractions, Decimals & Money Math"],
    strongTopics: ["Numbers & Place Value", "Plant & Animal Kingdom"],
    stressScore: 22,
    stressLevel: "Zen Flow",
    stressFactors: { circadianLoad: "Zero", backlogPressure: "Zero", examUrgency: "Low", fatigueIndex: 18 },
    privacyContract: {
      contractId: "PSC-COPPA-5012",
      studentConsent: true,
      parentConsent: true,
      teacherConsent: true,
      quarantinedFields: ["all_biometric_signals", "private_daily_journal"],
      sharedParentFields: ["syllabus_progress_pct", "weekly_study_hours", "overall_readiness_score", "wellness_stress_band"],
      sharedTeacherFields: ["cohort_topic_mastery", "quiz_readiness_score"],
      ferpaCompliant: true,
      dpdpCompliant: true,
      coppaProtected: true,
      lastAudited: "2026-10-30 08:30 AM"
    },
    upcomingTasks: [
      { id: "task-1", title: "Fraction Addition: Simple Like & Unlike Fractions", due: "Today, 4:00 PM", type: "Practice", urgent: false },
      { id: "task-2", title: "Fun EVS Quiz on Animal Senses and Food Chains", due: "Tomorrow, 4:00 PM", type: "Quiz", urgent: false }
    ]
  }
];

// Clean default student profile
export const FALLBACK_STUDENT = REAL_STUDENT_PRESETS[0];
