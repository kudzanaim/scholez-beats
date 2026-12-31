"use client";
import { useEffect, useState } from "react";
import { Play, X } from "lucide-react";
type Song = { youtubeId?: string; title: string; artist?: string };
export function Tiles({ songs, channel }: { songs: Song[]; channel: string }) {
  const [now, setNow] = useState<Song>();
  // Keep only one mini player open across sections.
  useEffect(() => {
    const close = (e: Event) => { if (!songs.some(s => s.youtubeId === (e as CustomEvent).detail)) setNow(undefined); };
    window.addEventListener("tile-play", close);
    return () => window.removeEventListener("tile-play", close);
  }, [songs]);
  const play = (s: Song) => { window.dispatchEvent(new CustomEvent("tile-play", { detail: s.youtubeId })); setNow(s); };
  return (<>
    <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
      {songs.map(s => <li key={s.youtubeId}>
        <button onClick={() => play(s)} aria-label={`Play ${s.title}`} className="group w-full rounded-lg p-3 text-left hover:bg-bone/10 focus-visible:bg-bone/10">
          <span className="relative block aspect-square overflow-hidden rounded-md bg-ink">
            <img src={`https://i.ytimg.com/vi/${s.youtubeId}/mqdefault.jpg`} alt="" loading="lazy" className="size-full object-cover" />
            <span className="absolute bottom-2 right-2 grid size-10 place-items-center rounded-full bg-steel text-ink shadow-lg transition md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-visible:translate-y-0 md:group-focus-visible:opacity-100"><Play size={18} fill="currentColor" /></span>
          </span>
          <span className="mt-3 block truncate font-medium">{s.title}</span>
          <span className="block truncate text-sm text-ash">{s.artist}</span>
        </button>
      </li>)}
    </ul>
    <a href={channel} target="_blank" rel="noreferrer" className="link mt-8">Want to explore more</a>
    {now && <div className="fixed bottom-3 right-3 z-30 w-[min(22rem,calc(100vw-1.5rem))] rounded-lg border border-bone/20 bg-ink p-2 shadow-2xl">
      <div className="flex items-center justify-between gap-2 pb-2"><p className="truncate text-sm">{now.title}</p><button onClick={() => setNow(undefined)} aria-label="Close player" className="p-1"><X size={18} /></button></div>
      <iframe key={now.youtubeId} className="h-52 w-full" src={`https://www.youtube-nocookie.com/embed/${now.youtubeId}?autoplay=1`} title={now.title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
    </div>}
  </>);
}
