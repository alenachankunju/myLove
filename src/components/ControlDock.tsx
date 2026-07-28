import MissMeNotes from "./MissMeNotes";
import { songLabel } from "../content";

export default function ControlDock({
  musicPlaying,
  musicReady,
  onToggleMusic,
  rainOn,
  onToggleRain,
}: {
  musicPlaying: boolean;
  musicReady: boolean;
  onToggleMusic: () => void;
  rainOn: boolean;
  onToggleRain: () => void;
}) {
  return (
    <div className="fixed inset-x-0 bottom-3 z-[65] pointer-events-none">
      <div className="mx-auto max-w-fit px-3 flex flex-wrap items-center justify-center gap-2 pointer-events-auto">
        <button
          onClick={onToggleMusic}
          disabled={!musicReady}
          className="inline-flex items-center gap-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur px-4 py-1.5 text-xs sm:text-sm text-rose-100/90 hover:bg-white/10 transition-colors disabled:opacity-40"
          title={songLabel}
        >
          <span aria-hidden>{musicPlaying ? "🔊" : "🔈"}</span>
          {musicPlaying ? `Playing ${songLabel.toLowerCase()}` : `Play ${songLabel.toLowerCase()}`}
        </button>
        <button
          onClick={onToggleRain}
          className="inline-flex items-center gap-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur px-4 py-1.5 text-xs sm:text-sm text-rose-100/90 hover:bg-white/10 transition-colors"
          title="Rain, if it's raining where she is"
        >
          <span aria-hidden>🌧️</span> {rainOn ? "Rain on" : "Rain"}
        </button>
        <MissMeNotes />
      </div>
    </div>
  );
}
