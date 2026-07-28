import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { missMeNotes } from "../content";

export default function MissMeNotes() {
  const [open, setOpen] = useState(false);
  const [noteIdx, setNoteIdx] = useState<number | null>(null);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur px-4 py-1.5 text-xs sm:text-sm text-rose-100/90 hover:bg-white/10 transition-colors"
      >
        <span aria-hidden>💬</span> Read when u miss me
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center p-6 bg-black/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              setOpen(false);
              setNoteIdx(null);
            }}
          >
            <motion.div
              className="relative w-full max-w-md rounded-3xl bg-gradient-to-br from-[#241335] to-[#160a24] border border-white/10 p-6 sm:p-8 shadow-2xl"
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              {noteIdx === null ? (
                <>
                  <h3 className="font-hand text-3xl text-center text-rose-100 mb-1">
                    Little notes, for whenever
                  </h3>
                  <p className="text-center text-white/50 text-sm mb-6">
                    Tap an envelope. Read one whenever you need it.
                  </p>
                  <div className="grid grid-cols-4 gap-3 max-h-72 overflow-y-auto pr-1">
                    {missMeNotes.map((_, i) => (
                      <motion.button
                        key={i}
                        whileHover={{ scale: 1.08, rotate: -2 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setNoteIdx(i)}
                        className="aspect-square rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-2xl hover:bg-white/10"
                      >
                        💌
                      </motion.button>
                    ))}
                  </div>
                </>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center"
                >
                  <div className="text-3xl mb-4">💌</div>
                  <p className="font-hand text-2xl sm:text-3xl leading-relaxed text-rose-50">
                    {missMeNotes[noteIdx]}
                  </p>
                  <button
                    onClick={() => setNoteIdx(null)}
                    className="mt-6 text-sm text-white/50 hover:text-white/80 underline underline-offset-4"
                  >
                    back to envelopes
                  </button>
                </motion.div>
              )}

              <button
                onClick={() => {
                  setOpen(false);
                  setNoteIdx(null);
                }}
                className="absolute top-3 right-4 text-white/40 hover:text-white/80 text-xl"
                aria-label="Close"
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
