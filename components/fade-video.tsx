"use client";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

export function FadeVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const userPaused = useRef(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) userPaused.current = true;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !userPaused.current) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.35 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  function toggle() {
    const v = ref.current!;
    userPaused.current = !v.paused;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  }

  return (
    <div className="relative">
      <video ref={ref} src="/video/fade.mp4" poster="/img/fade-poster.jpg" muted loop playsInline preload="none"
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
        aria-label="Time-lapse of a barber cutting a fade at D’s Cutz" className="aspect-square w-full object-cover" />
      <button type="button" onClick={toggle} className="absolute bottom-0 right-0 grid size-12 place-items-center bg-obsidian/80 hover:bg-obsidian" aria-label={playing ? "Pause video" : "Play video"}>
        {playing ? <Pause size={18} /> : <Play size={18} />}
      </button>
    </div>
  );
}
