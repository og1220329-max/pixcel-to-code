"use client";

import { useEffect, useState } from "react";

interface BlogPost { id: string; title: string; slug: string; excerpt: string; category: string; published: boolean; createdAt: string }

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [editing, setEditing] = useState<any>(null);
  const [showForm, setShowForm] = useState(false);

  const load = () => fetch("/api/blog").then(r => r.json()).then(setPosts);
  useEffect(() => { load(); }, []);

  const save = async () => {
    if (editing?.id) {
      await fetch("/api/blog", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(editing) });
    } else {
      await fetch("/api/blog", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(editing) });
    }
    setEditing(null); setShowForm(false); load();
  };

  const remove = async (id: string) => {
    await fetch("/api/blog", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    load();
  };

  const togglePublish = async (post: BlogPost) => {
    await fetch("/api/blog", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: post.id, published: !post.published }) });
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#F8FAFC]">Blog</h1>
          <p className="text-sm text-[#94A3B8] mt-1">Manage blog articles</p>
        </div>
        <button onClick={() => { setEditing({ title: "", content: "", excerpt: "", category: "" }); setShowForm(true); }}
          className="px-4 py-2 rounded-xl bg-[#3B82F6]/20 text-[#3B82F6] text-sm font-medium hover:bg-[#3B82F6]/30 transition-colors">
          + New Article
        </button>
      </div>

      {showForm && editing && (
        <div className="bg-[#1E293B]/60 backdrop-blur-xl border border-white/5 rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-[#F8FAFC] mb-4">{editing.id ? "Edit" : "New"} Article</h3>
          <div className="space-y-4">
            {["title", "excerpt", "category", "content", "image"].map(f => (
              <div key={f}>
                <label className="block text-xs text-[#94A3B8] mb-1 capitalize">{f}</label>
                {f === "content" ? (
                  <textarea value={editing[f] || ""} onChange={e => setEditing({ ...editing, [f]: e.target.value })} rows={8}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#0F172A] border border-white/10 text-[#F8FAFC] text-sm focus:outline-none focus:border-[#3B82F6]/50 resize-none" />
                ) : (
                  <input value={editing[f] || ""} onChange={e => setEditing({ ...editing, [f]: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#0F172A] border border-white/10 text-[#F8FAFC] text-sm focus:outline-none focus:border-[#3B82F6]/50" />
                )}
              </div>
            ))}
            <div className="flex gap-2">
              <button onClick={save} className="px-6 py-2.5 rounded-xl bg-[#3B82F6] text-white text-sm font-medium hover:bg-[#2563EB]">Save</button>
              <button onClick={() => { setShowForm(false); setEditing(null); }} className="px-6 py-2.5 rounded-xl bg-white/10 text-[#94A3B8] text-sm font-medium hover:bg-white/20">Cancel</button>
            </div>
          </div>
        </div>
      )}

      <div className="bg-[#1E293B]/60 backdrop-blur-xl border border-white/5 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left p-4 text-[#94A3B8] font-medium">Title</th>
                <th className="text-left p-4 text-[#94A3B8] font-medium">Category</th>
                <th className="text-left p-4 text-[#94A3B8] font-medium">Date</th>
                <th className="text-left p-4 text-[#94A3B8] font-medium">Status</th>
                <th className="text-right p-4 text-[#94A3B8] font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((p) => (
                <tr key={p.id} className="border-b border-white/5">
                  <td className="p-4 text-[#F8FAFC] font-medium">{p.title}</td>
                  <td className="p-4 text-[#94A3B8]">{p.category || "—"}</td>
                  <td className="p-4 text-[#94A3B8] whitespace-nowrap">{new Date(p.createdAt).toLocaleDateString()}</td>
                  <td className="p-4">
                    <button onClick={() => togglePublish(p)}
                      className={`text-xs px-2 py-1 rounded-full ${p.published ? "bg-green-500/10 text-green-400" : "bg-yellow-500/10 text-yellow-400"}`}>
                      {p.published ? "Published" : "Draft"}
                    </button>
                  </td>
                  <td className="p-4 text-right">
                    <button onClick={() => { setEditing(p); setShowForm(true); }} className="text-xs text-[#3B82F6] hover:underline mr-3">Edit</button>
                    <button onClick={() => remove(p.id)} className="text-xs text-red-400 hover:underline">Delete</button>
                  </td>
                </tr>
              ))}
              {posts.length === 0 && (
                <tr><td colSpan={5} className="p-8 text-center text-[#94A3B8]">No articles yet</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
