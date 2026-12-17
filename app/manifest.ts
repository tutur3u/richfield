import type { MetadataRoute } from "next";
import { site } from "@/content/en/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    background_color: "#ffffff",
    description: site.description,
    display: "standalone",
    icons: [
      {
        src: "/brand/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/brand/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
    lang: "en",
    name: site.name,
    short_name: "Richfield",
    start_url: "/",
    theme_color: "#054372",
  };
}
