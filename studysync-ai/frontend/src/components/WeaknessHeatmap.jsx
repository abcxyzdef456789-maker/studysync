// frontend/src/components/WeaknessHeatmap.jsx
import React from 'react';

export default function WeaknessHeatmap() {
  // Dummy data: 5 subjects with scores (lower = weaker)
  const subjects = [
    { name: 'Math', score: 70 },
    { name: 'Physics', score: 55 },
    { name: 'Chemistry', score: 65 },
    { name: 'Biology', score: 80 },
    { name: 'English', score: 50 },
  ];

  // Determine color intensity based on score (red for low, green for high)
  const getColor = (score) => {
    const hue = (score / 100) * 120; // 0 (red) to 120 (green)
    return `hsl(${hue}, 70%, 50%)`;
  };

  return (
    <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-lg hover:shadow-xl transition">
      <h3 className="text-lg font-bold text-slate-900 mb-4 text-center">Weakness Heatmap</h3>
      <div className="grid grid-cols-2 gap-4">
        {subjects.map((sub) => (
          <div key={sub.name} className="flex items-center">
            <span className="w-24 text-sm font-medium text-slate-700">{sub.name}</span>
            <div className="flex-1 h-4 rounded" style={{ backgroundColor: getColor(sub.score) }} />
            <span className="ml-2 text-sm font-medium text-slate-600">{sub.score}%</span>
          </div>
        ))}
      </div>
      <p className="mt-4 text-xs text-center text-slate-500">
        Darker bars indicate weaker mastery.
      </p>
    </div>
  );
}
