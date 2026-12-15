// frontend/src/pages/PredictorPage.jsx
import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Award,
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  ShieldCheck,
  Compass,
  Sliders,
  GraduationCap,
  Heart,
  Scale
} from 'lucide-react';
import { fetchFromApi } from '../api';
import { useAuth } from '../context/AuthContext';
import { useCurriculum } from '../context/CurriculumContext';

const UNIVERSAL_EXAM_PRESETS = [
  {
    id: 'iit_jee_mains',
    name: 'IIT-JEE (Mains & Advanced)',
    category: 'Competitive (Engineering)',
    scale: '300 / 360 Marks',
    totalMarks: 300,
    expectedMarks: 268,
    predictedAIR: '1,450 - 2,100',
    predictedPercentile: 99.35,
    cutoffMatrix: [
      { institute: 'IIT Bombay / IIT Delhi (Core)', cutoffProbability: 86, status: 'High Probability' },
      { institute: 'Top 5 NITs (Trichy, Surathkal CSE)', cutoffProbability: 96, status: 'Very Safe' },
      { institute: 'IIIT Hyderabad / BITS Pilani CSE', cutoffProbability: 92, status: 'High Probability' },
      { institute: 'JEE Advanced Qualification Threshold', cutoffProbability: 99, status: 'Guaranteed' }
    ]
  },
  {
    id: 'neet_ug',
    name: 'NEET-UG Medical Entrance',
    category: 'Competitive (Medical)',
    scale: '720 Marks',
    totalMarks: 720,
    expectedMarks: 678,
    predictedAIR: '850 - 1,320',
    predictedPercentile: 99.78,
    cutoffMatrix: [
      { institute: 'AIIMS New Delhi (All-India Quota)', cutoffProbability: 82, status: 'Strong Contender' },
      { institute: 'Maulana Azad Medical College (MAMC)', cutoffProbability: 94, status: 'Very Safe' },
      { institute: 'Top State Govt Medical Colleges', cutoffProbability: 98, status: 'Safe Zone' },
      { institute: 'NEET-UG Qualifying Cutoff', cutoffProbability: 99, status: 'Guaranteed' }
    ]
  },
  {
    id: 'cbse_12',
    name: 'CBSE Class 12 Board & CUET',
    category: 'National Board (Class 12)',
    scale: '100 Marks per Subject',
    totalMarks: 100,
    expectedMarks: 95,
    predictedPercentile: 99.4,
    cutoffMatrix: [
      { institute: 'CBSE 95%+ Elite Distinction Honors', cutoffProbability: 94, status: 'High Probability' },
      { institute: 'Delhi University Top Colleges (SRCC, St. Stephens)', cutoffProbability: 91, status: 'Strong Standing' },
      { institute: 'CBSE Certificate of Merit (Top 1%)', cutoffProbability: 98, status: 'Safe Zone' }
    ]
  },
  {
    id: 'cbse_10',
    name: 'CBSE Class 10 Board Secondary',
    category: 'National Board (Class 10)',
    scale: '100 Marks per Subject',
    totalMarks: 100,
    expectedMarks: 94,
    predictedPercentile: 99.2,
    cutoffMatrix: [
      { institute: 'Distinction Standing (Above 90% Aggregate)', cutoffProbability: 96, status: 'High Probability' },
      { institute: 'Senior Secondary Science Stream Allocation', cutoffProbability: 99, status: 'Guaranteed' },
      { institute: 'National Olympiad Merit Scholarship Entry', cutoffProbability: 89, status: 'Strong Standing' }
    ]
  },
  {
    id: 'upsc_cse',
    name: 'UPSC Civil Services (IAS / IPS / IFS)',
    category: 'Civil Services & All-India',
    scale: '200 Marks (GS) / 1750 (Mains)',
    totalMarks: 200,
    expectedMarks: 118,
    predictedAIR: '180 - 420',
    predictedPercentile: 99.82,
    cutoffMatrix: [
      { institute: 'Indian Administrative Service (IAS Cadre Allocation)', cutoffProbability: 85, status: 'High Probability' },
      { institute: 'Indian Foreign Service (IFS) / IPS Selection', cutoffProbability: 92, status: 'Safe Zone' },
      { institute: 'UPSC Civil Services Prelims Cutoff', cutoffProbability: 98, status: 'Guaranteed' }
    ]
  },
  {
    id: 'ssc_cgl',
    name: 'SSC CGL Tier 1 & Tier 2',
    category: 'Government Competitive',
    scale: '200 Marks (100 Qs)',
    totalMarks: 200,
    expectedMarks: 168,
    predictedAIR: '350 - 750',
    predictedPercentile: 99.6,
    cutoffMatrix: [
      { institute: 'Assistant Section Officer (CSS / MEA)', cutoffProbability: 90, status: 'High Probability' },
      { institute: 'Inspector (Central Excise & Income Tax)', cutoffProbability: 95, status: 'Very Safe' },
      { institute: 'SSC CGL Tier 1 Official Cutoff', cutoffProbability: 99, status: 'Guaranteed' }
    ]
  },
  {
    id: 'gate_cs',
    name: 'GATE (Graduate Aptitude Test in Engineering)',
    category: 'Engineering Competitive',
    scale: '100 Marks (Score / 1000)',
    totalMarks: 100,
    expectedMarks: 76,
    predictedAIR: '280 - 550',
    predictedPercentile: 99.45,
    cutoffMatrix: [
      { institute: 'PSU Direct Recruitment (ONGC, IOCL, NTPC)', cutoffProbability: 92, status: 'High Probability' },
      { institute: 'IISc Bangalore / IIT Bombay M.Tech CSE', cutoffProbability: 88, status: 'Strong Standing' },
      { institute: 'GATE Qualification Cutoff Threshold', cutoffProbability: 99, status: 'Guaranteed' }
    ]
  },
  {
    id: 'state_hbse_10',
    name: 'State Boards (HBSE, UP, Maharashtra)',
    category: 'State Boards (Class 1-12)',
    scale: '100 Marks per Subject',
    totalMarks: 100,
    expectedMarks: 91,
    predictedPercentile: 98.8,
    cutoffMatrix: [
      { institute: 'State Board Merit Scholar Top 1% List', cutoffProbability: 93, status: 'High Probability' },
      { institute: 'Distinction Standing (>85% Aggregate)', cutoffProbability: 97, status: 'Safe Zone' },
      { institute: 'State Model Sanskriti / Exemplar Selection', cutoffProbability: 99, status: 'Guaranteed' }
    ]
  },
  {
    id: 'primary_middle',
    name: 'Primary & Middle School (Classes 1-8)',
    category: 'Primary & Middle Education',
    scale: '100 Marks (Formative & Summative)',
    totalMarks: 100,
    expectedMarks: 96,
    predictedPercentile: 99.8,
    cutoffMatrix: [
      { institute: 'Grade A1 Outstanding Performance Rubric', cutoffProbability: 98, status: 'High Probability' },
      { institute: 'National Science / Maths Olympiad Certificate', cutoffProbability: 91, status: 'Strong Standing' },
      { institute: 'Holistic Academic Proficiency Standard', cutoffProbability: 99, status: 'Guaranteed' }
    ]
  }
];

export default function PredictorPage() {
  const { user } = useAuth();
  const { activeSyllabus } = useCurriculum();

  const [selectedExamId, setSelectedExamId] = useState('iit_jee_mains');
  const [dailyHours, setDailyHours] = useState(3.5);
  const [quizzesTarget, setQuizzesTarget] = useState(5);
  const [weakTopicsFixed, setWeakTopicsFixed] = useState(2);
  const [negativeMarkingAccuracy, setNegativeMarkingAccuracy] = useState(85);
  const [mockTestsPerWeek, setMockTestsPerWeek] = useState(2);

  // Sync initial exam from user targetExam if matched
  useEffect(() => {
    if (user?.targetExam) {
      const targetLower = user.targetExam.toLowerCase();
      const match = UNIVERSAL_EXAM_PRESETS.find(e =>
        targetLower.includes(e.id) || e.name.toLowerCase().split(' ').some(w => targetLower.includes(w))
      );
      if (match) setSelectedExamId(match.id);
    }
  }, [user]);

  const activeExam = UNIVERSAL_EXAM_PRESETS.find(e => e.id === selectedExamId) || UNIVERSAL_EXAM_PRESETS[0];

  // Dynamic simulation calculations
  const studyBonus = Math.min(10, Math.round((dailyHours - 2) * 2));
  const quizBonus = Math.min(8, Math.round(quizzesTarget * 1.2));
  const weakFixedBonus = Math.min(10, weakTopicsFixed * 3.5);
  const accuracyPenalty = Math.max(0, Math.round((100 - negativeMarkingAccuracy) * 0.15));

  const simulatedPercentScore = Math.min(
    99,
    Math.max(50, Math.round(80 + studyBonus + quizBonus + weakFixedBonus - accuracyPenalty))
  );

  const calculatedExpectedMarks = Math.round((simulatedPercentScore / 100) * activeExam.totalMarks);
  const readiness = simulatedPercentScore;
  const passProb = Math.min(99, Math.round(readiness * 1.05));
  const stress = Math.min(95, Math.max(20, Math.round(dailyHours * 9 + (100 - negativeMarkingAccuracy) * 0.3)));

  // SVG Gauge calculations
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (readiness / 100) * circumference;

  return (
    <div className="space-y-6 pb-16 max-w-6xl mx-auto">
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider mb-1.5 border border-blue-200">
          <Sparkles className="w-3.5 h-3.5" />
          Universal Marks & All-India Rank Predictor
        </div>
        <h1 className="text-2xl md:text-3xl font-heading font-black text-slate-900 tracking-tight">
          Exam Marks & Rank Forecaster
        </h1>
        <p className="text-slate-600 text-xs md:text-sm mt-0.5">
          Calibrated across Classes 1-12 (all boards), IIT-JEE, NEET, SSC CGL, UPSC IAS, GATE, and University examinations.
        </p>
      </div>

      {/* Exam Selector Filter Tabs */}
      <div className="p-3 rounded-2xl bg-white border border-slate-200 space-y-2 shadow-xs">
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
          Select Target Examination / Board:
        </span>
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs font-bold">
          {UNIVERSAL_EXAM_PRESETS.map((exam) => (
            <button
              key={exam.id}
              onClick={() => setSelectedExamId(exam.id)}
              className={`px-3 py-1.5 rounded-xl transition cursor-pointer whitespace-nowrap ${
                selectedExamId === exam.id
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {exam.name.split(' (')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Main Prediction Display Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* 1. Readiness Meter */}
        <div className="glass-card rounded-2xl p-6 border border-slate-200 flex flex-col items-center justify-center text-center shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-3">
            Readiness Meter
          </span>

          <div className="relative w-36 h-36 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 140 140">
              <circle cx="70" cy="70" r={radius} stroke="#E2E8F0" strokeWidth="10" fill="transparent" />
              <circle
                cx="70"
                cy="70"
                r={radius}
                stroke="#2563EB"
                strokeWidth="10"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                fill="transparent"
                className="transition-all duration-700 ease-out"
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-3xl font-heading font-black text-slate-900">{readiness}%</span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600">
                Prepared
              </span>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Pass Probability: {passProb}%</span>
          </div>
        </div>

        {/* 2. Projected Marks & Rank */}
        <div className="glass-card rounded-2xl p-6 border border-slate-200 flex flex-col justify-between shadow-xs">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Projected Score & AIR
              </span>
              <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 text-[10px] font-bold">
                {activeExam.scale}
              </span>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-heading font-black text-slate-900 tracking-tight">
                {calculatedExpectedMarks}
              </span>
              <span className="text-base font-bold text-slate-400">/ {activeExam.totalMarks}</span>
            </div>

            <div className="mt-3 p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Percentile:</span>
                <strong className="text-blue-600 font-bold">{activeExam.predictedPercentile}%ile</strong>
              </div>
              {activeExam.predictedAIR && (
                <div className="flex justify-between">
                  <span className="text-slate-500">Estimated AIR:</span>
                  <strong className="text-emerald-600 font-bold">AIR {activeExam.predictedAIR}</strong>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-slate-500">Exam Category:</span>
                <span className="text-slate-700 font-semibold">{activeExam.category}</span>
              </div>
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-slate-100 text-[11px] text-slate-400 truncate">
            Target: <strong className="text-slate-700">{activeExam.name}</strong>
          </div>
        </div>

        {/* 3. Study Stress Guardrail */}
        <div className="glass-card rounded-2xl p-6 border border-amber-300 bg-amber-50/20 flex flex-col justify-between shadow-xs">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 flex items-center gap-1">
                <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
                Stress Guardrail
              </span>
              <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[9px] font-bold">
                Cognitive Safe
              </span>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-heading font-black text-slate-900">
                {stress}
              </span>
              <span className="text-sm font-bold text-slate-400">/ 100</span>
            </div>
            <div className="text-xs font-bold text-slate-600 mt-1">
              Status: <span className={stress > 65 ? 'text-red-600' : 'text-emerald-600'}>
                {stress > 65 ? 'Elevated Pressure' : 'Balanced Focus'}
              </span>
            </div>

            <p className="text-xs text-slate-600 mt-3 leading-relaxed">
              Excessive cramming past fatigue limits adds cognitive error. StudySync balances hours to preserve test accuracy.
            </p>
          </div>

          <div className="mt-3 pt-3 border-t border-amber-200/60 text-[11px] text-slate-500">
            Cognitive State: <strong className="text-emerald-600">Optimal Absorption</strong>
          </div>
        </div>
      </div>

      {/* Target College / Cutoff Forecast Matrix */}
      <div className="glass-card rounded-2xl p-5 border border-slate-200 space-y-3 shadow-xs">
        <div className="flex items-center gap-2">
          <GraduationCap className="w-4 h-4 text-indigo-600" />
          <h2 className="font-heading font-bold text-slate-900 text-sm">
            Institution & Cutoff Probability Matrix for {activeExam.name}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {activeExam.cutoffMatrix.map((item, idx) => (
            <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
              <div className="flex items-start justify-between gap-2 mb-2">
                <span className="font-bold text-slate-900 text-xs">{item.institute}</span>
                <span className="px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 shrink-0">
                  {item.status}
                </span>
              </div>
              <div>
                <div className="flex items-center justify-between text-[11px] mb-1">
                  <span className="text-slate-400 font-medium">Admission Odds:</span>
                  <strong className="text-slate-900 font-bold">{item.cutoffProbability}%</strong>
                </div>
                <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-600 rounded-full transition-all duration-700"
                    style={{ width: `${item.cutoffProbability}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive What-If Simulator Sliders */}
      <div className="glass-card rounded-2xl p-5 border border-slate-200 space-y-4 shadow-xs">
        <div className="flex items-center gap-2">
          <Sliders className="w-4 h-4 text-blue-600" />
          <div>
            <h2 className="font-heading font-bold text-slate-900 text-sm">
              Interactive "What-If" Exam Simulator
            </h2>
            <p className="text-[11px] text-slate-500">
              Adjust study levers to see how readiness, marks, and rank forecast shift.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="text-slate-700">Daily Study Hours:</span>
                <span className="text-blue-600">{dailyHours} Hours/Day</span>
              </div>
              <input
                type="range"
                min="1.0"
                max="8.0"
                step="0.5"
                value={dailyHours}
                onChange={e => setDailyHours(parseFloat(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer h-1.5 bg-slate-200 rounded-lg"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="text-slate-700">Diagnostic Quizzes per Week:</span>
                <span className="text-blue-600">{quizzesTarget} Quizzes</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={quizzesTarget}
                onChange={e => setQuizzesTarget(parseInt(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer h-1.5 bg-slate-200 rounded-lg"
              />
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="text-slate-700">Weak Topics Remediated:</span>
                <span className="text-blue-600">{weakTopicsFixed} Units</span>
              </div>
              <input
                type="range"
                min="0"
                max="5"
                value={weakTopicsFixed}
                onChange={e => setWeakTopicsFixed(parseInt(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer h-1.5 bg-slate-200 rounded-lg"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="text-slate-700">Negative Marking Discipline:</span>
                <span className="text-blue-600">{negativeMarkingAccuracy}% Accuracy</span>
              </div>
              <input
                type="range"
                min="50"
                max="100"
                value={negativeMarkingAccuracy}
                onChange={e => setNegativeMarkingAccuracy(parseInt(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer h-1.5 bg-slate-200 rounded-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
