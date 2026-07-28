import { useCallback, useRef, useState } from "react";

type Heart = {
  id: number;
  x: number;
  y: number;
  hue: string;
  size: number;
  drift: number;
  duration: number;
};

const HUES = ["#ff8fab", "#ff4d6d", "#ffd166", "#b185db", "#ff9ecb"];

export default function FloatingHearts({
  onSpawn,
  className = "",
}: {
  onSpawn?: () => void;
  className?: string;
}) {
  const [hearts, setHearts] = useState<Heart[]>([]);
  const idRef = useRef(0);

  const spawn = useCallback(
    (clientX: number, clientY: number) => {
      const id = idRef.current++;
      const heart: Heart = {
        id,
        x: clientX,
        y: clientY,
        hue: HUES[Math.floor(Math.random() * HUES.length)],
        size: Math.random() * 18 + 14,
        drift: (Math.random() - 0.5) * 120,
        duration: Math.random() * 1.2 + 1.6,
      };
      setHearts((h) => [...h, heart]);
      onSpawn?.();
      window.setTimeout(() => {
        setHearts((h) => h.filter((x) => x.id !== id));
      }, heart.duration * 1000 + 100);
    },
    [onSpawn]
  );

  const handlePointer = (e: React.MouseEvent | React.TouchEvent) => {
    if ("touches" in e) {
      const t = e.touches[0];
      if (t) spawn(t.clientX, t.clientY);
    } else {
      spawn(e.clientX, e.clientY);
    }
  };

  return (
    <div
      className={`fixed inset-0 ${className}`}
      style={{ zIndex: 40 }}
      onClick={handlePointer}
      onTouchStart={handlePointer}
    >
      {hearts.map((h) => (
        <span
          key={h.id}
          className="absolute select-none"
          style={{
            left: h.x,
            top: h.y,
            fontSize: h.size,
            color: h.hue,
            transform: "translate(-50%, -50%)",
            animation: `floatUp ${h.duration}s ease-out forwards`,
            // @ts-expect-error custom property for drift
            "--drift": `${h.drift}px`,
          }}
        >
          ❤
        </span>
      ))}
    </div>
  );
}
