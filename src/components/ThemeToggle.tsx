import { useEffect, useState } from "react";

const STORAGE_KEY = "theme:dark";

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  // Initialize from localStorage or prefers-color-scheme
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    const prefersDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches;
    const dark = stored === "true" || (stored === null && prefersDark);
    setIsDark(dark);
    updateRoot(dark);
  }, []);

  const updateRoot = (dark: boolean) => {
    const root = document.documentElement; // <html>
    // Use class on <html> to make Tailwind dark utilities work if you add them later
    root.classList.toggle("dark", dark);
    // Also support body.dark used in our CSS
    document.body.classList.toggle("dark", dark);
    localStorage.setItem(STORAGE_KEY, String(dark));
  };

  const toggle = () => {
    setIsDark((d) => {
      const next = !d;
      updateRoot(next);
      return next;
    });
  };

  return (
    <button
      onClick={toggle}
      className="nav-link nav-link--idle"
      aria-pressed={isDark}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {isDark ? "🌙 Dark" : "☀️ Light"}
    </button>
  );
}