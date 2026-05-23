'use client';

import { useRef, useState } from 'react';

export default function VideoPlayer({ src, poster }: { src: string; poster?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(true);

  const toggleSound = () => {
    if (!ref.current) return;
    ref.current.muted = !muted;
    setMuted(!muted);
  };

  const togglePlay = () => {
    if (!ref.current) return;
    if (playing) ref.current.pause();
    else ref.current.play();
    setPlaying(!playing);
  };

  return (
    <div className="relative mx-auto w-full max-w-[420px] aspect-[9/16] rounded-[36px] overflow-hidden bg-black shadow-[0_30px_80px_-20px_rgba(80,40,160,0.35)] ring-1 ring-black/5">
      <video
        ref={ref}
        src={src}
        poster={poster}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        className="absolute inset-0 w-full h-full object-cover"
        onClick={togglePlay}
      />
      <button
        onClick={toggleSound}
        className="absolute bottom-4 right-4 px-3 py-1.5 rounded-full bg-white/90 text-ink text-sm font-semibold backdrop-blur shadow"
        aria-label={muted ? 'Unmute' : 'Mute'}
      >
        {muted ? 'Tap for sound' : 'Sound on'}
      </button>
    </div>
  );
}
