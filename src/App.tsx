import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Starfield from "./components/Starfield";
import Rain from "./components/Rain";
import ControlDock from "./components/ControlDock";
import { useBackgroundMusic } from "./hooks/useBackgroundMusic";
import { songSrc, rainSoundSrc } from "./content";

import Landing from "./scenes/Landing";
import Letter from "./scenes/Letter";
import MemoryTimeline from "./scenes/MemoryTimeline";
import Reasons from "./scenes/Reasons";
import HeartsScene from "./scenes/HeartsScene";
import SecretGift from "./scenes/SecretGift";
import FutureDreams from "./scenes/FutureDreams";
import FinalSurprise from "./scenes/FinalSurprise";

const SCENE_COUNT = 8;

function App() {
  const [scene, setScene] = useState(0);
  const [rainOn, setRainOn] = useState(false);
  const music = useBackgroundMusic(songSrc);
  const rainSound = useBackgroundMusic(rainSoundSrc, { volume: 0.4 });

  const next = () => setScene((s) => Math.min(s + 1, SCENE_COUNT - 1));
  const replay = () => setScene(0);

  const toggleRain = () => {
    setRainOn((r) => {
      const next = !r;
      if (next) rainSound.play();
      else rainSound.pause();
      return next;
    });
  };

  const showDock = scene > 0 && scene < SCENE_COUNT - 1;

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [scene]);

  const renderScene = () => {
    switch (scene) {
      case 0:
        return <Landing onNext={next} />;
      case 1:
        return <Letter onNext={next} />;
      case 2:
        return <MemoryTimeline onNext={next} />;
      case 3:
        return <Reasons onNext={next} />;
      case 4:
        return <HeartsScene onNext={next} />;
      case 5:
        return <SecretGift onNext={next} />;
      case 6:
        return <FutureDreams onNext={next} />;
      case 7:
      default:
        return <FinalSurprise onReplay={replay} />;
    }
  };

  return (
    <div className="grain relative min-h-screen w-full overflow-x-hidden">
      <Starfield density={scene === SCENE_COUNT - 1 ? 1.6 : 1} />
      <Rain active={rainOn} />

      <div className="relative" style={{ zIndex: 10, paddingBottom: showDock ? 96 : 0 }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={scene}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            {renderScene()}
          </motion.div>
        </AnimatePresence>
      </div>

      {showDock && (
        <ControlDock
          musicPlaying={music.playing}
          musicReady={music.ready}
          onToggleMusic={music.toggle}
          rainOn={rainOn}
          onToggleRain={toggleRain}
        />
      )}
    </div>
  );
}

export default App;
