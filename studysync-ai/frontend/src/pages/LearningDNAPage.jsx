// frontend/src/pages/LearningDNAPage.jsx
import React, { useState, useEffect } from 'react';
import {
  Dna,
  Zap,
  Clock,
  Target,
  BrainCircuit,
  CheckCircle2,
  AlertTriangle,
  RotateCw,
  Sparkles,
  Award,
  Layers,
  ChevronRight,
  Sliders,
  Check
} from 'lucide-react';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  Tooltip
} from 'recharts';
import { fetchFromApi } from '../api';
import { useAuth } from '../context/AuthContext';

export default function LearningDNAPage() {
  const { user } = useAuth();
  const [dna, setDna] = useState(null);
  const [activeSyllabus, setActiveSyllabus] = useState(null);
  const [recalibrating, setRecalibrating] = useState(false);
  const [notification, setNotification] = useState('');

  // Editable Preferences State
  const [learningStyle, setLearningStyle] = useState('Visual & Active Problem Solving');
  const [sessionDuration, setSessionDuration] = useState('45 Minutes (Pomodoro)');
  const [preferredTime, setPreferredTime] = useState('Evening (6:00 PM - 10:00 PM)');

  useEffect(() => {
    async function loadData() {
      const data = await fetchFromApi('/dna');
      if (data) {
        setDna(data);
        if (data.primaryLearningStyle) setLearningStyle(data.primaryLearningStyle);
        if (data.optimalSessionDuration) setSessionDuration(data.optimalSessionDuration);
        if (data.preferredTime) setPreferredTime(data.preferredTime);
      }
      const syl = await fetchFromApi('/syllabus');
      if (syl) setActiveSyllabus(syl);
    }
    loadData();
  }, []);

  const handleRecalibrate = async () => {
    setRecalibrating(true);
    const res = await fetchFromApi('/dna/recalibrate', { method: 'POST' });
    if (res && res.dna) {
      setDna(res.dna);
      setNotification('Cognitive DNA recalibrated successfully with latest quiz telemetries!');
      setTimeout(() => setNotification(''), 4000);
    }
    setRecalibrating(false);
  };

  const handleSavePreferences = async (style, duration, time) => {
    setLearningStyle(style);
    setSessionDuration(duration);
    setPreferredTime(time);
    const res = await fetchFromApi('/dna/update', {
      method: 'POST',
      body: JSON.stringify({
        primaryLearningStyle: style,
        optimalSessionDuration: duration,
        preferredTime: time
      })
    });
    if (res && res.dna) {
      setDna(res.dna);
      setNotification('Adaptive learning preferences updated!');
      setTimeout(() => setNotification(''), 3000);
    }
  };

  const radarData = [
    { subject: 'Learning Speed', value: dna?.learningSpeed || 80, fullMark: 100 },
    { subject: 'Attention Endurance', value: dna?.attentionScore || 75, fullMark: 100 },
    { subject: 'Consistency Index', value: dna?.consistencyScore || 70, fullMark: 100 },
    { subject: 'Retention Rate', value: dna?.retentionRate || 82, fullMark: 100 },
    { subject: 'Exam Stamina', value: 85, fullMark: 100 }
  ];

  // Dynamic strengths and weaknesses from active syllabus
  const topics = activeSyllabus?.topics || [];
  const strongTopics = topics.filter((t) => t.status === 'mastered');
  const weakTopics = topics.filter((t) => t.status === 'weak');

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider mb-2 border border-blue-200">
            <Dna className="w-3.5 h-3.5" />
            Cognitive Telemetry Engine
          </div>
          <h1 className="text-3xl font-heading font-black text-slate-900 tracking-tight">
            Learning DNA Profile
          </h1>
          <p className="text-slate-600 text-sm mt-1">
            Student: <strong className="text-slate-900">{user?.name || 'Student'}</strong> • Active Subject:{' '}
            <strong className="text-blue-600">{activeSyllabus?.subjectName || 'Curriculum'}</strong>
          </p>
        </div>

        <button
          onClick={handleRecalibrate}
          disabled={recalibrating}
          className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-2 shadow transition disabled:opacity-60"
        >
          <RotateCw className={`w-4 h-4 text-blue-400 ${recalibrating ? 'animate-spin' : ''}`} />
          {recalibrating ? 'Recalibrating Sensors...' : 'Recalibrate Learning DNA'}
        </button>
      </div>

      {notification && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-semibold flex items-center gap-2 shadow-sm animate-fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{notification}</span>
        </div>
      )}

      {/* 3 Core Metric Meters */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Learning Speed */}
        <div className="glass-card rounded-2xl p-6 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Learning Speed</span>
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Zap className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-4xl font-heading font-black text-slate-900">{dna?.learningSpeed || 80}%</span>
            <span className="text-xs font-bold text-blue-600">Fast Adopter</span>
          </div>
          <div className="mt-3 w-full bg-slate-100 rounded-full h-3 overflow-hidden">
            <div
              className="bg-blue-600 h-3 rounded-full transition-all duration-700"
              style={{ width: `${dna?.learningSpeed || 80}%` }}
            />
          </div>
          <p className="mt-2 text-[11px] text-slate-500">
            Absorbs conceptual queries 1.4x faster than cohort average
          </p>
        </div>

        {/* Attention Score */}
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Attention Score</span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Target className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-4xl font-heading font-black text-slate-900">{dna?.attentionScore || 75}%</span>
            <span className="text-xs font-bold text-amber-600">High Focus</span>
          </div>
          <div className="mt-3 w-full bg-slate-100 rounded-full h-3 overflow-hidden">
            <div
              className="bg-amber-500 h-3 rounded-full transition-all duration-700"
              style={{ width: `${dna?.attentionScore || 75}%` }}
            />
          </div>
          <p className="mt-2 text-[11px] text-slate-500">
            Sustains {sessionDuration} uninterrupted problem solving intervals
          </p>
        </div>

        {/* Consistency Score */}
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Consistency Score</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-4xl font-heading font-black text-slate-900">{dna?.consistencyScore || 70}%</span>
            <span className="text-xs font-bold text-emerald-600">Stable Cadence</span>
          </div>
          <div className="mt-3 w-full bg-slate-100 rounded-full h-3 overflow-hidden">
            <div
              className="bg-emerald-500 h-3 rounded-full transition-all duration-700"
              style={{ width: `${dna?.consistencyScore || 70}%` }}
            />
          </div>
          <p className="mt-2 text-[11px] text-slate-500">Active practice consistency logged across past 7 days</p>
        </div>
      </div>

      {/* Adaptive Learning Style Tuner Card */}
      <div className="glass-card rounded-3xl p-6 md:p-8 border border-blue-200/90 shadow-md">
        <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
          <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
            <Sliders className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-heading font-bold text-base text-slate-900">
              Adaptive Cognitive Preferences & Sensory Mode
            </h3>
            <p className="text-xs text-slate-500">
              Customize how the GPS Navigator organizes your study resources and sprint durations
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Preferred Style */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
              Primary Learning Modality
            </label>
            <div className="space-y-2">
              {[
                'Visual & Active Problem Solving',
                'Hands-on Coding & Simulations',
                'Theoretical Proofs & Textual Notes',
                'Audio & Interactive Discussion'
              ].map((style) => (
                <button
                  key={style}
                  type="button"
                  onClick={() => handleSavePreferences(style, sessionDuration, preferredTime)}
                  className={`w-full text-left p-2.5 rounded-xl text-xs font-semibold border transition flex items-center justify-between ${
                    learningStyle === style
                      ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <span>{style}</span>
                  {learningStyle === style && <Check className="w-3.5 h-3.5" />}
                </button>
              ))}
            </div>
          </div>

          {/* Session Duration */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
              Optimal Pomodoro Sprint
            </label>
            <div className="space-y-2">
              {[
                '25 Minutes (Short Sprint)',
                '45 Minutes (Pomodoro)',
                '60 Minutes (Deep Dive)',
                '90 Minutes (Exhaustive Exam)'
              ].map((duration) => (
                <button
                  key={duration}
                  type="button"
                  onClick={() => handleSavePreferences(learningStyle, duration, preferredTime)}
                  className={`w-full text-left p-2.5 rounded-xl text-xs font-semibold border transition flex items-center justify-between ${
                    sessionDuration === duration
                      ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <span>{duration}</span>
                  {sessionDuration === duration && <Check className="w-3.5 h-3.5" />}
                </button>
              ))}
            </div>
          </div>

          {/* Preferred Time */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
              Peak Chronotype Focus Window
            </label>
            <div className="space-y-2">
              {[
                'Morning (8:00 AM - 11:00 AM)',
                'Afternoon (2:00 PM - 5:00 PM)',
                'Evening (6:00 PM - 10:00 PM)',
                'Late Night (11:00 PM - 2:00 AM)'
              ].map((time) => (
                <button
                  key={time}
                  type="button"
                  onClick={() => handleSavePreferences(learningStyle, sessionDuration, time)}
                  className={`w-full text-left p-2.5 rounded-xl text-xs font-semibold border transition flex items-center justify-between ${
                    preferredTime === time
                      ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <span>{time}</span>
                  {preferredTime === time && <Check className="w-3.5 h-3.5" />}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Radar Chart & Persona Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Radar Visualization */}
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-slate-900 text-base">Cognitive Topology Radar</h3>
              <p className="text-xs text-slate-500">Multi-dimensional capability footprint</p>
            </div>
            <span className="px-2.5 py-1 text-xs font-bold rounded-lg bg-blue-50 text-blue-700 border border-blue-200">
              AI Calibrated
            </span>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="#E2E8F0" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748B', fontSize: 11, fontWeight: 600 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#CBD5E1" />
                <Radar name={user?.name || 'Student'} dataKey="value" stroke="#2563EB" fill="#2563EB" fillOpacity={0.4} />
                <Tooltip contentStyle={{ backgroundColor: '#0F172A', borderRadius: '12px', border: 'none', color: '#fff', fontSize: '12px' }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Persona Description & Dynamic Strengths vs Weaknesses */}
        <div className="glass-card rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div className="p-4 rounded-xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200/80 mb-6">
              <div className="flex items-center gap-2 mb-1.5">
                <BrainCircuit className="w-5 h-5 text-blue-600" />
                <h4 className="font-bold text-sm text-slate-900">
                  Persona: {learningStyle}
                </h4>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Optimized for structured conceptual schemas and high-yield problem solving. Study intervals mapped to {sessionDuration} bursts during {preferredTime}.
              </p>
            </div>

            {/* Dynamic Strengths & Weaknesses for Active Subject */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Strengths */}
              <div className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-200">
                <h5 className="text-xs font-bold uppercase tracking-wider text-emerald-800 mb-3 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Subject Strengths
                </h5>
                <ul className="space-y-2 text-xs font-semibold text-slate-800">
                  {strongTopics.length > 0 ? (
                    strongTopics.map((t, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <span className="text-emerald-600 font-bold">✅</span>
                        <span className="truncate">{t.name}</span>
                      </li>
                    ))
                  ) : (
                    <li className="text-slate-400 italic">Complete quizzes to log high-scoring topics</li>
                  )}
                </ul>
              </div>

              {/* Weaknesses */}
              <div className="p-4 rounded-xl bg-amber-50/50 border border-amber-200">
                <h5 className="text-xs font-bold uppercase tracking-wider text-amber-800 mb-3 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                  Target Focus Areas
                </h5>
                <ul className="space-y-2 text-xs font-semibold text-slate-800">
                  {weakTopics.length > 0 ? (
                    weakTopics.map((t, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <span className="text-amber-600 font-bold">⚠️</span>
                        <span className="truncate">{t.name}</span>
                      </li>
                    ))
                  ) : (
                    <li className="text-slate-400 italic">All modules currently in green readiness</li>
                  )}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-200/80 flex items-center justify-between text-xs">
            <span className="text-slate-500 font-medium">GPS Guidance System:</span>
            <span className="font-bold text-blue-600">Adaptive Trajectory Enforced</span>
          </div>
        </div>
      </div>
    </div>
  );
}
