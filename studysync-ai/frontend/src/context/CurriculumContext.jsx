// frontend/src/context/CurriculumContext.jsx
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { fetchFromApi, requestFromApi } from '../api';
import { useAuth } from './AuthContext';

export const UNIVERSAL_SYLLABI_PRESETS = [
  {
    id: "syl_jee_adv",
    subjectName: "IIT-JEE Advanced 2026",
    code: "JEE-ADV-2026",
    category: "Competitive (Engineering)",
    semester: "Class 11-12 & Droppers",
    credits: 6,
    totalWeightage: "Official subject-wise syllabus",
    syllabusVersion: "JEE (Advanced) 2026",
    syllabusSource: "https://jeeadv.ac.in/documents/jee-advanced-2026-syllabus.pdf",
    subjects: [
      { id: "physics", name: "Physics", units: [], chapters: [] },
      { id: "chemistry", name: "Chemistry", units: [], chapters: [] },
      { id: "mathematics", name: "Mathematics", units: [], chapters: [] }
    ],
    topics: []
  },
  {
    id: "syl_neet_ug",
    subjectName: "NEET-UG Medical Entrance - Biology, Chemistry & Physics",
    code: "NEET-UG-PCB",
    category: "Competitive (Medical)",
    semester: "Class 11-12 (PCB)",
    credits: 6,
    totalWeightage: "720 Marks",
    topics: [
      { id: "t-neet-1", name: "Human Physiology & Organ Systems", status: "mastered", masteryScore: 94, weightage: "25%", subtopics: ["Cardiac Cycle & Blood Pressure", "Alveolar Gas Exchange", "Nephron Counter-Current Mechanism", "Endocrine Hormones"] },
      { id: "t-neet-2", name: "Genetics & Molecular Evolution", status: "mastered", masteryScore: 90, weightage: "25%", subtopics: ["Mendelian Dihybrid Inheritance", "DNA Transcription & Genetic Code", "Lac Operon Model", "Hardy-Weinberg Principle"] },
      { id: "t-neet-3", name: "Plant Physiology & Photosynthesis", status: "weak", masteryScore: 48, weightage: "20%", subtopics: ["Cyclic vs Non-Cyclic Photophosphorylation", "C3 vs C4 Pathways", "Kreb's Cycle & ETC", "Plant Hormones (Auxins, ABA)"] },
      { id: "t-neet-4", name: "Physical & Organic Chemistry", status: "in-progress", masteryScore: 72, weightage: "15%", subtopics: ["Chemical Equilibrium & Le Chatelier", "Buffer Solutions & Ksp", "Biomolecules & Peptide Bonds", "Periodic Trends"] },
      { id: "t-neet-5", name: "Medical Physics & Modern Optics", status: "weak", masteryScore: 42, weightage: "15%", subtopics: ["Photoelectric Effect & de Broglie", "Bohr Hydrogen Model", "Microscope Magnification & Prisms", "Semiconductor Diodes & Rectifiers"] }
    ]
  },
  {
    id: "syl_cbse_10",
    subjectName: "Class 10 CBSE - Mathematics & Science Core",
    code: "CBSE-10-CORE",
    category: "School Board (Class 10)",
    semester: "Class 10th Board",
    credits: 5,
    totalWeightage: "100 Marks",
    topics: [
      { id: "t-cbse10-1", name: "Quadratic Equations & AP", status: "mastered", masteryScore: 92, weightage: "20%", subtopics: ["Quadratic Formula & Factorization", "Discriminant Nature of Roots", "Arithmetic Progressions Sum Formula", "Applied Real-Life Problems"] },
      { id: "t-cbse10-2", name: "Trigonometry & Heights/Distances", status: "weak", masteryScore: 42, weightage: "25%", subtopics: ["Trigonometric Ratios & Specific Angles", "Pythagorean Identities", "Elevation and Depression Angles", "Height Proof Problems"] },
      { id: "t-cbse10-3", name: "Chemical Reactions, Acids & Bases", status: "mastered", masteryScore: 88, weightage: "20%", subtopics: ["Balancing Redox Reactions", "Universal pH Scale & Salts", "Baking Soda & Bleaching Powder", "Corrosion Prevention"] },
      { id: "t-cbse10-4", name: "Light Reflection & Refraction", status: "weak", masteryScore: 38, weightage: "20%", subtopics: ["Mirror Formula & Magnification", "Ray Diagrams for Concave Mirror", "Snell's Law & Refractive Index", "Lens Power in Dioptres"] },
      { id: "t-cbse10-5", name: "Life Processes & Heredity", status: "in-progress", masteryScore: 75, weightage: "15%", subtopics: ["Photosynthesis & Digestive System", "Double Circulation & Heart", "Human Nephron Excretion", "Mendel's Heredity Laws"] }
    ]
  },
  {
    id: "syl_cbse_12",
    subjectName: "Class 12 CBSE - Physics & Chemistry Core",
    code: "CBSE-12-PCM",
    category: "School Board (Class 12)",
    semester: "Class 12th Board",
    credits: 5,
    totalWeightage: "100 Marks",
    topics: [
      { id: "t-cbse12-1", name: "Electrostatics & Current Electricity", status: "mastered", masteryScore: 90, weightage: "25%", subtopics: ["Coulomb's Law & Gauss Theorem", "Capacitor Energy & Dielectrics", "Kirchhoff's Laws & Wheatstone Bridge", "Drift Velocity & Temperature Coefficient"] },
      { id: "t-cbse12-2", name: "Optics (Ray & Wave Optics)", status: "weak", masteryScore: 45, weightage: "25%", subtopics: ["Lens Maker's Formula & Prisms", "Astronomical Telescopes", "Huygens' Principle & Wavefronts", "Young's Double Slit Interference"] },
      { id: "t-cbse12-3", name: "Calculus (Integrals & Diff Equations)", status: "mastered", masteryScore: 86, weightage: "25%", subtopics: ["Definite Integrals Properties", "Area Under Parabolas and Circles", "First Order Differential Equations", "Integrating Factor Method"] },
      { id: "t-cbse12-4", name: "Organic Chemistry Aldehydes & Amines", status: "weak", masteryScore: 40, weightage: "25%", subtopics: ["Aldol & Cannizzaro Condensation", "Nucleophilic Addition Mechanisms", "Diazonium Salt Synthetic Routes", "Tollens' and Fehling's Tests"] }
    ]
  },
  {
    id: "syl_upsc_ias",
    subjectName: "UPSC Civil Services (IAS/IPS) - General Studies & CSAT",
    code: "UPSC-CSE-GS",
    category: "Civil Services & All-India",
    semester: "Prelims & Mains",
    credits: 6,
    totalWeightage: "200 Marks (GS) + 200 (CSAT)",
    topics: [
      { id: "t-upsc-1", name: "Indian Polity & Constitutional Governance", status: "mastered", masteryScore: 90, weightage: "25%", subtopics: ["Fundamental Rights & DPSP", "Parliamentary Procedures & Money Bills", "Federal Structure & 7th Schedule", "Basic Structure Doctrine & Judicial Review"] },
      { id: "t-upsc-2", name: "Modern Indian History & National Movement", status: "mastered", masteryScore: 86, weightage: "20%", subtopics: ["1857 Revolt & British Rule Changes", "Socio-Religious Reform Movements", "Gandhian Non-Cooperation & Quit India", "Acts of 1909, 1919 and 1935"] },
      { id: "t-upsc-3", name: "Ancient & Medieval Art, Culture & Architecture", status: "weak", masteryScore: 42, weightage: "20%", subtopics: ["Indus Valley Town Planning & Seals", "Nagara & Dravida Temple Architecture", "Buddhist Chaityas & Gandhara Art", "Mughal Architecture & Bhakti/Sufi Roots"] },
      { id: "t-upsc-4", name: "Indian Economy, Fiscal Policy & Budgeting", status: "weak", masteryScore: 46, weightage: "20%", subtopics: ["Monetary Policy Committee & Repo Rates", "Fiscal Deficit & FRBM Regulations", "Balance of Payments & Forex Reserves", "Inclusive Growth & Inflation Indices"] },
      { id: "t-upsc-5", name: "Environment, Ecology & Climate Change", status: "in-progress", masteryScore: 76, weightage: "15%", subtopics: ["Ramsar Wetlands & National Parks", "UNFCCC Paris Agreement Goals", "Wildlife Protection Act & IUCN Red List", "Indian Biodiversity Hotspots"] }
    ]
  },
  {
    id: "syl_ssc_cgl",
    subjectName: "SSC CGL (Tier 1 & Tier 2) - Quantitative, Reasoning & English",
    code: "SSC-CGL-CORE",
    category: "Government Competitive",
    semester: "Graduate Competitive",
    credits: 5,
    totalWeightage: "200 Marks (Tier 1)",
    topics: [
      { id: "t-ssc-1", name: "Quantitative Aptitude (Arithmetic & Algebra)", status: "mastered", masteryScore: 88, weightage: "30%", subtopics: ["Percentage, Profit, Loss & Discounts", "Time & Work, Pipes & Cisterns", "Speed, Distance, Trains & Boats", "Algebraic Identities & Linear Systems"] },
      { id: "t-ssc-2", name: "Advanced Geometry, Trigonometry & Mensuration", status: "weak", masteryScore: 46, weightage: "25%", subtopics: ["Circle Theorems (Tangents & Chords)", "Triangle Similarity & Centroids", "Heights and Distances Ratios", "Volume & Surface Area of Solids"] },
      { id: "t-ssc-3", name: "General Intelligence & Logical Reasoning", status: "mastered", masteryScore: 92, weightage: "25%", subtopics: ["Analogy & Number Series Rules", "Syllogism Venn Diagrams", "Coding-Decoding & Blood Relations", "Pattern Folding & Spatial Cubes"] },
      { id: "t-ssc-4", name: "English Comprehension & General Awareness", status: "in-progress", masteryScore: 70, weightage: "20%", subtopics: ["Grammar Spotting Errors", "Idioms, Phrases & One-Word Subs", "Indian Constitution Articles", "General Science & Static GK"] }
    ]
  },
  {
    id: "syl_gate_cs",
    subjectName: "GATE Computer Science & IT (CS Core)",
    code: "GATE-CS-IT",
    category: "Competitive (Engineering)",
    semester: "GATE Entrance",
    credits: 6,
    totalWeightage: "100 Marks",
    topics: [
      { id: "t-gate-1", name: "Theory of Computation & Automata", status: "weak", masteryScore: 45, weightage: "20%", subtopics: ["DFA/NFA State Minimization", "Pumping Lemma for Regular Languages", "Pushdown Automata & CFLs", "Turing Machines & Rice's Theorem"] },
      { id: "t-gate-2", name: "Computer Architecture & Organization", status: "weak", masteryScore: 48, weightage: "20%", subtopics: ["Instruction Pipelining & Branch Hazards", "Cache Mapping (Direct, Set-Associative)", "Virtual Memory & TLB Lookups", "Addressing Modes & Microprogramming"] },
      { id: "t-gate-3", name: "Data Structures & Algorithm Complexity", status: "mastered", masteryScore: 92, weightage: "25%", subtopics: ["Asymptotic Big-O & Master Recurrences", "Binary Heap Priority Queues", "Greedy Huffman & Minimum Spanning Trees", "Dynamic Programming Shortest Paths"] },
      { id: "t-gate-4", name: "Operating Systems & Concurrency", status: "mastered", masteryScore: 88, weightage: "20%", subtopics: ["CPU Scheduling (Round Robin, SRTF)", "Semaphores & Classical Concurrency", "Banker's Algorithm & Deadlock Avoidance", "Demand Paging & LRU/Optimal Replacement"] },
      { id: "t-gate-5", name: "Databases & Compiler Design", status: "in-progress", masteryScore: 78, weightage: "15%", subtopics: ["Relational Algebra & Tuple Calculus", "BCNF & 3NF Lossless Decomposition", "Conflict Serializability & Strict 2PL", "LL(1) and LR(1) Parser Tables"] }
    ]
  },
  {
    id: "syl_primary_5",
    subjectName: "Primary School (Classes 1-5) - Mathematics & Environmental Studies",
    code: "PRI-CLASS-5",
    category: "Primary Education (Class 1-5)",
    semester: "Class 5th Annual",
    credits: 4,
    totalWeightage: "100 Marks",
    topics: [
      { id: "t-pri-1", name: "Numbers, Place Value & Operations", status: "mastered", masteryScore: 96, weightage: "25%", subtopics: ["Large Numbers Reading & Place Value", "Multi-Digit Multiplication & Division", "Factors, Multiples & Prime Trees", "Roman Numerals up to 100"] },
      { id: "t-pri-2", name: "Fractions, Decimals & Money Math", status: "weak", masteryScore: 55, weightage: "25%", subtopics: ["Like & Unlike Fractions Addition", "Decimals in Rupees and Metres", "Word Problems on Buying & Selling", "Time Calculations (12-hr vs 24-hr)"] },
      { id: "t-pri-3", name: "Environmental Studies: Plant & Animal Life", status: "mastered", masteryScore: 92, weightage: "25%", subtopics: ["Super Senses of Animals", "Seed Dispersal by Wind and Water", "Food Chains & Producers/Consumers", "Water Cycle & Rain Harvesting"] },
      { id: "t-pri-4", name: "Geography, Maps & Everyday Science", status: "in-progress", masteryScore: 75, weightage: "25%", subtopics: ["Cardinal Directions (N, S, E, W)", "States & Capitals of India", "States of Matter Experiments", "Balanced Diet & Food Hygiene"] }
    ]
  },
  {
    id: "syl_middle_8",
    subjectName: "Middle School (Classes 6-8) - Integrated Science & Math",
    code: "MID-CLASS-8",
    category: "Middle Education (Class 6-8)",
    semester: "Class 8th Annual",
    credits: 5,
    totalWeightage: "100 Marks",
    topics: [
      { id: "t-mid-1", name: "Rational Numbers & Linear Equations", status: "mastered", masteryScore: 88, weightage: "25%", subtopics: ["Properties of Rational Numbers", "Linear Equations in One Variable", "Quadrilaterals & Parallelograms", "Square Roots by Long Division"] },
      { id: "t-mid-2", name: "Comparing Quantities & Algebraic Expressions", status: "weak", masteryScore: 50, weightage: "25%", subtopics: ["Percentage, Discount & GST Math", "Compound Interest Formula", "Polynomial Multiplication & Identities", "Middle-Term Factorisation"] },
      { id: "t-mid-3", name: "Physics: Force, Pressure & Sound", status: "in-progress", masteryScore: 76, weightage: "25%", subtopics: ["Friction, Gravity & Electrostatic Force", "Atmospheric Pressure & Barometers", "Sound Waves Propagation", "Frequency, Pitch & Noise Control"] },
      { id: "t-mid-4", name: "Biology & Chemistry: Cell & Elements", status: "mastered", masteryScore: 90, weightage: "25%", subtopics: ["Plant vs Animal Cell Structures", "Beneficial & Harmful Microorganisms", "Metals & Non-Metals Reactions", "Combustion & Flame Structure"] }
    ]
  },
  {
    id: "syl_dbms_101",
    subjectName: "Database Management Systems (CS-501)",
    code: "CS-501",
    category: "University Engineering",
    semester: "5th Semester",
    credits: 4,
    totalWeightage: "100 Marks",
    topics: [
      { id: "t-dbms-1", name: "ER Model & Database Architecture", status: "mastered", masteryScore: 90, weightage: "15%", subtopics: ["Entity Sets, Keys & Constraints", "Cardinality Ratios", "Generalization & Aggregation", "ER to Relational Schema Mapping"] },
      { id: "t-dbms-2", name: "Relational Algebra & SQL", status: "mastered", masteryScore: 92, weightage: "25%", subtopics: ["Select, Project, Joins & Division", "Complex Nested Subqueries", "Window Functions & CTEs", "Views, Triggers & Transactions"] },
      { id: "t-dbms-3", name: "Normalization & Schema Refinement", status: "weak", masteryScore: 35, weightage: "25%", subtopics: ["Functional Dependencies & Axioms", "Candidate Keys & Minimal Covers", "1NF, 2NF, 3NF and BCNF", "Lossless Join Decomposition"] },
      { id: "t-dbms-4", name: "Transactions & Concurrency Control", status: "weak", masteryScore: 30, weightage: "35%", subtopics: ["ACID Properties & States", "Conflict & View Serializability", "Strict 2-Phase Locking", "Deadlock Banker's & WAL Logging"] }
    ]
  }
];

const CurriculumContext = createContext();

export function CurriculumProvider({ children }) {
  const { setUser } = useAuth();
  const [syllabusList, setSyllabusList] = useState([]);
  const [activeSyllabusId, setActiveSyllabusId] = useState(UNIVERSAL_SYLLABI_PRESETS[0].id);
  const [activeSyllabus, setActiveSyllabus] = useState(UNIVERSAL_SYLLABI_PRESETS[0]);
  const [loadingCurriculum, setLoadingCurriculum] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(Date.now());

  const refreshCurriculum = useCallback(async () => {
    try {
      setLoadingCurriculum(true);
      const listData = await fetchFromApi('/syllabus/list');
      if (listData && listData.syllabi && listData.syllabi.length > 0) {
        setSyllabusList(listData.syllabi);
        if (listData.activeId) {
          setActiveSyllabusId(listData.activeId);
          const found = listData.syllabi.find((s) => s.id === listData.activeId);
          if (found) setActiveSyllabus(found);
        }
      }
      const current = await fetchFromApi('/syllabus');
      if (current && current.id) {
        setActiveSyllabus(current);
        setActiveSyllabusId(current.id);
      }
      setLastUpdated(Date.now());
    } catch {
      console.warn('CurriculumContext initialized with universal presets.');
    } finally {
      setLoadingCurriculum(false);
    }
  }, []);

  useEffect(() => {
    refreshCurriculum();
  }, [refreshCurriculum]);

  const switchSubject = async (sylId) => {
    if (!sylId) return null;
    try {
      setLoadingCurriculum(true);
      const res = await requestFromApi(`/syllabus/select/${sylId}`, { method: 'POST' });
      if (res && res.syllabus) {
        setActiveSyllabus(res.syllabus);
        setActiveSyllabusId(res.syllabus.id);
        if (res.activeStudent) {
          setUser(res.activeStudent);
          localStorage.setItem('studysync_user', JSON.stringify(res.activeStudent));
        }
        setLastUpdated(Date.now());
        return res.syllabus;
      }
    } finally {
      setLoadingCurriculum(false);
    }
    throw new Error('The server did not return the selected syllabus.');
  };

  const deleteSubject = async (sylId) => {
    try {
      setLoadingCurriculum(true);
      await requestFromApi(`/syllabus/delete/${sylId}`, { method: 'DELETE' });
      await refreshCurriculum();
    } finally {
      setLoadingCurriculum(false);
    }
    return true;
  };

  const extractSyllabus = async (formData) => {
    try {
      setLoadingCurriculum(true);
      const data = await requestFromApi('/syllabus/extract', {
        method: 'POST',
        body: formData
      });
      if (!data?.syllabus) {
        throw new Error('The server did not return the extracted syllabus.');
      }
      setActiveSyllabus(data.syllabus);
      setActiveSyllabusId(data.activeId || data.syllabus.id);
      setSyllabusList((prev) => [data.syllabus, ...prev.filter(s => s.id !== data.syllabus.id)]);
      setLastUpdated(Date.now());
      return data.syllabus;
    } finally {
      setLoadingCurriculum(false);
    }
  };

  const addCustomSubject = async (syllabusData) => {
    try {
      setLoadingCurriculum(true);
      const requestData = {
        ...syllabusData,
        topics: (syllabusData.topics || []).map((topic) => ({
          ...topic,
          weightage: typeof topic.weightage === 'number' ? `${topic.weightage}%` : topic.weightage,
          subtopics: typeof topic.subtopics === 'string'
            ? topic.subtopics.split(',').map((subtopic) => subtopic.trim()).filter(Boolean)
            : topic.subtopics || []
        }))
      };
      const res = await requestFromApi('/syllabus/custom', {
        method: 'POST',
        body: JSON.stringify(requestData)
      });
      if (!res?.syllabus) {
        throw new Error('The server did not return the saved syllabus.');
      }
      setActiveSyllabus(res.syllabus);
      setActiveSyllabusId(res.activeId || res.syllabus.id);
      setSyllabusList((prev) => [res.syllabus, ...prev.filter(s => s.id !== res.syllabus.id)]);
      setLastUpdated(Date.now());
      return res.syllabus;
    } finally {
      setLoadingCurriculum(false);
    }
  };

  return (
    <CurriculumContext.Provider
      value={{
        syllabusList,
        activeSyllabusId,
        activeSyllabus,
        loadingCurriculum,
        lastUpdated,
        switchSubject,
        deleteSubject,
        extractSyllabus,
        addCustomSubject,
        refreshCurriculum
      }}
    >
      {children}
    </CurriculumContext.Provider>
  );
}

export function useCurriculum() {
  const context = useContext(CurriculumContext);
  if (!context) {
    throw new Error('useCurriculum must be used within a CurriculumProvider');
  }
  return context;
}
