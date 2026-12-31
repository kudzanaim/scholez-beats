import { soundcloud } from "@/lib/site";
export function SoundCloud() {
  const src = `https://w.soundcloud.com/player/?url=${encodeURIComponent(soundcloud.playlist)}&color=%238da4b5&show_comments=false&show_teaser=false&visual=false`;
  return (
    <figure>
      <iframe src={src} title="Scoring playlist on SoundCloud" className="h-[450px] w-full" loading="lazy" allow="autoplay; encrypted-media" />
      {soundcloud.placeholder && <figcaption className="mt-3 text-sm text-ash">Placeholder playlist: Italian opera from Seattle Opera. This is not Scholez Beats’ music.</figcaption>}
    </figure>
  );
}
