import type { Metadata } from "next";

export const SITE_URL = "https://www.asahistudio.lat";
export const SITE_NAME = "Asahi Studio";
export const CONTACT_EMAIL = "asahizv@gmail.com";

export type SeoLocale = "es" | "en";

type BuildMetadataInput = {
  locale: SeoLocale;
  /** Path without locale prefix, e.g. "" for home, "/precios", "/servicios/landing-pages" */
  path: string;
  title: string;
  description: string;
  keywords?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
};

export function buildPageUrl(locale: SeoLocale, path: string): string {
  const clean = path === "/" ? "" : path;
  return `${SITE_URL}/${locale}${clean}`;
}

export function buildMetadata({
  locale,
  path,
  title,
  description,
  keywords,
  type = "website",
  publishedTime,
  modifiedTime,
}: BuildMetadataInput): Metadata {
  const url = buildPageUrl(locale, path);
  const esUrl = buildPageUrl("es", path);
  const enUrl = buildPageUrl("en", path);
  const ogLocale = locale === "es" ? "es_MX" : "en_US";

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    keywords,
    authors: [{ name: SITE_NAME }],
    robots: "index, follow, max-image-preview:large, max-snippet:-1",
    alternates: {
      canonical: url,
      languages: {
        "es-MX": esUrl,
        "en-US": enUrl,
        "x-default": esUrl,
      },
    },
    openGraph: {
      type,
      url,
      siteName: SITE_NAME,
      locale: ogLocale,
      title,
      description,
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
      images: [
        {
          url: `${SITE_URL}/Identidad/Asahi-open-graph.webp`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${SITE_URL}/Identidad/Asahi-open-graph.webp`],
    },
  };
}

export type BreadcrumbItem = {
  name: string;
  href: string;
};

export function breadcrumbJsonLd(locale: SeoLocale, items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.href.startsWith("http") ? item.href : buildPageUrl(locale, item.href),
    })),
  };
}

export type FaqItem = {
  q: string;
  a: string;
};

export function faqJsonLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function serviceJsonLd({
  locale,
  path,
  name,
  description,
  priceUsd,
  areaServed = ["MX", "US", "Latinoamérica"],
}: {
  locale: SeoLocale;
  path: string;
  name: string;
  description: string;
  priceUsd: string;
  areaServed?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: buildPageUrl(locale, path),
    provider: {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
    },
    areaServed,
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price: priceUsd,
      availability: "https://schema.org/InStock",
    },
  };
}

export function articleJsonLd({
  locale,
  path,
  title,
  description,
  datePublished,
  dateModified,
  authorName = "Jorge Cerna — Asahi Studio",
}: {
  locale: SeoLocale;
  path: string;
  title: string;
  description: string;
  datePublished: string;
  dateModified?: string;
  authorName?: string;
}) {
  const url = buildPageUrl(locale, path);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    inLanguage: locale === "es" ? "es-MX" : "en-US",
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    image: `${SITE_URL}/Identidad/Asahi-open-graph.webp`,
    datePublished,
    dateModified: dateModified ?? datePublished,
    author: {
      "@type": "Person",
      name: authorName,
      url: buildPageUrl(locale, ""),
    },
    publisher: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/Identidad/favicon.svg`,
      },
    },
  };
}
