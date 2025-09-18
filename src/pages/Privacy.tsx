import { motion } from "framer-motion";
import { pageVariants, pageTransition } from "./_motion";

export default function Privacy() {
  return (
    <motion.section
      className="space-y-6"
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageVariants}
      transition={pageTransition}
    >
      <h1 className="text-2xl md:text-3xl font-semibold text-slate-800 dark:text-white">
        Privacy
      </h1>

      {/* What we do / don't do */}
      <div className="card space-y-4">
        <h2 className="text-lg font-semibold text-slate-800 dark:text-white">Our stance</h2>
        <ul className="list-disc pl-6 text-slate-700 dark:text-slate-200 space-y-1">
          <li><strong>No cloud by default.</strong> Your data stays on this device.</li>
          <li><strong>No trackers, no analytics.</strong> We don’t send your entries anywhere.</li>
          <li><strong>You’re in control.</strong> You can export, move, or delete your data at any time.</li>
        </ul>
      </div>

      {/* IndexedDB storage */}
      <div className="card space-y-4">
        <h2 className="text-lg font-semibold text-slate-800 dark:text-white">Where entries are stored (default)</h2>
        <p className="text-slate-700 dark:text-slate-200">
          By default, entries are kept in <strong>IndexedDB</strong>, a local database built into the app. It’s
          persistent across restarts and stored on disk inside the app’s user data folder. These records aren’t plain
          text files—other apps won’t casually discover them or index their contents.
        </p>
        <ul className="list-disc pl-6 text-slate-700 dark:text-slate-200 space-y-1">
          <li><strong>Local &amp; offline:</strong> Works without internet.</li>
          <li><strong>More private than loose files:</strong> Not directly visible to system search.</li>
          <li><strong>Portable via export:</strong> Use the app’s export to back up or move journals.</li>
        </ul>
      </div>

      {/* Optional file storage (transparent) */}
      <div className="card space-y-4">
        <h2 className="text-lg font-semibold text-slate-800 dark:text-white">Optional folder storage (transparent files)</h2>
        <p className="text-slate-700 dark:text-slate-200">
          If you enable folder-based saving, the app writes each entry as a <strong>Markdown (.md)</strong> file
          to a folder you choose (or a default “Journal” folder under the app’s user data).
          This makes your data easy to back up and edit with any text editor.
        </p>
        <ul className="list-disc pl-6 text-slate-700 dark:text-slate-200 space-y-1">
          <li><strong>Human-readable:</strong> Each entry is a .md file with a timestamped filename.</li>
          <li><strong>Transparent:</strong> System search/indexers or cloud backup tools may discover these files.</li>
          <li><strong>Your choice of location:</strong> Keep them in a private area or on an encrypted drive.</li>
        </ul>
        <p className="text-slate-700 dark:text-slate-200">
          Tip: For extra privacy, choose a folder that isn’t auto-synced to the cloud, or store it on an encrypted volume.
        </p>
      </div>

      {/* Security notes */}
      <div className="card space-y-4">
        <h2 className="text-lg font-semibold text-slate-800 dark:text-white">Security notes</h2>
        <ul className="list-disc pl-6 text-slate-700 dark:text-slate-200 space-y-1">
          <li><strong>App isolation:</strong> The UI runs in a sandboxed environment. File access (when enabled) goes through a secure bridge.</li>
          <li><strong>No remote access:</strong> We don’t expose system APIs directly to pages or content.</li>
          <li><strong>Encryption (optional):</strong> For sensitive journals, use full-disk encryption or store exports in an encrypted location.</li>
        </ul>
      </div>

      {/* Your controls */}
      <div className="card space-y-4">
        <h2 className="text-lg font-semibold text-slate-800 dark:text-white">Your controls</h2>
        <ul className="list-disc pl-6 text-slate-700 dark:text-slate-200 space-y-1">
          <li><strong>Multiple journals:</strong> Create, rename, or delete journals; switch anytime.</li>
          <li><strong>Export:</strong> Save a journal to Markdown files for backups or migration.</li>
          <li><strong>Delete data:</strong> You can clear entries for a journal, or remove all local data.</li>
        </ul>
        <p className="text-slate-700 dark:text-slate-200">
          Have questions about where your data lives? Check the journal settings to see whether you’re using IndexedDB
          (default) or a local folder, and change it whenever you like.
        </p>
      </div>
    </motion.section>
  );
}
