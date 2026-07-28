import { motion } from "framer-motion";
import { landing } from "../content";
import NextButton from "../components/NextButton";

export default function Landing({ onNext }: { onNext: () => void }) {
  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center px-6 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="text-5xl sm:text-6xl mb-6"
      >
        🌙
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 1 }}
        className="font-script text-4xl sm:text-6xl glow-text text-rose-100 mb-4"
      >
        {landing.greeting}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 1 }}
        className="max-w-md font-hand text-2xl sm:text-3xl text-rose-50/90 leading-relaxed mb-12"
      >
        {landing.subtitle}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.6, duration: 0.8 }}
      >
        <NextButton onClick={onNext}>
          {landing.buttonLabel} <span aria-hidden>💗</span>
        </NextButton>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4 }}
        className="absolute bottom-8 text-white/30 text-xs tracking-widest uppercase"
      >
        a small universe, built for you
      </motion.div>
    </div>
  );
}
