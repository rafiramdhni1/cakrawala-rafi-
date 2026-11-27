"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import ThemeToggle from "@/components/ThemeToggle";

export default function LoginPage() {
  const router = useRouter();

  const [roleMode, setRoleMode] = useState("teacher"); // 'teacher' (Guru/Admin) atau 'student' (Siswa)
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Pengisian instan untuk demonstrasi
  const fillDemoAccount = (role) => {
    setErrorMessage("");
    if (role === "admin") {
      setRoleMode("teacher");
      setUsername("admin_cakrawala");
      setPassword("admin123");
    } else if (role === "teacher") {
      setRoleMode("teacher");
      setUsername("198504122010011002");
      setPassword("guru123");
    } else {
      setRoleMode("student");
      setUsername("20241001");
      setPassword("siswa123");
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (!username.trim() || !password.trim()) {
      setErrorMessage("Username dan kata sandi wajib diisi.");
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      if (roleMode === "teacher") {
        if (username.toLowerCase().includes("admin")) {
          router.push("/admin");
        } else {
          router.push("/teacher");
        }
      } else {
        router.push("/student");
      }
    }, 350);
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col justify-center items-center px-4 py-12 font-sans relative overflow-hidden antialiased selection:bg-accent/20 selection:text-accent">
      {/* Top Bar with Theme Switcher */}
      <div className="absolute top-5 right-5 sm:top-6 sm:right-8 z-30">
        <ThemeToggle />
      </div>

      {/* Apple Ambient Gradient Mesh */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-accent/8 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-blue-400/8 blur-3xl pointer-events-none" />

      <div className="relative z-10 w-full max-w-md">
        {/* Brand Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-accent to-blue-500 text-accent-foreground font-bold text-xl flex items-center justify-center shadow-md shadow-accent/20">
              CK
            </div>
            <div className="text-left">
              <span className="font-bold text-2xl text-foreground tracking-tight">Cakrawala</span>
              <span className="ml-2 text-xs bg-accent/10 text-accent font-semibold px-2.5 py-0.5 rounded-full border border-accent/20">
                E-PKL
              </span>
            </div>
          </div>
          <h1 className="text-2xl font-bold text-foreground mt-5 tracking-tight">
            Masuk ke Portal Cakrawala
          </h1>
          <p className="text-xs text-muted mt-1.5 max-w-sm mx-auto leading-relaxed">
            Gunakan akun resmi sekolah untuk mengakses sistem bimbingan dan absensi magang.
          </p>
        </div>

        {/* Floating Translucent Form Card */}
        <div className="bg-surface/85 backdrop-blur-2xl border border-border/80 rounded-3xl p-7 sm:p-8 shadow-xl shadow-slate-900/5">
          {/* Apple HIG Segmented Control */}
          <div className="flex p-1 bg-surface-secondary rounded-2xl mb-6 border border-border/60">
            <button
              type="button"
              onClick={() => { setRoleMode("teacher"); setErrorMessage(""); }}
              className={`flex-1 min-h-[38px] text-xs font-semibold rounded-xl transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5 ${
                roleMode === "teacher"
                  ? "bg-surface text-foreground shadow-xs"
                  : "text-muted hover:text-foreground"
              }`}
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
              <span>Guru & Admin</span>
            </button>
            <button
              type="button"
              onClick={() => { setRoleMode("student"); setErrorMessage(""); }}
              className={`flex-1 min-h-[38px] text-xs font-semibold rounded-xl transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5 ${
                roleMode === "student"
                  ? "bg-surface text-foreground shadow-xs"
                  : "text-muted hover:text-foreground"
              }`}
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
              </svg>
              <span>Siswa PKL</span>
            </button>
          </div>

          {/* Notifikasi Galat */}
          {errorMessage && (
            <div className="mb-5 p-3.5 rounded-2xl bg-danger/10 border border-danger/20 text-danger text-xs flex items-center gap-2.5">
              <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Form Username & Password */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-foreground/80 mb-1.5">
                {roleMode === "teacher" ? "Username / NIP Guru" : "NIS (Nomor Induk Siswa)"}
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder={roleMode === "teacher" ? "Masukkan NIP atau username" : "Masukkan NIS siswa"}
                  className="w-full min-h-[44px] px-3.5 py-2.5 bg-field border border-border rounded-xl text-foreground placeholder:text-muted/60 text-sm focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
                />
                <div className="absolute right-3.5 top-3.5 text-muted/60 pointer-events-none">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-semibold text-foreground/80">Kata Sandi</label>
                <button
                  type="button"
                  onClick={() => alert("Silakan hubungi koordinator PKL atau admin sekolah untuk reset kata sandi.")}
                  className="text-[11px] font-medium text-accent hover:text-accent/80 transition-colors cursor-pointer"
                >
                  Lupa sandi?
                </button>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan kata sandi"
                  className="w-full min-h-[44px] px-3.5 py-2.5 bg-field border border-border rounded-xl text-foreground placeholder:text-muted/60 text-sm focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3.5 text-muted/60 hover:text-foreground cursor-pointer transition-colors"
                  title={showPassword ? "Sembunyikan sandi" : "Tampilkan sandi"}
                >
                  {showPassword ? (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full min-h-[44px] px-4 bg-accent hover:bg-accent/90 active:scale-[0.98] disabled:opacity-50 text-accent-foreground font-semibold text-sm rounded-xl shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                {isLoading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-accent-foreground/30 border-t-accent-foreground rounded-full animate-spin"></span>
                    <span>Memverifikasi akun...</span>
                  </>
                ) : (
                  <span>Masuk ke Sistem</span>
                )}
              </button>
            </div>
          </form>

          {/* Opsi Uji Coba Cepat */}
          <div className="mt-6 pt-5 border-t border-border/70">
            <div className="text-[11px] text-muted font-medium mb-2.5 text-center">
              Pilihan cepat untuk pengujian:
            </div>
            <div className="grid grid-cols-3 gap-2 text-xs">
              <button
                type="button"
                onClick={() => fillDemoAccount("admin")}
                className="min-h-[38px] py-1.5 px-2 bg-surface-secondary/70 hover:bg-surface-secondary text-foreground rounded-xl border border-border/70 text-center font-medium transition-all active:scale-95 cursor-pointer shadow-2xs"
              >
                Admin
              </button>
              <button
                type="button"
                onClick={() => fillDemoAccount("teacher")}
                className="min-h-[38px] py-1.5 px-2 bg-surface-secondary/70 hover:bg-surface-secondary text-foreground rounded-xl border border-border/70 text-center font-medium transition-all active:scale-95 cursor-pointer shadow-2xs"
              >
                Guru
              </button>
              <button
                type="button"
                onClick={() => fillDemoAccount("student")}
                className="min-h-[38px] py-1.5 px-2 bg-surface-secondary/70 hover:bg-surface-secondary text-foreground rounded-xl border border-border/70 text-center font-medium transition-all active:scale-95 cursor-pointer shadow-2xs"
              >
                Siswa
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-6 text-xs text-muted">
          Cakrawala E-PKL &bull; Portal Prakerin & Magang Siswa SMK
        </div>
      </div>
    </div>
  );
}
