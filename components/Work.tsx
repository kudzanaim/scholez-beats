import { Player } from "./Player";
import type { Project } from "@/lib/site";
export function Work({ p }: { p: Project }) {
  return (
    <article className="flex flex-col gap-4">
      {p.youtubeId && <iframe className="aspect-video w-full" src={`https://www.youtube-nocookie.com/embed/${p.youtubeId}`} title={p.title} loading="lazy" allow="encrypted-media; picture-in-picture" allowFullScreen />}
      <div>
        <h3 className="font-display text-3xl">{p.title}</h3>
        <p className="mt-2 text-ash">{p.category}</p>
        <p className="my-4 max-w-prose">{p.description}</p>
        {!p.youtubeId && <Player src={p.audio} title={p.title} />}
        {p.link && <a className="link" href={p.link} target="_blank" rel="noreferrer">Open project</a>}
      </div>
    </article>
  );
}
