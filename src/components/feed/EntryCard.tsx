// src/components/feed/EntryCard.tsx
import { motion } from "framer-motion";
import type { Entry } from "../../data/db";
import MoodBadge, { mood_orb_glow } from "./MoodBadge";

function formatDate(ts?: number | string | Date) {
  const d = ts instanceof Date ? ts : new Date(ts ?? Date.now());
  return d.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
}

const mood_colors: Record<NonNullable<Entry["mood"]>, string> = {
  calm: "#3b82f6", happy: "#eab308", neutral: "#64748b", low: "#6b7280",
};

export default function EntryCard({
  entry, index = 0, onOpen,
}: { entry: Entry; index?: number; onOpen?: (entry: Entry) => void; }) {
  const mood = entry.mood ?? "neutral";

  return (
    <motion.div
      className={["orb", mood_orb_glow[mood]].join(" ")}
      style={{ ["--orb-color" as string]: mood_colors[mood] }}
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 120, damping: 18, delay: index * 0.04 }}
      onClick={() => onOpen?.(entry)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onOpen?.(entry)}
      title="View entry"
    >
      <div className="orb-content">
        <h3 className="text-base font-medium text-slate-800 dark:text-white">
          {formatDate(entry.createdAt)}
        </h3>
        <div className="mt-2">
          <MoodBadge mood={entry.mood} />
        </div>
      </div>
    </motion.div>
  );
}
