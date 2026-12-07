import type { MetadataRoute } from "next";
import { SITE_URL, type SeoLocale } from "@/lib/seo";
import { SERVICE_SLUGS } from "@/lib/seo-content/services";
import { CITY_SLUGS } from "@/lib/seo-content/cities";
import { BLOG_SLUGS } from "@/lib/seo-content/blog";

const LOCALES: SeoLocale[] = ["es", "en"];
const LAST_MODIFIED = new Date("2026-12-07");

type SitemapRoute = {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
};

function buildRoutes(): SitemapRoute[] {
  return [
    { path: "", changeFrequency: "weekly", priority: 1.0 },
    { path: "/precios", changeFrequency: "weekly", priority: 0.9 },
    { path: "/contacto", changeFrequency: "monthly", priority: 0.8 },
    { path: "/blog", changeFrequency: "weekly", priority: 0.85 },
    ...SERVICE_SLUGS.map((slug) => ({
      path: `/servicios/${slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    ...CITY_SLUGS.map((slug) => ({
      path: `/diseno-web/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...BLOG_SLUGS.map((slug) => ({
      path: `/blog/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = buildRoutes();
  const entries: MetadataRoute.Sitemap = [];

  for (const route of routes) {
    const esUrl = `${SITE_URL}/es${route.path}`;
    const enUrl = `${SITE_URL}/en${route.path}`;

    for (const locale of LOCALES) {
      entries.push({
        url: locale === "es" ? esUrl : enUrl,
        lastModified: LAST_MODIFIED,
        changeFrequency: route.changeFrequency,
        priority: locale === "es" ? route.priority : Number((route.priority * 0.95).toFixed(2)),
        alternates: {
          languages: {
            "es-MX": esUrl,
            "en-US": enUrl,
            "x-default": esUrl,
          },
        },
      });
    }
  }

  return entries;
}
