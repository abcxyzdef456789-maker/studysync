// frontend/src/pages/HomePage.jsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Compass,
  ArrowRight,
  Sparkles,
  ShieldAlert,
  BrainCircuit,
  CheckCircle2,
  TrendingUp,
  MapPin,
  ChevronRight,
  Database,
  BarChart2,
  Zap
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function HomePage() {
  const navigate = useNavigate();
  const { resetToDemo } = useAuth();

  const handleExploreDemo = () => {
    resetToDemo();
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] overflow-hidden selection:bg-blue-600 selection:text-white">
      {/* Top Header */}
      <header className="border-b border-slate-200/80 bg-white/70 backdrop-blur-md sticky top-0 z-50 px-6 lg:px-12 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-glow">
            <Compass className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <span className="font-heading font-black text-xl tracking-tight text-slate-900">StudySync AI</span>
            <span className="ml-2 text-xs font-semibold px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">Academic GPS</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Link to="/login" className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition">
            Sign In
          </Link>
          <button
            onClick={handleExploreDemo}
            className="px-4 py-2 text-sm font-bold bg-blue-600 text-white rounded-xl shadow-glow hover:bg-blue-700 transition flex items-center gap-2"
          >
            Explore Demo <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative px-6 lg:px-12 pt-16 pb-20 max-w-7xl mx-auto text-center">
        {/* Decorative background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gradient-to-tr from-blue-400/20 via-indigo-300/20 to-amber-300/20 blur-3xl rounded-full -z-10 pointer-events-none" />

        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-bold uppercase tracking-wider mb-8 shadow-sm">
          <Sparkles className="w-4 h-4 text-blue-600" />
          Next-Generation AI Personalized Navigation For University Students
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-black tracking-tight text-slate-900 max-w-4xl mx-auto leading-tight">
          StudySync AI <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-800">
            Your Academic GPS
          </span>
        </h1>

        <div className="mt-6 text-lg md:text-xl text-slate-600 max-w-2xl mx-auto font-medium space-y-1">
          <p className="text-slate-900 font-semibold text-xl">Know what to study.</p>
          <p className="text-amber-600 font-semibold text-xl">Know your weak areas.</p>
          <p className="text-emerald-600 font-semibold text-xl">Know when you're exam-ready.</p>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/register"
            className="px-8 py-3.5 rounded-xl bg-blue-600 text-white font-bold text-base shadow-glow hover:bg-blue-700 transition flex items-center gap-2 group"
          >
            Get Started
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <button
            onClick={handleExploreDemo}
            className="px-8 py-3.5 rounded-xl bg-white border border-slate-300 text-slate-800 font-bold text-base shadow-sm hover:bg-slate-50 hover:border-slate-400 transition flex items-center gap-2"
          >
            <Zap className="w-4 h-4 text-amber-500" />
            Explore Demo (Rahul Kumar)
          </button>
        </div>

        {/* Animated Roadmap GPS Illustration Banner */}
        <div className="mt-16 p-8 rounded-3xl glass-card border border-blue-200/60 shadow-xl max-w-4xl mx-auto relative overflow-hidden">
          <div className="text-xs uppercase tracking-widest font-black text-slate-400 mb-6">
            Autonomous Academic Navigation Engine
          </div>

          {/* Path Flow */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative">
            {/* Step 1 */}
            <div className="flex flex-col items-center text-center p-4 rounded-2xl bg-white border border-slate-200/90 shadow-sm w-full md:w-56 hover:border-blue-400 transition">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-200 text-blue-600 flex items-center justify-center mb-3">
                <span className="font-black text-lg">1</span>
              </div>
              <h3 className="font-bold text-slate-900">Student Enters</h3>
              <p className="text-xs text-slate-500 mt-1">Uploads syllabus PDF or curriculum topics</p>
            </div>

            {/* Connecting Route Arrow */}
            <div className="flex items-center text-blue-500 font-bold text-xs uppercase tracking-wider">
              <div className="h-0.5 w-12 md:w-20 bg-gradient-to-r from-blue-300 to-indigo-500 hidden md:block" />
              <ChevronRight className="w-6 h-6 animate-pulse" />
            </div>

            {/* Step 2 */}
            <div className="flex flex-col items-center text-center p-4 rounded-2xl bg-gradient-to-b from-blue-50 to-indigo-50/50 border border-blue-300/80 shadow-md w-full md:w-64 relative">
              <span className="absolute -top-3 px-3 py-0.5 bg-amber-500 text-white font-bold text-[10px] rounded-full uppercase tracking-wider shadow">
                AI Telemetry Active
              </span>
              <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center mb-3 shadow-glow">
                <BrainCircuit className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-900">Adaptive GPS Learning</h3>
              <p className="text-xs text-slate-600 mt-1">Isolates weak topics (Transactions & 3NF) with targeted drills</p>
            </div>

            {/* Connecting Route Arrow */}
            <div className="flex items-center text-emerald-500 font-bold text-xs uppercase tracking-wider">
              <div className="h-0.5 w-12 md:w-20 bg-gradient-to-r from-indigo-500 to-emerald-400 hidden md:block" />
              <ChevronRight className="w-6 h-6 animate-pulse" />
            </div>

            {/* Step 3 */}
            <div className="flex flex-col items-center text-center p-4 rounded-2xl bg-white border border-emerald-300/90 shadow-sm w-full md:w-56 hover:border-emerald-500 transition">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mb-3">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-900">Exam-Ready Success</h3>
              <p className="text-xs text-slate-500 mt-1">84% Readiness & 92% Pass Probability achieved</p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-200/60 flex flex-wrap items-center justify-around gap-4 text-xs font-semibold text-slate-600">
            <span className="flex items-center gap-1.5 text-blue-700">
              <MapPin className="w-4 h-4 text-blue-600" /> Dynamic Turn-by-Turn Waypoints
            </span>
            <span className="flex items-center gap-1.5 text-amber-700">
              <Zap className="w-4 h-4 text-amber-500" /> Real-time Weakness Rerouting
            </span>
            <span className="flex items-center gap-1.5 text-emerald-700">
              <TrendingUp className="w-4 h-4 text-emerald-600" /> 100% University Exam Alignment
            </span>
          </div>
        </div>
      </section>

      {/* Feature Grid Section */}
      <section className="px-6 lg:px-12 py-16 bg-white border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-heading font-black text-slate-900">
              Engineered For Academic Excellence
            </h2>
            <p className="text-slate-600 mt-2">
              Replacing generic flashcards with predictive learning telemetry.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 hover:shadow-lg transition">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center mb-4">
                <Database className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Smart Syllabus Extraction</h3>
              <p className="text-sm text-slate-600">
                Upload your course PDF or outline. Gemini AI extracts topics, subtopics, and credit weightages in seconds.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 hover:shadow-lg transition">
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center mb-4">
                <BrainCircuit className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Learning DNA Profiling</h3>
              <p className="text-sm text-slate-600">
                Quantifies your learning speed, attention endurance, and retention score to tailor questions to your cognitive profile.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 hover:shadow-lg transition">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-4">
                <BarChart2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Predictive Exam Telemetry</h3>
              <p className="text-sm text-slate-600">
                Know with mathematical confidence what grade you will receive before you walk into the exam hall.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 lg:px-12 py-8 bg-[#0F172A] text-slate-400 text-xs text-center border-t border-slate-800">
        <p>© 2026 StudySync AI — Academic GPS. Built for high-impact student performance.</p>
      </footer>
    </div>
  );
}
