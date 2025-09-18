/* eslint-disable react-refresh/only-export-components */
// src/components/feed/MoodBadge.tsx
import type { Entry } from "../../data/db";

export const mood_labels: Record<NonNullable<Entry["mood"]>, string> = {
  calm: "🫧 Calm",
  happy: "🙂 Happy",
  neutral: "• Neutral",
  low: "🌧 Low",
};

export const mood_card_bg: Record<NonNullable<Entry["mood"]>, string> = {
  calm: "bg-blue-50 dark:bg-blue-900/20",
  happy: "bg-yellow-50 dark:bg-yellow-900/20",
  neutral: "bg-slate-50 dark:bg-slate-800/40",
  low: "bg-gray-50 dark:bg-gray-900/30",
};

/* New: subtle mood ring + shadow around the orb */
export const mood_orb_glow: Record<NonNullable<Entry["mood"]>, string> = {
  calm: "ring-2 ring-blue-200 shadow-[0_10px_30px_rgba(59,130,246,0.25)] dark:shadow-[0_10px_30px_rgba(96,165,250,0.25)]",
  happy: "ring-2 ring-yellow-200 shadow-[0_10px_30px_rgba(234,179,8,0.25)] dark:shadow-[0_10px_30px_rgba(250,204,21,0.25)]",
  neutral: "ring-2 ring-slate-200 shadow-[0_10px_30px_rgba(100,116,139,0.18)] dark:shadow-[0_10px_30px_rgba(148,163,184,0.18)]",
  low: "ring-2 ring-gray-300 shadow-[0_10px_30px_rgba(75,85,99,0.2)] dark:shadow-[0_10px_30px_rgba(107,114,128,0.2)]",
};

export default function MoodBadge({ mood = "calm" }: { mood?: Entry["mood"] }) {
  const textColors: Record<NonNullable<Entry["mood"]>, string> = {
    calm: "text-blue-800 dark:text-blue-200",
    happy: "text-yellow-800 dark:text-yellow-200",
    neutral: "text-slate-800 dark:text-slate-200",
    low: "text-gray-700 dark:text-gray-200",
  };
  return (
    <span className={`inline-flex items-center rounded-lg px-2 py-1 text-xs font-medium ${textColors[mood]}`}>
      {mood_labels[mood]}
    </span>
  );
}
