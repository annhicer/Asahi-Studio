import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { Check } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { SubpageShell } from "@/components/asahi/SubpageShell";
import { SeoFaqAccordion } from "@/components/asahi/SeoFaqAccordion";
import { buildMetadata, faqJsonLd, serviceJsonLd, type SeoLocale } from "@/lib/seo";
import { getAllServices, getServiceContent, SERVICE_SLUGS } from "@/lib/seo-content/services";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => SERVICE_SLUGS.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const lang: SeoLocale = locale === "en" ? "en" : "es";
  const service = getServiceContent(slug, lang);
  if (!service) return {};

  return buildMetadata({
    locale: lang,
    path: `/servicios/${service.slug}`,
    title: service.metaTitle,
    description: service.metaDescription,
    keywords: service.keywords,
  });
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const lang: SeoLocale = locale === "en" ? "en" : "es";
  setRequestLocale(lang);

  const service = getServiceContent(slug, lang);
  if (!service) notFound();

  const otherServices = getAllServices(lang).filter((s) => s.slug !== service.slug);
  const isEs = lang === "es";

  const serviceSchema = serviceJsonLd({
    locale: lang,
    path: `/servicios/${service.slug}`,
    name: service.h1,
    description: service.metaDescription,
    priceUsd: service.startingPriceUsd,
  });

  const faqSchema = faqJsonLd(service.faqs);

  return (
    <SubpageShell
      locale={lang}
      breadcrumbs={[
        { name: isEs ? "Inicio" : "Home", href: "/" },
        { name: isEs ? "Servicios" : "Services", href: "/servicios/landing-pages" },
        { name: service.metaTitle.split("|")[0].trim(), href: `/servicios/${service.slug}` },
      ]}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero */}
      <section className="mx-auto max-w-[1400px] px-6 pb-20 pt-10 md:px-10 md:pb-24">
        <div className="flex items-center justify-between gap-4">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
            <span className="text-primary">●</span> {service.eyebrow}
          </p>
          <span className="font-jp text-3xl text-primary/70" aria-hidden="true">
            {service.jp}
          </span>
        </div>

        <h1 className="mt-6 max-w-4xl break-words font-display text-4xl font-semibold leading-[0.95] tracking-tight sm:text-5xl md:text-7xl text-balance">
          {service.h1}
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground/75 md:text-xl">
          {service.lead}
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href="/contacto"
            className="group inline-flex items-center gap-3 border border-foreground bg-foreground px-6 py-3.5 text-sm font-medium text-background transition hover:border-primary hover:bg-primary"
          >
            {isEs ? "Cotizar este servicio" : "Request a quote"}
            <span className="transition group-hover:translate-x-1">→</span>
          </Link>
          <Link
            href="/precios"
            className="inline-flex items-center gap-2 border border-foreground/25 px-6 py-3.5 text-sm font-medium transition hover:border-primary hover:text-primary"
          >
            {isEs ? "Ver paquetes y precios" : "View packages & pricing"}
          </Link>
        </div>

        {/* Metrics strip */}
        <div className="mt-14 grid gap-px border border-foreground/15 bg-foreground/15 sm:grid-cols-3">
          {service.metrics.map((m) => (
            <div key={m.label} className="bg-background p-6 md:p-8">
              <p className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
                {m.value}
              </p>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                {m.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Deep content + Deliverables */}
      <section className="border-t border-foreground/15">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-6 py-20 md:grid-cols-12 md:px-10 md:py-24">
          <div className="min-w-0 md:col-span-6">
            <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
              {service.introTitle}
            </h2>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-foreground/80">
              {service.introParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 border border-foreground/15 p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                {isEs ? "Inversión estimada" : "Estimated investment"}
              </p>
              <p className="mt-2 font-display text-3xl font-semibold">{service.priceDisplayUsd}</p>
              <p className="mt-1 font-mono text-xs text-muted-foreground">
                ({service.priceDisplayMxn}) · {service.delivery}
              </p>
            </div>
          </div>

          <div className="min-w-0 space-y-10 md:col-span-6">
            <div>
              <h2 className="font-display text-2xl font-semibold md:text-3xl">
                {service.deliverablesTitle}
              </h2>
              <ul className="mt-6 space-y-3.5 text-sm md:text-base">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-primary" />
                    <span className="text-foreground/85">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-foreground/15 pt-8">
              <h3 className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
                {service.idealForTitle}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-foreground/80">
                {service.idealFor.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span className="text-primary">→</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <SeoFaqAccordion
        eyebrow="FAQ · 質問"
        title={isEs ? "Preguntas frecuentes sobre este servicio" : "Frequently asked questions"}
        items={service.faqs}
      />

      {/* Related Services + Internal links */}
      <section className="border-t border-foreground/15 bg-secondary/40">
        <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
            <span className="text-primary">●</span>{" "}
            {isEs ? "Otros servicios · サービス" : "Other services · サービス"}
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {otherServices.map((s) => (
              <Link
                key={s.slug}
                href={`/servicios/${s.slug}`}
                className="group flex flex-col justify-between border border-foreground/15 bg-background p-6 transition hover:border-primary"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                      {s.delivery}
                    </span>
                    <span className="font-jp text-xl text-primary/70">{s.jp}</span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl transition group-hover:text-primary">
                    {s.metaTitle.split("|")[0].trim()}
                  </h3>
                  <p className="mt-2 text-sm text-foreground/70">{s.priceDisplayUsd}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-foreground/80 group-hover:text-primary">
                  {isEs ? "Explorar servicio" : "Explore service"} →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </SubpageShell>
  );
}
