// frontend/src/components/ProgressBar.jsx
import React from 'react';

export default function ProgressBar() {
  // Placeholder progress (e.g., study hours completed this week)
  const progress = 68; // percent
  return (
    <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-lg hover:shadow-xl transition">
      <h3 className="text-lg font-bold text-slate-900 mb-4 text-center">Study Progress</h3>
      <div className="w-full bg-slate-200 rounded-full h-4 mb-2">
        <div
          className="bg-blue-600 h-4 rounded-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="text-sm text-center text-slate-600">{progress}% of weekly target completed</p>
    </div>
  );
}
