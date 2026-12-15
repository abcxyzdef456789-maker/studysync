// frontend/src/components/Sidebar.jsx
import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  FileUp,
  BrainCircuit,
  Dna,
  Compass,
  Library,
  BarChart3,
  Sparkles,
  UserCheck,
  ChevronRight,
  Users,
  Lock,
  GraduationCap
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Sidebar({ isOpen, onClose }) {
  const { user } = useAuth();

  const navLinks = [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/upload-syllabus', label: 'Upload Syllabus', icon: FileUp, badge: 'AI Parser' },
    { to: '/assessment', label: 'Assessment', icon: BrainCircuit, badge: '5 MCQs' },
    { to: '/learning-dna', label: 'Learning DNA', icon: Dna },
    { to: '/roadmap', label: 'Roadmap', icon: Compass, badge: 'GPS' },
    { to: '/resources', label: 'Resources', icon: Library },
    { to: '/learn', label: 'Learn & Courses', icon: GraduationCap, badge: 'New' },
    { to: '/analytics', label: 'Analytics', icon: BarChart3 },
    { to: '/predictor', label: 'Universal Predictor', icon: Sparkles, highlight: true },
    { to: '/parent-teacher', label: 'Parent & Teacher', icon: Users, badge: 'Dual View' },
  ];

  return (
    <aside
      className={`fixed lg:static top-0 left-0 z-40 h-screen w-72 bg-[#0F172A] text-slate-200 border-r border-slate-800 flex flex-col transition-transform duration-300 ease-in-out ${
        isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}
    >
      {/* Brand Header */}
      <div className="p-6 border-b border-slate-800/80 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center shadow-glow text-white">
            <Compass className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-heading font-black text-xl tracking-tight text-white">StudySync</span>
              <span className="px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded bg-blue-600/30 text-blue-400 border border-blue-500/30">AI</span>
            </div>
            <p className="text-xs text-slate-400 font-medium">Academic GPS</p>
          </div>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto px-4 py-5 space-y-1.5">
        <div className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          Navigation Modules
        </div>

        {navLinks.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => onClose && onClose()}
              className={({ isActive }) =>
                `group flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-glow font-semibold'
                    : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                } ${item.highlight ? 'border border-amber-500/30 bg-amber-500/10 hover:bg-amber-500/20 text-amber-300' : ''}`
              }
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-5 h-5 transition-transform group-hover:scale-110 ${item.highlight ? 'text-amber-400' : ''}`} />
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span className="px-2 py-0.5 text-[10px] font-semibold rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                  {item.badge}
                </span>
              )}
            </NavLink>
          );
        })}
      </div>

      {/* Active GPS Waypoint Widget */}
      <div className="p-4 mx-4 mb-4 rounded-xl bg-gradient-to-br from-slate-800/90 to-slate-900 border border-slate-700/60 shadow-inner">
        <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5">
          <span className="flex items-center gap-1.5 text-blue-400 font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            GPS Satellite Locked
          </span>
          <span className="font-bold text-white">Week 1</span>
        </div>
        <p className="text-xs text-slate-300 font-medium truncate">Focus: Transactions & ACID</p>
        <div className="mt-2 w-full bg-slate-700/60 h-1.5 rounded-full overflow-hidden">
          <div className="bg-gradient-to-r from-blue-500 to-emerald-400 h-full rounded-full w-[84%]" />
        </div>
      </div>

      {/* Student Profile Card Footer */}
      <div className="p-4 border-t border-slate-800/80 bg-slate-950/60 flex items-center justify-between">
        <div className="flex items-center gap-2.5 truncate">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-xs shadow-xs shrink-0">
            {user?.name ? user.name.charAt(0) : 'S'}
          </div>
          <div className="truncate">
            <p className="text-xs font-semibold text-white truncate">{user?.name || 'Student'}</p>
            <p className="text-[10px] text-slate-400 truncate">{user?.gradeOrClass || user?.tier || 'Academic Track'}</p>
          </div>
        </div>
        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 shrink-0">
          {user?.readinessScore == null ? '—' : `${user.readinessScore}%`}
        </span>
      </div>
    </aside>
  );
}
