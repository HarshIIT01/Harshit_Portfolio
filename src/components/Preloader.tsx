import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PreloaderProps {
  onComplete?: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + Math.random() * 14 + 6;
        if (next >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setDone(true);
            onComplete?.();
          }, 220);
          return 100;
        }
        return next;
      });
    }, 45);

    return () => clearInterval(interval);
  }, [onComplete]);

  const rounded = Math.round(progress);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          id="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: 'easeOut' } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#05070b] px-4"
        >
          <div className="w-full max-w-sm rounded-2xl border border-slate-800/90 bg-[#080c14] p-6 shadow-2xl shadow-cyan-950/30">
            <div className="mb-5 flex items-center justify-between border-b border-slate-800/80 pb-3">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <span className="font-mono-code text-[11px] text-slate-500">
                harshit@portfolio:~
              </span>
            </div>

            <div className="font-display text-center text-3xl font-extrabold tracking-tight text-white">
              Harsh_IIT<span className="text-cyan-400">.</span>
            </div>
            <p className="font-mono-code mt-1.5 text-center text-xs text-slate-400">
              Initializing portfolio...
            </p>

            <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-400 transition-all duration-100"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="font-mono-code mt-2 flex items-center justify-between text-[11px] text-slate-400">
              <span>loading</span>
              <span className="text-cyan-300">{rounded}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
