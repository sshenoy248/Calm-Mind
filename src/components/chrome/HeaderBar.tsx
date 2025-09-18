// src/components/chrome/HeaderBar.tsx
import { useEffect, useState } from "react";
import clsx from "clsx";

declare global {
  interface Window {
    win: {
      isMaximized: () => Promise<boolean>;
      minimize: () => void;
      maximize: () => void;
      close: () => void;
    };
  }
}

export default function HeaderBar() {
  const [isMax, setIsMax] = useState(false);
  const isMac = navigator.platform.toLowerCase().includes("mac");

  useEffect(() => {
    const check = async () => setIsMax(await window.win.isMaximized());
    check();
    const iv = setInterval(check, 500); // cheap polling; can be replaced with event via ipc if you want
    return () => clearInterval(iv);
  }, []);

  return (
    <div
      className={clsx(
        "drag relative z-20 border-b border-black/5 bg-white/70 dark:bg-slate-900/70 backdrop-blur",
        "h-10 flex items-center px-2"
      )}
      style={{ WebkitUserSelect: "none" }}
    >
      {/* macOS traffic lights area (we leave room) */}
      {isMac && <div className="w-[72px]" />}

      {/* Window controls (Windows/Linux) */}
      {!isMac && (
        <div className="no-drag ml-auto flex items-center gap-1">
          <HeaderButton title="Minimize" onClick={() => window.win.minimize()}>—</HeaderButton>
          <HeaderButton title={isMax ? "Restore" : "Maximize"} onClick={() => window.win.maximize()}>
            {isMax ? "▭" : "□"}
          </HeaderButton>
          <HeaderButton title="Close" variant="danger" onClick={() => window.win.close()}>×</HeaderButton>
        </div>
      )}
    </div>
  );
}

function HeaderButton({
  children,
  onClick,
  title
}: {
  children: React.ReactNode;
  onClick: () => void;
  title?: string;
  variant?: "normal" | "danger";
}) {
  return (
    <button
      className="no-drag inline-flex h-7 w-9 items-center justify-center rounded-lg text-sm
                 text-slate-700 hover:bg-slate-200/70 dark:text-slate-200 dark:hover:bg-white/10
                 transition-colors"
      onClick={onClick}
      title={title}
    >
      {children}
    </button>
  );
}
