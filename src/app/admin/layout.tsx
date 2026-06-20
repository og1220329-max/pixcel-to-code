"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { signOut, SessionProvider } from "next-auth/react";

const sidebarLinks = [
  {
    group: "Main",
    items: [
      { label: "Dashboard", href: "/admin", icon: "📊" },
      { label: "Analytics", href: "/admin/analytics", icon: "📈" },
    ],
  },
  {
    group: "Content",
    items: [
      { label: "CMS", href: "/admin/cms", icon: "📝" },
      { label: "Blog", href: "/admin/blog", icon: "📰" },
      { label: "Media", href: "/admin/media", icon: "🖼️" },
    ],
  },
  {
    group: "Management",
    items: [
      { label: "Contacts", href: "/admin/contacts", icon: "✉️" },
      { label: "SEO", href: "/admin/seo", icon: "🔍" },
      { label: "Settings", href: "/admin/settings", icon: "⚙️" },
    ],
  },
  {
    group: "Account",
    items: [
      { label: "Profile", href: "/admin/profile", icon: "👤" },
    ],
  },
];

function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-[#0F172A] flex">
      <div
        className={`fixed inset-0 bg-black/50 z-40 lg:hidden ${sidebarOpen ? "block" : "hidden"}`}
        onClick={() => setSidebarOpen(false)}
      />

      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-[#1E293B]/80 backdrop-blur-xl border-r border-white/5 transform transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        } flex flex-col`}
      >
        <div className="p-5 border-b border-white/5">
          <Link href="/admin" className="text-lg font-bold">
            <span className="bg-gradient-to-r from-[#3B82F6] to-[#60A5FA] bg-clip-text text-transparent">Pixcel</span>
            <span className="text-[#F8FAFC]"> </span>
            <span className="text-[#94A3B8]">To Code</span>
          </Link>
          <p className="text-[10px] text-[#94A3B8]/60 uppercase tracking-wider mt-1">Admin Panel</p>
        </div>

        <nav className="flex-1 overflow-y-auto p-4 space-y-6">
          {sidebarLinks.map((group) => (
            <div key={group.group}>
              <p className="text-[10px] text-[#94A3B8]/40 uppercase tracking-widest mb-2 px-3">{group.group}</p>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const isActive = pathname === item.href ||
                    (item.href === "/admin" && pathname === "/admin") ||
                    (item.href === "/admin/cms" && pathname.startsWith("/admin/cms"));
                  return (
                    <Link key={item.href} href={item.href} onClick={() => setSidebarOpen(false)}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all ${
                        isActive
                          ? "bg-[#3B82F6]/10 text-[#3B82F6] font-medium"
                          : "text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-white/5"
                      }`}
                    >
                      <span>{item.icon}</span>
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="p-4 border-t border-white/5">
          <button onClick={() => signOut({ callbackUrl: "/admin/login" })}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-[#94A3B8] hover:text-red-400 hover:bg-red-500/10 transition-all w-full"
          >
            <span>🚪</span> Sign Out
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-h-screen">
        <header className="sticky top-0 z-30 bg-[#0F172A]/80 backdrop-blur-xl border-b border-white/5 px-4 md:px-6 h-14 flex items-center justify-between">
          <button className="lg:hidden text-[#94A3B8] hover:text-[#F8FAFC]" onClick={() => setSidebarOpen(true)}>
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <div className="flex items-center gap-3 ml-auto">
            <a href="/" target="_blank" className="text-xs text-[#94A3B8] hover:text-[#3B82F6] transition-colors">View Site ↗</a>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <AdminShell>{children}</AdminShell>
    </SessionProvider>
  );
}
