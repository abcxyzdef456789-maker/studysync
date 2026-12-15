// frontend/src/components/DashboardPreview.jsx
import React from 'react';
import ReadinessCard from './ReadinessCard';
import WeaknessHeatmap from './WeaknessHeatmap';
import ProgressBar from './ProgressBar';

export default function DashboardPreview() {
  return (
    <section className="px-6 lg:px-12 py-12 bg-gray-50 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-heading font-black text-slate-900 mb-8 text-center">
          Your Dashboard Preview
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          <ReadinessCard />
          <WeaknessHeatmap />
          <ProgressBar />
        </div>
      </div>
    </section>
  );
}
