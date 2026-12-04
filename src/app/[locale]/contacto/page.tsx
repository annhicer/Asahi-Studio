import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { SubpageShell } from "@/components/asahi/SubpageShell";
import { ContactForm } from "@/components/asahi/ContactForm";
import { buildMetadata, CONTACT_EMAIL, type SeoLocale } from "@/lib/seo";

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
    path: "/contacto",
    title:
      lang === "es"
        ? "Contacto y Cotización | Asahi Studio México"
        : "Contact & Get a Quote | Asahi Studio Mexico",
    description:
      lang === "es"
        ? "Cotiza tu landing page, sitio web, tienda en línea o automatización con IA. Respondemos en menos de 24 horas hábiles. CDMX, Guadalajara y remoto."
        : "Request a quote for your landing page, website, online store, or AI automation. We reply within 24 business hours. CDMX, Guadalajara & remote.",
    keywords:
      lang === "es"
        ? "cotizar página web méxico, contacto agencia diseño web, asahi studio contacto"
        : "website quote mexico, contact web design studio, asahi studio contact",
  });
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const lang: SeoLocale = locale === "en" ? "en" : "es";
  setRequestLocale(lang);
  const isEs = lang === "es";

  return (
    <SubpageShell
      locale={lang}
      breadcrumbs={[
        { name: isEs ? "Inicio" : "Home", href: "/" },
        { name: isEs ? "Contacto" : "Contact", href: "/contacto" },
      ]}
    >
      <section className="mx-auto max-w-[1400px] px-6 pb-24 pt-10 md:px-10 md:pb-32">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
          <span className="text-primary">●</span> {isEs ? "Contacto · 連絡" : "Contact · 連絡"}
        </p>
        <h1 className="mt-5 max-w-4xl break-words font-display text-4xl font-semibold leading-[0.95] tracking-tight sm:text-5xl md:text-7xl text-balance">
          {isEs ? "Cotiza tu proyecto sin compromiso." : "Let's scope your project."}
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-foreground/75">
          {isEs
            ? "Cuéntanos tus objetivos, tiempos y alcance. Te respondemos en menos de 24 horas hábiles con una recomendación clara de paquete y presupuesto."
            : "Tell us about your goals, timeline, and scope. We reply within 24 business hours with a clear package recommendation and estimate."}
        </p>

        <div className="mt-14 grid gap-12 border-t border-foreground/15 pt-12 md:grid-cols-12">
          <div className="min-w-0 space-y-8 md:col-span-5">
            <div className="space-y-4">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="group flex items-center justify-between border-b border-foreground/20 pb-3 text-xl transition hover:border-primary"
              >
                {CONTACT_EMAIL}
                <span className="transition group-hover:translate-x-1 group-hover:text-primary">
                  →
                </span>
              </a>
              <a
                href="https://wa.me/52"
                className="group flex items-center justify-between border-b border-foreground/20 pb-3 text-xl transition hover:border-primary"
              >
                {isEs ? "WhatsApp directo" : "Message us on WhatsApp"}
                <span className="transition group-hover:translate-x-1 group-hover:text-primary">
                  →
                </span>
              </a>
            </div>

            <div className="space-y-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
              <p>{isEs ? "CDMX · Guadalajara · Remoto" : "CDMX · Guadalajara · Remote"}</p>
              <p>
                {isEs
                  ? "Respuesta garantizada en menos de 24 horas hábiles."
                  : "Guaranteed reply within 24 business hours."}
              </p>
            </div>
          </div>

          <div className="min-w-0 bg-foreground p-6 text-background md:col-span-7 md:p-10">
            <ContactForm />
          </div>
        </div>
      </section>
    </SubpageShell>
  );
}
