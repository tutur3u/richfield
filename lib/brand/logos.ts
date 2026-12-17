/**
 * Every Richfield logo the site shows, in one place.
 *
 * The files in public/brand are the unmodified master files: never redraw,
 * recolour, crop or retype them. To swap a logo, replace the file and update
 * its size here. Icons and the share image are generated from the same files by
 * scripts/build-brand-assets.mjs.
 */
export const BRAND_LOGOS = {
  /** Main logo for white and light surfaces. */
  richfieldGold: {
    alt: "Richfield Group",
    height: 204,
    src: "/brand/Richfield_Horizontal_FullColour.svg",
    width: 782,
  },
  /** Main logo for brand blue, brand gold and dark photographs. */
  richfieldWhite: {
    alt: "Richfield Group",
    height: 204,
    src: "/brand/Richfield_Horizontal_White.svg",
    width: 782,
  },
  /** Stacked logo, for use beside other compact marks. */
  richfieldStackedGold: {
    alt: "Richfield Group",
    height: 1244,
    src: "/brand/Richfield_Logo_Gold.svg",
    width: 1834,
  },
  foods: {
    alt: "Richfield Foods",
    height: 224,
    src: "/brand/Richfield_Foods_Horizontal_FullColour.svg",
    width: 792,
  },
  worldwide: {
    alt: "Richfield Worldwide",
    height: 224,
    src: "/brand/Richfield_Worldwide_Horizontal_FullColour.svg",
    width: 792,
  },
} as const;

export type BrandLogoName = keyof typeof BRAND_LOGOS;

/** Raster versions for email clients and search engines, which skip SVG. */
export const BRAND_LOGO_PNG = {
  gold: { height: 209, src: "/brand/Richfield_Horizontal_FullColour_800px.png", width: 800 },
  white: { height: 209, src: "/brand/Richfield_Horizontal_White_800px.png", width: 800 },
} as const;
