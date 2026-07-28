import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { letter } from "../content";
import NextButton from "../components/NextButton";

const CHAR_MS = 22;

export default function Letter({ onNext }: { onNext: () => void }) {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);
  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number | null>(null);

  useEffect(() => {
    const tick = (ts: number) => {
      if (startRef.current === null) startRef.current = ts;
      const elapsed = ts - startRef.current;
      const chars = Math.min(letter.length, Math.floor(elapsed / CHAR_MS));
      setCount(chars);
      if (chars < letter.length) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setDone(true);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const skip = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    setCount(letter.length);
    setDone(true);
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center px-6 py-24">
      <div className="w-full max-w-2xl rounded-3xl bg-gradient-to-br from-[#20112f]/80 to-[#150a22]/80 border border-white/10 backdrop-blur-md shadow-2xl p-6 sm:p-10">
        <p className="whitespace-pre-wrap font-hand text-xl sm:text-2xl leading-relaxed text-rose-50">
          {letter.slice(0, count)}
          {!done && <span className="animate-pulse">|</span>}
        </p>
      </div>

      <div className="mt-10 flex flex-col items-center gap-4">
        {!done ? (
          <button
            onClick={skip}
            className="text-white/40 hover:text-white/70 text-sm underline underline-offset-4"
          >
            skip to the end
          </button>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <NextButton onClick={onNext}>Scroll down 💌</NextButton>
          </motion.div>
        )}
      </div>
    </div>
  );
}
