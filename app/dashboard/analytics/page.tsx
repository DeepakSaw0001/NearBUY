"use client";

import { useEffect, useState } from "react";

export default function AnalyticsPage() {
  const [stats, setStats] = useState({ products: 0, reviews: 0, rating: 0 });

  useEffect(() => {
    fetch("/api/dashboard/analytics")
      .then((r) => r.json())
      .then((d) => setStats(d.data ?? stats));
  }, []);

  const cards = [
    { label: "Total Products", value: stats.products, icon: "📦" },
    { label: "Total Reviews",  value: stats.reviews,  icon: "⭐" },
    { label: "Avg Rating",     value: stats.rating.toFixed(1), icon: "🏆" },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="mb-8 text-2xl font-bold text-slate-800">Analytics</h1>
      <div className="grid gap-4 sm:grid-cols-3">
        {cards.map((c) => (
          <div key={c.label} className="rounded-xl border border-slate-200 bg-white p-6 text-center shadow-sm">
            <div className="mb-2 text-3xl">{c.icon}</div>
            <p className="text-3xl font-bold text-slate-800">{c.value}</p>
            <p className="mt-1 text-sm text-slate-500">{c.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}