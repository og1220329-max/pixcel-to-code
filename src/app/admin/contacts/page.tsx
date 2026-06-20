"use client";

import { useEffect, useState } from "react";

interface Message {
  id: string; name: string; email: string; phone: string; message: string; read: boolean; createdAt: string;
}

export default function ContactsPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const load = (p: number) => {
    fetch(`/api/contacts?page=${p}&limit=20`)
      .then(r => r.json())
      .then(d => { setMessages(d.messages); setTotalPages(d.pages); setPage(p); });
  };

  useEffect(() => { load(1); }, []);

  const toggleRead = async (id: string, current: boolean) => {
    await fetch("/api/contacts", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, read: !current }) });
    load(page);
  };

  const remove = async (id: string) => {
    await fetch("/api/contacts", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    load(page);
  };

  const exportCSV = () => {
    const csv = [["Name", "Email", "Phone", "Message", "Date", "Read"].join(","),
      ...messages.map(m => [m.name, m.email, m.phone, `"${m.message.replace(/"/g, '""')}"`, new Date(m.createdAt).toLocaleDateString(), m.read ? "Yes" : "No"].join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "contacts.csv"; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#F8FAFC]">Contacts</h1>
          <p className="text-sm text-[#94A3B8] mt-1">Manage contact form submissions</p>
        </div>
        <button onClick={exportCSV} className="px-4 py-2 rounded-xl bg-[#3B82F6]/20 text-[#3B82F6] text-sm font-medium hover:bg-[#3B82F6]/30 transition-colors">
          Export CSV
        </button>
      </div>

      <div className="bg-[#1E293B]/60 backdrop-blur-xl border border-white/5 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left p-4 text-[#94A3B8] font-medium">Name</th>
                <th className="text-left p-4 text-[#94A3B8] font-medium">Email</th>
                <th className="text-left p-4 text-[#94A3B8] font-medium">Message</th>
                <th className="text-left p-4 text-[#94A3B8] font-medium">Date</th>
                <th className="text-left p-4 text-[#94A3B8] font-medium">Status</th>
                <th className="text-right p-4 text-[#94A3B8] font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {messages.map((m) => (
                <tr key={m.id} className={`border-b border-white/5 ${m.read ? "" : "bg-[#3B82F6]/5"}`}>
                  <td className="p-4 text-[#F8FAFC] font-medium">{m.name}</td>
                  <td className="p-4 text-[#94A3B8]">{m.email}</td>
                  <td className="p-4 text-[#94A3B8] max-w-xs truncate">{m.message}</td>
                  <td className="p-4 text-[#94A3B8] whitespace-nowrap">{new Date(m.createdAt).toLocaleDateString()}</td>
                  <td className="p-4">
                    <span className={`text-xs px-2 py-1 rounded-full ${m.read ? "bg-green-500/10 text-green-400" : "bg-[#3B82F6]/10 text-[#3B82F6]"}`}>
                      {m.read ? "Read" : "New"}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <button onClick={() => toggleRead(m.id, m.read)} className="text-xs text-[#3B82F6] hover:underline mr-3">
                      {m.read ? "Mark Unread" : "Mark Read"}
                    </button>
                    <button onClick={() => remove(m.id)} className="text-xs text-red-400 hover:underline">Delete</button>
                  </td>
                </tr>
              ))}
              {messages.length === 0 && (
                <tr><td colSpan={6} className="p-8 text-center text-[#94A3B8]">No messages yet</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button key={p} onClick={() => load(p)}
              className={`w-8 h-8 rounded-lg text-xs font-medium ${page === p ? "bg-[#3B82F6] text-white" : "bg-white/5 text-[#94A3B8] hover:text-[#F8FAFC]"}`}>
              {p}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
