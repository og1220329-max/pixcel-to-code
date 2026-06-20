"use client";

import { useEffect, useState } from "react";

interface MediaItem { id: string; url: string; filename: string; createdAt: string }

export default function MediaPage() {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [url, setUrl] = useState("");
  const [name, setName] = useState("");

  const load = () => fetch("/api/media").then(r => r.json()).then(setItems);
  useEffect(() => { load(); }, []);

  const addUrl = async () => {
    if (!url) return;
    await fetch("/api/media", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url, filename: name || url.split("/").pop() || "image", mimeType: "image/url", size: 0 }),
    });
    setUrl(""); setName("");
    load();
  };

  const remove = async (id: string) => {
    await fetch("/api/media", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    load();
  };

  const copyUrl = (u: string) => navigator.clipboard.writeText(u);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#F8FAFC]">Media Library</h1>
        <p className="text-sm text-[#94A3B8] mt-1">Add image URLs to use across the site</p>
      </div>

      <div className="bg-[#1E293B]/60 backdrop-blur-xl border border-white/5 rounded-2xl p-5 flex flex-col sm:flex-row gap-3">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Image name (optional)"
          className="flex-1 px-4 py-2.5 rounded-xl bg-[#0F172A] border border-white/10 text-[#F8FAFC] text-sm focus:outline-none focus:border-[#3B82F6]/50" />
        <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="Image URL (e.g. https://images.unsplash.com/...)"
          className="flex-[3] px-4 py-2.5 rounded-xl bg-[#0F172A] border border-white/10 text-[#F8FAFC] text-sm focus:outline-none focus:border-[#3B82F6]/50" />
        <button onClick={addUrl} disabled={!url}
          className="px-6 py-2.5 rounded-xl bg-[#3B82F6] text-white text-sm font-medium hover:bg-[#2563EB] transition-colors disabled:opacity-50">
          + Add
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {items.map((m) => (
          <div key={m.id} className="group relative bg-[#1E293B]/60 backdrop-blur-xl border border-white/5 rounded-xl overflow-hidden">
            <div className="aspect-square bg-[#0F172A] flex items-center justify-center overflow-hidden">
              <img src={m.url} alt={m.filename} className="w-full h-full object-cover"
                onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
            </div>
            <div className="p-2">
              <p className="text-[10px] text-[#94A3B8] truncate">{m.filename}</p>
            </div>
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
              <button onClick={() => copyUrl(m.url)} className="text-xs px-2 py-1 rounded bg-white/20 text-white hover:bg-white/30">Copy URL</button>
              <button onClick={() => remove(m.id)} className="text-xs px-2 py-1 rounded bg-red-500/50 text-white hover:bg-red-500/70">Delete</button>
            </div>
          </div>
        ))}
        {items.length === 0 && (
          <div className="col-span-full text-center py-16 text-[#94A3B8]">
            <p className="text-4xl mb-3">🖼️</p>
            <p>No media yet — add an image URL above</p>
          </div>
        )}
      </div>
    </div>
  );
}
