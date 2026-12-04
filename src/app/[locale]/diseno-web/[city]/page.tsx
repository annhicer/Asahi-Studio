import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { SubpageShell } from "@/components/asahi/SubpageShell";
import { Pricing } from "@/components/asahi/Pricing";
import { SeoFaqAccordion } from "@/components/asahi/SeoFaqAccordion";
import { buildMetadata, faqJsonLd, serviceJsonLd, type SeoLocale } from "@/lib/seo";
import { CITY_SLUGS, getAllCities, getCityContent } from "@/lib/seo-content/cities";
import { getAllServices } from "@/lib/seo-content/services";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => CITY_SLUGS.map((city) => ({ locale, city })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; city: string }>;
}): Promise<Metadata> {
  const { locale, city } = await params;
  const lang: SeoLocale = locale === "en" ? "en" : "es";
  const data = getCityContent(city, lang);
  if (!data) return {};

  return buildMetadata({
    locale: lang,
    path: `/diseno-web/${data.slug}`,
    title: data.metaTitle,
    description: data.metaDescription,
    keywords: data.keywords,
  });
}

export default async function CityPage({
  params,
}: {
  params: Promise<{ locale: string; city: string }>;
}) {
  const { locale, city } = await params;
  const lang: SeoLocale = locale === "en" ? "en" : "es";
  setRequestLocale(lang);

  const data = getCityContent(city, lang);
  if (!data) notFound();

  const isEs = lang === "es";
  const services = getAllServices(lang);
  const otherCities = getAllCities(lang).filter((c) => c.slug !== data.slug);

  const serviceSchema = serviceJsonLd({
    locale: lang,
    path: `/diseno-web/${data.slug}`,
    name: isEs ? `Diseño Web en ${data.name}` : `Web Design in ${data.name}`,
    description: data.metaDescription,
    priceUsd: "250",
    areaServed: [data.name, data.region, "MX"],
  });

  const faqSchema = faqJsonLd(data.faqs);

  return (
    <SubpageShell
      locale={lang}
      breadcrumbs={[
        { name: isEs ? "Inicio" : "Home", href: "/" },
        { name: isEs ? "Diseño Web" : "Web Design", href: "/servicios/diseno-web" },
        { name: data.name, href: `/diseno-web/${data.slug}` },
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
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
          <span className="text-primary">●</span> {data.region} ·{" "}
          <span className="font-jp">都市</span>
        </p>

        <h1 className="mt-5 max-w-4xl break-words font-display text-4xl font-semibold leading-[0.95] tracking-tight sm:text-5xl md:text-7xl text-balance">
          {data.h1}
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground/75 md:text-xl">
          {data.lead}
        </p>

        <div className="mt-8 flex flex-wrap gap-2">
          {data.zones.map((zone) => (
            <span
              key={zone}
              className="border border-foreground/15 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-foreground/70"
            >
              {zone}
            </span>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href="/contacto"
            className="group inline-flex items-center gap-3 border border-foreground bg-foreground px-6 py-3.5 text-sm font-medium text-background transition hover:border-primary hover:bg-primary"
          >
            {isEs ? `Cotizar proyecto en ${data.name}` : `Request a quote in ${data.name}`}
            <span className="transition group-hover:translate-x-1">→</span>
          </Link>
          <Link
            href="/precios"
            className="inline-flex items-center gap-2 border border-foreground/25 px-6 py-3.5 text-sm font-medium transition hover:border-primary hover:text-primary"
          >
            {isEs ? "Ver paquetes y precios" : "View pricing"}
          </Link>
        </div>
      </section>

      {/* Local context + Sectors */}
      <section className="border-t border-foreground/15">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-6 py-20 md:grid-cols-12 md:px-10 md:py-24">
          <div className="min-w-0 md:col-span-5">
            <h2 className="font-display text-3xl font-semibold leading-tight md:text-4xl">
              {data.localContextTitle}
            </h2>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-foreground/80">
              {data.localContextParagraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>

          <div className="min-w-0 md:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
              <span className="text-primary">●</span> {data.sectorsTitle}
            </p>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {data.sectors.map((sector, idx) => (
                <article
                  key={sector.name}
                  className="border border-foreground/15 bg-background p-6"
                >
                  <span className="font-mono text-xs text-primary">0{idx + 1}</span>
                  <h3 className="mt-3 font-display text-xl font-semibold">{sector.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/75">{sector.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services available in this city */}
      <section className="border-t border-foreground/15 bg-secondary/40">
        <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10">
          <h2 className="font-display text-3xl font-semibold md:text-4xl">
            {isEs ? `Servicios web disponibles en ${data.name}` : `Web services in ${data.name}`}
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`/servicios/${s.slug}`}
                className="group flex flex-col justify-between border border-foreground/15 bg-background p-6 transition hover:border-primary"
              >
                <div>
                  <span className="font-jp text-xl text-primary/70">{s.jp}</span>
                  <h3 className="mt-3 font-display text-xl font-semibold transition group-hover:text-primary">
                    {s.metaTitle.split("|")[0].trim()}
                  </h3>
                  <p className="mt-2 font-mono text-xs text-muted-foreground">
                    {s.priceDisplayUsd}
                  </p>
                </div>
                <span className="mt-5 font-mono text-[11px] uppercase tracking-widest text-foreground/75 group-hover:text-primary">
                  {isEs ? "Ver servicio" : "View service"} →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <Pricing />

      {/* Local FAQ */}
      <SeoFaqAccordion
        eyebrow="FAQ · 質問"
        title={isEs ? `Preguntas frecuentes en ${data.name}` : `FAQs in ${data.name}`}
        items={data.faqs}
      />

      {/* Other Mexican Cities */}
      <section className="border-t border-foreground/15">
        <div className="mx-auto max-w-[1400px] px-6 py-16 md:px-10">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
            <span className="text-primary">●</span>{" "}
            {isEs ? "También trabajamos en" : "We also serve"}
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            {otherCities.map((c) => (
              <Link
                key={c.slug}
                href={`/diseno-web/${c.slug}`}
                className="border border-foreground/20 px-4 py-2 text-sm transition hover:border-primary hover:text-primary"
              >
                {isEs ? `Diseño web en ${c.name}` : `Web design in ${c.name}`} →
              </Link>
            ))}
          </div>
        </div>
      </section>
    </SubpageShell>
  );
}
