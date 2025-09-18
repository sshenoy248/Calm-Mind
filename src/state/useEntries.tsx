import { useEffect, useMemo, useState } from "react";
import {
  addEntry as dbAdd,
  listEntries as dbList,
  getEntry as dbGet,
  updateEntry as dbUpdate,
  deleteEntry as dbDelete,
  type Entry
} from "../data/db";

export function useEntries(journalId: string | null) {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!journalId) { setEntries([]); setLoading(false); return; }
    setLoading(true);
    dbList(journalId).then(setEntries).finally(() => setLoading(false));
  }, [journalId]);

  const addEntry = async (text: string, mood: Entry["mood"] = "calm") => {
    if (!journalId) return;
    const entry: Entry = { id: crypto.randomUUID(), journalId, text, createdAt: Date.now(), mood };
    await dbAdd(entry);
    setEntries(prev => [entry, ...prev]); // optimistic
  };

  const get = async (id: string) => dbGet(id);

  const update = async (id: string, partial: Partial<Pick<Entry, "text" | "mood">>) => {
    const current = await dbGet(id);
    if (!current) return;
    const next: Entry = { ...current, ...partial };
    await dbUpdate(next);
    setEntries(prev => prev.map(e => (e.id === id ? next : e)));
  };

  const remove = async (id: string) => {
    await dbDelete(id);
    setEntries(prev => prev.filter(e => e.id !== id));
  };

  return useMemo(
    () => ({ entries, addEntry, get, update, remove, loading }),
    [entries, loading]
  );
}
