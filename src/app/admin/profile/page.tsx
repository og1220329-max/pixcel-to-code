"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";

export default function ProfilePage() {
  const { data: session, update } = useSession();
  const [email, setEmail] = useState(session?.user?.email || "");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    if (newPassword && newPassword !== confirmPassword) {
      setMessage({ type: "error", text: "Passwords do not match" });
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/update", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email !== session?.user?.email ? email : undefined,
          currentPassword: currentPassword || undefined,
          newPassword: newPassword || undefined,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setMessage({ type: "success", text: "Profile updated successfully" });
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
        update();
      } else {
        setMessage({ type: "error", text: data.error || "Failed to update" });
      }
    } catch {
      setMessage({ type: "error", text: "Something went wrong" });
    }
    setLoading(false);
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-[#F8FAFC]">Account Settings</h1>
        <p className="text-sm text-[#94A3B8] mt-1">Manage your email and password</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-[#1E293B]/60 backdrop-blur-xl border border-white/5 rounded-2xl p-6 space-y-5">
        {message && (
          <div className={`px-4 py-3 rounded-xl text-sm ${
            message.type === "success"
              ? "bg-green-500/10 text-green-400 border border-green-500/30"
              : "bg-red-500/10 text-red-400 border border-red-500/30"
          }`}>
            {message.text}
          </div>
        )}

        <div>
          <label className="block text-xs text-[#94A3B8] mb-1.5">Current Role</label>
          <input value={(session?.user as any)?.role || "admin"} disabled
            className="w-full px-4 py-2.5 rounded-xl bg-[#0F172A] border border-white/10 text-[#94A3B8] text-sm" />
        </div>

        <div>
          <label className="block text-xs text-[#94A3B8] mb-1.5">Email Address</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-[#0F172A] border border-white/10 text-[#F8FAFC] text-sm focus:outline-none focus:border-[#3B82F6]/50" />
        </div>

        <hr className="border-white/5" />

        <p className="text-sm font-medium text-[#F8FAFC]">Change Password</p>

        <div>
          <label className="block text-xs text-[#94A3B8] mb-1.5">Current Password</label>
          <input type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-[#0F172A] border border-white/10 text-[#F8FAFC] text-sm focus:outline-none focus:border-[#3B82F6]/50" />
        </div>
        <div>
          <label className="block text-xs text-[#94A3B8] mb-1.5">New Password</label>
          <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-[#0F172A] border border-white/10 text-[#F8FAFC] text-sm focus:outline-none focus:border-[#3B82F6]/50" />
        </div>
        <div>
          <label className="block text-xs text-[#94A3B8] mb-1.5">Confirm New Password</label>
          <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-[#0F172A] border border-white/10 text-[#F8FAFC] text-sm focus:outline-none focus:border-[#3B82F6]/50" />
        </div>

        <button type="submit" disabled={loading}
          className="px-6 py-2.5 rounded-xl bg-[#3B82F6] text-white text-sm font-medium hover:bg-[#2563EB] transition-colors disabled:opacity-50">
          {loading ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
}
