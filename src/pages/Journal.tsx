import { motion } from "framer-motion";
import { pageVariants, pageTransition } from "./_motion";
import JournalSwitcher from "../components/journal/JournalSwitcher";
import EntryEditor from "../components/composer/EntryEditor";
import EntryList from "../components/feed/EntryList";
import { useJournals } from "../state/useJournals";
import { exportJournalToZip } from "../export/exportJournal";

export default function Journal() {
  const { selectedId, journals } = useJournals();
  const current = journals.find(j => j.id === selectedId);

  return (
    <motion.section
      className="space-y-6"
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageVariants}
      transition={pageTransition}
    >
      <div className="flex items-center justify-between">
        <h1 className="text-2xl md:text-3xl font-semibold text-slate-800 dark:text-white">Journal</h1>
        <div className="flex items-center gap-2">
          <button
            className="nav-link nav-link--idle"
            onClick={() => {
              if (!selectedId) return;
              exportJournalToZip(selectedId, current?.name ?? "Journal");
            }}
            disabled={!selectedId}
            title="Export this journal to a ZIP of Markdown files"
          >
            ⬇︎ Export
          </button>
        </div>
      </div>

      <JournalSwitcher />
      <EntryEditor journalId={selectedId} />
      <div className="h-4 lg:h-20" />
      <EntryList journalId={selectedId} />
    </motion.section>
  );
}
