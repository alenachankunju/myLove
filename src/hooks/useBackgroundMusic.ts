import { useEffect, useRef, useState } from "react";
import { Howl } from "howler";

export function useBackgroundMusic(src: string, { volume = 0.35, loop = true } = {}) {
  const howlRef = useRef<Howl | null>(null);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const howl = new Howl({
      src: [src],
      volume,
      loop,
      html5: true,
      onload: () => setReady(true),
      onloaderror: () => setReady(false),
    });
    howlRef.current = howl;
    return () => {
      howl.unload();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src]);

  const play = () => {
    howlRef.current?.play();
    setPlaying(true);
  };

  const pause = () => {
    howlRef.current?.pause();
    setPlaying(false);
  };

  const toggle = () => (playing ? pause() : play());

  return { playing, ready, play, pause, toggle };
}
