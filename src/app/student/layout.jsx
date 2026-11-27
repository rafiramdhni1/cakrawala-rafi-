"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "@/components/ThemeToggle";

export default function StudentLayout({ children }) {
  const pathname = usePathname();

  const navItems = [
    { 
      label: "Dashboard", 
      href: "/student", 
      icon: (
        <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      )
    },
    { 
      label: "Kelompok & PKL", 
      href: "/student/group", 
      icon: (
        <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      )
    },
    { 
      label: "Absensi & Jurnal", 
      href: "/student/attendance", 
      icon: (
        <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      )
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col md:flex-row antialiased selection:bg-accent/20 selection:text-accent">
      {/* Desktop Sidebar (Apple HIG inspired) */}
      <aside className="hidden md:flex w-64 bg-surface/90 backdrop-blur-xl border-r border-border/80 flex-col justify-between p-6 shrink-0 transition-all z-30 sticky top-0 h-screen">
        <div>
          {/* Brand header */}
          <Link href="/student" className="flex items-center gap-3 mb-8 group focus:outline-none">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-accent to-blue-500 text-accent-foreground flex items-center justify-center font-bold text-lg shadow-sm shadow-accent/25 transition-transform duration-200 group-hover:scale-105">
              C
            </div>
            <div>
              <h1 className="font-bold text-base tracking-tight leading-tight group-hover:text-accent transition-colors">
                Cakrawala
              </h1>
              <span className="text-[11px] text-muted font-medium tracking-wide">
                Portal Siswa TKJ
              </span>
            </div>
          </Link>

          {/* Navigation Items */}
          <nav className="space-y-1">
            <div className="px-3 py-1.5 text-[11px] font-semibold text-muted/80 uppercase tracking-wider">
              Navigasi
            </div>
            {navItems.map((item) => {
              const isActive = pathname === item.href || (item.href !== "/student" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-medium text-sm min-h-[44px] transition-all duration-150 ${
                    isActive
                      ? "bg-accent text-accent-foreground shadow-sm shadow-accent/20 font-semibold"
                      : "text-foreground/80 hover:bg-surface-secondary hover:text-foreground active:scale-[0.98]"
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User Card & Logout (HIG Ergonomic placement) */}
        <div className="pt-4 border-t border-border/60 mt-6 space-y-3">
          <div className="flex items-center gap-3 px-2 py-1.5 rounded-xl bg-surface-secondary/50 border border-border/40">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-800 flex items-center justify-center text-xs font-bold text-foreground shrink-0 border border-border/60 shadow-xs">
              AR
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-semibold truncate leading-tight">Ahmad Rizki P.</p>
              <p className="text-[10px] text-muted font-mono truncate">NIS: 20261001</p>
            </div>
          </div>
          <Link
            href="/"
            className="flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold min-h-[44px] text-danger/90 hover:text-danger hover:bg-danger/10 active:scale-[0.98] transition-all w-full"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            <span>Keluar Akun</span>
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-h-screen min-w-0 pb-20 md:pb-0">
        {/* Top Floating Toolbar (Translucent Liquid-style) */}
        <header className="h-16 border-b border-border/70 bg-surface/75 backdrop-blur-xl px-4 sm:px-6 md:px-8 flex items-center justify-between sticky top-0 z-20 transition-all">
          <div className="flex items-center gap-3">
            {/* Mobile Brand Mark */}
            <div className="md:hidden flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-accent text-accent-foreground font-bold text-sm flex items-center justify-center shadow-xs">
                C
              </div>
              <span className="font-bold text-sm text-foreground">Cakrawala</span>
            </div>

            <div className="hidden sm:flex items-center gap-2.5 text-xs text-muted font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Sistem PKL Terpadu SMK • Jurusan TKJ</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="hidden sm:inline-block text-[11px] font-semibold px-3 py-1 bg-surface-secondary text-foreground/80 rounded-full border border-border/80 shadow-2xs">
              Tahun Ajaran 2026/2027 Ganjil
            </span>
            <ThemeToggle compact={true} />
            <Link
              href="/"
              className="md:hidden p-2 text-danger hover:bg-danger/10 rounded-xl transition-colors"
              title="Keluar"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </Link>
          </div>
        </header>

        {/* Content body */}
        <div className="flex-1 p-4 sm:p-6 md:p-8 max-w-6xl w-full mx-auto">
          {children}
        </div>

        {/* Footer */}
        <footer className="py-5 px-6 md:px-8 border-t border-border/60 text-center text-xs text-muted flex flex-col sm:flex-row items-center justify-between gap-3 bg-surface/30">
          <p>© 2026 Cakrawala E-PKL Management. Designed with Apple HIG principles.</p>
          <div className="flex items-center gap-4 text-xs">
            <span className="hover:text-foreground cursor-pointer transition-colors">Panduan</span>
            <span className="hover:text-foreground cursor-pointer transition-colors">Privasi</span>
            <span className="hover:text-foreground cursor-pointer transition-colors">Kontak Pembimbing</span>
          </div>
        </footer>
      </main>

      {/* Mobile Bottom Tab Bar (Apple HIG tab-bars.md) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface/85 backdrop-blur-xl border-t border-border/70 py-1.5 px-4 flex items-center justify-around shadow-lg shadow-black/5">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== "/student" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center min-w-[64px] min-h-[44px] px-2 py-1 rounded-xl transition-colors ${
                isActive
                  ? "text-accent font-semibold"
                  : "text-muted hover:text-foreground"
              }`}
            >
              {item.icon}
              <span className="text-[10px] mt-0.5 tracking-tight">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
