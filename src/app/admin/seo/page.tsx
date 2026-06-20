"use client";

import { useEffect, useState } from "react";

const fields = [
  { key: "metaTitle", label: "Meta Title" },
  { key: "metaDescription", label: "Meta Description" },
  { key: "ogTitle", label: "Open Graph Title" },
  { key: "ogDescription", label: "Open Graph Description" },
];

export default function SEOPage() {
  const [form, setForm] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/seo").then(r => r.json()).then(d => setForm(d));
  }, []);

  const save = async () => {
    await fetch("/api/seo", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-[#F8FAFC]">SEO Management</h1>
        <p className="text-sm text-[#94A3B8] mt-1">Optimize your site for search engines</p>
      </div>

      <div className="bg-[#1E293B]/60 backdrop-blur-xl border border-white/5 rounded-2xl p-6">
        <div className="space-y-4">
          {fields.map((f) => (
            <div key={f.key}>
              <label className="block text-xs text-[#94A3B8] mb-1.5">{f.label}</label>
              {f.key.includes("Description") ? (
                <textarea value={form[f.key] || ""} onChange={e => setForm({ ...form, [f.key]: e.target.value })} rows={3}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0F172A] border border-white/10 text-[#F8FAFC] text-sm focus:outline-none focus:border-[#3B82F6]/50 resize-none" />
              ) : (
                <input value={form[f.key] || ""} onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0F172A] border border-white/10 text-[#F8FAFC] text-sm focus:outline-none focus:border-[#3B82F6]/50" />
              )}
            </div>
          ))}
          <button onClick={save}
            className="px-6 py-2.5 rounded-xl bg-[#3B82F6] text-white text-sm font-medium hover:bg-[#2563EB] transition-colors">
            {saved ? "Saved!" : "Save SEO Settings"}
          </button>
        </div>
      </div>

      <div className="bg-[#1E293B]/60 backdrop-blur-xl border border-white/5 rounded-2xl p-6">
        <h3 className="text-sm font-semibold text-[#F8FAFC] mb-3">Preview</h3>
        <div className="bg-white rounded-lg p-4">
          <p className="text-[#1a73e8] text-sm font-medium truncate">{form.metaTitle || "Site Title"}</p>
          <p className="text-[#006621] text-xs truncate">http://localhost:3000</p>
          <p className="text-[#545454] text-xs mt-1 line-clamp-2">{form.metaDescription || "Site description"}</p>
        </div>
      </div>
    </div>
  );
}
