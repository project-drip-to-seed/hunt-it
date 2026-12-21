"use client";
import { useRef } from "react";

export default function PlayFrame() {
  const ref = useRef<HTMLIFrameElement>(null);
  return (
    <div className="play-wrap">
      <iframe
        ref={ref}
        src="/game/index.html"
        title="Hunt.it game"
        allow="autoplay; fullscreen"
        allowFullScreen
        className="play-frame"
      />
      <button className="play-fs" onClick={() => ref.current?.requestFullscreen?.()}>⛶ Fullscreen</button>
    </div>
  );
}
