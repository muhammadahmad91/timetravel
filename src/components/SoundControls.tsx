"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useRef, useState } from "react";

export default function SoundControls() {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [muted, setMuted] = useState(true);

  const toggleAudio = () => {
    if (!audioRef.current) return;

    if (muted) {
      audioRef.current.volume = 0.4;
      audioRef.current.play();
    } else {
      audioRef.current.pause();
    }

    setMuted(!muted);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      <audio ref={audioRef} loop src="/sounds/ambient.mp3" />

      <button
        onClick={toggleAudio}
        className="rounded-full border border-cyan-400/30 bg-black/40 p-4 backdrop-blur-xl transition hover:scale-105"
      >
        {muted ? (
          <VolumeX className="text-cyan-400" />
        ) : (
          <Volume2 className="text-cyan-400" />
        )}
      </button>
    </div>
  );
}