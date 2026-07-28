import { useMemo } from "react";

export default function Rain({ active }: { active: boolean }) {
  const drops = useMemo(
    () =>
      Array.from({ length: 90 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 3,
        duration: 0.5 + Math.random() * 0.6,
        height: 14 + Math.random() * 18,
        opacity: 0.15 + Math.random() * 0.25,
      })),
    []
  );

  if (!active) return null;

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 35 }}>
      {drops.map((d) => (
        <span
          key={d.id}
          className="absolute top-0 w-px bg-gradient-to-b from-white/0 via-white/60 to-white/0"
          style={{
            left: `${d.left}%`,
            height: d.height,
            opacity: d.opacity,
            animation: `rainFall ${d.duration}s linear ${d.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
