"use client";

import { useState, type FormEvent } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (result?.error) {
      setError("Invalid email or password");
      setLoading(false);
    } else {
      router.push("/admin");
    }
  };

  return (
    <div className="min-h-screen bg-[#0F172A] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold">
            <span className="bg-gradient-to-r from-[#3B82F6] to-[#60A5FA] bg-clip-text text-transparent">
              Pixcel
            </span>{" "}
            <span className="text-[#F8FAFC]">To</span>{" "}
            <span className="text-[#94A3B8]">Code</span>
          </h1>
          <p className="text-[#94A3B8] text-sm mt-2">Admin Dashboard</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-[#1E293B]/60 backdrop-blur-xl border border-[#3B82F6]/10 rounded-2xl p-8 space-y-5"
        >
          <h2 className="text-xl font-semibold text-[#F8FAFC] text-center">Sign In</h2>

          {error && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-lg px-4 py-3 text-center">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm text-[#94A3B8] mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@pixceltocode.com"
              required
              className="w-full px-4 py-3 rounded-xl bg-[#0F172A] border border-white/10 text-[#F8FAFC] placeholder-[#94A3B8]/50 focus:outline-none focus:border-[#3B82F6]/50 transition-colors text-sm"
            />
          </div>

          <div>
            <label className="block text-sm text-[#94A3B8] mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              className="w-full px-4 py-3 rounded-xl bg-[#0F172A] border border-white/10 text-[#F8FAFC] placeholder-[#94A3B8]/50 focus:outline-none focus:border-[#3B82F6]/50 transition-colors text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#2563EB] text-[#F8FAFC] font-semibold text-sm hover:shadow-lg hover:shadow-[#3B82F6]/25 transition-all disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}
