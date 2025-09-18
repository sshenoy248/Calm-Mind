const req = indexedDB.open("journalDB", 2);

req.onupgradeneeded = () => {
  const db = req.result;

  if (!db.objectStoreNames.contains("journals")) {
    db.createObjectStore("journals", { keyPath: "id" });
  }
  if (!db.objectStoreNames.contains("entries")) {
    const s = db.createObjectStore("entries", { keyPath: "id" });
    s.createIndex("by_journalId", "journalId");
    s.createIndex("by_createdAt", "createdAt");
  }
};

function db() {
  return req.result;
}

/* ---------- Journals ---------- */

export type Journal = { id: string; name: string; color?: string; createdAt: number };

export function addJournal(j: Journal) {
  return new Promise<void>((resolve, reject) => {
    const tx = db().transaction("journals", "readwrite");
    tx.objectStore("journals").put(j);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export function updateJournal(j: Journal) {
  return addJournal(j);
}

export function deleteJournal(journalId: string) {
  return new Promise<void>((resolve, reject) => {
    const tx = db().transaction(["journals", "entries"], "readwrite");
    tx.objectStore("journals").delete(journalId);
    // cascade delete entries for that journal
    const idx = tx.objectStore("entries").index("by_journalId");
    const cursorReq = idx.openCursor(IDBKeyRange.only(journalId));
    cursorReq.onsuccess = () => {
      const c = cursorReq.result;
      if (c) { c.delete(); c.continue(); }
    };
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export function listJournals(): Promise<Journal[]> {
  return new Promise((resolve, reject) => {
    const tx = db().transaction("journals", "readonly");
    const store = tx.objectStore("journals");
    const reqAll = store.getAll();
    reqAll.onsuccess = () => {
      const list = (reqAll.result ?? []).sort((a, b) => a.createdAt - b.createdAt);
      resolve(list);
    };
    reqAll.onerror = () => reject(reqAll.error);
  });
}

/* ---------- Entries ---------- */

export type Entry = {
  id: string;
  journalId: string;
  text: string;      
  createdAt: number;
  mood?: "calm" | "happy" | "neutral" | "low";
};


export function addEntry(entry: Entry) {
  return new Promise<void>((resolve, reject) => {
    const tx = db().transaction("entries", "readwrite");
    tx.objectStore("entries").put(entry);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export function listEntries(journalId: string): Promise<Entry[]> {
  return new Promise((resolve, reject) => {
    const tx = db().transaction("entries", "readonly");
    const idx = tx.objectStore("entries").index("by_journalId");
    const reqAll = idx.getAll(journalId);
    reqAll.onsuccess = () => {
      const rows = (reqAll.result ?? []).sort((a, b) => b.createdAt - a.createdAt);
      resolve(rows);
    };
    reqAll.onerror = () => reject(reqAll.error);
  });
}

export function getEntry(id: string): Promise<Entry | undefined> {
  return new Promise((resolve, reject) => {
    const tx = db().transaction("entries", "readonly");
    const req = tx.objectStore("entries").get(id);
    req.onsuccess = () => resolve(req.result ?? undefined);
    req.onerror = () => reject(req.error);
  });
}

export function updateEntry(entry: Entry): Promise<void> {
  return new Promise((resolve, reject) => {
    const tx = db().transaction("entries", "readwrite");
    tx.objectStore("entries").put(entry);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export function deleteEntry(id: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const tx = db().transaction("entries", "readwrite");
    tx.objectStore("entries").delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

