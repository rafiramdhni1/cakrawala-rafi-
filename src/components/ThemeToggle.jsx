"use client";

import React, { useState, useEffect } from "react";

export default function ThemeToggle({ className = "", compact = false }) {
  const [theme, setTheme] = useState("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "dark" : "light");

    // Listen for storage or external changes
    const handleStorageChange = () => {
      const currentDark = document.documentElement.classList.contains("dark");
      setTheme(currentDark ? "dark" : "light");
    };

    window.addEventListener("cakrawala-theme-change", handleStorageChange);
    return () => window.removeEventListener("cakrawala-theme-change", handleStorageChange);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);

    if (nextTheme === "dark") {
      document.documentElement.classList.add("dark");
      try {
        localStorage.setItem("cakrawala_theme", "dark");
      } catch (e) {}
    } else {
      document.documentElement.classList.remove("dark");
      try {
        localStorage.setItem("cakrawala_theme", "light");
      } catch (e) {}
    }

    window.dispatchEvent(new Event("cakrawala-theme-change"));
  };

  if (!mounted) {
    return (
      <div className={`w-9 h-9 rounded-xl bg-surface-secondary/60 border border-border/60 ${className}`} />
    );
  }

  if (compact) {
    return (
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={theme === "dark" ? "Beralih ke Mode Terang" : "Beralih ke Mode Gelap"}
        title={theme === "dark" ? "Beralih ke Mode Terang" : "Beralih ke Mode Gelap"}
        className={`w-9 h-9 min-h-[36px] min-w-[36px] rounded-xl flex items-center justify-center bg-surface-secondary hover:bg-surface-tertiary border border-border/80 text-foreground transition-all active:scale-95 cursor-pointer shadow-2xs ${className}`}
      >
        {theme === "dark" ? (
          // Sun Icon (Switch to Light)
          <svg className="w-4 h-4 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
        ) : (
          // Moon Icon (Switch to Dark)
          <svg className="w-4 h-4 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.03 9.03 0 008.354-5.646z" />
          </svg>
        )}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === "dark" ? "Beralih ke Mode Terang" : "Beralih ke Mode Gelap"}
      className={`inline-flex items-center gap-2 px-3 py-1.5 min-h-[36px] rounded-xl bg-surface-secondary/80 hover:bg-surface-secondary border border-border/80 text-xs font-semibold text-foreground transition-all active:scale-95 cursor-pointer shadow-2xs ${className}`}
    >
      {theme === "dark" ? (
        <>
          <svg className="w-4 h-4 text-amber-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
          <span className="hidden sm:inline">Mode Terang</span>
        </>
      ) : (
        <>
          <svg className="w-4 h-4 text-slate-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.03 9.03 0 008.354-5.646z" />
          </svg>
          <span className="hidden sm:inline">Mode Gelap</span>
        </>
      )}
    </button>
  );
}
