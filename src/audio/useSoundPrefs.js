import { useCallback, useEffect, useState } from "react";
import soundManager from "./SoundManager.js";

export const useSoundPrefs = () => {
  const [prefs, setPrefs] = useState(() => soundManager.getPrefs());

  useEffect(() => {
    setPrefs(soundManager.getPrefs());
    return soundManager.subscribe((next) => {
      setPrefs(next);
    });
  }, []);

  const updateSoundPrefs = useCallback((partial) => {
    return soundManager.updatePrefs(partial);
  }, []);

  const resetSoundPrefs = useCallback(() => {
    return soundManager.resetPrefs();
  }, []);

  return { prefs, updateSoundPrefs, resetSoundPrefs };
};
