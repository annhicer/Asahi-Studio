import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { SubpageShell } from "@/components/asahi/SubpageShell";
import { SeoFaqAccordion } from "@/components/asahi/SeoFaqAccordion";
import { articleJsonLd, buildMetadata, faqJsonLd, type SeoLocale } from "@/lib/seo";
import {
  BLOG_SLUGS,
  estimateReadingMinutes,
  getAllBlogPosts,
  getBlogPost,
} from "@/lib/seo-content/blog";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => BLOG_SLUGS.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const lang: SeoLocale = locale === "en" ? "en" : "es";
  const post = getBlogPost(slug, lang);
  if (!post) return {};

  return buildMetadata({
    locale: lang,
    path: `/blog/${post.slug}`,
    title: post.metaTitle,
    description: post.metaDescription,
    keywords: post.keywords,
    type: "article",
    publishedTime: post.datePublished,
    modifiedTime: post.datePublished,
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const lang: SeoLocale = locale === "en" ? "en" : "es";
  setRequestLocale(lang);

  const post = getBlogPost(slug, lang);
  if (!post) notFound();

  const isEs = lang === "es";
  const readingMinutes = estimateReadingMinutes(post);
  const relatedPosts = getAllBlogPosts(lang).filter((p) => p.slug !== post.slug);

  const articleSchema = articleJsonLd({
    locale: lang,
    path: `/blog/${post.slug}`,
    title: post.title,
    description: post.metaDescription,
    datePublished: post.datePublished,
    authorName: post.author,
  });

  const faqSchema = faqJsonLd(post.faqs);

  return (
    <SubpageShell
      locale={lang}
      breadcrumbs={[
        { name: isEs ? "Inicio" : "Home", href: "/" },
        { name: "Blog", href: "/blog" },
        { name: post.title, href: `/blog/${post.slug}` },
      ]}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <article className="mx-auto max-w-[1400px] px-6 pb-20 pt-10 md:px-10">
        {/* Header */}
        <header className="max-w-4xl">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            <span className="text-primary">{post.category}</span>
            <span>·</span>
            <time dateTime={post.datePublished}>{post.dateLabel}</time>
            <span>·</span>
            <span>
              {readingMinutes} {isEs ? "min de lectura" : "min read"}
            </span>
          </div>

          <h1 className="mt-5 break-words font-display text-3xl font-semibold leading-[1.04] tracking-tight sm:text-4xl md:text-6xl text-balance">
            {post.title}
          </h1>

          <p className="mt-5 text-lg leading-relaxed text-foreground/75 md:text-xl">
            {post.excerpt}
          </p>

          <p className="mt-5 font-mono text-xs uppercase tracking-widest text-muted-foreground">
            {isEs ? "Por" : "By"} {post.author}
          </p>
        </header>

        {/* Body + Sticky Table of Contents */}
        <div className="mt-14 grid gap-12 border-t border-foreground/15 pt-12 lg:grid-cols-12">
          <aside className="min-w-0 lg:col-span-4">
            <div className="border border-foreground/15 p-6 lg:sticky lg:top-28">
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                {isEs ? "Contenido" : "Table of contents"} · <span className="font-jp">目次</span>
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {post.sections.map((section, idx) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="flex gap-2.5 text-foreground/75 transition hover:text-primary"
                    >
                      <span className="font-mono text-xs text-muted-foreground">0{idx + 1}</span>
                      <span>{section.heading}</span>
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-8 border-t border-foreground/15 pt-6">
                <p className="text-xs text-foreground/70">
                  {isEs
                    ? "¿Buscas implementar esto en tu negocio?"
                    : "Ready to put this into action?"}
                </p>
                <Link
                  href="/contacto"
                  className="mt-3 inline-flex w-full items-center justify-between border border-foreground bg-foreground px-4 py-2.5 text-xs font-medium text-background transition hover:border-primary hover:bg-primary"
                >
                  {isEs ? "Cotizar proyecto" : "Get a quote"}
                  <span>→</span>
                </Link>
              </div>
            </div>
          </aside>

          <div className="min-w-0 space-y-14 lg:col-span-8">
            {post.sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-28">
                <h2 className="font-display text-2xl font-semibold leading-tight md:text-4xl">
                  {section.heading}
                </h2>
                <div className="mt-5 space-y-4 text-base leading-relaxed text-foreground/85">
                  {section.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>

                {section.bullets && (
                  <ul className="mt-6 space-y-3 border-l-2 border-primary/60 pl-5 text-base text-foreground/85">
                    {section.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}

                {section.table && (
                  <div className="mt-7 max-w-full overflow-x-auto border border-foreground/15">
                    <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                      <thead>
                        <tr className="border-b border-foreground/15 bg-secondary/60 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                          {section.table.headers.map((h) => (
                            <th key={h} className="p-3.5">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row) => (
                          <tr key={row[0]} className="border-b border-foreground/10">
                            {row.map((cell, cIdx) => (
                              <td
                                key={`${row[0]}-${cIdx}`}
                                className={`p-3.5 ${cIdx === 0 ? "font-medium" : "text-foreground/80"}`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}

            {/* Internal CTA Box */}
            <div className="border border-foreground/15 bg-foreground p-8 text-background">
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary">
                Asahi Studio · 朝日
              </p>
              <h3 className="mt-3 font-display text-3xl font-semibold">
                {isEs
                  ? "¿Listo para lanzar una página rápida que realmente convierta?"
                  : "Ready to launch a fast page that actually converts?"}
              </h3>
              <p className="mt-3 max-w-xl text-sm text-background/75">
                {isEs
                  ? "Paquetes desde $250 USD (~$5,000 MXN) con entrega desde 3 días hábiles, copy estratégico y SEO técnico incluido."
                  : "Packages starting at $250 USD (~$5,000 MXN) with 3–5 business day delivery, conversion copy, and technical SEO included."}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/contacto"
                  className="inline-flex items-center gap-2 bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition hover:bg-background hover:text-foreground"
                >
                  {isEs ? "Solicitar cotización" : "Request a quote"} →
                </Link>
                <Link
                  href={post.relatedServiceHref}
                  className="inline-flex items-center gap-2 border border-background/30 px-5 py-3 text-sm text-background transition hover:border-primary hover:text-primary"
                >
                  {post.relatedServiceLabel}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* FAQ */}
      <SeoFaqAccordion
        eyebrow="FAQ · 質問"
        title={isEs ? "Preguntas frecuentes" : "Frequently asked questions"}
        items={post.faqs}
      />

      {/* Related Articles */}
      {relatedPosts.length > 0 && (
        <section className="border-t border-foreground/15 bg-secondary/40">
          <div className="mx-auto max-w-[1400px] px-6 py-16 md:px-10">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
              <span className="text-primary">●</span> {isEs ? "Sigue leyendo" : "Keep reading"}
            </p>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {relatedPosts.map((r) => (
                <Link
                  key={r.slug}
                  href={`/blog/${r.slug}`}
                  className="group border border-foreground/15 bg-background p-6 transition hover:border-primary"
                >
                  <p className="font-mono text-[10px] uppercase tracking-widest text-primary">
                    {r.category} · {estimateReadingMinutes(r)} min
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-semibold transition group-hover:text-primary">
                    {r.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </SubpageShell>
  );
}
