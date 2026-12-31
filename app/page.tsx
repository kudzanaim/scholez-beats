import { Frame } from "@/components/Frame";
import { Tiles } from "@/components/Tiles";
import { Contact } from "@/components/Contact";
import { Socials } from "@/components/Chrome";
import { projects, site, scoring } from "@/lib/site";
const facts = [
  ["Location", "Harare, Zimbabwe"],
  ["Instruments", "Keyboard and piano, guitar"],
  ["Software", "FL Studio, Logic"],
  ["Sound", "Afro swing and R&B"],
  ["Musical background", "My music starts at the keys and the guitar. Playing shapes how I build a song, from the first chord to the final arrangement."],
  ["Production experience", "I produce and arrange in FL Studio and Logic, with credits on songs by Trevor Dongo."],
  ["Creative philosophy", "The song comes first. Every sound should serve the feeling, whether it is made for a dance floor, a quiet night or a scene on screen."],
  ["Future ambitions", "I want to grow into a leading producer across Africa and to score major films."],
];
export default function Home() {
  const songs = projects.filter(p => p.discipline === "music");
  return (<div id="top">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": [
      { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: site.name },
      { "@type": "Person", "@id": `${site.url}/#person`, name: site.name, url: site.url, image: `${site.url}/images/hero-1.jpg`, description: site.description, jobTitle: ["Music Producer", "Composer"], email: `mailto:${site.email}`, homeLocation: { "@type": "Place", name: "Harare, Zimbabwe" }, knowsAbout: ["Music production", "Afro swing", "R&B", "Film scoring"], sameAs: [site.youtube, site.instagram] },
      ...songs.map(s => ({ "@type": "MusicRecording", name: s.title, url: `https://www.youtube.com/watch?v=${s.youtubeId}`, byArtist: { "@type": "MusicGroup", name: s.artist }, producer: { "@id": `${site.url}/#person` } })),
    ] }).replace(/</g, "\\u003c") }} />
    <section className="wrap rise flex flex-col items-center gap-10 py-10 text-center md:py-14 lg:flex-row lg:justify-between lg:py-20 lg:text-left">
      <div className="max-w-xl">
        <h1 className="font-display text-4xl leading-tight md:text-5xl">Music Producer &amp; Composer</h1>
        <p className="my-6 text-lg text-ash">I’m Scholez Beats, a producer from Harare making Afro swing and R&amp;B. My credits include songs with Trevor Dongo and an orchestral version of Jah Prayzah’s Wandakada. I’m also building my work as a composer for film, television and games.</p>
        <div className="flex justify-center gap-8 lg:justify-start"><a href="#music" className="link">Explore work</a><a href="#contact" className="link">Get in touch</a></div>
        <div className="mt-6 flex justify-center lg:-ml-3 lg:justify-start"><Socials /></div>
      </div>
      <div className="grid w-full max-w-lg grid-cols-2 gap-4 pb-10">
        <Frame name="hero-1" alt="Scholez Beats leaning against a wall in a leather jacket" sizes="(min-width: 768px) 250px, 50vw" priority className="aspect-[3/4] rounded-2xl" />
        <Frame name="hero-2" alt="Side profile of Scholez Beats at night" sizes="(min-width: 768px) 250px, 50vw" priority className="aspect-[3/4] translate-y-10 rounded-2xl" />
      </div>
    </section>
    <section id="music" className="wrap border-t border-bone/20 py-16">
      <h2 className="h2 mb-3">Music production</h2>
      <p className="mb-10 text-ash">Instrumentals, recording, arrangements and collaborations.</p>
      <Tiles songs={songs} channel={site.youtube} />
    </section>
    <section id="scoring" className="bg-ink py-16"><div className="wrap">
      <h2 className="h2 mb-3">Film &amp; TV scoring</h2>
      <p className="mb-10 max-w-2xl text-lg text-ash">Every great story has a sound waiting to be found. From a keyboard in Harare to the big screen, I’m composing music that makes you feel the scene before a word is spoken. This is only the opening score.</p>
      <Tiles songs={scoring.videos} channel={scoring.channel} />
    </div></section>
    <section id="about" className="wrap py-16">
      <h2 className="h2 mb-8">About</h2>
      <div className="grid items-start gap-10 lg:grid-cols-[1fr_2fr]">
        <Frame name="studio" alt="Scholez Beats working at his studio desk beside a keyboard" sizes="(min-width: 1024px) 380px, 100vw" className="aspect-[4/3] w-full rounded-2xl [&_img]:object-[50%_35%] lg:aspect-[4/5] lg:[&_img]:object-center" />
        <dl className="grid gap-x-8 sm:grid-cols-2">{facts.map(([k, v]) => <div key={k} className="border-t border-bone/20 py-4"><dt className="font-display text-xl">{k}</dt><dd className="mt-1 text-ash">{v}</dd></div>)}</dl>
      </div>
    </section>
    <div id="contact" className="border-t border-bone/20"><Contact /></div>
  </div>);
}
