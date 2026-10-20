// frontend/src/pages/AnalyticsPage.jsx
import React, { useState, useEffect } from 'react';
import {
  BarChart3,
  TrendingUp,
  Award,
  Layers,
  Sparkles,
  PieChart as PieIcon,
  CheckCircle2,
  Calendar
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  LineChart,
  Line,
  AreaChart,
  Area
} from 'recharts';
import { fetchFromApi } from '../api';
import { useCurriculum } from '../context/CurriculumContext';

export default function AnalyticsPage() {
  const { activeSyllabusId } = useCurriculum();
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    async function loadData() {
      const data = await fetchFromApi('/analytics');
      if (data) setAnalytics(data);
    }
    loadData();
  }, [activeSyllabusId]);

  const subjectMastery = analytics?.subjectMastery || [
    { subject: 'DBMS', mastery: 84, benchmark: 70 },
    { subject: 'Computer Networks', mastery: 76, benchmark: 68 },
    { subject: 'Operating Systems', mastery: 80, benchmark: 72 },
    { subject: 'Artificial Intelligence', mastery: 88, benchmark: 75 }
  ];

  const progressTrend = analytics?.progressTrend || [
    { week: 'W1', readiness: 48, studyHours: 14 },
    { week: 'W2', readiness: 58, studyHours: 18 },
    { week: 'W3', readiness: 70, studyHours: 22 },
    { week: 'W4', readiness: 84, studyHours: 20 }
  ];

  const topicPerformance = analytics?.topicPerformance || [
    { topic: 'SQL Queries', score: 92, classAvg: 74 },
    { topic: 'ER Modeling', score: 90, classAvg: 78 },
    { topic: 'Relational Alg', score: 88, classAvg: 68 },
    { topic: 'Normalization', score: 82, classAvg: 55 },
    { topic: 'Transactions', score: 79, classAvg: 58 }
  ];

  const quizScores = analytics?.quizScores || [
    { quiz: 'ER Quiz', score: 90, date: 'Oct 02' },
    { quiz: 'SQL Quiz', score: 94, date: 'Oct 06' },
    { quiz: 'RelAlg Quiz', score: 86, date: 'Oct 10' },
    { quiz: 'Norm Initial', score: 35, date: 'Oct 12' },
    { quiz: 'Trans Initial', score: 30, date: 'Oct 13' },
    { quiz: 'Norm Re-eval', score: 82, date: 'Oct 16' },
    { quiz: 'Trans Re-eval', score: 79, date: 'Oct 18' }
  ];

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider mb-2 border border-blue-200">
          <BarChart3 className="w-3.5 h-3.5" />
          Academic Telemetry & Performance
        </div>
        <h1 className="text-3xl font-heading font-black text-slate-900 tracking-tight">
          Analytics Dashboard
        </h1>
        <p className="text-slate-600 text-sm mt-1">
          Real-time metrics across subjects, weekly progress velocity, and diagnostic quiz accuracy.
        </p>
      </div>

      {/* Grid 1: Subject Mastery & Progress Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Subject Mastery */}
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-slate-900 text-base">Subject Mastery Benchmark</h3>
              <p className="text-xs text-slate-500">Student score vs cohort benchmark</p>
            </div>
            <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-lg">
              Semester 5
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={subjectMastery} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="subject" stroke="#94A3B8" fontSize={11} />
                <YAxis stroke="#94A3B8" fontSize={11} domain={[0, 100]} />
                <Tooltip contentStyle={{ backgroundColor: '#0F172A', borderRadius: '12px', border: 'none', color: '#fff', fontSize: '12px' }} />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Bar dataKey="mastery" fill="#2563EB" name="Rahul Mastery (%)" radius={[6, 6, 0, 0]} />
                <Bar dataKey="benchmark" fill="#94A3B8" name="Class Average (%)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Progress Trend */}
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-slate-900 text-base">Readiness Velocity vs Study Hours</h3>
              <p className="text-xs text-slate-500">Weekly readiness elevation vs invested hours</p>
            </div>
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg">
              +36% Gain
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={progressTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="week" stroke="#94A3B8" fontSize={11} />
                <YAxis stroke="#94A3B8" fontSize={11} domain={[0, 100]} />
                <Tooltip contentStyle={{ backgroundColor: '#0F172A', borderRadius: '12px', border: 'none', color: '#fff', fontSize: '12px' }} />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Line type="monotone" dataKey="readiness" stroke="#2563EB" strokeWidth={3} name="Readiness Score (%)" dot={{ r: 5 }} />
                <Line type="monotone" dataKey="studyHours" stroke="#F59E0B" strokeWidth={2} name="Study Time (Hours)" strokeDasharray="3 3" dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Grid 2: Topic Performance & Quiz Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Topic Performance */}
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-slate-900 text-base truncate max-w-[260px]">
                {analytics?.activeSubject ? `${analytics.activeSubject}` : 'Curriculum'} Topic Performance
              </h3>
              <p className="text-xs text-slate-500">Topic-level accuracy vs cohort benchmark</p>
            </div>
            <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-lg">
              Active Curriculum
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topicPerformance} layout="vertical" margin={{ top: 10, right: 10, left: 30, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis type="number" stroke="#94A3B8" fontSize={11} domain={[0, 100]} />
                <YAxis dataKey="topic" type="category" stroke="#94A3B8" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0F172A', borderRadius: '12px', border: 'none', color: '#fff', fontSize: '12px' }} />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Bar dataKey="score" fill="#10B981" name="Score (%)" radius={[0, 6, 6, 0]} />
                <Bar dataKey="classAvg" fill="#CBD5E1" name="Batch Avg (%)" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quiz Scores Chronology */}
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-slate-900 text-base">Quiz Score Chronology</h3>
              <p className="text-xs text-slate-500">Notice the recovery on re-evaluated quizzes!</p>
            </div>
            <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-lg">
              7 Assessments
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={quizScores} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="quiz" stroke="#94A3B8" fontSize={10} />
                <YAxis stroke="#94A3B8" fontSize={11} domain={[0, 100]} />
                <Tooltip contentStyle={{ backgroundColor: '#0F172A', borderRadius: '12px', border: 'none', color: '#fff', fontSize: '12px' }} />
                <Bar
                  dataKey="score"
                  fill="#2563EB"
                  name="Quiz Score (%)"
                  radius={[6, 6, 0, 0]}
                  // Color low scores differently
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
