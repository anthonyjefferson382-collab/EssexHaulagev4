"use client";
import { useEffect, useState } from "react";
export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const [isDark, setIsDark] = useState(false);
  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem("eh-theme");
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const dark = stored ? stored === "dark" : prefersDark;
    setIsDark(dark); document.documentElement.classList.toggle("dark", dark);
  }, []);
  if (!mounted) return null;
  function toggle() {
    const next = !isDark; setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("eh-theme", next ? "dark" : "light");
  }
  return <button onClick={toggle} className="btn" aria-label="Toggle dark mode">{isDark ? "🌙 Dark" : "☀️ Light"}</button>;
}
