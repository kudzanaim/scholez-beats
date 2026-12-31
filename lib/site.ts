export const site = {
  name: "Scholez Beats",
  // Set NEXT_PUBLIC_SITE_URL to the real domain. On Vercel the production address is used until then.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  title: "Scholez Beats | Music Producer & Composer in Harare",
  description: "Scholez Beats is a Harare, Zimbabwe music producer making Afro swing and R&B, and composing for film and TV. Hear his work and get in touch.",
  email: "blessedmurefu@gmail.com",
  phone: "+263 77 153 0547",
  youtube: "https://www.youtube.com/@iamscholez",
  instagram: "https://www.instagram.com/iamscholez/",
};
export const categories = ["Instrumental production","Original music","Recording projects","Artist collaborations","Music arrangements"] as const;
export type Project = {
  title: string; artist?: string; discipline: "music" | "scoring"; category: string; description: string;
  image?: string;     // e.g. "/images/session.jpg"
  audio?: string;     // e.g. "/audio/cue.mp3"
  youtubeId?: string; // the part after watch?v=
  link?: string;
};
export const projects: Project[] = [
  { title: "Hatizvitye", artist: "Trevor Dongo", discipline: "music", category: "Artist collaborations", description: "Produced by Scholez Beats. Written by Trevor Dongo.", youtubeId: "wbUt9yuamS4" },
  { title: "Make Out", artist: "Trevor Dongo", discipline: "music", category: "Artist collaborations", description: "Produced by Scholez Beats.", youtubeId: "jPfSmkcfX8U" },
  { title: "Reason To Love", artist: "Trevor Dongo, Nokwazi Dlamini", discipline: "music", category: "Artist collaborations", description: "Produced by Scholez Beats and Nyasha Timbe.", youtubeId: "ioHAftl0mPE" },
  { title: "Kwatabva", artist: "Trevor Dongo", discipline: "music", category: "Artist collaborations", description: "Produced by Nyasha Timbe and Scholez Beats.", youtubeId: "kFzhvH7JL88" },
  { title: "Peace Of Mind", artist: "Trevor Dongo", discipline: "music", category: "Artist collaborations", description: "Produced by Nyasha Timbe and Scholez Beats.", youtubeId: "ktxgvwUCqaQ" },
  { title: "Wandakada (Orchestral)", artist: "Scholez Beats", discipline: "music", category: "Music arrangements", description: "Orchestral cover of the Jah Prayzah song. Produced by Scholez Beats, with piano by Tanaka Garaba (Teg).", youtubeId: "JCvIe6qIs1o" },
];
const px = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1920`;
// Free Pexels stock photos. A JPG of the same name in public/images replaces each one.
export const stock = { hero: px(5650548), music: px(7586140), scoring: px(1668899) };
export const soundcloud = {
  playlist: "https://soundcloud.com/seattleopera",
  placeholder: true,
};
// SCORING: stand-ins until his film channel is ready. Replace the link and videos, then set placeholder to false.
export const scoring = {
  placeholder: true,
  channel: "https://www.youtube.com/results?search_query=luciano+pavarotti",
  videos: [
    ["8uqPnY5hQDs", "Nessun dorma"], ["OaFp-meagWs", "La donna è mobile (film)"],
    ["lRlH-qT0GZE", "La donna è mobile (1975)"], ["L9c3sFkdX80", "La donna è mobile (1973)"],
    ["pwoYRWmzYNs", "Turandot: Nessun dorma"], ["WzCBaZ0uXZo", "Rigoletto"],
  ].map(([youtubeId, title]) => ({ youtubeId, title, artist: "Luciano Pavarotti" })),
};
