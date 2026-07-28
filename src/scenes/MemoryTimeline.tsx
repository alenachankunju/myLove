import { motion } from "framer-motion";
import { memories } from "../content";
import NextButton from "../components/NextButton";

export default function MemoryTimeline({ onNext }: { onNext: () => void }) {
  return (
    <div className="relative min-h-screen w-full flex flex-col items-center px-6 py-24">
      <motion.h2
        initial={{ opacity: 0, y: -10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-script text-4xl sm:text-5xl glow-text text-rose-100 mb-2 text-center"
      >
        Our Little Timeline
      </motion.h2>
      <p className="text-white/50 text-sm mb-14 text-center">scroll slowly... 🌙</p>

      <div className="relative w-full max-w-xl">
        <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[var(--rose)]/60 via-[var(--violet)]/40 to-transparent sm:-translate-x-1/2" />

        <div className="flex flex-col gap-16">
          {memories.map((m, i) => (
            <motion.div
              key={m.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className={`relative pl-12 sm:pl-0 sm:w-1/2 ${
                i % 2 === 0 ? "sm:pr-10 sm:self-start sm:text-right" : "sm:pl-10 sm:self-end"
              }`}
            >
              <span
                className="absolute left-4 sm:left-auto top-1 -translate-x-1/2 sm:translate-x-0 w-3 h-3 rounded-full bg-[var(--gold)] shadow-[0_0_12px_var(--gold)]"
                style={i % 2 === 0 ? { right: -7 } : { left: -7 }}
              />
              <div className="rounded-2xl bg-white/5 border border-white/10 backdrop-blur px-5 py-4 shadow-lg">
                <div className="text-2xl mb-1">{m.emoji}</div>
                <h3 className="font-hand text-2xl text-rose-100 mb-0.5">{m.title}</h3>
                <div className="text-xs uppercase tracking-wider text-white/40 mb-2">{m.date}</div>
                {m.image && (
                  <img
                    src={m.image}
                    alt={m.title}
                    className="rounded-xl mb-2 w-full object-cover max-h-48"
                    onError={(e) => ((e.currentTarget.style.display = "none"))}
                  />
                )}
                <p className="text-rose-50/80 text-sm leading-relaxed">{m.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-20"
      >
        <NextButton onClick={onNext}>Keep going 🌸</NextButton>
      </motion.div>
    </div>
  );
}
