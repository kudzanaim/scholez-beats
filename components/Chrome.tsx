"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, Youtube, Instagram } from "lucide-react";
import { site } from "@/lib/site";
const nav = [["#music","Production"],["#scoring","Scoring"],["#about","About"],["#contact","Contact"]];
export function Socials() {
  return <div className="flex gap-2">{([[site.youtube, "YouTube", Youtube], [site.instagram, "Instagram", Instagram]] as const).map(([href, label, Icon]) =>
    <a key={label} href={href} aria-label={label} target="_blank" rel="noreferrer" className="p-3 hover:text-steel"><Icon size={20} /></a>)}</div>;
}
export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-20 bg-ink/90 backdrop-blur">
      <div className="wrap flex flex-wrap items-center justify-between py-3">
        <Link href="#top" className="rounded-xl px-4 py-1.5 font-display text-2xl">{site.name}</Link>
        <button className="p-2 md:hidden" aria-expanded={open} aria-controls="nav" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        <nav id="nav" aria-label="Main" className={`${open ? "flex" : "hidden"} w-full flex-col py-4 md:flex md:w-auto md:flex-row md:gap-8 md:py-0`}>
          {nav.map(([href, label]) => <Link key={href} href={href} onClick={() => setOpen(false)} className="py-2 text-ash hover:text-bone">{label}</Link>)}
        </nav>
      </div>
    </header>
  );
}
