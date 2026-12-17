import Image from "next/image";
import { Spread, Eyebrow } from "@/app/_components/magazine/primitives/spread";
import { CtaLink } from "@/app/_components/magazine/primitives/cta-link";
import { RevealOnScroll } from "@/app/_components/reveal-on-scroll";
import { useTranslations } from "next-intl";
import { BrandLogo } from "@/app/_components/brand/brand-logo";
import { getContent } from "@/content";
import type { Locale } from "@/lib/locale";

export function JointVentureSpread({ locale = "en" }: { locale?: Locale }) {
  const { partnerLogos, site } = getContent(locale);
  const t = useTranslations("home.jointVenture");
  const doryLogo = partnerLogos["Dory Rich"];
  const tcpLogo = partnerLogos.TCP;
  return (
    <Spread
      id="jv"
      bg="transparent"
      surfaceClass="v2-plate-fade-bottom"
    >
      {/* One centered composition on a single vertical spine, framed as a
          boxed magazine feature: a white plate with a fine gold frame,
          the section label straddling the top border as a tab so the label
          and the box read as one object. Inside, the lockup diagrams the
          venture itself: the two parent marks flow down a hairline into the
          Dory Rich mark and its link. */}
      <RevealOnScroll className="relative w-full border border-gold/50 bg-white px-[clamp(24px,4vw,64px)] py-[clamp(44px,5.5vw,84px)]">
        {/* Label tab — straddles the top border; its paper fill cuts the
            border line behind the text. */}
        <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap bg-white px-[clamp(14px,1.6vw,24px)]">
          <Eyebrow className="justify-center">
            {t("eyebrow")}
          </Eyebrow>
        </div>

        {/* Inner rhythm is unified to the site scale: --v2-flow between the
            story and the lockup, --v2-rhythm between everything else. */}
        <div className="flex flex-col items-center gap-y-[var(--v2-flow)] text-center">
          <div className="flex w-full flex-col items-center gap-y-[var(--v2-rhythm)]">
            <h2 className="font-display v2-size-standfirst w-full text-balance">
              {t("heading")}
            </h2>

            <p className="v2-size-body w-full opacity-90">
              {t("body")}
            </p>
          </div>

          {/* The lineage lockup — parents, a descending hairline, the venture. */}
          <RevealOnScroll
            delayMs={120}
            className="flex flex-col items-center gap-y-[var(--v2-rhythm)]"
          >
            <p className="v2-mono v2-size-folio opacity-55">{t("partnership")}</p>

            {/* All three marks share one height so no logo outranks the
                others (the Dory Rich source also softens when enlarged). */}
            <div className="flex items-center gap-[clamp(16px,2vw,28px)]">
              {tcpLogo ? (
                <Image
                  src={tcpLogo}
                  alt="TCP Group"
                  width={80}
                  height={80}
                  sizes="128px"
                  className="h-[clamp(68px,5vw,76px)] w-auto object-contain"
                />
              ) : null}
              <span aria-hidden className="text-ink-soft text-[clamp(1.1rem,1.4vw,1.4rem)]">
                &times;
              </span>
              <BrandLogo
                name="richfieldStackedGold"
                className="h-[clamp(68px,5vw,76px)] w-auto"
              />
            </div>

            {/* Descending hairline — the two parents converge into the venture. */}
            <span
              aria-hidden
              className="block h-[clamp(28px,3.4vw,48px)] w-px bg-gold-rule/60"
            />

            {doryLogo ? (
              <Image
                src={doryLogo}
                alt="Dory Rich"
                width={240}
                height={80}
                sizes="224px"
                className="h-[clamp(52px,5.6vw,76px)] w-auto object-contain"
              />
            ) : null}

            <CtaLink href={site.external.doryRich} external arrow="→">
              {t("cta")}
            </CtaLink>
          </RevealOnScroll>
        </div>
      </RevealOnScroll>
    </Spread>
  );
}
