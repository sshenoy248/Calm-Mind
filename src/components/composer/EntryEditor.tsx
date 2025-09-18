import { useState } from "react";
import { motion } from "framer-motion";
import { useEntries } from "../../state/useEntries";

export default function EntryEditor({ journalId }: { journalId: string | null }) {
  const { addEntry } = useEntries(journalId);
  const [text, setText] = useState("");
  const canSave = text.trim().length > 0 && !!journalId;

  const onSave = async () => {
    if (!canSave) return;
    await addEntry(text.trim(), "calm");
    setText("");
  };

  return (
    <motion.div className="card space-y-4" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
      <p className="text-slate-700 dark:text-slate-200">
        {journalId ? "Capture a few thoughts…" : "Create or select a journal to begin."}
      </p>
      <textarea
        className="input"
        rows={10}
        placeholder="Write freely…"
        value={text}
        onChange={(e) => setText(e.target.value)}
        disabled={!journalId}
      />
      <div className="flex justify-end gap-2">
        <button className="btn-primary disabled:opacity-50" onClick={onSave} disabled={!canSave}>Save</button>
      </div>
    </motion.div>
  );
}
