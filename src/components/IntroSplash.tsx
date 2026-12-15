"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export function IntroSplash({
  onComplete,
}: {
  onComplete: () => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const delay = prefersReducedMotion ? 0 : 1150;
    const timer = window.setTimeout(() => {
      setVisible(false);
      onComplete();
    }, delay);

    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion, onComplete]);

  return (
    <AnimatePresence>
      {visible && !prefersReducedMotion ? (
        <motion.div
          key="intro-curtain"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#030712] px-4"
          aria-hidden="true"
        >
          {/* Ambient center glow */}
          <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-blue-600/20 blur-[100px]" />

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-400/40 bg-gradient-to-br from-blue-600/25 to-cyan-500/15 font-display text-2xl font-bold tracking-tight text-white shadow-[0_0_40px_rgba(59,130,246,0.35)]">
              SC
            </div>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.18 }}
              className="mt-4 font-mono text-xs tracking-[0.32em] text-cyan-300 uppercase"
            >
              Suhas C &bull; Portfolio
            </motion.p>

            {/* Kinetic progress line */}
            <div className="mt-5 h-0.5 w-44 overflow-hidden rounded-full bg-slate-800">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-500"
              />
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
