import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import FloatingHearts from "../components/FloatingHearts";
import NextButton from "../components/NextButton";
import { heartsThreshold, heartsHiddenMessage } from "../content";

export default function HeartsScene({ onNext }: { onNext: () => void }) {
  const [clicks, setClicks] = useState(0);
  const revealed = clicks >= heartsThreshold;

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center px-6 py-24 text-center overflow-hidden">
      <FloatingHearts onSpawn={() => setClicks((c) => c + 1)} />

      <div className="relative z-50 pointer-events-none flex flex-col items-center">
        <h2 className="font-script text-4xl sm:text-5xl glow-text text-rose-100 mb-3">
          Fill The Sky With Hearts
        </h2>
        <p className="text-white/50 text-sm mb-8 max-w-xs">
          tap anywhere on the screen... keep going ❤️
        </p>

        <div className="text-3xl font-hand text-[var(--gold)] mb-6">{clicks}</div>

        <AnimatePresence>
          {revealed && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="pointer-events-auto max-w-sm rounded-3xl bg-white/5 border border-white/10 backdrop-blur px-6 py-5 mb-8"
            >
              <p className="font-hand text-xl sm:text-2xl text-rose-50 leading-relaxed">
                {heartsHiddenMessage}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {!revealed && (
          <p className="text-white/30 text-xs mb-8">
            {heartsThreshold - clicks} more taps to unlock a message...
          </p>
        )}

        <div className="pointer-events-auto">
          <NextButton onClick={onNext}>Continue 🎁</NextButton>
        </div>
      </div>
    </div>
  );
}
