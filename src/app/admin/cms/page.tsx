"use client";

import { useEffect, useState } from "react";

interface ServiceItem { id: string; title: string; description: string; icon: string; order: number }
interface ProjectItem { id: string; title: string; category: string; description: string; technologies: string; image: string; link: string }
interface TestimonialItem { id: string; name: string; role: string; company: string; content: string; rating: number }
interface FAQItem { id: string; question: string; answer: string; order: number }

const sections = ["hero", "about", "services", "projects", "testimonials", "faq", "team"] as const;
type Section = typeof sections[number];

export default function CMSPage() {
  const [activeSection, setActiveSection] = useState<Section>("hero");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#F8FAFC]">Content Management</h1>
        <p className="text-sm text-[#94A3B8] mt-1">Manage all website content</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {sections.map((s) => (
          <button
            key={s}
            onClick={() => setActiveSection(s)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all capitalize ${
              activeSection === s
                ? "bg-[#3B82F6] text-white"
                : "bg-[#1E293B]/60 text-[#94A3B8] hover:text-[#F8FAFC] border border-white/5"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {activeSection === "hero" && <HeroForm />}
      {activeSection === "about" && <AboutForm />}
      {activeSection === "services" && <ServicesManager />}
      {activeSection === "projects" && <ProjectsManager />}
      {activeSection === "testimonials" && <TestimonialsManager />}
      {activeSection === "faq" && <FAQManager />}
      {activeSection === "team" && <TeamManager />}
    </div>
  );
}

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`bg-[#1E293B]/60 backdrop-blur-xl border border-white/5 rounded-2xl p-6 ${className}`}>{children}</div>;
}

function HeroForm() {
  const [form, setForm] = useState({ headline: "", subheadline: "", button1Text: "", button1Link: "", button2Text: "", button2Link: "", background: "" });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/hero").then(r => r.json()).then(d => setForm(prev => ({ ...prev, ...d })));
  }, []);

  const save = async () => {
    await fetch("/api/hero", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <Card>
      <h2 className="text-lg font-semibold text-[#F8FAFC] mb-5">Hero Section</h2>
      <div className="space-y-4">
        {Object.entries(form).map(([key, val]) => (
          <div key={key}>
            <label className="block text-xs text-[#94A3B8] mb-1.5 capitalize">{key.replace(/([A-Z])/g, " $1")}</label>
            <input value={val} onChange={e => setForm({ ...form, [key]: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-[#0F172A] border border-white/10 text-[#F8FAFC] focus:outline-none focus:border-[#3B82F6]/50 text-sm" />
          </div>
        ))}
        <button onClick={save} className="px-6 py-2.5 rounded-xl bg-[#3B82F6] text-white text-sm font-medium hover:bg-[#2563EB] transition-colors">
          {saved ? "Saved!" : "Save Changes"}
        </button>
      </div>
    </Card>
  );
}

function AboutForm() {
  const [form, setForm] = useState({ content: "", image: "" });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/about").then(r => r.json()).then(d => setForm(prev => ({ ...prev, ...d })));
  }, []);

  const save = async () => {
    await fetch("/api/about", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <Card>
      <h2 className="text-lg font-semibold text-[#F8FAFC] mb-5">About Section</h2>
      <div className="space-y-4">
        <div>
          <label className="block text-xs text-[#94A3B8] mb-1.5">Content</label>
          <textarea value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} rows={5}
            className="w-full px-4 py-2.5 rounded-xl bg-[#0F172A] border border-white/10 text-[#F8FAFC] focus:outline-none focus:border-[#3B82F6]/50 text-sm resize-none" />
        </div>
        <div>
          <label className="block text-xs text-[#94A3B8] mb-1.5">Image URL</label>
          <input value={form.image} onChange={e => setForm({ ...form, image: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-[#0F172A] border border-white/10 text-[#F8FAFC] focus:outline-none focus:border-[#3B82F6]/50 text-sm" />
        </div>
        <button onClick={save} className="px-6 py-2.5 rounded-xl bg-[#3B82F6] text-white text-sm font-medium hover:bg-[#2563EB] transition-colors">
          {saved ? "Saved!" : "Save Changes"}
        </button>
      </div>
    </Card>
  );
}

function ServicesManager() {
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [editing, setEditing] = useState<Partial<ServiceItem> | null>(null);
  const [showForm, setShowForm] = useState(false);

  const load = () => fetch("/api/services").then(r => r.json()).then(setServices);
  useEffect(() => { load(); }, []);

  const save = async () => {
    if (editing?.id) {
      await fetch("/api/services", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(editing) });
    } else {
      await fetch("/api/services", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(editing) });
    }
    setEditing(null); setShowForm(false); load();
  };

  const remove = async (id: string) => {
    await fetch("/api/services", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    load();
  };

  return (
    <Card>
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-lg font-semibold text-[#F8FAFC]">Services</h2>
        <button onClick={() => { setEditing({ title: "", description: "", icon: "🚀" }); setShowForm(true); }}
          className="px-4 py-2 rounded-xl bg-[#3B82F6]/20 text-[#3B82F6] text-sm font-medium hover:bg-[#3B82F6]/30 transition-colors">
          + Add Service
        </button>
      </div>

      {showForm && editing && (
        <div className="mb-6 p-4 bg-[#0F172A] rounded-xl space-y-3">
          <input placeholder="Title" value={editing.title || ""} onChange={e => setEditing({ ...editing, title: e.target.value })}
            className="w-full px-3 py-2 rounded-lg bg-[#1E293B] border border-white/10 text-[#F8FAFC] text-sm focus:outline-none focus:border-[#3B82F6]/50" />
          <input placeholder="Description" value={editing.description || ""} onChange={e => setEditing({ ...editing, description: e.target.value })}
            className="w-full px-3 py-2 rounded-lg bg-[#1E293B] border border-white/10 text-[#F8FAFC] text-sm focus:outline-none focus:border-[#3B82F6]/50" />
          <input placeholder="Icon (emoji)" value={editing.icon || ""} onChange={e => setEditing({ ...editing, icon: e.target.value })}
            className="w-24 px-3 py-2 rounded-lg bg-[#1E293B] border border-white/10 text-[#F8FAFC] text-sm focus:outline-none focus:border-[#3B82F6]/50" />
          <div className="flex gap-2">
            <button onClick={save} className="px-4 py-2 rounded-lg bg-[#3B82F6] text-white text-sm">Save</button>
            <button onClick={() => { setShowForm(false); setEditing(null); }} className="px-4 py-2 rounded-lg bg-white/10 text-[#94A3B8] text-sm">Cancel</button>
          </div>
        </div>
      )}

      <div className="space-y-2">
        {services.map((s) => (
          <div key={s.id} className="flex items-center gap-3 p-3 rounded-xl bg-white/5">
            <span className="text-xl">{s.icon}</span>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-[#F8FAFC]">{s.title}</p>
              <p className="text-xs text-[#94A3B8] truncate">{s.description}</p>
            </div>
            <button onClick={() => { setEditing(s); setShowForm(true); }} className="text-xs text-[#3B82F6] hover:underline">Edit</button>
            <button onClick={() => remove(s.id)} className="text-xs text-red-400 hover:underline">Delete</button>
          </div>
        ))}
      </div>
    </Card>
  );
}

function ProjectsManager() {
  const [items, setItems] = useState<ProjectItem[]>([]);
  const [editing, setEditing] = useState<Partial<ProjectItem> | null>(null);
  const [showForm, setShowForm] = useState(false);

  const load = () => fetch("/api/projects").then(r => r.json()).then(setItems);
  useEffect(() => { load(); }, []);

  const save = async () => {
    if (editing?.id) {
      await fetch("/api/projects", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(editing) });
    } else {
      await fetch("/api/projects", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(editing) });
    }
    setEditing(null); setShowForm(false); load();
  };

  const remove = async (id: string) => {
    await fetch("/api/projects", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    load();
  };

  return (
    <Card>
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-lg font-semibold text-[#F8FAFC]">Projects</h2>
        <button onClick={() => { setEditing({ title: "", category: "", description: "", technologies: "", image: "", link: "" }); setShowForm(true); }}
          className="px-4 py-2 rounded-xl bg-[#3B82F6]/20 text-[#3B82F6] text-sm font-medium hover:bg-[#3B82F6]/30 transition-colors">
          + Add Project
        </button>
      </div>

      {showForm && editing && (
        <div className="mb-6 p-4 bg-[#0F172A] rounded-xl space-y-3">
          {["title", "category", "description", "technologies", "image", "link"].map(f => (
            <input key={f} placeholder={f.charAt(0).toUpperCase() + f.slice(1)} value={(editing as any)[f] || ""}
              onChange={e => setEditing({ ...editing, [f]: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-[#1E293B] border border-white/10 text-[#F8FAFC] text-sm focus:outline-none focus:border-[#3B82F6]/50" />
          ))}
          <div className="flex gap-2">
            <button onClick={save} className="px-4 py-2 rounded-lg bg-[#3B82F6] text-white text-sm">Save</button>
            <button onClick={() => { setShowForm(false); setEditing(null); }} className="px-4 py-2 rounded-lg bg-white/10 text-[#94A3B8] text-sm">Cancel</button>
          </div>
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-3">
        {items.map((p) => (
          <div key={p.id} className="p-4 rounded-xl bg-white/5">
            <div className="h-32 rounded-lg bg-gradient-to-br from-[#3B82F6]/10 to-[#1E293B] flex items-center justify-center mb-3">
              <span className="text-2xl">📁</span>
            </div>
            <h3 className="text-sm font-medium text-[#F8FAFC]">{p.title}</h3>
            <p className="text-xs text-[#94A3B8] mt-1">{p.category}</p>
            <div className="flex gap-2 mt-3">
              <button onClick={() => { setEditing(p); setShowForm(true); }} className="text-xs text-[#3B82F6]">Edit</button>
              <button onClick={() => remove(p.id)} className="text-xs text-red-400">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function TestimonialsManager() {
  const [items, setItems] = useState<TestimonialItem[]>([]);
  const [editing, setEditing] = useState<Partial<TestimonialItem> | null>(null);
  const [showForm, setShowForm] = useState(false);

  const load = () => fetch("/api/testimonials").then(r => r.json()).then(setItems);
  useEffect(() => { load(); }, []);

  const save = async () => {
    if (editing?.id) {
      await fetch("/api/testimonials", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(editing) });
    } else {
      await fetch("/api/testimonials", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(editing) });
    }
    setEditing(null); setShowForm(false); load();
  };

  const remove = async (id: string) => {
    await fetch("/api/testimonials", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    load();
  };

  return (
    <Card>
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-lg font-semibold text-[#F8FAFC]">Testimonials</h2>
        <button onClick={() => { setEditing({ name: "", role: "", company: "", content: "", rating: 5 }); setShowForm(true); }}
          className="px-4 py-2 rounded-xl bg-[#3B82F6]/20 text-[#3B82F6] text-sm font-medium hover:bg-[#3B82F6]/30">+ Add</button>
      </div>
      {showForm && editing && (
        <div className="mb-6 p-4 bg-[#0F172A] rounded-xl space-y-3">
          {["name", "role", "company", "content"].map(f => (
            <input key={f} placeholder={f.charAt(0).toUpperCase() + f.slice(1)} value={(editing as any)[f] || ""}
              onChange={e => setEditing({ ...editing, [f]: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-[#1E293B] border border-white/10 text-[#F8FAFC] text-sm focus:outline-none focus:border-[#3B82F6]/50" />
          ))}
          <input type="number" placeholder="Rating (1-5)" value={editing.rating || 5} onChange={e => setEditing({ ...editing, rating: parseInt(e.target.value) })}
            className="w-24 px-3 py-2 rounded-lg bg-[#1E293B] border border-white/10 text-[#F8FAFC] text-sm" />
          <div className="flex gap-2">
            <button onClick={save} className="px-4 py-2 rounded-lg bg-[#3B82F6] text-white text-sm">Save</button>
            <button onClick={() => { setShowForm(false); setEditing(null); }} className="px-4 py-2 rounded-lg bg-white/10 text-[#94A3B8] text-sm">Cancel</button>
          </div>
        </div>
      )}
      <div className="space-y-2">
        {items.map((t) => (
          <div key={t.id} className="flex items-center gap-3 p-3 rounded-xl bg-white/5">
            <div className="flex-1">
              <p className="text-sm font-medium text-[#F8FAFC]">{t.name} - {t.company}</p>
              <p className="text-xs text-[#94A3B8] truncate">{t.content}</p>
            </div>
            <button onClick={() => { setEditing(t); setShowForm(true); }} className="text-xs text-[#3B82F6]">Edit</button>
            <button onClick={() => remove(t.id)} className="text-xs text-red-400">Delete</button>
          </div>
        ))}
      </div>
    </Card>
  );
}

function FAQManager() {
  const [items, setItems] = useState<FAQItem[]>([]);
  const [editing, setEditing] = useState<Partial<FAQItem> | null>(null);
  const [showForm, setShowForm] = useState(false);

  const load = () => fetch("/api/faqs").then(r => r.json()).then(setItems);
  useEffect(() => { load(); }, []);

  const save = async () => {
    if (editing?.id) {
      await fetch("/api/faqs", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(editing) });
    } else {
      await fetch("/api/faqs", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(editing) });
    }
    setEditing(null); setShowForm(false); load();
  };

  const remove = async (id: string) => {
    await fetch("/api/faqs", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    load();
  };

  return (
    <Card>
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-lg font-semibold text-[#F8FAFC]">FAQ</h2>
        <button onClick={() => { setEditing({ question: "", answer: "" }); setShowForm(true); }}
          className="px-4 py-2 rounded-xl bg-[#3B82F6]/20 text-[#3B82F6] text-sm font-medium hover:bg-[#3B82F6]/30">+ Add</button>
      </div>
      {showForm && editing && (
        <div className="mb-6 p-4 bg-[#0F172A] rounded-xl space-y-3">
          <input placeholder="Question" value={editing.question || ""} onChange={e => setEditing({ ...editing, question: e.target.value })}
            className="w-full px-3 py-2 rounded-lg bg-[#1E293B] border border-white/10 text-[#F8FAFC] text-sm focus:outline-none focus:border-[#3B82F6]/50" />
          <textarea placeholder="Answer" value={editing.answer || ""} onChange={e => setEditing({ ...editing, answer: e.target.value })} rows={3}
            className="w-full px-3 py-2 rounded-lg bg-[#1E293B] border border-white/10 text-[#F8FAFC] text-sm focus:outline-none focus:border-[#3B82F6]/50 resize-none" />
          <div className="flex gap-2">
            <button onClick={save} className="px-4 py-2 rounded-lg bg-[#3B82F6] text-white text-sm">Save</button>
            <button onClick={() => { setShowForm(false); setEditing(null); }} className="px-4 py-2 rounded-lg bg-white/10 text-[#94A3B8] text-sm">Cancel</button>
          </div>
        </div>
      )}
      <div className="space-y-2">
        {items.map((faq) => (
          <div key={faq.id} className="flex items-center gap-3 p-3 rounded-xl bg-white/5">
            <div className="flex-1">
              <p className="text-sm font-medium text-[#F8FAFC]">{faq.question}</p>
              <p className="text-xs text-[#94A3B8] truncate">{faq.answer}</p>
            </div>
            <button onClick={() => { setEditing(faq); setShowForm(true); }} className="text-xs text-[#3B82F6]">Edit</button>
            <button onClick={() => remove(faq.id)} className="text-xs text-red-400">Delete</button>
          </div>
        ))}
      </div>
    </Card>
  );
}

function TeamManager() {
  const [items, setItems] = useState<any[]>([]);
  const [editing, setEditing] = useState<any>(null);
  const [showForm, setShowForm] = useState(false);

  const load = () => fetch("/api/team").then(r => r.json()).then(setItems);
  useEffect(() => { load(); }, []);

  const save = async () => {
    if (editing?.id) {
      await fetch("/api/team", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(editing) });
    } else {
      await fetch("/api/team", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(editing) });
    }
    setEditing(null); setShowForm(false); load();
  };

  const remove = async (id: string) => {
    await fetch("/api/team", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    load();
  };

  return (
    <Card>
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-lg font-semibold text-[#F8FAFC]">Team Members</h2>
        <button onClick={() => { setEditing({ name: "", role: "", bio: "", image: "" }); setShowForm(true); }}
          className="px-4 py-2 rounded-xl bg-[#3B82F6]/20 text-[#3B82F6] text-sm font-medium hover:bg-[#3B82F6]/30">+ Add</button>
      </div>
      {showForm && editing && (
        <div className="mb-6 p-4 bg-[#0F172A] rounded-xl space-y-3">
          {["name", "role", "bio", "image"].map(f => (
            <input key={f} placeholder={f.charAt(0).toUpperCase() + f.slice(1)} value={editing[f] || ""}
              onChange={e => setEditing({ ...editing, [f]: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-[#1E293B] border border-white/10 text-[#F8FAFC] text-sm focus:outline-none focus:border-[#3B82F6]/50" />
          ))}
          <div className="flex gap-2">
            <button onClick={save} className="px-4 py-2 rounded-lg bg-[#3B82F6] text-white text-sm">Save</button>
            <button onClick={() => { setShowForm(false); setEditing(null); }} className="px-4 py-2 rounded-lg bg-white/10 text-[#94A3B8] text-sm">Cancel</button>
          </div>
        </div>
      )}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {items.map((m) => (
          <div key={m.id} className="p-4 rounded-xl bg-white/5 text-center">
            <div className="w-16 h-16 rounded-full bg-[#3B82F6]/20 mx-auto mb-3 flex items-center justify-center text-2xl">👤</div>
            <h3 className="text-sm font-medium text-[#F8FAFC]">{m.name}</h3>
            <p className="text-xs text-[#94A3B8]">{m.role}</p>
            <div className="flex gap-2 justify-center mt-3">
              <button onClick={() => { setEditing(m); setShowForm(true); }} className="text-xs text-[#3B82F6]">Edit</button>
              <button onClick={() => remove(m.id)} className="text-xs text-red-400">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
