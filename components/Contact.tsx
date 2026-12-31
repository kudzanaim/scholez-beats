import { Mail } from "lucide-react";
import { site } from "@/lib/site";
import { Socials } from "./Chrome";
const subject = encodeURIComponent(`Enquiry from your website: ${site.name}`);
export function Contact() {
  return (
    <section className="wrap flex flex-col items-center py-20 text-center">
      <h2 className="h2">Get in touch</h2>
      <p className="mt-4 max-w-md text-ash">For production, scoring and collaboration enquiries.</p>
      <a href={`mailto:${site.email}?subject=${subject}`} className="mt-8 inline-flex w-full max-w-xs items-center justify-center gap-3 rounded-full bg-bone px-8 py-4 text-lg font-medium text-ink transition-colors hover:bg-steel"><Mail size={20} aria-hidden />Contact me</a>
      <a href={`mailto:${site.email}?subject=${subject}`} className="mt-4 break-all py-2 underline underline-offset-4 hover:text-steel">{site.email}</a>
      <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="mt-1 py-2 underline underline-offset-4 hover:text-steel">{site.phone}</a>
      <div className="mt-4"><Socials /></div>
    </section>
  );
}
