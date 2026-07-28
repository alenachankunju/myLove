import { useState } from "react";
import { motion } from "framer-motion";
import { bucketList } from "../content";
import NextButton from "../components/NextButton";

export default function FutureDreams({ onNext }: { onNext: () => void }) {
  const [checked, setChecked] = useState<boolean[]>(() => bucketList.map(() => false));

  const toggle = (i: number) =>
    setChecked((c) => c.map((v, idx) => (idx === i ? !v : v)));

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center px-6 py-24 text-center">
      <h2 className="font-script text-4xl sm:text-5xl glow-text text-rose-100 mb-2">
        Our Bucket List
      </h2>
      <p className="text-white/50 text-sm mb-10 max-w-xs">
        things I want to do with you, someday and always
      </p>

      <div className="w-full max-w-md flex flex-col gap-3 text-left">
        {bucketList.map((item, i) => (
          <motion.button
            key={item}
            onClick={() => toggle(i)}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            className="flex items-center gap-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur px-4 py-3 hover:bg-white/10 transition-colors"
          >
            <span
              className={`flex-none w-6 h-6 rounded-md border-2 flex items-center justify-center transition-colors ${
                checked[i] ? "bg-[var(--rose)] border-[var(--rose)]" : "border-white/30"
              }`}
            >
              {checked[i] && <span className="text-xs text-[#2a0f1e]">✓</span>}
            </span>
            <span
              className={`font-hand text-lg sm:text-xl ${
                checked[i] ? "text-white/40 line-through" : "text-rose-50"
              }`}
            >
              {item}
            </span>
          </motion.button>
        ))}
      </div>

      <div className="mt-12">
        <NextButton onClick={onNext}>One last thing ✨</NextButton>
      </div>
    </div>
  );
}
