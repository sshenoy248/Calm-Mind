import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { addJournal, deleteJournal, listJournals, type Journal, updateJournal } from "../data/db";

type Ctx = {
  journals: Journal[];
  selectedId: string | null;
  select: (id: string) => void;
  create: (name: string, color?: string) => Promise<void>;
  rename: (id: string, name: string) => Promise<void>;
  remove: (id: string) => Promise<void>;
};

const JournalsContext = createContext<Ctx | null>(null);
const STORAGE_KEY = "journal:selectedId";

export function JournalsProvider({ children }: { children: React.ReactNode }) {
  const [journals, setJournals] = useState<Journal[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const refresh = async () => {
    const list = await listJournals();
    setJournals(list);
    if (!list.find(j => j.id === selectedId)) {
      const fromStore = localStorage.getItem(STORAGE_KEY);
      const next = (fromStore && list.find(j => j.id === fromStore)?.id) || list[0]?.id || null;
      setSelectedId(next);
    }
  };

  useEffect(() => {
    const init = async () => {
      await new Promise<void>((res) => reqReady(res));
      const list = await listJournals();
      if (list.length === 0) {
        const j = { id: crypto.randomUUID(), name: "Personal", createdAt: Date.now() };
        await addJournal(j);
      }
      refresh();
    };
    init();
  }, []);

  const select = (id: string) => {
    setSelectedId(id);
    localStorage.setItem(STORAGE_KEY, id);
  };

  const create = async (name: string, color?: string) => {
    const j = { id: crypto.randomUUID(), name: name.trim() || "New Journal", color, createdAt: Date.now() };
    await addJournal(j);
    await refresh();
    select(j.id);
  };

  const rename = async (id: string, name: string) => {
    const j = journals.find(j => j.id === id);
    if (!j) return;
    await updateJournal({ ...j, name: name.trim() || j.name });
    await refresh();
  };

  const remove = async (id: string) => {
    await deleteJournal(id);
    await refresh();
  };

  const value = useMemo(() => ({ journals, selectedId, select, create, rename, remove }), [journals, selectedId]);
  return <JournalsContext.Provider value={value}>{children}</JournalsContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useJournals() {
  const ctx = useContext(JournalsContext);
  if (!ctx) throw new Error("useJournals must be used within <JournalsProvider>");
  return ctx;
}

/* Wait until IDB open request is ready in db.ts */
function reqReady(done: () => void) {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const t = setTimeout(done, 50);
}
