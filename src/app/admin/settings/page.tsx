"use client";

import { useEffect, useState } from "react";

const fields = [
  { key: "companyName", label: "Company Name" },
  { key: "phone", label: "Phone Number" },
  { key: "email", label: "Email" },
  { key: "address", label: "Address" },
  { key: "logo", label: "Logo URL" },
  { key: "favicon", label: "Favicon URL" },
  { key: "twitter", label: "Twitter URL" },
  { key: "linkedin", label: "LinkedIn URL" },
  { key: "github", label: "GitHub URL" },
  { key: "dribbble", label: "Dribbble URL" },
];

export default function SettingsPage() {
  const [form, setForm] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/settings").then(r => r.json()).then(d => setForm(d));
  }, []);

  const save = async () => {
    await fetch("/api/settings", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-[#F8FAFC]">Website Settings</h1>
        <p className="text-sm text-[#94A3B8] mt-1">Manage your site configuration</p>
      </div>

      <div className="bg-[#1E293B]/60 backdrop-blur-xl border border-white/5 rounded-2xl p-6">
        <div className="space-y-4">
          {fields.map((f) => (
            <div key={f.key}>
              <label className="block text-xs text-[#94A3B8] mb-1.5">{f.label}</label>
              <input value={form[f.key] || ""} onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-[#0F172A] border border-white/10 text-[#F8FAFC] text-sm focus:outline-none focus:border-[#3B82F6]/50" />
            </div>
          ))}
          <button onClick={save}
            className="px-6 py-2.5 rounded-xl bg-[#3B82F6] text-white text-sm font-medium hover:bg-[#2563EB] transition-colors">
            {saved ? "Saved!" : "Save Settings"}
          </button>
        </div>
      </div>
    </div>
  );
}
