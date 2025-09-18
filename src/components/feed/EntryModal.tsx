import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Entry } from "../../data/db";
import MoodBadge from "./MoodBadge";
import { mood_labels } from "./MoodBadge"; // adjust path

type Props = {
  open: boolean;
  onClose: () => void;
  entry: Entry | null;
  onSave: (id: string, data: { text: string; mood?: Entry["mood"] }) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
};

function formatDate(ts: number) {
  const d = new Date(ts);
  return d.toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// local helper so undefined text is safe
function splitTitleBody(text?: string) {
  if (!text) return { title: "Untitled", body: "" };
  const lines = text.split(/\r?\n/).map((l) => l.trim());
  const idx = lines.findIndex((l) => l.length > 0);
  const title = idx >= 0 ? lines[idx] : "Untitled";
  const body = idx >= 0 ? lines.slice(idx + 1).join("\n") : "";
  return { title, body };
}

export default function EntryModal({ open, onClose, entry, onSave, onDelete }: Props) {
  const [text, setText] = useState(entry?.text ?? "");
  const [mood, setMood] = useState<Entry["mood"]>(entry?.mood ?? "calm");

  useEffect(() => {
    setText(entry?.text ?? "");
    setMood(entry?.mood ?? "calm");
  }, [entry]);

  if (!open || !entry) return null;

  const { title } = splitTitleBody(text || entry.text);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
        style={{ background: "rgba(0,0,0,0.35)" }}
      >
        <motion.div
          className="card w-full max-w-2xl space-y-5"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 10, opacity: 0 }}
          transition={{ type: "spring", stiffness: 120, damping: 16 }}
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <h3 className="text-lg md:text-xl font-semibold text-slate-800 dark:text-white">
                {title}
              </h3>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {formatDate(entry.createdAt)}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <MoodBadge mood={mood} />
              <button className="nav-link nav-link--idle" onClick={onClose}>
                Close
              </button>
            </div>
          </div>

          {/* Mood + editor */}
          <div className="flex items-center gap-3">
            <label className="text-sm text-slate-600 dark:text-slate-300">Mood</label>
            <select
                className="w-40 rounded-xl border border-black/10 bg-white/80 px-3 py-2 text-sm text-slate-800 dark:bg-slate-800 dark:text-slate-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-300 transition"
                value={mood ?? "calm"}
                onChange={(e) => setMood(e.target.value as Entry["mood"])}
                >
                {Object.entries(mood_labels).map(([value, label]) => (
                    <option key={value} value={value}>
                    {label}
                    </option>
                ))}
            </select>
          </div>

          <textarea
            className="input"
            rows={12}
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          {/* Actions */}
          <div className="flex justify-between">
            <button
              className="nav-link nav-link--idle"
              onClick={async () => {
                if (confirm("Delete this entry?")) {
                  await onDelete(entry.id);
                  onClose();
                }
              }}
            >
              Delete
            </button>

            <div className="flex gap-2">
              <button className="nav-link nav-link--idle" onClick={onClose}>
                Cancel
              </button>
              <button
                className="btn-primary"
                onClick={async () => {
                  await onSave(entry.id, { text, mood });
                  onClose();
                }}
              >
                Save changes
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
