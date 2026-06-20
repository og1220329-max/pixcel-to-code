"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line,
} from "recharts";

interface DashboardData {
  stats: {
    visitors: number;
    projects: number;
    messages: number;
    services: number;
  };
  recentMessages: { id: string; name: string; email: string; message: string; createdAt: string }[];
  chartData: { month: string; visitors: number; contacts: number }[];
}

export default function AdminDashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/analytics")
      .then((r) => r.json())
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-[#3B82F6] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const stats = data?.stats || { visitors: 0, projects: 0, messages: 0, services: 0 };
  const chartData = data?.chartData || [];
  const recentMessages = data?.recentMessages || [];

  const statCards = [
    { label: "Total Visitors", value: stats.visitors, icon: "👥", color: "#3B82F6" },
    { label: "Total Projects", value: stats.projects, icon: "📁", color: "#10B981" },
    { label: "Total Messages", value: stats.messages, icon: "✉️", color: "#F59E0B" },
    { label: "Total Services", value: stats.services, icon: "⚡", color: "#8B5CF6" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-[#F8FAFC]">Dashboard</h1>
        <p className="text-sm text-[#94A3B8] mt-1">Welcome back to your admin panel</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat) => (
          <div
            key={stat.label}
            className="bg-[#1E293B]/60 backdrop-blur-xl border border-white/5 rounded-2xl p-5"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-2xl">{stat.icon}</span>
              <span
                className="text-xs font-medium px-2 py-1 rounded-full"
                style={{ background: `${stat.color}20`, color: stat.color }}
              >
                +12%
              </span>
            </div>
            <p className="text-2xl font-bold text-[#F8FAFC]">{stat.value}</p>
            <p className="text-xs text-[#94A3B8] mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-[#1E293B]/60 backdrop-blur-xl border border-white/5 rounded-2xl p-6">
          <h3 className="text-sm font-semibold text-[#F8FAFC] mb-6">Visitors Overview</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                <XAxis dataKey="month" stroke="#94A3B8" fontSize={12} />
                <YAxis stroke="#94A3B8" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    background: "#1E293B",
                    border: "1px solid rgba(59,130,246,0.2)",
                    borderRadius: "12px",
                    color: "#F8FAFC",
                  }}
                />
                <Bar dataKey="visitors" fill="#3B82F6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[#1E293B]/60 backdrop-blur-xl border border-white/5 rounded-2xl p-6">
          <h3 className="text-sm font-semibold text-[#F8FAFC] mb-6">Contact Growth</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                <XAxis dataKey="month" stroke="#94A3B8" fontSize={12} />
                <YAxis stroke="#94A3B8" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    background: "#1E293B",
                    border: "1px solid rgba(59,130,246,0.2)",
                    borderRadius: "12px",
                    color: "#F8FAFC",
                  }}
                />
                <Line type="monotone" dataKey="contacts" stroke="#10B981" strokeWidth={2} dot={{ fill: "#10B981" }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-[#1E293B]/60 backdrop-blur-xl border border-white/5 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-sm font-semibold text-[#F8FAFC]">Recent Messages</h3>
          <Link
            href="/admin/contacts"
            className="text-xs text-[#3B82F6] hover:underline"
          >
            View All
          </Link>
        </div>
        <div className="space-y-3">
          {recentMessages.length === 0 ? (
            <p className="text-sm text-[#94A3B8] text-center py-8">No messages yet</p>
          ) : (
            recentMessages.slice(0, 5).map((msg) => (
              <div
                key={msg.id}
                className="flex items-center gap-3 p-3 rounded-xl bg-white/5"
              >
                <div className="w-8 h-8 rounded-full bg-[#3B82F6]/20 flex items-center justify-center text-xs font-bold text-[#3B82F6]">
                  {msg.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[#F8FAFC] truncate">{msg.name}</p>
                  <p className="text-xs text-[#94A3B8] truncate">{msg.message}</p>
                </div>
                <span className="text-[10px] text-[#94A3B8]/60 whitespace-nowrap">
                  {new Date(msg.createdAt).toLocaleDateString()}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
