import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { SubpageShell } from "@/components/asahi/SubpageShell";
import { buildMetadata, type SeoLocale } from "@/lib/seo";
import { estimateReadingMinutes, getAllBlogPosts } from "@/lib/seo-content/blog";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const lang: SeoLocale = locale === "en" ? "en" : "es";

  return buildMetadata({
    locale: lang,
    path: "/blog",
    title:
      lang === "es"
        ? "Blog de Diseño Web, Landing Pages y SEO en México | Asahi Studio"
        : "Web Design, Landing Pages & SEO Blog | Asahi Studio",
    description:
      lang === "es"
        ? "Guías prácticas sobre precios de páginas web en México, landing pages de alta conversión, e-commerce y SEO técnico para negocios."
        : "Practical guides on website pricing in Mexico, high-conversion landing pages, e-commerce, and technical SEO.",
    keywords:
      lang === "es"
        ? "blog diseño web méxico, guías seo méxico, landing pages conversión, precios páginas web"
        : "web design blog, landing page guides, technical seo",
  });
}

export default async function BlogIndexPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const lang: SeoLocale = locale === "en" ? "en" : "es";
  setRequestLocale(lang);
  const isEs = lang === "es";

  const posts = getAllBlogPosts(lang);

  return (
    <SubpageShell
      locale={lang}
      breadcrumbs={[
        { name: isEs ? "Inicio" : "Home", href: "/" },
        { name: "Blog", href: "/blog" },
      ]}
    >
      <section className="mx-auto max-w-[1400px] px-6 pb-24 pt-10 md:px-10 md:pb-32">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
          <span className="text-primary">●</span> Blog · <span className="font-jp">記事</span>
        </p>
        <h1 className="mt-5 max-w-4xl break-words font-display text-4xl font-semibold leading-[0.95] tracking-tight sm:text-5xl md:text-7xl text-balance">
          {isEs
            ? "Guías claras de diseño web, conversión y SEO."
            : "Clear guides on web design, conversion & SEO."}
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-foreground/75">
          {isEs
            ? "Recursos prácticos sin relleno para tomar mejores decisiones digitales en México y LATAM."
            : "No-fluff resources to help you make smarter digital and conversion decisions."}
        </p>

        <div className="mt-14 grid gap-8 border-t border-foreground/15 pt-12 md:grid-cols-3">
          {posts.map((post) => {
            const minutes = estimateReadingMinutes(post);
            return (
              <article
                key={post.slug}
                className="group flex flex-col justify-between border border-foreground/15 bg-background p-7 transition hover:border-primary"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    <span className="text-primary">{post.category}</span>
                    <span>
                      {post.dateLabel} · {minutes} min
                    </span>
                  </div>
                  <h2 className="mt-5 font-display text-2xl font-semibold leading-snug transition group-hover:text-primary md:text-3xl">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/75">{post.excerpt}</p>
                </div>

                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-foreground transition group-hover:text-primary"
                >
                  {isEs ? "Leer artículo" : "Read article"} →
                </Link>
              </article>
            );
          })}
        </div>
      </section>
    </SubpageShell>
  );
}
