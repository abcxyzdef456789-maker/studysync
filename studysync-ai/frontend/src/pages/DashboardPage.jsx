// frontend/src/pages/DashboardPage.jsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Compass,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Calendar,
  ArrowRight,
  FileUp,
  BrainCircuit,
  Sparkles,
  BarChart3,
  Award,
  Layers,
  Clock,
  ChevronRight,
  Check,
  Database
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';
import { useAuth } from '../context/AuthContext';
import { useCurriculum } from '../context/CurriculumContext';
import { fetchFromApi } from '../api';

export default function DashboardPage() {
  const { user } = useAuth();
  const { syllabusList, activeSyllabusId, switchSubject } = useCurriculum();
  const navigate = useNavigate();
  const [analytics, setAnalytics] = useState(null);
  const [caseStudy, setCaseStudy] = useState(null);
  const [activeSyllabus, setActiveSyllabus] = useState(null);
  const [tasks, setTasks] = useState(user?.upcomingTasks || []);

  useEffect(() => {
    loadAllDashboardData();
  }, [activeSyllabusId, user]);

  const loadAllDashboardData = async () => {
    try {
      const aData = await fetchFromApi('/analytics');
      if (aData) setAnalytics(aData);

      const cData = await fetchFromApi('/predictor/case-study');
      if (cData) setCaseStudy(cData);

      const sData = await fetchFromApi('/syllabus');
      if (sData) setActiveSyllabus(sData);

      if (user?.upcomingTasks) {
        setTasks(user.upcomingTasks);
      }
    } catch (e) {
      console.warn('Dashboard data load error:', e);
    }
  };

  const handleSwitchSubject = async (sylId) => {
    if (!sylId) return;
    await switchSubject(sylId);
    await loadAllDashboardData();
  };

  const toggleTask = (taskId) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, done: !t.done } : t))
    );
  };

  const chartData = analytics?.progressTrend || [
    { week: 'W1', readiness: 48, target: 60 },
    { week: 'W2', readiness: 58, target: 68 },
    { week: 'W3', readiness: 70, target: 75 },
    { week: 'W4', readiness: 84, target: 80 }
  ];

  return (
    <div className="space-y-8 pb-12">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0F172A] via-[#1E293B] to-[#2563EB] p-8 text-white shadow-xl">
        <div className="absolute right-0 top-0 -mt-10 -mr-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-semibold mb-3 border border-blue-400/30">
              <Compass className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '6s' }} />
              Academic GPS Route Active • {user?.semester || '5th Semester'} ({user?.branch || 'Computer Science'})
            </div>
            <h1 className="text-3xl md:text-4xl font-heading font-black tracking-tight">
              Welcome back, {user?.name || 'Rahul Kumar'}! 👋
            </h1>
            <p className="text-slate-300 text-sm mt-1 max-w-xl">
              Targeting <span className="text-white font-bold">{activeSyllabus?.subjectName || user?.targetExam || 'University Examinations'}</span>.
              Your predictive readiness score is trending <span className="text-emerald-400 font-bold">+36%</span> higher since baseline.
            </p>

            {/* Quick Subject Switcher Dropdown */}
            {syllabusList.length > 0 && (
              <div className="mt-4 flex items-center gap-2">
                <span className="text-xs text-slate-300 font-medium">Switch Active Subject:</span>
                <select
                  value={activeSyllabusId || activeSyllabus?.id || ''}
                  onChange={(e) => handleSwitchSubject(e.target.value)}
                  className="bg-slate-800/90 text-white text-xs font-bold px-3 py-1.5 rounded-xl border border-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-400 cursor-pointer"
                >
                  {syllabusList.map((s) => (
                    <option key={s.id} value={s.id} className="bg-slate-900 text-white">
                      {s.subjectName} ({s.code || 'Curriculum'})
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/assessment"
              className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold text-sm shadow-glow-accent transition flex items-center gap-2"
            >
              <BrainCircuit className="w-4 h-4" />
              Take Diagnostic Quiz
            </Link>
            <Link
              to="/roadmap"
              className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm backdrop-blur-md border border-white/20 transition flex items-center gap-2"
            >
              <Compass className="w-4 h-4" />
              View GPS Route
            </Link>
          </div>
        </div>
      </div>

      {/* University Syllabus Dataset Spotlight Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 border border-blue-200/80 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-xs">
            <Database className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black uppercase tracking-wider text-blue-900">
                DCRUST University Dataset (253 Pages) Synced
              </span>
              <span className="px-2 py-0.5 rounded-full bg-blue-200 text-blue-800 text-[10px] font-bold">
                94 Accredited Courses
              </span>
            </div>
            <p className="text-xs text-slate-600 mt-0.5">
              Access authentic university curriculums, units, and exam weightings from syllabus dataset.pdf. Add or switch subjects anytime.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Link
            to="/upload-syllabus"
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition flex items-center gap-1.5 shadow-xs"
          >
            Explore Dataset Catalog <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* 4 Core Stat Cards: Readiness, Progress, Weak Topics, Tasks */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Exam Readiness Card */}
        <div className="glass-card rounded-2xl p-6 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Exam Readiness</span>
            <span className="p-2 rounded-xl bg-emerald-50 text-emerald-600">
              <Award className="w-5 h-5" />
            </span>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-4xl font-heading font-black text-slate-900">{user?.readinessScore || 84}%</span>
            <span className="text-xs font-bold text-emerald-600 flex items-center">
              <TrendingUp className="w-3.5 h-3.5 mr-0.5" /> High Prob.
            </span>
          </div>
          <div className="mt-3 w-full bg-slate-100 rounded-full h-2">
            <div
              className="bg-emerald-500 h-2 rounded-full transition-all duration-1000"
              style={{ width: `${user?.readinessScore || 84}%` }}
            />
          </div>
          <p className="mt-2 text-[11px] text-slate-500">Projected exam score: 78 / 100</p>
        </div>

        {/* Progress Overview Card */}
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Progress Overview</span>
            <span className="p-2 rounded-xl bg-blue-50 text-blue-600">
              <Layers className="w-5 h-5" />
            </span>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-4xl font-heading font-black text-slate-900">{user?.progressPercentage || 75}%</span>
            <span className="text-xs text-slate-500">18 / 24 Topics</span>
          </div>
          <div className="mt-3 w-full bg-slate-100 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-1000"
              style={{ width: `${user?.progressPercentage || 75}%` }}
            />
          </div>
          <p className="mt-2 text-[11px] text-slate-500">6 Topics remaining on route</p>
        </div>

        {/* Weak Topics Card */}
        <div className="glass-card rounded-2xl p-6 border-amber-200/80 bg-amber-50/20">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-800">Weak Topics</span>
            <span className="p-2 rounded-xl bg-amber-100 text-amber-600">
              <AlertTriangle className="w-5 h-5" />
            </span>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-4xl font-heading font-black text-amber-900">
              {user?.weakTopics?.length || 2}
            </span>
            <span className="text-xs font-semibold text-amber-700">Action Required</span>
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {(user?.weakTopics || ['Normalization', 'Transactions']).map((topic, i) => (
              <span
                key={i}
                className="px-2 py-0.5 text-[11px] font-bold rounded-md bg-amber-100/80 text-amber-900 border border-amber-300/60"
              >
                {topic}
              </span>
            ))}
          </div>
          <p className="mt-2 text-[11px] text-slate-500">Targeted in Week 1 & 2 GPS plan</p>
        </div>

        {/* Upcoming Tasks Card */}
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Upcoming Tasks</span>
            <span className="p-2 rounded-xl bg-indigo-50 text-indigo-600">
              <Clock className="w-5 h-5" />
            </span>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-4xl font-heading font-black text-slate-900">3</span>
            <span className="text-xs font-bold text-indigo-600">Due Today</span>
          </div>
          <div className="mt-3 flex items-center gap-1.5 text-xs text-slate-600">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span>1 Urgent review item pending</span>
          </div>
          <p className="mt-2 text-[11px] text-slate-500">Estimated focus: 45 minutes</p>
        </div>
      </div>

      {/* Quick Action Navigation Grid */}
      <div>
        <h2 className="text-base font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-blue-600" />
          Quick Actions
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Link
            to="/upload-syllabus"
            className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-blue-500 hover:shadow-md transition group text-left"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-3 group-hover:scale-110 transition">
              <FileUp className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-slate-900">Upload Syllabus</h3>
            <p className="text-xs text-slate-500 mt-1">AI extracts topics & weights</p>
          </Link>

          <Link
            to="/assessment"
            className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-blue-500 hover:shadow-md transition group text-left"
          >
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-3 group-hover:scale-110 transition">
              <BrainCircuit className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-slate-900">Start Assessment</h3>
            <p className="text-xs text-slate-500 mt-1">5 MCQ diagnostic per topic</p>
          </Link>

          <Link
            to="/roadmap"
            className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-blue-500 hover:shadow-md transition group text-left"
          >
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-3 group-hover:scale-110 transition">
              <Compass className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-slate-900">View Roadmap</h3>
            <p className="text-xs text-slate-500 mt-1">Interactive GPS waypoint map</p>
          </Link>

          <Link
            to="/assessment?mode=generator"
            className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-blue-500 hover:shadow-md transition group text-left"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3 group-hover:scale-110 transition">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-slate-900">Take Weak Quiz</h3>
            <p className="text-xs text-slate-500 mt-1">AI-generated for weak topics</p>
          </Link>
        </div>
      </div>

      {/* Mini Analytics Chart & Tasks Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Progress Graph */}
        <div className="glass-card rounded-2xl p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-slate-900 text-base">Academic Readiness Trajectory</h3>
              <p className="text-xs text-slate-500">Weekly progress vs target benchmark</p>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
              On Pace For Distinction
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="readinessGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0.0}/>
                  </linearGradient>
                  <linearGradient id="targetGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="week" stroke="#94A3B8" fontSize={12} />
                <YAxis stroke="#94A3B8" fontSize={12} domain={[0, 100]} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0F172A', borderRadius: '12px', border: 'none', color: '#fff', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="readiness" stroke="#2563EB" strokeWidth={3} fillOpacity={1} fill="url(#readinessGrad)" name="Rahul Readiness (%)" />
                <Area type="monotone" dataKey="target" stroke="#10B981" strokeWidth={2} strokeDasharray="4 4" fillOpacity={1} fill="url(#targetGrad)" name="Target Threshold (%)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Upcoming Tasks Checklist */}
        <div className="glass-card rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-900 text-base">Today's Flight Plan</h3>
              <span className="text-xs font-bold text-slate-400">3 Items</span>
            </div>

            <div className="space-y-3">
              {tasks.map((t) => (
                <div
                  key={t.id}
                  onClick={() => toggleTask(t.id)}
                  className={`p-3 rounded-xl border cursor-pointer transition flex items-start gap-3 ${
                    t.done
                      ? 'bg-emerald-50/40 border-emerald-200 opacity-60'
                      : 'bg-white border-slate-200 hover:border-blue-400'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition ${
                      t.done
                        ? 'bg-emerald-500 border-emerald-500 text-white'
                        : 'border-slate-300 hover:border-blue-500'
                    }`}
                  >
                    {t.done && <Check className="w-3.5 h-3.5" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-xs font-semibold truncate ${t.done ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                      {t.title}
                    </p>
                    <div className="flex items-center gap-2 mt-1 text-[11px] text-slate-400">
                      <span>{t.due}</span>
                      {t.urgent && (
                        <span className="px-1.5 py-0.2 rounded text-[10px] bg-red-100 text-red-700 font-bold">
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
            className="mt-4 text-center py-2 text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center justify-center gap-1"
          >
            Open Full GPS Roadmap <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Student Case Study Visual: Before vs After */}
      <div className="rounded-3xl glass-card p-6 md:p-8 border border-blue-200/90 shadow-md">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200/80">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider">
                Live Case Study
              </span>
              <span className="text-xs text-slate-400">• Verified Academic GPS Impact</span>
            </div>
            <h3 className="text-xl md:text-2xl font-heading font-black text-slate-900 mt-1">
              Case Study: {caseStudy?.student || user?.name || 'Student'} ({caseStudy?.subject || activeSyllabus?.subjectName || 'Curriculum'} Transformation)
            </h3>
            <p className="text-xs text-slate-500">
              Initial baseline diagnostic score: <span className="font-bold text-red-500">48%</span> ➜ Post-GPS readiness: <span className="font-bold text-emerald-600">84%</span>
            </p>
          </div>

          <div className="flex items-center gap-4 bg-slate-900 text-white px-5 py-3 rounded-2xl shadow">
            <div>
              <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Overall Shift</p>
              <p className="text-lg font-black text-emerald-400">48% ➜ 84%</p>
            </div>
            <div className="h-8 w-px bg-slate-700" />
            <div>
              <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Weak Areas</p>
              <p className="text-lg font-black text-amber-400">+48% Avg</p>
            </div>
          </div>
        </div>

        {/* Dynamic Visual Comparison Bars */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600">
              Topic-Wise Before vs After
            </h4>

            {(caseStudy?.comparison || [
              { topic: 'Critical Modules', before: 35, after: 82, change: '+47%' },
              { topic: 'Core Foundations', before: 65, after: 92, change: '+27%' }
            ]).map((item, idx) => (
              <div key={idx}>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-slate-800">{item.topic}</span>
                  <span className="text-emerald-600 font-black">
                    {item.before}% ➜ {item.after}% ({item.change})
                  </span>
                </div>
                <div className="space-y-1">
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-red-400 h-full rounded-full transition-all duration-700"
                      style={{ width: `${item.before}%` }}
                    />
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-emerald-500 h-full rounded-full transition-all duration-700"
                      style={{ width: `${item.after}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Key Insights Callout */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/90 flex flex-col justify-between">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                GPS Intervention Insights
              </h4>
              <ul className="space-y-2.5 text-xs text-slate-600">
                {(caseStudy?.highlights || [
                  'Overcame critical difficulty through targeted micro-diagnostic drills.',
                  'Turn-by-turn Academic GPS accelerated score trajectory from baseline to distinction standing.',
                  'Mastered core exam weightings for active curriculum, projecting top honors.'
                ]).map((h, hIdx) => (
                  <li key={hIdx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0 mt-1.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              to="/predictor"
              className="mt-4 w-full py-2.5 px-4 rounded-xl bg-slate-900 text-white font-bold text-xs text-center hover:bg-slate-800 transition"
            >
              Examine Full Exam Predictor Breakdown →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
