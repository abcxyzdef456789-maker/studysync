// frontend/src/pages/PredictorPage.jsx
import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Award,
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  Percent,
  ShieldCheck,
  Compass,
  FileCheck,
  Zap,
  ArrowRight,
  Sliders,
  RotateCcw,
  Target
} from 'lucide-react';
import { fetchFromApi } from '../api';
import { useAuth } from '../context/AuthContext';
import { useCurriculum } from '../context/CurriculumContext';

export default function PredictorPage() {
  const { user } = useAuth();
  const { activeSyllabusId } = useCurriculum();
  const [prediction, setPrediction] = useState(null);
  const [caseStudy, setCaseStudy] = useState(null);

  // Interactive Simulator State
  const [dailyHours, setDailyHours] = useState(2.5);
  const [quizzesTarget, setQuizzesTarget] = useState(5);
  const [simulationResult, setSimulationResult] = useState(null);

  useEffect(() => {
    async function loadData() {
      const p = await fetchFromApi('/predictor');
      if (p) setPrediction(p);

      const c = await fetchFromApi('/predictor/case-study');
      if (c) setCaseStudy(c);
    }
    loadData();
  }, [activeSyllabusId, user]);

  // Run simulation whenever sliders move
  useEffect(() => {
    async function runSim() {
      const res = await fetchFromApi('/predictor/simulate', {
        method: 'POST',
        body: JSON.stringify({
          dailyStudyHours: parseFloat(dailyHours),
          quizzesCompleted: parseInt(quizzesTarget)
        })
      });
      if (res) {
        setSimulationResult(res);
      }
    }
    runSim();
  }, [dailyHours, quizzesTarget]);

  const readiness = prediction?.readinessScore || user?.readinessScore || 84;
  const passProb = prediction?.passProbability || user?.passProbability || 92;
  const expectedMarks = prediction?.expectedScoreValue || user?.expectedMarks || 78;
  const subjectName = prediction?.subjectName || caseStudy?.subject || 'University Curriculum';
  const studentName = user?.name || caseStudy?.student || 'Student';

  // SVG Circular Gauge calculations
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (readiness / 100) * circumference;

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider mb-2 border border-blue-200">
          <Sparkles className="w-3.5 h-3.5" />
          Predictive Academic Engine
        </div>
        <h1 className="text-3xl font-heading font-black text-slate-900 tracking-tight">
          Exam Readiness & Grade Predictor
        </h1>
        <p className="text-slate-600 text-sm mt-1">
          Mathematical exam forecast for <strong className="text-slate-900">{subjectName}</strong> calculated from diagnostic quizzes, learning velocity, and curriculum weighting.
        </p>
      </div>

      {/* Main Prediction Display Banner */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Circular Gauge Card */}
        <div className="glass-card rounded-3xl p-8 flex flex-col items-center justify-center text-center relative overflow-hidden border-2 border-blue-500/30">
          <span className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">
            Exam Readiness Meter
          </span>

          {/* SVG Circular Progress Gauge */}
          <div className="relative w-48 h-48 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 160 160">
              <circle
                cx="80"
                cy="80"
                r={radius}
                stroke="#E2E8F0"
                strokeWidth="12"
                fill="transparent"
              />
              <circle
                cx="80"
                cy="80"
                r={radius}
                stroke="#2563EB"
                strokeWidth="12"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                fill="transparent"
                className="transition-all duration-1000 ease-out"
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-4xl font-heading font-black text-slate-900">{readiness}%</span>
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600">
                Exam Ready
              </span>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
            <ShieldCheck className="w-4 h-4" />
            <span>Pass Probability: {passProb}%</span>
          </div>
        </div>

        {/* Expected Score & Grade Projection */}
        <div className="glass-card rounded-3xl p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Projected Final Score
              </span>
              <span className="px-2.5 py-1 rounded-full text-xs font-black bg-blue-100 text-blue-800">
                {prediction?.projectedGrade || 'A (Distinction)'}
              </span>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-heading font-black text-slate-900">
                {expectedMarks}
              </span>
              <span className="text-xl font-bold text-slate-400">/ 100 Marks</span>
            </div>

            <p className="text-xs text-slate-500 mt-2">
              Confidence Interval: <strong className="text-slate-800">{expectedMarks - 4} - {Math.min(100, expectedMarks + 5)} Marks</strong> based on recent test velocity.
            </p>

            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500">Target Benchmark:</span>
                <span className="font-bold text-slate-800">75% (Honors Line)</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-blue-600 h-full rounded-full transition-all duration-1000"
                  style={{ width: `${expectedMarks}%` }}
                />
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 text-xs text-slate-500 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>+36% improvement trajectory compared to initial baseline diagnostic.</span>
          </div>
        </div>

        {/* Target Exam Risk Factors */}
        <div className="glass-card rounded-3xl p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-700 mb-4">
              <AlertTriangle className="w-4 h-4 text-amber-500" />
              Syllabus Risk Assessment
            </div>

            <div className="space-y-3">
              {(prediction?.riskTopics || []).map((risk, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-amber-50/60 border border-amber-200 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-amber-900 truncate max-w-[140px]">{risk.topic}</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-200/80 text-amber-900">
                      {risk.risk} Risk
                    </span>
                  </div>
                  <p className="text-[11px] text-amber-800 mt-1">
                    {risk.priority} • Weight: {risk.currentScore}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <p className="text-[11px] text-slate-400 mt-4">
            StudySync GPS automatically schedules high-risk topics into your earliest sprint weeks.
          </p>
        </div>
      </div>

      {/* Interactive What-If Score Simulator */}
      <div className="glass-card rounded-3xl p-6 md:p-8 border border-indigo-200/90 shadow-lg bg-gradient-to-r from-blue-50/50 via-indigo-50/30 to-purple-50/50">
        <div className="flex items-center justify-between pb-6 border-b border-indigo-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-glow">
              <Sliders className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-heading font-black text-slate-900">
                Interactive "What-If" Grade Simulator
              </h2>
              <p className="text-xs text-slate-600">
                Adjust your daily commitment to simulate projected mark gains and final honors standing.
              </p>
            </div>
          </div>
          <div className="text-right hidden sm:block">
            <span className="text-xs font-bold text-indigo-700 bg-indigo-100 px-3 py-1 rounded-full">
              Real-time Predictive Physics
            </span>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          {/* Sliders Area */}
          <div className="lg:col-span-2 space-y-6">
            {/* Daily Hours Slider */}
            <div>
              <div className="flex justify-between items-center text-xs font-bold text-slate-800 mb-2">
                <span>Daily Study Time Commitment:</span>
                <span className="text-indigo-600 font-mono text-sm bg-indigo-50 px-2.5 py-0.5 rounded-lg border border-indigo-200">
                  {dailyHours} Hours / Day
                </span>
              </div>
              <input
                type="range"
                min="0.5"
                max="6.0"
                step="0.5"
                value={dailyHours}
                onChange={(e) => setDailyHours(e.target.value)}
                className="w-full accent-indigo-600 cursor-pointer h-2 bg-slate-200 rounded-lg"
              />
              <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                <span>30 mins (Casual)</span>
                <span>2.5 hrs (Recommended)</span>
                <span>6 hrs (Sprint Intensive)</span>
              </div>
            </div>

            {/* Quizzes Completed Slider */}
            <div>
              <div className="flex justify-between items-center text-xs font-bold text-slate-800 mb-2">
                <span>Diagnostic Quizzes Practiced Per Week:</span>
                <span className="text-indigo-600 font-mono text-sm bg-indigo-50 px-2.5 py-0.5 rounded-lg border border-indigo-200">
                  {quizzesTarget} Quizzes
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                step="1"
                value={quizzesTarget}
                onChange={(e) => setQuizzesTarget(e.target.value)}
                className="w-full accent-indigo-600 cursor-pointer h-2 bg-slate-200 rounded-lg"
              />
              <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                <span>1 Quiz / Week</span>
                <span>5 Quizzes (Standard)</span>
                <span>10 Quizzes (Mastery)</span>
              </div>
            </div>
          </div>

          {/* Projected Outcome Card */}
          <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-xl flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Simulated Outcome
              </span>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-4xl font-heading font-black text-emerald-400">
                  {simulationResult?.simulatedScore || 88}
                </span>
                <span className="text-slate-400 text-sm">/ 100 Marks</span>
                <span className="ml-2 text-xs font-bold text-emerald-400">
                  ({simulationResult?.deltaScore || '+10%'})
                </span>
              </div>

              <div className="mt-3 p-2.5 rounded-xl bg-slate-800/80 border border-slate-700 space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">Predicted Grade:</span>
                  <span className="font-bold text-amber-400">
                    {simulationResult?.projectedGrade || 'A+ (Honors)'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Readiness Score:</span>
                  <span className="font-bold text-emerald-400">
                    {simulationResult?.simulatedReadiness || 92}%
                  </span>
                </div>
              </div>
            </div>

            <p className="text-[11px] text-slate-300 mt-4 italic">
              "{simulationResult?.recommendation || 'Optimal trajectory to secure honors distinction.'}"
            </p>
          </div>
        </div>
      </div>

      {/* Case Study Visual: Before vs After Transformation */}
      <div className="glass-card rounded-3xl p-8 border border-blue-200/90 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200/80">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              Verified Case Study Visual
            </span>
            <h2 className="text-2xl font-heading font-black text-slate-900 mt-1">
              BEFORE VS AFTER: {studentName}
            </h2>
            <p className="text-xs text-slate-500">
              Subject: <strong>{subjectName}</strong>
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900 text-white flex items-center gap-6">
            <div>
              <p className="text-[10px] text-slate-400 font-bold uppercase">Initial Readiness</p>
              <p className="text-xl font-black text-red-400">48%</p>
            </div>
            <div className="text-2xl text-slate-600">➜</div>
            <div>
              <p className="text-[10px] text-slate-400 font-bold uppercase">Post-GPS Readiness</p>
              <p className="text-xl font-black text-emerald-400">{readiness}%</p>
            </div>
          </div>
        </div>

        {/* Dynamic Before vs After Topic Bars */}
        <div className="mt-8 space-y-6">
          {(caseStudy?.comparison || []).map((item, idx) => (
            <div key={idx} className="space-y-2">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-slate-800 text-sm">{item.topic}</span>
                <span className="text-slate-500 font-mono">
                  {item.before}% (Before) ➜ <strong className="text-emerald-600">{item.after}% (After)</strong>
                </span>
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center gap-3">
                  <span className="text-[11px] font-mono text-slate-400 w-14">Before:</span>
                  <div className="flex-1 bg-slate-100 h-3 rounded-full overflow-hidden">
                    <div
                      className="bg-red-400 h-full rounded-full transition-all duration-700"
                      style={{ width: `${item.before}%` }}
                    />
                  </div>
                  <span className="text-xs font-bold text-red-500 w-10">{item.before}%</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[11px] font-mono text-emerald-600 font-bold w-14">After:</span>
                  <div className="flex-1 bg-slate-100 h-3 rounded-full overflow-hidden">
                    <div
                      className="bg-emerald-500 h-full rounded-full transition-all duration-700"
                      style={{ width: `${item.after}%` }}
                    />
                  </div>
                  <span className="text-xs font-bold text-emerald-600 w-10">{item.after}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Case Study Key Takeaways */}
        <div className="mt-8 p-4 rounded-2xl bg-blue-50/50 border border-blue-200">
          <h4 className="text-xs font-bold uppercase tracking-wider text-blue-900 mb-2">
            Verified Academic GPS Impact Highlights:
          </h4>
          <ul className="space-y-1.5 text-xs text-blue-800">
            {(caseStudy?.highlights || []).map((h, hIdx) => (
              <li key={hIdx} className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
