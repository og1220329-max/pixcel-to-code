"use client";

import { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

export default function AnalyticsPage() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetch("/api/analytics").then(r => r.json()).then(setData);
  }, []);

  const chartData = data?.chartData || [
    { month: "Jan", visitors: 1200, contacts: 45 },
    { month: "Feb", visitors: 1900, contacts: 62 },
    { month: "Mar", visitors: 2800, contacts: 78 },
    { month: "Apr", visitors: 2400, contacts: 55 },
    { month: "May", visitors: 3100, contacts: 89 },
    { month: "Jun", visitors: 3600, contacts: 102 },
  ];

  const trafficSources = [
    { name: "Direct", value: 40 },
    { name: "Organic", value: 30 },
    { name: "Social", value: 20 },
    { name: "Referral", value: 10 },
  ];

  const COLORS = ["#3B82F6", "#10B981", "#F59E0B", "#8B5CF6"];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#F8FAFC]">Analytics</h1>
        <p className="text-sm text-[#94A3B8] mt-1">Track your website performance</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Visitors", value: "15,200", change: "+24%", icon: "👥" },
          { label: "Page Views", value: "48,900", change: "+18%", icon: "👁️" },
          { label: "Bounce Rate", value: "32.5%", change: "-5%", icon: "📉" },
          { label: "Avg. Session", value: "4m 12s", change: "+12%", icon: "⏱️" },
        ].map((s) => (
          <div key={s.label} className="bg-[#1E293B]/60 backdrop-blur-xl border border-white/5 rounded-2xl p-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-2xl">{s.icon}</span>
              <span className="text-xs font-medium text-green-400 px-2 py-1 rounded-full bg-green-500/10">{s.change}</span>
            </div>
            <p className="text-2xl font-bold text-[#F8FAFC]">{s.value}</p>
            <p className="text-xs text-[#94A3B8] mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-[#1E293B]/60 backdrop-blur-xl border border-white/5 rounded-2xl p-6">
          <h3 className="text-sm font-semibold text-[#F8FAFC] mb-6">Visitors</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                <XAxis dataKey="month" stroke="#94A3B8" fontSize={12} />
                <YAxis stroke="#94A3B8" fontSize={12} />
                <Tooltip contentStyle={{ background: "#1E293B", border: "1px solid rgba(59,130,246,0.2)", borderRadius: "12px", color: "#F8FAFC" }} />
                <Bar dataKey="visitors" fill="#3B82F6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[#1E293B]/60 backdrop-blur-xl border border-white/5 rounded-2xl p-6">
          <h3 className="text-sm font-semibold text-[#F8FAFC] mb-6">Traffic Sources</h3>
          <div className="h-72 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={trafficSources} cx="50%" cy="50%" innerRadius={60} outerRadius={100} dataKey="value" label={({ name, percent }: any) => `${name} ${(percent * 100).toFixed(0)}%`}>
                  {trafficSources.map((_, i) => (
                    <Cell key={i} fill={COLORS[i]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: "#1E293B", border: "1px solid rgba(59,130,246,0.2)", borderRadius: "12px", color: "#F8FAFC" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-[#1E293B]/60 backdrop-blur-xl border border-white/5 rounded-2xl p-6">
        <h3 className="text-sm font-semibold text-[#F8FAFC] mb-4">Most Viewed Pages</h3>
        <div className="space-y-3">
          {[
            { page: "/", views: 12450 },
            { page: "/#services", views: 8920 },
            { page: "/#portfolio", views: 6540 },
            { page: "/#contact", views: 4320 },
            { page: "/#about", views: 3210 },
          ].map((p, i) => (
            <div key={p.page} className="flex items-center gap-4 p-3 rounded-xl bg-white/5">
              <span className="text-xs text-[#94A3B8] w-4">{i + 1}</span>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-[#F8FAFC] font-medium">{p.page}</span>
                  <span className="text-xs text-[#94A3B8]">{p.views.toLocaleString()} views</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-white/5 overflow-hidden">
                  <div className="h-full rounded-full bg-[#3B82F6]" style={{ width: `${(p.views / 12450) * 100}%` }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
