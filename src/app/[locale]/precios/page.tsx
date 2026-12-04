import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { SubpageShell } from "@/components/asahi/SubpageShell";
import { Pricing } from "@/components/asahi/Pricing";
import { SeoFaqAccordion } from "@/components/asahi/SeoFaqAccordion";
import { buildMetadata, faqJsonLd, type FaqItem, type SeoLocale } from "@/lib/seo";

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
    path: "/precios",
    title:
      lang === "es"
        ? "Precios de Diseño Web y Landing Pages en México (2026) | Asahi Studio"
        : "Web Design & Landing Page Pricing in Mexico (2026) | Asahi Studio",
    description:
      lang === "es"
        ? "Precios claros de diseño web en México: Landing Express $250–350 USD (~$5,000–$7,000 MXN), Growth $350–750 USD (~$7,000–$15,000 MXN) y Pro $750+ USD (~$15,000+ MXN)."
        : "Transparent web design pricing: Landing Express $250–350 USD (~$5,000–$7,000 MXN), Growth $350–750 USD (~$7,000–$15,000 MXN), and Pro $750+ USD (~$15,000+ MXN).",
    keywords:
      lang === "es"
        ? "cuánto cuesta una página web en méxico, precios diseño web méxico, precio landing page méxico, cotizar página web"
        : "web design pricing mexico, landing page cost, custom website packages",
  });
}

const PRICING_FAQS: Record<SeoLocale, FaqItem[]> = {
  es: [
    {
      q: "¿Cuánto cuesta una página web en México con Asahi Studio?",
      a: "Manejamos tres rangos transparentes: Landing Express de $250 a $350 USD (~$5,000–$7,000 MXN), Growth de $350 a $750 USD (~$7,000–$15,000 MXN) y Pro · SaaS & Apps desde $750+ USD (~$15,000+ MXN).",
    },
    {
      q: "¿Puedo pagar en pesos mexicanos (MXN)?",
      a: "Sí. Aceptamos transferencia SPEI en pesos mexicanos (MXN) al tipo de cambio del día, así como pagos en USD vía Stripe o transferencia internacional.",
    },
    {
      q: "¿Cómo se divide el pago del proyecto?",
      a: "Trabajamos con 50% de anticipo al iniciar el proyecto y 50% contra entrega y aprobación final antes de publicar en producción.",
    },
    {
      q: "¿Existen costos ocultos o rentas obligatorias?",
      a: "No. El sitio es 100% tuyo. Solo cubres tu dominio (~$250–$400 MXN/año) y el plan de hosting que elijas (Vercel tiene nivel gratuito para muchos sitios y Webflow cobra su licencia directa).",
    },
    {
      q: "¿Emiten factura en México?",
      a: "Sí, podemos facturar tus proyectos en México; solo indícanos tus datos fiscales al aprobar la cotización.",
    },
  ],
  en: [
    {
      q: "How much does a website cost with Asahi Studio?",
      a: "We offer three transparent tiers: Landing Express at $250–$350 USD (~$5,000–$7,000 MXN), Growth at $350–$750 USD (~$7,000–$15,000 MXN), and Pro · SaaS & Apps from $750+ USD (~$15,000+ MXN).",
    },
    {
      q: "What payment methods do you accept?",
      a: "We accept USD payments via Stripe or international transfer, as well as MXN bank transfers (SPEI) in Mexico.",
    },
    {
      q: "How are payments structured?",
      a: "50% upfront to kick off design and engineering, and 50% upon final approval before going live.",
    },
    {
      q: "Are there any hidden fees or mandatory retainers?",
      a: "Never. You own 100% of your domain, code, and accounts. Ongoing maintenance is completely optional.",
    },
    {
      q: "Can we start with Landing Express and upgrade later?",
      a: "Yes. Many clients launch a Landing Express in 3–5 days to validate ads and then expand into Growth or Pro.",
    },
  ],
};

export default async function PricingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const lang: SeoLocale = locale === "en" ? "en" : "es";
  setRequestLocale(lang);
  const isEs = lang === "es";

  const faqs = PRICING_FAQS[lang];
  const faqSchema = faqJsonLd(faqs);

  const comparisonRows = isEs
    ? [
        {
          option: "Freelancer genérico / plantilla",
          range: "$3,000 – $8,000 MXN",
          pros: "Bajo costo inicial",
          cons: "Plantillas lentas, sin SEO técnico ni estrategia de conversión",
        },
        {
          option: "Asahi Studio — Landing Express",
          range: "$250 – $350 USD (~$5,000 – $7,000 MXN)",
          pros: "Diseño a medida, copy estratégico, 95+ PageSpeed, entrega 3–5 días",
          cons: "Enfocado en una sola oferta",
        },
        {
          option: "Asahi Studio — Growth",
          range: "$350 – $750 USD (~$7,000 – $15,000 MXN)",
          pros: "Sitio/landing completo, SEO multipágina, test A/B, email marketing",
          cons: "Entrega en 10–21 días",
        },
        {
          option: "Asahi Studio — Pro · SaaS & Apps",
          range: "$750+ USD (~$15,000+ MXN)",
          pros: "Next.js + APIs, bases de datos, pagos, dashboards e IA",
          cons: "Requiere definición técnica previa",
        },
        {
          option: "Agencia tradicional grande",
          range: "$45,000 – $150,000+ MXN",
          pros: "Equipos grandes",
          cons: "Tiempos de 2 a 4 meses y altos costos fijos",
        },
      ]
    : [
        {
          option: "Generic template freelancer",
          range: "$150 – $400 USD",
          pros: "Low upfront cost",
          cons: "Bloated templates, poor Core Web Vitals, no conversion strategy",
        },
        {
          option: "Asahi Studio — Landing Express",
          range: "$250 – $350 USD (~$5,000 – $7,000 MXN)",
          pros: "Custom design, strategic copy, 95+ PageSpeed, 3–5 day delivery",
          cons: "Focused on a single offer",
        },
        {
          option: "Asahi Studio — Growth",
          range: "$350 – $750 USD (~$7,000 – $15,000 MXN)",
          pros: "Full site/landing, multi-page SEO, A/B testing, email flows",
          cons: "10–21 business day timeline",
        },
        {
          option: "Asahi Studio — Pro · SaaS & Apps",
          range: "$750+ USD (~$15,000+ MXN)",
          pros: "Next.js + APIs, databases, payments, dashboards & AI",
          cons: "Requires technical scoping",
        },
        {
          option: "Traditional large agency",
          range: "$2,500 – $8,000+ USD",
          pros: "Large account teams",
          cons: "2–4 month timelines and heavy overhead",
        },
      ];

  return (
    <SubpageShell
      locale={lang}
      breadcrumbs={[
        { name: isEs ? "Inicio" : "Home", href: "/" },
        { name: isEs ? "Precios" : "Pricing", href: "/precios" },
      ]}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <section className="mx-auto max-w-[1400px] px-6 pb-8 pt-10 md:px-10">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
          <span className="text-primary">●</span>{" "}
          {isEs ? "Inversión transparente · 料金" : "Transparent pricing · 料金"}
        </p>
        <h1 className="mt-5 max-w-4xl break-words font-display text-4xl font-semibold leading-[0.95] tracking-tight sm:text-5xl md:text-7xl text-balance">
          {isEs
            ? "¿Cuánto cuesta una página web en México?"
            : "Transparent web design & landing page pricing."}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground/75">
          {isEs
            ? "Precios claros en dólares (USD) con referencia aproximada en pesos mexicanos (MXN). Sin letras chiquitas ni mensualidades obligatorias."
            : "Clear USD ranges with approximate Mexican Peso (MXN) equivalents. No hidden fees or mandatory retainers."}
        </p>
      </section>

      <Pricing />

      {/* Market Comparison Table */}
      <section className="border-t border-foreground/15">
        <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
            <span className="text-primary">●</span>{" "}
            {isEs ? "Comparativa de mercado 2026" : "2026 market comparison"}
          </p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl font-semibold leading-tight md:text-5xl">
            {isEs
              ? "Cómo se comparan nuestros precios en México"
              : "How our packages compare in the market"}
          </h2>

          <div className="mt-10 max-w-full overflow-x-auto border border-foreground/15">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-foreground/15 bg-secondary/60 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                  <th className="p-4">{isEs ? "Opción" : "Option"}</th>
                  <th className="p-4">{isEs ? "Rango estimado" : "Estimated range"}</th>
                  <th className="p-4">{isEs ? "Ventaja principal" : "Key strength"}</th>
                  <th className="p-4">{isEs ? "A considerar" : "Trade-off"}</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => {
                  const isAsahi = row.option.startsWith("Asahi");
                  return (
                    <tr
                      key={row.option}
                      className={`border-b border-foreground/10 ${isAsahi ? "bg-primary/[0.04]" : ""}`}
                    >
                      <td className="p-4 font-medium">{row.option}</td>
                      <td className="p-4 font-mono text-xs">{row.range}</td>
                      <td className="p-4 text-foreground/80">{row.pros}</td>
                      <td className="p-4 text-foreground/65">{row.cons}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border border-foreground/15 p-6">
            <p className="text-sm text-foreground/80">
              {isEs
                ? "¿Quieres profundizar en qué factores afectan el precio de una web en México?"
                : "Want a full breakdown of what drives website pricing in Mexico?"}
            </p>
            <Link
              href="/blog/cuanto-cuesta-pagina-web-mexico-2026"
              className="font-mono text-xs uppercase tracking-widest text-primary hover:underline"
            >
              {isEs ? "Leer la guía completa 2026 →" : "Read the 2026 pricing guide →"}
            </Link>
          </div>
        </div>
      </section>

      <SeoFaqAccordion
        eyebrow="FAQ · 質問"
        title={isEs ? "Dudas frecuentes sobre precios y pagos" : "Pricing & payment FAQs"}
        items={faqs}
      />
    </SubpageShell>
  );
}
