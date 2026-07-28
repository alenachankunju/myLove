import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { giftPasswordHint, giftPasswordHints, giftPhotos } from "../content";
import NextButton from "../components/NextButton";

const SWIPE_THRESHOLD = 60;

function PhotoCarousel() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [broken, setBroken] = useState<Record<number, boolean>>({});

  const validPhotos = giftPhotos.map((src, i) => ({ src, i })).filter(({ i }) => !broken[i]);

  const paginate = (dir: number) => {
    setDirection(dir);
    setIndex((i) => Math.max(0, Math.min(i + dir, giftPhotos.length - 1)));
  };

  if (validPhotos.length === 0) {
    return (
      <div className="w-full aspect-[3/4] rounded-2xl border border-white/10 bg-white/5 flex items-center justify-center px-6 text-center">
        <p className="text-white/40 text-sm">
          📷 add photos to <code className="text-white/60">public/media/</code> (see{" "}
          <code className="text-white/60">giftPhotos</code> in <code className="text-white/60">content.ts</code>) to
          see them here.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full select-none">
      <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden border border-white/10 bg-black/40">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.img
            key={index}
            src={giftPhotos[index]}
            alt=""
            draggable={false}
            onError={() => setBroken((b) => ({ ...b, [index]: true }))}
            custom={direction}
            initial={{ x: direction >= 0 ? 300 : -300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: direction >= 0 ? -300 : 300, opacity: 0 }}
            transition={{ duration: 0.3 }}
            drag={giftPhotos.length > 1 ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.7}
            onDragEnd={(_, info) => {
              if (info.offset.x < -SWIPE_THRESHOLD && index < giftPhotos.length - 1) paginate(1);
              else if (info.offset.x > SWIPE_THRESHOLD && index > 0) paginate(-1);
            }}
            className="absolute inset-0 w-full h-full object-cover cursor-grab active:cursor-grabbing"
          />
        </AnimatePresence>
      </div>

      {giftPhotos.length > 1 && (
        <div className="flex items-center justify-center gap-2 mt-4">
          {giftPhotos.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setDirection(i > index ? 1 : -1);
                setIndex(i);
              }}
              aria-label={`Photo ${i + 1}`}
              className={`h-2 rounded-full transition-all ${
                i === index ? "w-6 bg-[var(--rose)]" : "w-2 bg-white/25"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function SecretGift({ onNext }: { onNext: () => void }) {
  const [value, setValue] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [shake, setShake] = useState(false);

  const tryUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = value.trim().toLowerCase();
    if (giftPasswordHints.some((h) => h.toLowerCase() === normalized)) {
      setUnlocked(true);
    } else {
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center px-6 py-24 text-center">
      <h2 className="font-script text-4xl sm:text-5xl glow-text text-rose-100 mb-3">
        A Secret Gift
      </h2>

      <AnimatePresence mode="wait">
        {!unlocked ? (
          <motion.div
            key="locked"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, x: shake ? [0, -12, 12, -8, 8, 0] : 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: shake ? 0.5 : 0.6 }}
            className="w-full max-w-sm rounded-3xl bg-white/5 border border-white/10 backdrop-blur px-6 py-10"
          >
            <div className="text-6xl mb-4">🎁</div>
            <p className="text-white/50 text-sm mb-1">Password hint:</p>
            <p className="font-hand text-2xl text-rose-100 mb-6">"{giftPasswordHint}"</p>
            <form onSubmit={tryUnlock} className="flex flex-col gap-3">
              <input
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="type the date..."
                className="rounded-full bg-white/10 border border-white/15 px-5 py-3 text-center text-rose-50 placeholder:text-white/30 focus:outline-none focus:border-[var(--rose)]"
              />
              <button
                type="submit"
                className="rounded-full px-6 py-3 font-semibold text-sm text-[#2a0f1e]"
                style={{ background: "linear-gradient(120deg, var(--gold), var(--rose))" }}
              >
                Unlock 🔓
              </button>
            </form>
          </motion.div>
        ) : (
          <motion.div
            key="unlocked"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="w-full max-w-sm flex flex-col items-center gap-6"
          >
            <p className="font-hand text-2xl text-rose-100">You found it 🌸</p>
            <p className="text-white/40 text-xs -mt-4">swipe left or right</p>
            <PhotoCarousel />
            <NextButton onClick={onNext}>Continue 🌙</NextButton>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
