import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { BrandLogo } from "@/app/_components/brand/brand-logo";
import { ItalicText } from "@/app/_components/primitives/italic-text";
import { getContent } from "@/content";
import type { Locale } from "@/lib/locale";

type FooterLink = { label: string; href: string };

// ---------------------------------------------------------------------------
// SiteFooter — the global close that ends every route. Two stacked brand bands:
//
//   1. The Richfield promise, set large on brand gold (#promise).
//   2. A minimal footer (#colophon) — wordmark, a few links, the essentials.
//
// Rendered once in the root layout so it always sits below the page content,
// no matter which route. The promise always reads first; the footer grounds it.
// ---------------------------------------------------------------------------

export function SiteFooter({ locale = "en" }: { locale?: Locale }) {
  const year = new Date().getFullYear();
  const footer = useTranslations("footer");
  const links = footer.raw("links") as FooterLink[];
  const { site } = getContent(locale);

  return (
    <>
      {/* The promise — large statement on brand gold, always before the footer. */}
      <section
        id="promise"
        className="v2-display w-full bg-gold text-white"
      >
        <div className="mx-auto flex w-full max-w-[1500px] flex-col items-center px-6 py-[clamp(48px,6vw,88px)] text-center sm:px-10 lg:px-12">
          <p className="font-display max-w-[38ch] text-[clamp(1.35rem,2.2vw,1.9rem)] leading-[1.3] text-balance">
            <ItalicText text={footer("promise")} emClassName="not-italic" />
          </p>
          {/* Text on gold is always white, large and bold (brand contrast rule). */}
          <p className="mt-[var(--v2-flow)] text-[1.2rem] font-bold uppercase leading-[1.4] tracking-[0.08em]">
            {footer("promiseEyebrow")}
          </p>
        </div>
      </section>

      {/* Minimal footer. */}
      <footer id="colophon" className="v2-display w-full bg-brand-blue text-cream">
        <div className="mx-auto flex w-full max-w-[1500px] flex-col gap-[var(--v2-flow)] px-6 py-[var(--v2-section)] sm:px-10 lg:px-12">
          <div className="flex flex-col gap-[var(--v2-flow)] sm:flex-row sm:items-start sm:justify-between">
            {/* Logo + tagline */}
            <div className="flex flex-col gap-3">
              <Link href="/" aria-label={footer("homeAria")} className="w-fit">
                <BrandLogo
                  name="richfieldWhite"
                  className="h-[clamp(44px,3.8vw,54px)] w-auto"
                />
              </Link>
              <span className="v2-mono v2-size-folio opacity-80">
                {site.tagline}
              </span>
            </div>

            {/* Links + essentials */}
            <div className="flex flex-col gap-[var(--v2-rhythm)] sm:items-end">
              <nav className="flex flex-wrap gap-x-6 gap-y-2 sm:justify-end">
                {links.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="v2-mono v2-size-folio opacity-90 transition-opacity hover:opacity-100"
                  >
                    {l.label}
                  </Link>
                ))}
              </nav>
              <div className="flex flex-col gap-1 v2-size-folio sm:items-end">
                <a href={`tel:${site.phones.hotlineTel}`} className="opacity-90 hover:opacity-100">
                  {site.phones.hotline}
                </a>
                <a href={`mailto:${site.email}`} className="opacity-90 hover:opacity-100">
                  {site.email}
                </a>
                <a
                  href={site.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="opacity-90 hover:opacity-100"
                >
                  Facebook ↗
                </a>
              </div>
            </div>
          </div>

          {/* Baseline */}
          <div className="flex flex-col gap-2 border-t border-cream/15 pt-[var(--v2-rhythm)] v2-mono v2-size-folio opacity-80 sm:flex-row sm:items-center sm:justify-between">
            <span>
              © {year} {site.legalName}
            </span>
            <span>{site.countries.join(" · ")}</span>
          </div>
        </div>
      </footer>
    </>
  );
}
