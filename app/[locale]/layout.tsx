import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { BodyChrome, fontVariables } from "@/app/_components/root-chrome";
import { SiteFooter } from "@/app/_components/magazine/chrome/site-footer";
import { JsonLd } from "@/app/_components/seo/json-ld";
import { routing } from "@/i18n/routing";
import { localeAlternates, openGraphLocale, toLocale } from "@/lib/locale";
import {
  absoluteUrl,
  localizedUrl,
  organizationJsonLd,
  websiteJsonLd,
} from "@/lib/seo";

// Root layout for the public site. English is served at bare paths (proxy.ts
// rewrites them to /en internally via next-intl); Vietnamese lives under /vi.

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = toLocale((await params).locale);
  const meta = await getTranslations({ locale, namespace: "meta" });

  return {
    metadataBase: new URL("https://richfieldgroup.com.vn"),
    title: {
      default: meta("site.title"),
      template: "%s | Richfield Group",
    },
    description: meta("site.description"),
    applicationName: "Richfield Group",
    alternates: localeAlternates(locale, "/"),
    category: "FMCG distribution and logistics",
    creator: "Richfield Group",
    openGraph: {
      type: "website",
      locale: openGraphLocale(locale),
      url: localizedUrl(locale, "/"),
      siteName: "Richfield Group",
      images: [
        {
          url: absoluteUrl("/brand/share-image.png"),
          width: 1200,
          height: 630,
          alt: "Richfield Group — market entry and nationwide distribution",
        },
      ],
    },
    publisher: "Richfield Group",
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    twitter: {
      card: "summary_large_image",
      images: [absoluteUrl("/brand/share-image.png")],
    },
    verification: {
      google: process.env.GOOGLE_SITE_VERIFICATION,
      other: process.env.BING_SITE_VERIFICATION
        ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
        : undefined,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  // Opt this locale's tree into static rendering (SSG for both locales).
  setRequestLocale(locale);

  return (
    <html
      lang={locale}
      className={fontVariables}
      data-scroll-behavior="smooth"
    >
      <NextIntlClientProvider>
        <JsonLd data={[organizationJsonLd(), websiteJsonLd(locale)]} />
        <BodyChrome footer={<SiteFooter locale={locale} />}>{children}</BodyChrome>
      </NextIntlClientProvider>
    </html>
  );
}
