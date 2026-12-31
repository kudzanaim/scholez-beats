import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site.url, images: ["hero-1", "hero-2", "studio"].map(n => `${site.url}/images/${n}.jpg`) }];
}
