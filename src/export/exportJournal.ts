import JSZip from "jszip";
import { listEntries, type Entry } from "../data/db";

// helper: safe filename
function sanitize(name: string) {
  // eslint-disable-next-line no-control-regex
  return name.replace(/[<>:"/\\|?*\u0000-\u001F]/g, "").trim().slice(0, 80) || "entry";
}

// derive a simple title from first non-empty line
function titleOf(text: string) {
  const lines = (text ?? "").split(/\r?\n/).map(l => l.trim());
  return lines.find(l => l.length > 0) ?? "Untitled";
}

function tsStamp(ms: number) {
  const d = new Date(ms);
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}_${p(d.getHours())}-${p(d.getMinutes())}-${p(d.getSeconds())}`;
}

function toMarkdown(entry: Entry) {
  const id = entry.id;
  const createdAtISO = new Date(entry.createdAt).toISOString();
  const mood = entry.mood ?? "calm";
  return `---\nid: ${id}\ncreatedAt: ${createdAtISO}\nmood: ${mood}\n---\n\n${entry.text ?? ""}\n`;
}

export async function exportJournalToZip(journalId: string, journalName = "Journal") {
  // 1) fetch entries
  const entries = await listEntries(journalId);

  // 2) build zip
  const zip = new JSZip();
  const folderName = sanitize(journalName);
  const folder = zip.folder(folderName) || zip;

  entries.forEach((e) => {
    const base = sanitize(titleOf(e.text));
    const filename = `${tsStamp(e.createdAt)} - ${base}.md`;
    folder.file(filename, toMarkdown(e));
  });

  // 3) generate blob/buffer
  const blob = await zip.generateAsync({ type: "blob", compression: "DEFLATE" });

  // 4) Try Electron IPC first (optional), else browser download
  const defaultName = `${folderName}-${new Date().toISOString().slice(0,10)}.zip`;

  const anyWindow = window as any;
  if (anyWindow?.native?.saveBlobAsZip) {
    // custom IPC route (see section 4)
    await anyWindow.native.saveBlobAsZip(blob, defaultName);
    return;
  }

  // Fallback: trigger download in renderer
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = defaultName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
