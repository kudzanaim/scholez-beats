import Image from "next/image";
import { existsSync } from "fs";
import { join } from "path";
export const hasPhoto = (name: string) => existsSync(join(process.cwd(), "public/images", `${name}.jpg`));
export function Frame({ name, src, alt = "", className = "", sizes = "100vw", priority }: { name: string; src?: string; alt?: string; className?: string; sizes?: string; priority?: boolean }) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const url = hasPhoto(name) ? `${basePath}/images/${name}.jpg` : src;
  if (!url) return null;
  return (
    <div className={`relative overflow-hidden bg-ink ${className}`}>
      <Image src={url} alt={alt} fill priority={priority} sizes={sizes} className="object-cover" />
    </div>
  );
}
