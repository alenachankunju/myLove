import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { reasons, reasonsHeading, reasonsSubtitle } from "../content";
import NextButton from "../components/NextButton";

export default function Reasons({ onNext }: { onNext: () => void }) {
  const [revealed, setRevealed] = useState(0); // how many reasons tapped through
  const [started, setStarted] = useState(false);

  const currentIndex = Math.min(revealed, reasons.length - 1);

  const tap = () => {
    setStarted(true);
    setRevealed((r) => Math.min(r + 1, reasons.length));
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center px-6 py-24 text-center">
      <h2 className="font-script text-4xl sm:text-5xl glow-text text-rose-100 mb-3">
        {reasonsHeading}
      </h2>
      <p className="text-white/50 text-sm mb-10">{reasonsSubtitle}</p>

      <button
        onClick={tap}
        className="group relative w-64 h-64 sm:w-80 sm:h-80 rounded-3xl bg-white/5 border border-white/10 backdrop-blur flex items-center justify-center p-6 sm:p-8 overflow-hidden"
      >
        <div
          className="absolute inset-0 opacity-20 group-active:opacity-30 transition-opacity"
          style={{ background: "radial-gradient(circle at 50% 30%, var(--rose), transparent 70%)" }}
        />
        <AnimatePresence mode="wait">
          {!started ? (
            <motion.div
              key="start"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center gap-3"
            >
              <span className="text-6xl">💗</span>
              <span className="font-hand text-2xl text-rose-100">Tap me</span>
            </motion.div>
          ) : (
            <motion.p
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.85, rotate: -2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.9, rotate: 2 }}
              transition={{ duration: 0.35 }}
              className="font-hand text-xl sm:text-2xl leading-snug text-rose-50 relative z-10"
            >
              <span className="block text-[var(--gold)] text-sm font-semibold mb-2">
                #{currentIndex + 1}
              </span>
              {reasons[currentIndex]}
            </motion.p>
          )}
        </AnimatePresence>
      </button>

      <div className="mt-6 w-64 sm:w-80 h-1.5 rounded-full bg-white/10 overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-[var(--rose)] to-[var(--gold)]"
          animate={{ width: `${(revealed / reasons.length) * 100}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>
      <p className="mt-2 text-white/40 text-xs">
        {revealed} / {reasons.length} reasons read
      </p>

      <div className="mt-10">
        <NextButton onClick={onNext}>Continue 🌸</NextButton>
      </div>
    </div>
  );
}
