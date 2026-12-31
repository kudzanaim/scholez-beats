import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Instrument_Sans } from "next/font/google";
import { Header, Socials } from "@/components/Chrome";
import { site } from "@/lib/site";
import "./globals.css";
const display = Bodoni_Moda({ subsets: ["latin"], variable: "--f-display" });
const sans = Instrument_Sans({ subsets: ["latin"], variable: "--f-sans" });
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name }],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: { type: "website", url: "/", siteName: site.name, title: site.title, description: site.description, locale: "en_ZW", images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Scholez Beats, music producer and composer" }] },
  twitter: { card: "summary_large_image", title: site.title, description: site.description, images: ["/og.jpg"] },
};
export const viewport: Viewport = { themeColor: "#08090a" };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}><body>
      <Header /><main>{children}</main>
      <footer className="bg-ink py-12"><div className="wrap flex flex-wrap items-end justify-between gap-6">
        <p className="font-display text-4xl md:text-6xl">{site.name}</p><Socials />
        <p className="w-full text-sm text-ash">Music producer and composer. Full pieces on YouTube, behind the scenes on Instagram.</p>
      </div></footer>
    </body></html>
  );
}
