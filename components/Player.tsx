"use client";
import { useRef, useState } from "react";
import { Play, Pause } from "lucide-react";
export function Player({ src, title }: { src?: string; title: string }) {
  const ref = useRef<HTMLAudioElement>(null);
  const [on, setOn] = useState(false), [t, setT] = useState(0), [d, setD] = useState(0);
  const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  const toggle = () => {
    const a = ref.current; if (!a) return;
    if (!a.paused) return a.pause();
    document.querySelectorAll("audio").forEach(x => x.pause());
    a.play().catch(() => setOn(false));
  };
  if (!src) return <p className="border-t border-bone/20 py-4 text-sm text-ash">Audio to be added</p>;
  return (
    <div className="flex items-center gap-4 border-t border-bone/20 py-3">
      <audio ref={ref} src={src} preload="metadata" onPlay={() => setOn(true)} onPause={() => setOn(false)} onTimeUpdate={e => setT(e.currentTarget.currentTime)} onLoadedMetadata={e => setD(e.currentTarget.duration)} />
      <button onClick={toggle} aria-label={`${on ? "Pause" : "Play"} ${title}`} className="grid size-11 place-items-center rounded-full border border-bone/40 hover:border-steel">{on ? <Pause size={16} /> : <Play size={16} />}</button>
      <input type="range" min={0} max={d || 0} step={0.1} value={t} aria-label={`Seek ${title}`} className="h-px flex-1 accent-steel" onChange={e => { if (ref.current) ref.current.currentTime = +e.target.value; setT(+e.target.value); }} />
      <span className="text-sm tabular-nums text-ash">{clock(t)} / {clock(d)}</span>
    </div>
  );
}
