// frontend/src/pages/AnalyticsPage.jsx
import React, { useState, useEffect } from 'react';
import {
  BarChart3,
  BrainCircuit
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
  Line
} from 'recharts';
import { Link } from 'react-router-dom';
import { requestFromApi } from '../api';
import { useCurriculum } from '../context/CurriculumContext';
import { useAuth } from '../context/AuthContext';

export default function AnalyticsPage() {
  const { activeSyllabus, activeSyllabusId } = useCurriculum();
  const { user } = useAuth();
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [analyticsError, setAnalyticsError] = useState('');

  const studentFirstName = user?.name ? user.name.split(' ')[0] : 'Student';

  useEffect(() => {
    let active = true;
    async function loadData() {
      setLoading(true);
      setAnalyticsError('');
      try {
        const data = await requestFromApi('/analytics');
        if (active) setAnalytics(data);
      } catch (error) {
        if (active) setAnalyticsError(error.message || 'Could not load your analytics.');
      } finally {
        if (active) setLoading(false);
      }
    }
    loadData();
    return () => {
      active = false;
    };
  }, [activeSyllabusId]);

  const subjectMastery = analytics?.subjectMastery || [];
  const progressTrend = analytics?.progressTrend || [];
  const topicPerformance = analytics?.topicPerformance || [];
  const quizScores = analytics?.quizScores || [];

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider mb-2 border border-blue-200">
          <BarChart3 className="w-3.5 h-3.5" />
          Real-Time Performance Telemetry
        </div>
        <h1 className="text-3xl font-heading font-black text-slate-900 tracking-tight">
          Performance Analytics
        </h1>
        <p className="text-slate-600 text-sm mt-1">
          Tracking <span className="font-semibold text-slate-900">{user?.name || 'Student'}</span> ({user?.targetExam || activeSyllabus?.targetExam || 'Universal'}). Results are based on assessments completed for the active curriculum.
        </p>
      </div>

      {loading ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500" role="status">
          Loading your assessment results…
        </div>
      ) : analyticsError ? (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-800" role="alert">
          {analyticsError}
        </div>
      ) : !analytics?.hasAssessmentData ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
          <BrainCircuit className="mx-auto mb-3 h-9 w-9 text-blue-600" />
          <h2 className="text-xl font-bold text-slate-900">Your analytics will appear after your first assessment</h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600">
            No scores have been recorded for {activeSyllabus?.subjectName || 'this curriculum'} yet. Take a chapter diagnostic to start tracking your results.
          </p>
          <Link to="/assessment" className="mt-5 inline-flex rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-700">
            Start an assessment
          </Link>
        </div>
      ) : (
      <>
      {/* Grid 1: Subject Mastery & Progress Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Subject Mastery */}
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-slate-900 text-base">Assessed Subject Mastery</h3>
              <p className="text-xs text-slate-500">Average of your latest chapter assessment scores</p>
            </div>
            <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-lg">
              {quizScores.length} Assessments
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={subjectMastery} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="subject" stroke="#94A3B8" fontSize={11} />
                <YAxis stroke="#94A3B8" fontSize={11} domain={[0, 100]} />
                <Tooltip contentStyle={{ backgroundColor: '#0F172A', borderRadius: '12px', border: 'none', color: '#fff', fontSize: '12px' }} />
                <Bar dataKey="mastery" fill="#2563EB" name={`${studentFirstName} Mastery (%)`} radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Progress Trend */}
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-slate-900 text-base">Assessment Score History</h3>
              <p className="text-xs text-slate-500">Scores recorded across your completed assessments</p>
            </div>
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg">
              {progressTrend.length} Results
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
                <Line type="monotone" dataKey="score" stroke="#2563EB" strokeWidth={3} name="Assessment score (%)" dot={{ r: 5 }} />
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
                {activeSyllabus?.subjectName || 'Active'} Unit Breakdown
              </h3>
              <p className="text-xs text-slate-500">Latest score for each chapter you have assessed</p>
            </div>
            <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-lg">
              {topicPerformance.length} Chapters
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topicPerformance} layout="vertical" margin={{ top: 10, right: 10, left: 30, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis type="number" stroke="#94A3B8" fontSize={11} domain={[0, 100]} />
                <YAxis dataKey="topic" type="category" stroke="#94A3B8" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0F172A', borderRadius: '12px', border: 'none', color: '#fff', fontSize: '12px' }} />
                <Bar dataKey="score" fill="#10B981" name="Score (%)" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quiz Scores Chronology */}
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-slate-900 text-base">Assessment Trend</h3>
              <p className="text-xs text-slate-500">Diagnostic scores and re-test recovery curve</p>
            </div>
            <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-lg">
              {quizScores.length} Assessments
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
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      </>
      )}
    </div>
  );
}
