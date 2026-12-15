// frontend/src/pages/RoadmapPage.jsx
import React, { useState, useEffect } from 'react';
import {
  Compass,
  MapPin,
  CheckCircle2,
  Circle,
  Clock,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap,
  GitFork,
  Database,
  Trophy,
  Navigation,
  Timer,
  Check,
  BookOpen,
  ChevronDown
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { requestFromApi } from '../api';
import { useCurriculum } from '../context/CurriculumContext';
import { useAuth } from '../context/AuthContext';

export default function RoadmapPage() {
  const { syllabusList, activeSyllabusId, switchSubject, activeSyllabus } = useCurriculum();
  const { logStudySession } = useAuth();
  const [roadmap, setRoadmap] = useState([]);
  const [subjectName, setSubjectName] = useState('University Curriculum');
  const [routeTheme, setRouteTheme] = useState('Academic GPS Trajectory');
  const [loading, setLoading] = useState(false);
  const [roadmapError, setRoadmapError] = useState('');
  const [studyNotice, setStudyNotice] = useState('');
  const [loggingTopic, setLoggingTopic] = useState('');

  useEffect(() => {
    let active = true;
    async function loadRoadmap() {
      setLoading(true);
      setRoadmap([]);
      setRoadmapError('');
      setSubjectName(activeSyllabus?.subjectName || 'University Curriculum');
      try {
        const data = await requestFromApi(
          `/roadmap/?syllabusId=${encodeURIComponent(activeSyllabusId)}`
        );
        if (!active) return;
        setRoadmap(data.weeks);
        setSubjectName(data.subjectName || activeSyllabus?.subjectName || 'University Curriculum');
        setRouteTheme(data.routeTheme || 'Academic GPS Trajectory');
      } catch (error) {
        if (active) setRoadmapError(error.message || 'Could not load this curriculum roadmap.');
      } finally {
        if (active) setLoading(false);
      }
    }
    loadRoadmap();
    return () => {
      active = false;
    };
  }, [activeSyllabusId, activeSyllabus?.subjectName]);

  const handleSyllabusSwitch = async (syllabusId) => {
    try {
      await switchSubject(syllabusId);
      setRoadmapError('');
    } catch (error) {
      setRoadmapError(error.message || 'Could not change the active curriculum.');
    }
  };

  const handleLogStudySession = async (topic) => {
    setLoggingTopic(topic);
    setStudyNotice('');
    try {
      await logStudySession(25, topic, false, activeSyllabusId);
      setStudyNotice(`Logged 25 minutes for ${topic}. Complete its diagnostic to update your route.`);
    } catch (error) {
      setRoadmapError(error.message || 'Could not save your study session.');
    } finally {
      setLoggingTopic('');
    }
  };

  const toggleMilestone = async (weekIdx, mId) => {
    const previousRoadmap = roadmap;
    setRoadmap((prev) =>
      prev.map((week, wIdx) => {
        if (wIdx !== weekIdx) return week;
        return {
          ...week,
          milestones: week.milestones.map((m) =>
            m.id === mId ? { ...m, done: !m.done } : m
          )
        };
      })
    );

    try {
      await requestFromApi('/roadmap/toggle-milestone', {
        method: 'POST',
        body: JSON.stringify({
          weekIndex: weekIdx,
          milestoneId: mId,
          syllabusId: activeSyllabusId
        })
      });
    } catch (error) {
      setRoadmap(previousRoadmap);
      setRoadmapError(error.message || 'Could not save this roadmap milestone.');
    }
  };

  const getWeekIcon = (idx) => {
    switch (idx) {
      case 0: return <Zap className="w-5 h-5 text-red-500" />;
      case 1: return <GitFork className="w-5 h-5 text-amber-500" />;
      case 2: return <Database className="w-5 h-5 text-blue-500" />;
      case 3: return <Trophy className="w-5 h-5 text-emerald-500" />;
      default: return <Compass className="w-5 h-5 text-blue-500" />;
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider mb-2 border border-blue-200">
            <Navigation className="w-3.5 h-3.5" />
            Turn-by-Turn GPS Navigator
          </div>
          <h1 className="text-3xl font-heading font-black text-slate-900 tracking-tight">
            Personalized GPS Study Roadmap
          </h1>
          <p className="text-slate-600 text-sm mt-1">
            Your active curriculum sets the route. Diagnostic results move chapters that need more practice to the top.
          </p>
        </div>

        {/* Subject Switcher */}
        <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-2xl border border-slate-200/80 shadow-xs">
          <BookOpen className="w-4 h-4 text-blue-600 shrink-0" />
          <div className="flex flex-col">
            <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
              Active Curriculum
            </label>
            <select
              value={activeSyllabusId}
              onChange={(e) => handleSyllabusSwitch(e.target.value)}
              disabled={loading}
              className="text-xs font-bold text-slate-800 bg-transparent border-none focus:outline-none cursor-pointer pr-2 max-w-[200px] truncate"
            >
              {syllabusList.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.subjectName}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* GPS Route Overview Bar */}
      <div className="glass-panel-dark rounded-3xl p-6 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6 border border-slate-700">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-glow">
            <Compass className="w-6 h-6 animate-spin" style={{ animationDuration: '10s' }} />
          </div>
          <div>
            <div className="flex items-center gap-2 text-xs text-blue-400 font-bold uppercase tracking-wider">
              <span>GPS Mode: Active Guidance</span>
              <span>•</span>
              <span className="text-emerald-400">Curriculum-specific guidance</span>
            </div>
            <h3 className="text-xl font-heading font-bold text-white mt-0.5">
              Route: {routeTheme || `Sprint for ${subjectName}`}
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="text-right">
            <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Total Waypoints</p>
            <p className="text-2xl font-black text-white">
              {roadmap.reduce((acc, w) => acc + (w.milestones?.length || 0), 0)} Milestones
            </p>
          </div>
          <div className="h-8 w-px bg-slate-700" />
          <div className="text-right">
            <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Est. Study Load</p>
            <p className="text-2xl font-black text-amber-400">
              {roadmap.reduce((acc, w) => acc + (w.estimatedHours || 0), 0)} Hours
            </p>
          </div>
        </div>
      </div>

      {studyNotice && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800" role="status">
          {studyNotice}
        </div>
      )}

      {/* Visual GPS Route Timeline */}
      {roadmapError ? (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-800" role="alert">
          {roadmapError}
        </div>
      ) : loading ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500" role="status">
          Loading the {subjectName} roadmap…
        </div>
      ) : roadmap.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
          <BookOpen className="mx-auto mb-3 h-8 w-8 text-blue-600" />
          <h2 className="font-bold text-slate-900">No chapters in this curriculum yet</h2>
          <p className="mt-1 text-sm text-slate-600">Add a syllabus to build a roadmap for {subjectName}.</p>
          <Link to="/upload-syllabus" className="mt-4 inline-flex rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white hover:bg-blue-700">
            Add syllabus
          </Link>
        </div>
      ) : (
      <div className="relative pl-6 md:pl-10 space-y-8 before:content-[''] before:absolute before:left-3 md:before:left-5 before:top-4 before:bottom-4 before:w-1 before:bg-gradient-to-b before:from-red-500 before:via-amber-400 before:to-emerald-500 before:rounded-full">
        {roadmap.map((week, idx) => {
          const completedCount = week.milestones?.filter((m) => m.done).length || 0;
          const totalCount = week.milestones?.length || 0;
          const isCurrent = week.status === 'current';

          return (
            <div key={idx} className="relative group">
              {/* GPS Waypoint Pin */}
              <div
                className={`absolute -left-6 md:-left-10 mt-1.5 w-7 h-7 md:w-9 md:h-9 rounded-full border-4 border-white flex items-center justify-center shadow-md transition-transform group-hover:scale-110 ${
                  isCurrent
                    ? 'bg-red-500 text-white ring-4 ring-red-200 animate-pulse'
                    : completedCount === totalCount
                    ? 'bg-emerald-500 text-white'
                    : 'bg-slate-800 text-white'
                }`}
              >
                <span className="text-[11px] font-black">{idx + 1}</span>
              </div>

              {/* Waypoint Content Card */}
              <div
                className={`glass-card rounded-2xl p-6 md:p-8 border transition ml-4 ${
                  isCurrent
                    ? 'border-blue-400 ring-2 ring-blue-500/20 bg-blue-50/20'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-slate-900 text-white">
                      {week.week}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        week.priority === 'Critical'
                          ? 'bg-red-100 text-red-700 border border-red-200'
                          : week.priority === 'High'
                          ? 'bg-amber-100 text-amber-700 border border-amber-200'
                          : 'bg-blue-100 text-blue-700 border border-blue-200'
                      }`}
                    >
                      {week.priority} Priority
                    </span>
                    {isCurrent && (
                      <span className="flex items-center gap-1 text-xs font-bold text-blue-600 animate-pulse">
                        <MapPin className="w-3.5 h-3.5" /> Current Waypoint
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-3 text-xs font-semibold text-slate-500">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {week.estimatedHours} hrs study load
                    </span>
                    <span>•</span>
                    <span className="text-blue-600 font-bold">
                      {completedCount}/{totalCount} Completed
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-xl bg-slate-100">
                    {getWeekIcon(idx)}
                  </div>
                  <h3 className="text-xl font-heading font-black text-slate-900">
                    {week.title}
                  </h3>
                </div>

                <p className="text-xs md:text-sm text-slate-600 mb-6">
                  {week.description}
                </p>

                <div className="mb-5 flex flex-wrap gap-2">
                  {week.chapters?.[0] && (
                    <>
                      <button
                        type="button"
                        onClick={() => handleLogStudySession(week.chapters[0])}
                        disabled={Boolean(loggingTopic)}
                        className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-bold text-blue-800 transition hover:bg-blue-100 disabled:cursor-wait disabled:opacity-60"
                      >
                        <Timer className="h-4 w-4" />
                        {loggingTopic === week.chapters[0] ? 'Saving session…' : 'Log 25-minute study session'}
                      </button>
                      <Link
                        to={`/assessment?topic=${encodeURIComponent(week.chapters[0])}`}
                        className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-3 py-2 text-xs font-bold text-white transition hover:bg-blue-700"
                      >
                        <BookOpen className="h-4 w-4" />
                        Take topic diagnostic
                      </Link>
                    </>
                  )}
                </div>

                {week.chapters?.length > 0 && (
                  <div className="mb-5 flex flex-wrap gap-2" aria-label="Chapters in this waypoint">
                    {week.chapters.map((chapter) => (
                      <span key={chapter} className="rounded-lg bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-800">
                        {chapter}
                      </span>
                    ))}
                  </div>
                )}

                {/* Milestone Checklist */}
                <div className="space-y-2.5 pt-4 border-t border-slate-200/80">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Waypoint Objectives (Click to toggle completion):
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {week.milestones?.map((m) => (
                      <div
                        key={m.id}
                        onClick={() => toggleMilestone(idx, m.id)}
                        className={`p-3 rounded-xl border cursor-pointer transition flex items-start gap-3 select-none ${
                          m.done
                            ? 'bg-emerald-50/60 border-emerald-300 text-emerald-900'
                            : 'bg-white border-slate-200 hover:border-blue-400 text-slate-700'
                        }`}
                      >
                        <div
                          className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition ${
                            m.done
                              ? 'bg-emerald-500 border-emerald-500 text-white'
                              : 'border-slate-300 hover:border-blue-500'
                          }`}
                        >
                          {m.done && <Check className="w-3.5 h-3.5" />}
                        </div>
                        <span className={`text-xs font-semibold leading-snug ${m.done ? 'line-through opacity-70' : ''}`}>
                          {m.title}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      )}
    </div>
  );
}
