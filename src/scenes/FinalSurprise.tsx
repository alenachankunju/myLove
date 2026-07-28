import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { finalHeadline, finalMessage } from "../content";

export default function FinalSurprise({ onReplay }: { onReplay: () => void }) {
  const [pressed, setPressed] = useState(false);
  const words = finalHeadline.split(" ");
  const totalLetters = finalHeadline.replace(/ /g, "").length;

  const press = () => {
    setPressed(true);
    if (navigator.vibrate) navigator.vibrate([80, 40, 80, 40, 200]);

    const duration = 3000;
    const end = Date.now() + duration;
    const colors = ["#ff8fab", "#ffd166", "#b185db", "#ff4d6d", "#ffffff"];
    (function frame() {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 65,
        origin: { x: 0, y: 0.6 },
        colors,
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 65,
        origin: { x: 1, y: 0.6 },
        colors,
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
    confetti({ particleCount: 150, spread: 100, origin: { y: 0.5 }, colors });
  };

  let letterCounter = 0;

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center px-6 py-24 text-center bg-black">
      <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 max-w-2xl mb-10">
        {words.map((word, wi) => (
          <div key={wi} className="flex">
            {word.split("").map((ch, ci) => {
              const i = letterCounter++;
              return (
                <motion.span
                  key={ci}
                  initial={{
                    opacity: 0,
                    x: (Math.random() - 0.5) * 300,
                    y: (Math.random() - 0.5) * 300,
                    scale: 0.2,
                  }}
                  animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                  transition={{ delay: 0.4 + i * 0.05, duration: 1, ease: "easeOut" }}
                  className="font-script text-4xl sm:text-6xl glow-text text-rose-100"
                >
                  {ch}
                </motion.span>
              );
            })}
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {!pressed ? (
          <motion.button
            key="press"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 + totalLetters * 0.05 + 0.6 }}
            onClick={press}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.92 }}
            className="rounded-full px-10 py-4 font-semibold text-[#2a0f1e] shadow-[0_0_40px_rgba(255,143,171,0.5)]"
            style={{ background: "linear-gradient(120deg, var(--rose), var(--gold))" }}
          >
            Press once 💫
          </motion.button>
        ) : (
          <motion.div
            key="message"
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1 }}
            className="max-w-lg rounded-3xl bg-white/5 border border-white/10 backdrop-blur px-6 py-8"
          >
            <p className="font-hand text-2xl sm:text-3xl leading-relaxed text-rose-50 mb-6">
              {finalMessage}
            </p>
            <button
              onClick={onReplay}
              className="text-white/40 hover:text-white/70 text-sm underline underline-offset-4"
            >
              relive our little universe again
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
