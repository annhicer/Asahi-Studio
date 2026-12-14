import type { MetadataRoute } from "next";
import { SITE_URL, type SeoLocale } from "@/lib/seo";
import { SERVICE_SLUGS } from "@/lib/seo-content/services";
import { CITY_SLUGS } from "@/lib/seo-content/cities";
import { getAllBlogPosts } from "@/lib/seo-content/blog";

const LOCALES: SeoLocale[] = ["es", "en"];
const SITE_FALLBACK_DATE = new Date("2026-12-04");

type SitemapRoute = {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
  lastModified: Date;
};

function buildRoutes(): SitemapRoute[] {
  const posts = getAllBlogPosts("es");
  const latestBlogDate = posts.reduce((latest, post) => {
    const d = new Date(post.datePublished);
    return d > latest ? d : latest;
  }, SITE_FALLBACK_DATE);

  return [
    { path: "", changeFrequency: "weekly", priority: 1.0, lastModified: latestBlogDate },
    {
      path: "/precios",
      changeFrequency: "weekly",
      priority: 0.9,
      lastModified: SITE_FALLBACK_DATE,
    },
    {
      path: "/contacto",
      changeFrequency: "monthly",
      priority: 0.8,
      lastModified: SITE_FALLBACK_DATE,
    },
    { path: "/blog", changeFrequency: "weekly", priority: 0.85, lastModified: latestBlogDate },
    ...SERVICE_SLUGS.map((slug) => ({
      path: `/servicios/${slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.9,
      lastModified: SITE_FALLBACK_DATE,
    })),
    ...CITY_SLUGS.map((slug) => ({
      path: `/diseno-web/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      lastModified: SITE_FALLBACK_DATE,
    })),
    ...posts.map((post) => ({
      path: `/blog/${post.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      lastModified: new Date(post.datePublished),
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
        lastModified: route.lastModified,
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
