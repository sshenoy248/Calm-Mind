import { motion } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { pageVariants, pageTransition } from "./_motion";

export default function Meditation() {
  const [minutes, setMinutes] = useState(10);
  const [remaining, setRemaining] = useState(0);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (!running) return;
    const end = Date.now() + remaining * 1000;
    intervalRef.current = window.setInterval(() => {
      const secs = Math.max(0, Math.round((end - Date.now()) / 1000));
      setRemaining(secs);
      if (secs === 0) {
        setRunning(false);
        if (intervalRef.current) { clearInterval(intervalRef.current); }
        // gentle signal – you could play a sound here
      }
    }, 200);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [running]);

  const start = () => {
    setRemaining(Math.max(1, minutes * 60));
    setRunning(true);
  };

  const stop = () => {
    setRunning(false);
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  const mm = String(Math.floor(remaining / 60)).padStart(2, "0");
  const ss = String(remaining % 60).padStart(2, "0");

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
        Meditation
      </h1>

      <motion.div
        className="card space-y-6"
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05, duration: 0.25 }}
      >
        <p className="text-slate-700 dark:text-slate-200">
          Set a gentle timer and focus on your breath. Inhale, exhale—no rush.
        </p>

        <div className="flex items-center gap-3">
          <label className="text-sm text-slate-600 dark:text-slate-300">Minutes</label>
          <input
            type="number"
            min={1}
            value={minutes}
            onChange={(e) => setMinutes(parseInt(e.target.value || "0", 10))}
            className="input w-24"
          />

          {!running ? (
            <motion.button whileTap={{ scale: 0.98 }} className="btn-primary" onClick={start}>
              Start
            </motion.button>
          ) : (
            <motion.button whileTap={{ scale: 0.98 }} className="btn-primary" onClick={stop}>
              Stop
            </motion.button>
          )}
        </div>

        <div className="text-5xl md:text-6xl font-semibold text-slate-800 dark:text-white tracking-wider">
          {running || remaining > 0 ? `${mm}:${ss}` : `${String(minutes).padStart(2, "0")}:00`}
        </div>
      </motion.div>
    </motion.section>
  );
}
