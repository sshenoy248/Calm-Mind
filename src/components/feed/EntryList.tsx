// src/components/feed/EntryList.tsx
import { useRef, useState } from "react";
import { useEntries } from "../../state/useEntries";
import EntryCard from "./EntryCard";
import EntryModal from "./EntryModal";
import type { Entry } from "../../data/db";

export default function EntryList({ journalId }: { journalId: string | null }) {
  const { entries, loading, get, update, remove } = useEntries(journalId);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<Entry | null>(null);

  const beltRef = useRef<HTMLDivElement>(null);
  const laneRef = useRef<HTMLDivElement>(null);

  if (!journalId) return <div className="text-slate-500 dark:text-slate-400">No journal selected.</div>;
  if (loading) return <div className="text-slate-500 dark:text-slate-400">Loading…</div>;
  if (entries.length === 0) return <div className="text-slate-500 dark:text-slate-400">This journal is empty. Write your first entry above.</div>;

  const openModal = async (e: Entry) => {
    const full = await get(e.id);
    setActive(full ?? e);
    setOpen(true);
  };

  function scrollByOne(direction: "left" | "right") {
    const lane = laneRef.current;
    if (!lane) return;
    // measure one "step" = orb width + lane gap
    const firstOrb = lane.querySelector<HTMLElement>(".orb");
    if (!firstOrb) return;
    const orbWidth = firstOrb.getBoundingClientRect().width;
    // lane gap is 1.25rem (~20px). Read computed gap for accuracy:
    const gapPx = parseFloat(getComputedStyle(lane).columnGap || getComputedStyle(lane).gap || "20");
    const step = Math.round(orbWidth + gapPx);
    const container = beltRef.current!;
    container.scrollBy({ left: direction === "right" ? step : -step, behavior: "smooth" });
  }

  return (
    <>
      <div className="relative">
        {/* Controls */}
        <div className="pointer-events-none absolute inset-y-0 left-0 right-0 z-10 flex items-center justify-between">
          <div className="pointer-events-auto pl-1">
            <button
              className="rounded-full bg-white/70 dark:bg-slate-800/70 shadow px-2 py-2 hover:bg-white dark:hover:bg-slate-800 transition"
              aria-label="Previous"
              onClick={() => scrollByOne("left")}
            >
              ‹
            </button>
          </div>
          <div className="pointer-events-auto pr-1">
            <button
              className="rounded-full bg-white/70 dark:bg-slate-800/70 shadow px-2 py-2 hover:bg-white dark:hover:bg-slate-800 transition"
              aria-label="Next"
              onClick={() => scrollByOne("right")}
            >
              ›
            </button>
          </div>
        </div>

        {/* Conveyor belt */}
        <div ref={beltRef} className="belt no-scrollbar">
          <div ref={laneRef} className="belt-lane">
            {entries.map((e, i) => (
              <EntryCard
                key={e.id}
                entry={e}
                index={i}
                onOpen={openModal}
              />
            ))}
          </div>
        </div>
      </div>

      <EntryModal
        open={open}
        entry={active}
        onClose={() => setOpen(false)}
        onSave={async (id, data) => update(id, data)}
        onDelete={async (id) => remove(id)}
      />
    </>
  );
}
