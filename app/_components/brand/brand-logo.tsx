import Image from "next/image";
import { BRAND_LOGOS, type BrandLogoName } from "@/lib/brand/logos";

/**
 * The one way to place a Richfield logo. Size it by height only, at 32px or
 * more, and keep a quarter of the symbol's width clear around it.
 */
export function BrandLogo({
  name,
  className = "",
  priority = false,
}: {
  name: BrandLogoName;
  className?: string;
  priority?: boolean;
}) {
  const logo = BRAND_LOGOS[name];
  return (
    <Image
      src={logo.src}
      alt={logo.alt}
      width={logo.width}
      height={logo.height}
      // SVG masters are served as they are, never re-encoded.
      unoptimized
      priority={priority}
      className={className}
    />
  );
}
