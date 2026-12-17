import { Analytics } from "@vercel/analytics/next";
import { Open_Sans } from "next/font/google";
import "@tuturuuu/editor/styles.css";
import "@/app/globals.css";
import { RouteAnnouncerPatch } from "@/app/_components/route-announcer-patch";
import { RichfieldToaster } from "@/components/RichfieldToaster";

// Shared <html>/<body> chrome for the two root layouts ([locale] for the
// public site, (system) for admin/login). Each root layout must own its own
// <html>/<body>, so the fonts and body furniture are factored here once.

// Open Sans is the brand typeface for the website: ExtraBold headings, Bold
// subheads, Regular body. The vietnamese subset carries the stacked diacritics.
const openSans = Open_Sans({
  subsets: ["latin", "latin-ext", "vietnamese"],
  variable: "--font-open-sans",
  display: "swap",
});

export const fontVariables = openSans.variable;

export function BodyChrome({
  children,
  footer,
}: {
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <body className="min-h-dvh bg-cream text-ink antialiased">
      {children}
      {footer}
      <Analytics />
      <RouteAnnouncerPatch />
      <RichfieldToaster />
    </body>
  );
}
