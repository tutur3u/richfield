import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();
const tuturuuuApiUrl = new URL(
  process.env.TUTURUUU_API_BASE_URL ??
    process.env.NEXT_PUBLIC_TUTURUUU_API_BASE_URL ??
    "https://tuturuuu.com/api/v1",
);
const tuturuuuRemoteBase = {
  hostname: tuturuuuApiUrl.hostname,
  port: tuturuuuApiUrl.port,
  protocol: tuturuuuApiUrl.protocol.slice(0, -1) as "http" | "https",
};
const tuturuuuApiPath = tuturuuuApiUrl.pathname.replace(/\/+$/, "");

const nextConfig: NextConfig = {
  experimental: {
    // TypeScript 7 exposes a CLI rather than the legacy compiler API.
    useTypeScriptCli: true,
  },
  // Pin the workspace root: a stray lockfile in the parent directory makes
  // Next infer the wrong root otherwise.
  turbopack: { root: __dirname },
  images: {
    // Allowlist a higher quality for large, detail-heavy photos (e.g. the
    // people mosaic full-bleed tiles); 75 stays the default everywhere else.
    qualities: [75, 90],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        pathname: "/vi/**",
      },
      {
        ...tuturuuuRemoteBase,
        pathname: `${tuturuuuApiPath}/**`,
      },
      {
        ...tuturuuuRemoteBase,
        pathname: "/storage/**",
      },
    ],
  },
  // The magazine owns /, with About living as sections within it; Brands has
  // its own page (/brands). 308-redirect the retired /v2/* URLs and old
  // top-level pages so existing links and bookmarks still resolve. (About has
  // no dedicated page, so /about resolves to the homepage root.)
  async redirects() {
    return [
      // Retired brand images that search and social caches may still request.
      {
        source: "/photos/logos/richfield.webp",
        destination: "/brand/Richfield_Horizontal_FullColour_800px.png",
        permanent: true,
      },
      {
        source: "/opengraph-image.jpg",
        destination: "/brand/share-image.png",
        permanent: true,
      },
      { source: "/v2", destination: "/", permanent: true },
      { source: "/v2/about", destination: "/", permanent: true },
      { source: "/v2/brands", destination: "/brands", permanent: true },
      { source: "/v2/products", destination: "/brands", permanent: true },
      { source: "/v2/what-we-do", destination: "/logistics", permanent: true },
      { source: "/v2/distribution", destination: "/distribution", permanent: true },
      { source: "/v2/logistics", destination: "/logistics", permanent: true },
      { source: "/v2/careers", destination: "/careers", permanent: true },
      { source: "/v2/contact", destination: "/contact", permanent: true },
      {
        source: "/insights/:path*",
        destination: "/news/:path*",
        permanent: true,
      },
      {
        source: "/vi/insights/:path*",
        destination: "/vi/news/:path*",
        permanent: true,
      },
      {
        source: "/en/insights/:path*",
        destination: "/news/:path*",
        permanent: true,
      },
      { source: "/about", destination: "/", permanent: true },
      { source: "/products", destination: "/brands", permanent: true },
      { source: "/what-we-do", destination: "/logistics", permanent: true },
      { source: "/portfolio", destination: "/brands", permanent: true },
    ];
  },
};

export default withNextIntl(nextConfig);
