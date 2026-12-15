// frontend/src/pages/DashboardPage.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Compass,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Calendar,
  FileUp,
  BrainCircuit,
  Sparkles,
  ChevronRight,
  Check,
  Heart,
  Wind,
  X
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { useAuth } from '../context/AuthContext';
import { useCurriculum } from '../context/CurriculumContext';

export default function DashboardPage() {
  const { user, logStudySession, toggleTask: authToggleTask } = useAuth();
  const { activeSyllabus, activeSyllabusId } = useCurriculum();

  const [tasks, setTasks] = useState(user?.upcomingTasks || []);
  const [stressScore, setStressScore] = useState(user?.stressScore || 44);
  const [stressLevel, setStressLevel] = useState(user?.stressLevel || 'Healthy Focus');
  const [showBreathingModal, setShowBreathingModal] = useState(false);
  const [breathingPhase, setBreathingPhase] = useState('Inhale');
  const [breathingTimer, setBreathingTimer] = useState(4);
  const [notice, setNotice] = useState(null);

  // Mindful breathing cycle
  useEffect(() => {
    if (!showBreathingModal) return;
    const interval = setInterval(() => {
      setBreathingTimer((prev) => {
        if (prev <= 1) {
          setBreathingPhase((phase) => {
            if (phase === 'Inhale') return 'Hold';
            if (phase === 'Hold') return 'Exhale';
            return 'Inhale';
          });
          return 4;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [showBreathingModal]);

  const handleLogStudyTime = async (minutes, isLateNight = false) => {
    try {
      const updated = await logStudySession(minutes, null, isLateNight);
      if (updated) {
        setStressScore(updated.stressScore);
        setStressLevel(updated.stressLevel);
        setNotice(
          updated.readinessScore == null
            ? `Logged ${minutes} minutes. Complete a diagnostic to establish readiness.`
            : `Logged ${minutes} minutes. Readiness: ${updated.readinessScore}%.`
        );
        setTimeout(() => setNotice(null), 3500);
      }
    } catch (error) {
      setNotice(error.message || 'Could not save your study session.');
    }
  };

  const toggleTask = async (taskId) => {
    try {
      const updated = await authToggleTask(taskId);
      if (updated?.upcomingTasks) setTasks(updated.upcomingTasks);
      if (updated?.stressScore) setStressScore(updated.stressScore);
    } catch (error) {
      setNotice(error.message || 'Could not update this task.');
    }
  };

  const activeTopicNames = new Set((activeSyllabus?.topics || []).map((topic) => topic.name));
  const activeAttempts = (user?.quizAttempts || []).filter((attempt) => (
    attempt.syllabusId === activeSyllabusId
    || (!attempt.syllabusId && activeTopicNames.has(attempt.topic))
  ));
  const attemptedTopics = new Set(activeAttempts.map((attempt) => attempt.topic));
  const chartData = activeAttempts
    .slice(0, 8)
    .reverse()
    .map((attempt, index) => ({
      week: attempt.date || `Assessment ${index + 1}`,
      readiness: attempt.score
    }));
  const activeTopics = Object.entries(user?.topicMastery || {})
    .filter(([name]) => activeTopicNames.has(name) && attemptedTopics.has(name))
    .map(([name, masteryScore]) => ({ name, masteryScore }));
  const weakTopics = activeTopics.filter((topic) => topic.masteryScore < 60);
  const readinessScore = Number.isFinite(user?.readinessScore) ? user.readinessScore : null;
  const progressPercentage = Number.isFinite(user?.progressPercentage) ? user.progressPercentage : 0;
  const completedTopicsCount = user?.completedTopicsCount ?? 0;
  const totalTopicsCount = user?.totalTopicsCount ?? activeTopicNames.size;

  return (
    <div className="space-y-6 pb-16 max-w-6xl mx-auto">
      {/* Toast Notification */}
      {notice && (
        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs font-semibold flex items-center gap-2 shadow-xs">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{notice}</span>
        </div>
      )}

      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-blue-900 p-6 text-white shadow-xs">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-400/20">
                {user?.tier || user?.gradeOrClass || 'Academic GPS'}
              </span>
              <span className="text-xs text-slate-400">• {user?.targetExam || 'National Examination'}</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-heading font-black tracking-tight">
              Welcome back, {user?.name || 'Student'}! 👋
            </h1>
            <p className="text-xs text-slate-300 max-w-xl">
              Studying <strong className="text-white">{activeSyllabus?.subjectName || 'Active Syllabus'}</strong>. Your exam readiness is trending upward with steady progress.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => handleLogStudyTime(30)}
              className="px-3 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider transition shadow-xs cursor-pointer flex items-center gap-1.5"
            >
              +30m Study
            </button>
            <button
              onClick={() => setShowBreathingModal(true)}
              className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs uppercase tracking-wider transition border border-slate-700 cursor-pointer flex items-center gap-1.5"
            >
              <Wind className="w-3.5 h-3.5 text-blue-400" />
              Reset Stress
            </button>
          </div>
        </div>
      </div>

      {/* 4 Core Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {/* 1. Exam Readiness */}
        <div className="glass-card rounded-xl p-4 border border-slate-200 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
            <span>Readiness Meter</span>
            <TrendingUp className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-heading font-black text-slate-900">
            {readinessScore === null ? 'Not assessed' : `${readinessScore}%`}
          </div>
          <div className="mt-2 w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-blue-600 h-full rounded-full transition-all duration-700"
              style={{ width: `${readinessScore ?? 0}%` }}
            />
          </div>
          <span className="text-[10px] text-slate-500 font-medium mt-2">
            {readinessScore === null ? 'Take a diagnostic to establish a baseline' : 'Based on your completed assessments'}
          </span>
        </div>

        {/* 2. Syllabus Completion */}
        <div className="glass-card rounded-xl p-4 border border-slate-200 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
            <span>Curriculum Progress</span>
            <Calendar className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-2xl font-heading font-black text-slate-900">
            {progressPercentage}%
          </div>
          <div className="mt-2 w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-indigo-600 h-full rounded-full transition-all duration-700"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
          <span className="text-[10px] text-slate-500 font-medium mt-2">
            {completedTopicsCount} of {totalTopicsCount} chapters mastered
          </span>
        </div>

        {/* 3. Weak Topics */}
        <div className="glass-card rounded-xl p-4 border border-slate-200 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-amber-700 mb-1">
            <span>Weak Topics</span>
            <AlertTriangle className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-2xl font-heading font-black text-amber-600">
            {weakTopics.length} Units
          </div>
          <p className="text-[11px] text-slate-500 mt-1 truncate">
            {weakTopics[0]?.name || 'No weak chapters recorded yet'}
          </p>
          <Link
            to="/assessment?mode=generator"
            className="text-[10px] font-bold text-blue-600 hover:underline mt-2 flex items-center gap-1"
          >
            Take Quick Drill <ChevronRight className="w-3 h-3" />
          </Link>
        </div>

        {/* 4. Study Stress Guardrail */}
        <div className="glass-card rounded-xl p-4 border border-slate-200 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
            <span>Study Stress</span>
            <Heart className="w-4 h-4 text-red-500 fill-red-500" />
          </div>
          <div className="text-2xl font-heading font-black text-slate-900">
            {stressScore}/100
          </div>
          <div className="mt-2 w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-700 ${
                stressScore > 70 ? 'bg-red-500' : 'bg-emerald-500'
              }`}
              style={{ width: `${stressScore}%` }}
            />
          </div>
          <span className={`text-[10px] font-bold mt-2 ${stressScore > 70 ? 'text-red-600' : 'text-emerald-600'}`}>
            {stressLevel}
          </span>
        </div>
      </div>

      {/* Quick Action Navigation Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Link
          to="/upload-syllabus"
          className="p-4 rounded-xl bg-white border border-slate-200 hover:border-blue-500 hover:shadow-xs transition text-left"
        >
          <FileUp className="w-5 h-5 text-blue-600 mb-2" />
          <h3 className="font-bold text-xs text-slate-900">Upload / Switch Syllabus</h3>
          <p className="text-[10px] text-slate-400 mt-0.5">Classes 1-12 & Competitive</p>
        </Link>

        <Link
          to="/assessment"
          className="p-4 rounded-xl bg-white border border-slate-200 hover:border-blue-500 hover:shadow-xs transition text-left"
        >
          <BrainCircuit className="w-5 h-5 text-indigo-600 mb-2" />
          <h3 className="font-bold text-xs text-slate-900">Diagnostic Quizzes</h3>
          <p className="text-[10px] text-slate-400 mt-0.5">Test weak areas</p>
        </Link>

        <Link
          to="/roadmap"
          className="p-4 rounded-xl bg-white border border-slate-200 hover:border-blue-500 hover:shadow-xs transition text-left"
        >
          <Compass className="w-5 h-5 text-emerald-600 mb-2" />
          <h3 className="font-bold text-xs text-slate-900">Turn-by-Turn Roadmap</h3>
          <p className="text-[10px] text-slate-400 mt-0.5">GPS waypoints</p>
        </Link>

        <Link
          to="/predictor"
          className="p-4 rounded-xl bg-white border border-slate-200 hover:border-blue-500 hover:shadow-xs transition text-left"
        >
          <Sparkles className="w-5 h-5 text-amber-500 mb-2" />
          <h3 className="font-bold text-xs text-slate-900">Rank & Score Predictor</h3>
          <p className="text-[10px] text-slate-400 mt-0.5">AIR & cutoff simulation</p>
        </Link>
      </div>

      {/* Trajectory Graph & Today's Flight Plan */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Progress Curve */}
        <div className="glass-card rounded-2xl p-5 border border-slate-200 lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="font-bold text-slate-900 text-sm">Assessment Results</h3>
              <p className="text-[11px] text-slate-400">Scores from your completed chapter diagnostics</p>
            </div>
            <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
              {user?.passProbability == null
                ? 'Pass estimate not available'
                : `Pass Probability: ${user.passProbability}%`}
            </span>
          </div>

          <div className="h-56 w-full">
            {chartData.length ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="readinessGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563EB" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#2563EB" stopOpacity={0.0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                  <XAxis dataKey="week" stroke="#94A3B8" fontSize={11} />
                  <YAxis stroke="#94A3B8" fontSize={11} domain={[0, 100]} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0F172A', borderRadius: '10px', border: 'none', color: '#fff', fontSize: '11px' }}
                  />
                  <Area type="monotone" dataKey="readiness" stroke="#2563EB" strokeWidth={2.5} fillOpacity={1} fill="url(#readinessGrad)" name="Assessment score (%)" />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-center justify-center text-center text-sm text-slate-500">
                Complete a diagnostic to see your score history.
              </div>
            )}
          </div>
        </div>

        {/* Flight Plan Tasks */}
        <div className="glass-card rounded-2xl p-5 border border-slate-200 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-slate-900 text-sm">Today's Study Plan</h3>
              <span className="text-[11px] font-bold text-slate-400">{tasks.length} Items</span>
            </div>

            <div className="space-y-2">
              {tasks.length === 0 ? (
                <p className="rounded-xl border border-dashed border-slate-200 p-4 text-xs text-slate-500">
                  Your study tasks will be based on your roadmap and assessment results.
                </p>
              ) : tasks.map(t => (
                <div
                  key={t.id}
                  onClick={() => toggleTask(t.id)}
                  className={`p-2.5 rounded-xl border cursor-pointer transition flex items-start gap-2.5 ${
                    t.done
                      ? 'bg-emerald-50/40 border-emerald-200 opacity-60'
                      : 'bg-white border-slate-200 hover:border-blue-400'
                  }`}
                >
                  <div
                    className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition ${
                      t.done
                        ? 'bg-emerald-500 border-emerald-500 text-white'
                        : 'border-slate-300 hover:border-blue-500'
                    }`}
                  >
                    {t.done && <Check className="w-3 h-3" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-xs font-semibold truncate ${t.done ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                      {t.title}
                    </p>
                    <div className="flex items-center gap-1.5 mt-0.5 text-[10px] text-slate-400">
                      <span>{t.due}</span>
                      {t.urgent && (
                        <span className="px-1.5 py-0.2 rounded text-[9px] bg-red-100 text-red-700 font-bold">
                          Urgent
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Link
            to="/roadmap"
            className="mt-3 text-center py-1.5 text-xs font-bold text-blue-600 hover:underline flex items-center justify-center gap-1"
          >
            Full Waypoint Roadmap <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Real-Time Personal Topic Mastery Matrix */}
      <div className="glass-card rounded-2xl p-5 border border-slate-200 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="font-heading font-bold text-slate-900 text-sm">
              Assessed Chapter Results
            </h3>
            <p className="text-xs text-slate-500">
              {activeTopics.length
                ? `Latest diagnostic scores for ${activeSyllabus?.subjectName || 'your active curriculum'}.`
                : `Take a diagnostic in ${activeSyllabus?.subjectName || 'your active curriculum'} to see chapter results here.`}
            </p>
          </div>
          <Link
            to="/assessment"
            className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition shadow-xs self-start sm:self-auto cursor-pointer"
          >
            {activeTopics.length ? 'Practice Weak Topics' : 'Start a Diagnostic'}
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {activeTopics.length === 0 ? (
            <p className="sm:col-span-2 rounded-xl border border-dashed border-slate-200 p-5 text-center text-sm text-slate-500">
              No chapters have been assessed yet.
            </p>
          ) : activeTopics.map((topic, idx) => {
            const score = topic.masteryScore ?? 0;
            const isWeak = score < 60;
            return (
              <div key={idx} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 flex flex-col justify-between">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="font-bold text-slate-900 text-xs truncate">{topic.name}</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    isWeak ? 'bg-red-100 text-red-800' : 'bg-emerald-100 text-emerald-800'
                  }`}>
                    {score}% • {isWeak ? 'Needs practice' : 'Mastered'}
                  </span>
                </div>
                <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden mt-1">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${
                      isWeak ? 'bg-amber-500' : 'bg-emerald-500'
                    }`}
                    style={{ width: `${score}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4-7-8 Mindful Breathing Modal */}
      {showBreathingModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full text-center relative shadow-xl border border-slate-200">
            <button
              onClick={() => setShowBreathingModal(false)}
              className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-600 rounded-lg cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-2">
              <Wind className="w-5 h-5 animate-pulse" />
            </div>

            <h3 className="font-heading font-black text-lg text-slate-900 mb-0.5">
              4-7-8 Mindful Breathing
            </h3>
            <p className="text-xs text-slate-500 mb-5">
              Lowers cortisol, calms exam anxiety, and restores focus.
            </p>

            <div className="relative w-36 h-36 mx-auto flex items-center justify-center mb-5">
              <div
                className={`absolute inset-0 rounded-full transition-all duration-1000 ${
                  breathingPhase === 'Inhale'
                    ? 'bg-blue-500/20 scale-100'
                    : breathingPhase === 'Hold'
                    ? 'bg-indigo-500/30 scale-95'
                    : 'bg-emerald-500/20 scale-75'
                }`}
              />
              <div className="relative z-10 flex flex-col items-center">
                <span className="text-xl font-heading font-black text-slate-900 uppercase">
                  {breathingPhase}
                </span>
                <span className="text-2xl font-heading font-black text-blue-600 mt-0.5">
                  {breathingTimer}s
                </span>
              </div>
            </div>

            <button
              onClick={() => {
                setShowBreathingModal(false);
                setStressScore(s => Math.max(20, s - 10));
              }}
              className="w-full py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider transition shadow-xs cursor-pointer"
            >
              I Feel Calmer & Ready
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
