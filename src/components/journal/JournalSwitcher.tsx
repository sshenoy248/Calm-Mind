import { useState } from "react";
import { useJournals } from "../../state/useJournals";

export default function JournalSwitcher() {
  const { journals, selectedId, select, create, rename, remove } = useJournals();
  const [creating, setCreating] = useState(false);

  return (
    <div className="mb-4 flex flex-wrap items-center gap-2">
      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {journals.map(j => (
          <button
            key={j.id}
            onClick={() => select(j.id)}
            className={`nav-link ${selectedId === j.id ? "nav-link--active" : "nav-link--idle"}`}
            title={j.name}
          >
            {j.name}
          </button>
        ))}
      </div>

      {/* Actions */}
      <div className="ml-auto flex items-center gap-2">
        {!creating ? (
          <button className="nav-link nav-link--idle" onClick={() => setCreating(true)}>＋ New</button>
        ) : (
          <NewJournalInline
            onCreate={async (name) => { await create(name); setCreating(false); }}
            onCancel={() => setCreating(false)}
          />
        )}

        {selectedId && (
          <>
            <button
              className="nav-link nav-link--idle"
              onClick={() => {
                const name = prompt("Rename journal to:", journals.find(j => j.id === selectedId)?.name ?? "");
                if (name != null) rename(selectedId, name);
              }}
            >
              Rename
            </button>
            <button
              className="nav-link nav-link--idle"
              onClick={() => {
                if (confirm("Delete this journal and all its entries?")) remove(selectedId);
              }}
            >
              Delete
            </button>
          </>
        )}
      </div>
    </div>
  );
}

function NewJournalInline({ onCreate, onCancel }: { onCreate: (name: string) => void; onCancel: () => void }) {
  const [name, setName] = useState("New Journal");
  return (
    <div className="flex items-center gap-2">
      <input className="input w-48" value={name} onChange={(e) => setName(e.target.value)} />
      <button className="btn-primary" onClick={() => onCreate(name)}>Create</button>
      <button className="nav-link nav-link--idle" onClick={onCancel}>Cancel</button>
    </div>
  );
}
