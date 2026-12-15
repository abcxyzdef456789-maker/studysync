// frontend/src/components/ReadinessCard.jsx
import React from 'react';

export default function ReadinessCard() {
  // Placeholder readiness percentage; replace with real data via API/WebSocket
  const readiness = 84;
  return (
    <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-lg hover:shadow-xl transition">
      <h3 className="text-lg font-bold text-slate-900 mb-4 text-center">Exam Readiness</h3>
      <div className="relative flex justify-center items-center">
        <svg viewBox="0 0 36 36" className="w-24 h-24">
          <path
            className="text-slate-200"
            strokeWidth="3"
            stroke="currentColor"
            fill="none"
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          />
          <path
            className="text-blue-600"
            strokeWidth="3"
            stroke="currentColor"
            fill="none"
            strokeDasharray={`${readiness}, 100`}
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-2xl font-bold text-slate-800">
          {readiness}%
        </span>
      </div>
      <p className="mt-4 text-sm text-center text-slate-600">
        You are {readiness}% ready for your upcoming exam.
      </p>
    </div>
  );
}
