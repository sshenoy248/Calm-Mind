// src/App.tsx
import { NavLink, Outlet } from "react-router-dom";
import clsx from "clsx";
import ThemeToggle from "./components/ThemeToggle";
import HeaderBar from "./components/chrome/HeaderBar";

export default function App() {
  return (
    <div className="min-h-dvh flex flex-col">
      <HeaderBar />

      {/* App nav (keep cohesive styles; make it no-drag) */}
      <header className="no-drag sticky top-10 z-10 border-b border-black/5 bg-white/70 backdrop-blur dark:bg-slate-900/70">
        <div className="mx-auto max-w-5xl px-4 md:px-6">
          <div className="flex h-16 items-center justify-between">
            <div className="font-semibold tracking-tight text-slate-800 dark:text-white">CalmMind</div>
            <nav className="flex items-center gap-1">
              <NavLink to="/" end className={({ isActive }) => clsx("nav-link", isActive ? "nav-link--active" : "nav-link--idle")}>Journal</NavLink>
              <NavLink to="/meditation" className={({ isActive }) => clsx("nav-link", isActive ? "nav-link--active" : "nav-link--idle")}>Meditation</NavLink>
              <NavLink to="/privacy" className={({ isActive }) => clsx("nav-link", isActive ? "nav-link--active" : "nav-link--idle")}>Privacy</NavLink>
              <div className="mx-2 h-6 w-px bg-black/10 dark:bg-white/10" />
              <ThemeToggle />
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <div className="mx-auto max-w-5xl px-4 md:px-6 py-8 md:py-12">
          <Outlet />
        </div>
      </main>

      <footer className="py-6 text-center text-xs text-slate-500 dark:text-slate-400">
        Be gentle with yourself today.
      </footer>
    </div>
  );
}
