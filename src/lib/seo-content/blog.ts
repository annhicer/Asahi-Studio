import type { FaqItem, SeoLocale } from "@/lib/seo";

export type BlogSlug =
  | "cuanto-cuesta-pagina-web-mexico-2026"
  | "landing-pages-que-convierten-estructura-ejemplos"
  | "landing-page-vs-sitio-web-cual-necesitas";

export type BlogSection = {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
};

export type BlogPost = {
  slug: BlogSlug;
  category: string;
  datePublished: string;
  dateLabel: string;
  author: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  title: string;
  excerpt: string;
  relatedServiceHref: string;
  relatedServiceLabel: string;
  sections: BlogSection[];
  faqs: FaqItem[];
};

export const BLOG_SLUGS: BlogSlug[] = [
  "cuanto-cuesta-pagina-web-mexico-2026",
  "landing-pages-que-convierten-estructura-ejemplos",
  "landing-page-vs-sitio-web-cual-necesitas",
];

/** Honest reading time computed from actual word count (~210 wpm). */
export function estimateReadingMinutes(post: BlogPost): number {
  const parts: string[] = [post.title, post.excerpt];
  for (const s of post.sections) {
    parts.push(s.heading, ...s.paragraphs);
    if (s.bullets) parts.push(...s.bullets);
    if (s.table) {
      parts.push(...s.table.headers, ...s.table.rows.flat());
    }
  }
  for (const f of post.faqs) {
    parts.push(f.q, f.a);
  }
  const words = parts.join(" ").trim().split(/\s+/).length;
  return Math.max(3, Math.round(words / 210));
}

const BLOG_DATA: Record<BlogSlug, Record<SeoLocale, BlogPost>> = {
  "cuanto-cuesta-pagina-web-mexico-2026": {
    es: {
      slug: "cuanto-cuesta-pagina-web-mexico-2026",
      category: "Precios & SEO",
      datePublished: "2026-12-04",
      dateLabel: "4 dic 2026",
      author: "Jorge Cerna · Asahi Studio",
      metaTitle: "¿Cuánto Cuesta una Página Web en México en 2026? Precios Reales | Asahi Studio",
      metaDescription:
        "Guía transparente de precios de páginas web en México en 2026: rangos reales en MXN y USD, comparativa freelancer vs. estudio vs. agencia, costos de dominio y cómo elegir bien.",
      keywords:
        "cuánto cuesta una página web en méxico, precio página web méxico 2026, costo landing page méxico, presupuesto diseño web",
      title: "¿Cuánto cuesta una página web en México en 2026? Precios reales y cómo elegir",
      excerpt:
        "Desglose transparente de cuánto cuesta una landing page, un sitio corporativo, una tienda en línea o un desarrollo a medida en México, sin letras chiquitas.",
      relatedServiceHref: "/precios",
      relatedServiceLabel: "Ver paquetes y precios de Asahi Studio",
      sections: [
        {
          id: "rangos-reales",
          heading: "Rangos reales de precios de páginas web en México (2026)",
          paragraphs: [
            "Si alguna vez pediste tres cotizaciones para una página web en México, seguramente recibiste respuestas que iban desde $2,500 MXN hasta $120,000 MXN por lo que parecía el mismo proyecto. La razón no es un capricho del mercado: el precio cambia radicalmente según si compras una plantilla instalada en dos horas o un activo comercial diseñado para posicionar en Google y convertir visitas en clientes.",
            "En 2026, los rangos reales del mercado mexicano se dividen en cuatro categorías claras. Conocerlas te evita pagar de más por sobreingeniería o perder dinero con páginas baratas que nadie encuentra ni convierten.",
          ],
          table: {
            headers: [
              "Tipo de proyecto",
              "Rango mercado México",
              "Precio en Asahi Studio",
              "Tiempo típico",
            ],
            rows: [
              [
                "Landing page profesional",
                "$4,500 – $12,000 MXN",
                "$250 – $350 USD (~$5,000 – $7,000 MXN)",
                "3 – 5 días hábiles",
              ],
              [
                "Sitio web Growth / Multipágina",
                "$10,000 – $28,000 MXN",
                "$350 – $750 USD (~$7,000 – $15,000 MXN)",
                "10 – 21 días hábiles",
              ],
              [
                "Tienda en línea (Shopify / Next.js)",
                "$12,000 – $45,000 MXN",
                "$500 – $750+ USD (~$10,000 – $15,000+ MXN)",
                "14 – 25 días hábiles",
              ],
              [
                "SaaS, Dashboard o App a medida",
                "$25,000 – $150,000+ MXN",
                "$750+ USD (~$15,000+ MXN)",
                "15 – 30 días hábiles",
              ],
            ],
          },
        },
        {
          id: "freelancer-vs-estudio-vs-agencia",
          heading: "Freelancer vs. estudio especializado vs. agencia tradicional",
          paragraphs: [
            "Elegir proveedor no se trata solo de buscar el precio más bajo, sino de entender qué riesgo estás asumiendo. Un freelancer económico suele instalar un tema pesado de WordPress con 25 plugins; la página existe, pero tarda 5 segundos en cargar en móvil y dispara tu costo por clic en Google Ads.",
            "En el otro extremo, una agencia tradicional en CDMX, Guadalajara o Monterrey carga costos fijos de oficinas y ejecutivos de cuenta en tu factura, con entregas que fácilmente se alargan a 3 meses.",
          ],
          bullets: [
            "Freelancer junior ($3,000 – $8,000 MXN): útil para un proyecto personal sin objetivos comerciales; alto riesgo en velocidad, SEO técnico y soporte posterior.",
            "Estudio especializado como Asahi Studio ($250 – $750+ USD / ~$5,000 – $15,000+ MXN): diseño a medida sin plantillas, copy orientado a conversión, SEO técnico y entregas rápidas en Next.js o Webflow.",
            "Agencia tradicional ($45,000 – $150,000+ MXN): pensada para corporativos con procesos largos de aprobación y presupuestos altos.",
          ],
        },
        {
          id: "factores-que-mueven-el-precio",
          heading: "5 factores que realmente determinan el costo de tu sitio",
          paragraphs: [
            "Antes de aprobar cualquier cotización, revisa exactamente qué incluye en estos cinco puntos. Muchas propuestas parecen baratas porque dejan fuera el copywriting, el SEO técnico o la optimización móvil.",
          ],
          bullets: [
            "1. Número de páginas y arquitectura SEO: una landing enfocada en una oferta cuesta mucho menos que un sitio con páginas separadas por servicio, ciudad y blog.",
            "2. Diseño a medida vs. plantilla: el diseño estratégico comunica autoridad y diferencia tu marca; las plantillas sobrecargadas dañan tus Core Web Vitals.",
            "3. Copywriting y estructura de persuasión: un buen diseño con textos vacíos no vende. Verifica si tu proveedor redacta o refina tu propuesta de valor.",
            "4. Integraciones y automatizaciones: conectar formularios a CRM, WhatsApp API, Stripe/Mercado Pago o agentes con IA añade complejidad técnica real.",
            "5. Propiedad total: asegúrate de que el dominio, el código y los accesos queden siempre a tu nombre, sin rentas cautivas.",
          ],
        },
        {
          id: "costos-anuales-hosting-dominio",
          heading: "Costos fijos anuales: dominio y hosting en México",
          paragraphs: [
            "Además del desarrollo inicial, toda página web necesita un dominio y un servidor (hosting). Afortunadamente, en 2026 estos costos son muy accesibles si eliges infraestructura moderna:",
          ],
          bullets: [
            "Dominio (.com o .mx): entre $250 y $650 MXN al año en registradores como Cloudflare Registrar, Namecheap o GoDaddy.",
            "Hosting moderno (Vercel / Cloudflare Pages para Next.js): nivel gratuito muy generoso para sitios corporativos y landing pages, o $20 USD/mes para equipos con alto tráfico.",
            "Webflow o Shopify: licencias mensuales directas desde $14 a $39 USD/mes según el plan.",
          ],
        },
        {
          id: "como-elegir-sin-equivocarte",
          heading: "Cómo elegir el paquete correcto para tu etapa actual",
          paragraphs: [
            "Si estás validando una oferta nueva o corriendo campañas en Google Ads o Meta Ads, empieza con una Landing Express ($250–$350 USD / ~$5,000–$7,000 MXN): sales en 3 a 5 días hábiles y mides retorno inmediato.",
            "Si ya tienes clientes recurrentes y quieres posicionar múltiples servicios en Google y bajar tu dependencia de anuncios, el camino correcto es Growth ($350–$750 USD / ~$7,000–$15,000 MXN) con arquitectura SEO multipágina. Y si necesitas un producto digital, membresías, dashboard o automatización con IA, el nivel indicado es Pro ($750+ USD / ~$15,000+ MXN).",
          ],
        },
      ],
      faqs: [
        {
          q: "¿Cuál es el precio mínimo realista para una página web profesional en México?",
          a: "En 2026, una landing page profesional hecha a medida, rápida y con SEO técnico base parte alrededor de $5,000 MXN ($250 USD). Por debajo de eso casi siempre se trata de plantillas lentas sin optimización.",
        },
        {
          q: "¿Tengo que pagar mensualidades a la agencia para mantener mi sitio activo?",
          a: "No deberías. Con Asahi Studio el código y el dominio son 100% tuyos; solo pagas tu renovación anual de dominio y el hosting o plataforma que elijas.",
        },
        {
          q: "¿Por qué algunas páginas en Next.js o Webflow posicionan mejor que WordPress?",
          a: "Porque entregan HTML limpio, cargan mucho más rápido en móvil (Core Web Vitals) y no dependen de decenas de plugins que rompen el rendimiento o la seguridad.",
        },
        {
          q: "¿Conviene mostrar precios en pesos mexicanos o dólares?",
          a: "Si vendes principalmente en México, mostrar referencia en MXN reduce fricción inmediata. Si también atiendes clientes en Estados Unidos o LATAM, mostrar USD con el equivalente aproximado en MXN funciona excelente.",
        },
        {
          q: "¿Cuánto tiempo tarda recuperar la inversión de una buena landing page?",
          a: "En servicios B2B, clínicas o inmobiliarias, uno o dos clientes nuevos suelen cubrir por completo una Landing Express o un paquete Growth en las primeras semanas.",
        },
      ],
    },
    en: {
      slug: "cuanto-cuesta-pagina-web-mexico-2026",
      category: "Pricing & SEO",
      datePublished: "2026-12-04",
      dateLabel: "Dec 4, 2026",
      author: "Jorge Cerna · Asahi Studio",
      metaTitle: "How Much Does a Website Cost in Mexico in 2026? Real Pricing | Asahi Studio",
      metaDescription:
        "Transparent 2026 breakdown of website costs in Mexico in USD and MXN: freelancer vs. boutique studio vs. agency, hosting costs, and how to choose the right tier.",
      keywords: "website cost mexico 2026, web design pricing mexico, landing page price usd mxn",
      title: "How much does a website cost in Mexico in 2026? Real prices explained",
      excerpt:
        "A transparent breakdown of what landing pages, multi-page websites, Shopify stores, and custom Next.js apps actually cost in Mexico.",
      relatedServiceHref: "/precios",
      relatedServiceLabel: "View Asahi Studio packages & pricing",
      sections: [
        {
          id: "real-ranges",
          heading: "Real website price ranges in Mexico (2026)",
          paragraphs: [
            "Ask three agencies in Mexico for a website quote and you will hear anything from $150 USD to $6,000+ USD. The difference comes down to whether you are buying a bloated template or a fast, SEO-ready conversion asset.",
          ],
          table: {
            headers: [
              "Project type",
              "Mexico market range",
              "Asahi Studio pricing",
              "Typical delivery",
            ],
            rows: [
              [
                "Conversion landing page",
                "$225 – $600 USD",
                "$250 – $350 USD (~$5,000 – $7,000 MXN)",
                "3 – 5 business days",
              ],
              [
                "Growth multi-page website",
                "$500 – $1,400 USD",
                "$350 – $750 USD (~$7,000 – $15,000 MXN)",
                "10 – 21 business days",
              ],
              [
                "Online store (Shopify / Next.js)",
                "$600 – $2,200 USD",
                "$500 – $750+ USD (~$10,000 – $15,000+ MXN)",
                "14 – 25 business days",
              ],
              [
                "Custom SaaS / Dashboard / AI",
                "$1,250 – $7,500+ USD",
                "$750+ USD (~$15,000+ MXN)",
                "15 – 30 business days",
              ],
            ],
          },
        },
        {
          id: "what-drives-cost",
          heading: "What actually drives the price",
          paragraphs: [
            "Scope, custom UI/UX vs. templates, strategic copywriting, CRM/payment integrations, and full code ownership are the five levers that separate a cheap brochure from a revenue-generating website.",
          ],
          bullets: [
            "Multi-page SEO architecture vs. single-offer landing page.",
            "Custom Next.js/Webflow engineering targeting 95+ PageSpeed.",
            "Direct-response copywriting and conversion tracking (GA4, pixels).",
            "Integrations with Stripe, Mercado Pago, CRMs, or AI workflows.",
          ],
        },
      ],
      faqs: [
        {
          q: "What is the realistic starting price for a custom landing page?",
          a: "Around $250–$350 USD (~$5,000–$7,000 MXN) for a custom, fast, SEO-ready Landing Express delivered in 3–5 business days.",
        },
        {
          q: "Are there mandatory monthly agency fees?",
          a: "No. You own your domain, code, and accounts 100%.",
        },
        {
          q: "Can we pay in USD or MXN?",
          a: "Yes—USD via Stripe/wire or MXN via SPEI.",
        },
        {
          q: "How fast can we launch?",
          a: "3–5 business days for Landing Express and 10–25 days for Growth or e-commerce.",
        },
        {
          q: "What if we need both Spanish and English?",
          a: "We build bilingual ES/EN sites with proper hreflang SEO out of the box.",
        },
      ],
    },
  },

  "landing-pages-que-convierten-estructura-ejemplos": {
    es: {
      slug: "landing-pages-que-convierten-estructura-ejemplos",
      category: "Conversión",
      datePublished: "2026-12-04",
      dateLabel: "4 dic 2026",
      author: "Jorge Cerna · Asahi Studio",
      metaTitle:
        "Landing Pages que Convierten: Estructura Infalible y Ejemplos Reales | Asahi Studio",
      metaDescription:
        "Aprende la estructura exacta de una landing page de alta conversión en 2026: anatomía above-the-fold, prueba social, velocidad móvil y errores que matan tus leads.",
      keywords:
        "landing pages que convierten, estructura landing page, alta conversión, ejemplos landing pages, optimización de landing page",
      title: "Landing pages que convierten: estructura probada y errores que frenan tus ventas",
      excerpt:
        "Cómo estructurar una landing page para bajar tu costo por lead en Google Ads y Meta Ads, con checklist técnico y principios de psicología de compra.",
      relatedServiceHref: "/servicios/landing-pages",
      relatedServiceLabel: "Conoce nuestro servicio de Landing Pages",
      sections: [
        {
          id: "que-es-landing-alta-conversion",
          heading: "Qué diferencia una landing page promedio de una que convierte",
          paragraphs: [
            "Una landing page promedio convierte entre el 1% y el 2% de sus visitas. Una landing diseñada con jerarquía clara, oferta específica y velocidad sub-segundo supera fácilmente el 5% al 10% dependiendo de la industria.",
            "El secreto no es agregar más efectos ni llenar la pantalla de texto: es reducir la carga cognitiva para que el visitante entienda en menos de 5 segundos qué haces, para quién es y cuál es el siguiente paso.",
          ],
        },
        {
          id: "estructura-7-bloques",
          heading: "La estructura de 7 bloques que usamos en Asahi Studio",
          paragraphs: [
            "Cada sección de la página responde una pregunta mental concreta del comprador en el orden en que la necesita:",
          ],
          bullets: [
            "1. Hero above-the-fold: titular orientado a resultado (H1), subtítulo claro, llamado a la acción principal y prueba rápida (tiempo de entrega o métrica).",
            "2. Problema y costo de no actuar: conecta con el dolor real de tu cliente antes de hablar de características técnicas.",
            "3. Solución y entregables tangibles: explica exactamente qué recibe al contratarte, sin tecnicismos vacíos.",
            "4. Prueba social real: proyectos publicados con enlace, testimonios con nombre y empresa (como nuestros casos con Emika ProCleaning, The Beauty Health y Campo Kumeyaay Nation).",
            "5. Proceso paso a paso: reduce la incertidumbre mostrando qué pasa desde el día 1 hasta el lanzamiento.",
            "6. Precios claros o rangos: filtra curiosos y atrae prospectos con presupuesto real.",
            "7. FAQ estratégica + CTA final: resuelve las 5 objeciones que frenan la cotización justo antes del formulario.",
          ],
        },
        {
          id: "velocidad-y-movil",
          heading: "Por qué la velocidad móvil decide tu rentabilidad en anuncios",
          paragraphs: [
            "Más del 75% de los clics de Meta Ads y búsquedas locales en México ocurren en smartphone con datos móviles. Cada segundo extra de carga derrumba la tasa de conversión y empeora tu puntuación de experiencia de página en Google Ads.",
            "Por eso evitamos constructores pesados llenos de scripts y desarrollamos en Next.js o Webflow con imágenes WebP, fuentes optimizadas y cero bloqueadores innecesarios.",
          ],
        },
        {
          id: "errores-comunes",
          heading: "5 errores que destruyen la conversión de tu landing page",
          paragraphs: [
            "Al auditar páginas de clientes en México, estos son los cinco fallos que vemos repetirse una y otra vez:",
          ],
          bullets: [
            "Titulares vagos tipo 'Bienvenidos a nuestra empresa' en lugar de una propuesta de valor concreta.",
            "Menús con 10 enlaces que sacan al usuario de la página antes de cotizar.",
            "Formularios interminables de 12 campos cuando solo necesitas 4 datos para iniciar conversación.",
            "Pantallas de carga falsas que bloquean el contenido varios segundos en móvil.",
            "No medir eventos de envío de formulario ni clics a WhatsApp en Google Analytics 4.",
          ],
        },
      ],
      faqs: [
        {
          q: "¿Cuál es una buena tasa de conversión para una landing page?",
          a: "Depende del ticket y del canal, pero para generación de leads en servicios B2B o locales, superar el 4%–8% es un indicador saludable.",
        },
        {
          q: "¿Debo poner el precio en mi landing page?",
          a: "En la mayoría de servicios sí: publicar rangos claros (por ejemplo $250–$350 USD) aumenta la calidad de los leads y ahorra horas en cotizaciones fuera de presupuesto.",
        },
        {
          q: "¿Cuántos campos debe tener el formulario?",
          a: "Entre 3 y 5 campos máximo (nombre, correo/WhatsApp, servicio o presupuesto y mensaje breve). Cada campo extra reduce las conversiones.",
        },
        {
          q: "¿Una landing page también puede posicionar en Google orgánicamente?",
          a: "Sí, siempre que tenga un H1 claro, contenido profundo con FAQs, velocidad alta y forme parte de una arquitectura con enlaces internos.",
        },
        {
          q: "¿En cuánto tiempo puedo lanzar una landing page con Asahi Studio?",
          a: "Nuestro paquete Landing Express se entrega en 3 a 5 días hábiles desde $250 USD (~$5,000 MXN).",
        },
      ],
    },
    en: {
      slug: "landing-pages-que-convierten-estructura-ejemplos",
      category: "Conversion",
      datePublished: "2026-12-04",
      dateLabel: "Dec 4, 2026",
      author: "Jorge Cerna · Asahi Studio",
      metaTitle:
        "High-Conversion Landing Pages: Proven Structure & Mistakes to Avoid | Asahi Studio",
      metaDescription:
        "Learn the 7-block landing page structure that lowers cost per lead on Google Ads and Meta Ads, plus mobile speed principles and common conversion killers.",
      keywords:
        "high conversion landing pages, landing page structure, conversion rate optimization",
      title: "High-conversion landing pages: proven structure and mistakes to avoid",
      excerpt:
        "How to structure a landing page to lower your cost per lead across Google Ads, Meta Ads, and organic search.",
      relatedServiceHref: "/servicios/landing-pages",
      relatedServiceLabel: "Explore our Landing Pages service",
      sections: [
        {
          id: "seven-block-structure",
          heading: "The 7-block conversion structure we use at Asahi Studio",
          paragraphs: [
            "Every section answers one specific buyer question in order: clear hero offer, real problem, tangible deliverables, verifiable proof, step-by-step process, transparent pricing, and objection-busting FAQs right above the form.",
          ],
          bullets: [
            "Above-the-fold clarity in under 5 seconds.",
            "Mobile-first speed targeting 95+ PageSpeed.",
            "Short 3–5 field forms plus direct WhatsApp fallback.",
            "GA4 and ad-platform conversion tracking from day one.",
          ],
        },
      ],
      faqs: [
        {
          q: "What is a good landing page conversion rate?",
          a: "For lead-gen services, 4% to 8%+ is a strong benchmark depending on offer ticket and traffic intent.",
        },
        {
          q: "Should I publish pricing on my landing page?",
          a: "Usually yes—clear price ranges filter unqualified clicks and attract buyers ready to move forward.",
        },
        {
          q: "How many form fields should I ask for?",
          a: "Keep it to 3–5 essential fields so mobile visitors don't drop off.",
        },
        {
          q: "Can a landing page rank organically on Google?",
          a: "Yes—when paired with clean semantic headings, helpful FAQs, fast Core Web Vitals, and internal links.",
        },
        {
          q: "How fast does Asahi Studio deliver?",
          a: "Landing Express ships in 3–5 business days starting at $250 USD (~$5,000 MXN).",
        },
      ],
    },
  },

  "landing-page-vs-sitio-web-cual-necesitas": {
    es: {
      slug: "landing-page-vs-sitio-web-cual-necesitas",
      category: "Estrategia",
      datePublished: "2026-12-04",
      dateLabel: "4 dic 2026",
      author: "Jorge Cerna · Asahi Studio",
      metaTitle: "Landing Page vs. Sitio Web: Cuál Necesitas y Cuánto Cuesta (2026) | Asahi Studio",
      metaDescription:
        "Diferencias clave entre una landing page y un sitio web completo: cuándo elegir cada uno, impacto en SEO y Google Ads, y tabla comparativa de precios en México.",
      keywords:
        "landing page vs sitio web, diferencia entre landing page y pagina web, cual necesito",
      title: "Landing page vs. sitio web completo: cuál necesitas y cuánto cuesta",
      excerpt:
        "Una decisión práctica para no gastar de más al empezar ni quedarte corto cuando quieres posicionarte en Google.",
      relatedServiceHref: "/servicios/diseno-web",
      relatedServiceLabel: "Ver servicio de Diseño Web Multipágina",
      sections: [
        {
          id: "diferencia-clave",
          heading: "La diferencia real entre una landing page y un sitio web",
          paragraphs: [
            "Una landing page tiene un solo objetivo y una sola oferta: convertir a un visitante que llega desde un anuncio o campaña puntual. Un sitio web multipágina funciona como el centro de tu negocio en Google: tiene páginas dedicadas por servicio, precios, ciudades y artículos de blog para capturar búsquedas orgánicas todos los días.",
            "El error más común es intentar hacer SEO con una sola página única, o por el contrario, invertir meses en un sitio enorme cuando todavía no validas tu oferta principal.",
          ],
          table: {
            headers: ["Criterio", "Landing Page", "Sitio Web Multipágina"],
            rows: [
              [
                "Objetivo principal",
                "Convertir tráfico pagado o de campaña",
                "Posicionamiento orgánico (SEO) + autoridad de marca",
              ],
              [
                "Número de URLs",
                "1 página enfocada",
                "8 a 30+ páginas (servicios, precios, ciudades, blog)",
              ],
              ["Tiempo de lanzamiento", "3 – 5 días hábiles", "10 – 21 días hábiles"],
              [
                "Inversión en Asahi Studio",
                "$250 – $350 USD (~$5,000 – $7,000 MXN)",
                "$350 – $750 USD (~$7,000 – $15,000 MXN)",
              ],
            ],
          },
        },
        {
          id: "cuando-elegir-landing",
          heading: "Cuándo elegir primero una Landing Page",
          paragraphs: [
            "Empieza por una Landing Express si cumples cualquiera de estas condiciones:",
          ],
          bullets: [
            "Vas a lanzar campañas en Google Ads o Meta Ads esta misma semana.",
            "Tienes un producto o servicio estrella y quieres validar demanda rápido.",
            "Necesitas salir en menos de 5 días hábiles con un presupuesto acotado.",
          ],
        },
        {
          id: "cuando-elegir-sitio-multipagina",
          heading: "Cuándo necesitas un Sitio Web Multipágina con SEO",
          paragraphs: [
            "Da el salto a un sitio web completo (paquete Growth) cuando buscas tráfico orgánico sostenido sin pagar por cada clic:",
          ],
          bullets: [
            "Ofreces 3 o más servicios distintos que la gente busca con palabras clave diferentes en Google.",
            "Atiendes varias ciudades de México (por ejemplo Guadalajara, CDMX, Monterrey) y quieres captar búsquedas locales.",
            "Planeas publicar guías o artículos de blog para atraer clientes en etapa de investigación.",
          ],
        },
        {
          id: "mejor-camino-hibrido",
          heading: "La estrategia más inteligente: empezar rápido y escalar",
          paragraphs: [
            "No tienes que elegir para siempre. Muchos negocios en México lanzan primero una Landing Express para empezar a generar leads con anuncios en 5 días, y con los primeros ingresos escalan a un sitio multipágina con páginas de servicio, ciudades y blog.",
          ],
        },
      ],
      faqs: [
        {
          q: "¿Puedo convertir mi landing page en un sitio web completo después?",
          a: "Sí. Si la construimos en Next.js o Webflow desde el inicio, simplemente agregamos nuevas páginas de servicio, precios y blog manteniendo el mismo sistema visual.",
        },
        {
          q: "¿Un sitio de una sola página (one-page) posiciona bien en Google?",
          a: "Solo para tu nombre de marca y una o dos palabras clave muy específicas. Para posicionar por servicios, precios y ciudades necesitas URLs separadas.",
        },
        {
          q: "¿Qué rinde mejor en Google Ads: una landing o el home de mi sitio?",
          a: "Casi siempre una landing dedicada enfocada 100% en la palabra clave del anuncio, porque elimina distracciones y sube tu tasa de conversión.",
        },
        {
          q: "¿Cuánto cuesta pasar de landing a sitio multipágina?",
          a: "Nuestro paquete Growth va de $350 a $750 USD (~$7,000–$15,000 MXN) según el número de páginas e integraciones.",
        },
        {
          q: "¿Me ayudan a decidir cuál me conviene más?",
          a: "Sí. Escríbenos desde /contacto y en una llamada breve te recomendamos el alcance exacto para tu etapa.",
        },
      ],
    },
    en: {
      slug: "landing-page-vs-sitio-web-cual-necesitas",
      category: "Strategy",
      datePublished: "2026-12-04",
      dateLabel: "Dec 4, 2026",
      author: "Jorge Cerna · Asahi Studio",
      metaTitle: "Landing Page vs. Full Website: Which Do You Need in 2026? | Asahi Studio",
      metaDescription:
        "Clear comparison between a focused landing page and a multi-page SEO website: when to pick each, timelines, and pricing.",
      keywords: "landing page vs website, multi page seo website, conversion landing page",
      title: "Landing page vs. full website: which one do you actually need?",
      excerpt:
        "A practical framework so you don't overspend early or underbuild when you want Google organic traffic.",
      relatedServiceHref: "/servicios/diseno-web",
      relatedServiceLabel: "Explore our Web Design service",
      sections: [
        {
          id: "key-difference",
          heading: "The real difference between a landing page and a website",
          paragraphs: [
            "A landing page converts paid or campaign traffic around a single offer. A multi-page website captures organic Google search across dedicated service, pricing, city, and blog URLs.",
          ],
          table: {
            headers: ["Factor", "Landing Page", "Multi-Page Website"],
            rows: [
              [
                "Primary goal",
                "Convert paid / campaign clicks",
                "Organic Google SEO + brand authority",
              ],
              ["Indexable URLs", "1 focused page", "8–30+ targeted pages"],
              ["Timeline", "3–5 business days", "10–21 business days"],
              ["Asahi Studio pricing", "$250 – $350 USD", "$350 – $750 USD"],
            ],
          },
        },
      ],
      faqs: [
        {
          q: "Can a landing page grow into a full website later?",
          a: "Yes. Built on Next.js or Webflow, we simply expand it with dedicated service, pricing, and blog routes.",
        },
        {
          q: "Can a single-page site rank for multiple services on Google?",
          a: "Rarely. Separate URLs with dedicated H1s and metadata dramatically outperform single-page sites in organic search.",
        },
        {
          q: "Which works better for Google Ads?",
          a: "A dedicated landing page matched directly to the ad's offer and keyword.",
        },
        {
          q: "How fast can we launch?",
          a: "3–5 business days for Landing Express; 10–21 days for Growth.",
        },
        {
          q: "Can you recommend the right scope for us?",
          a: "Yes—reach out via our contact page for a quick discovery call.",
        },
      ],
    },
  },
};

export function getBlogPost(slug: string, locale: SeoLocale): BlogPost | null {
  if (!BLOG_SLUGS.includes(slug as BlogSlug)) return null;
  return BLOG_DATA[slug as BlogSlug][locale];
}

export function getAllBlogPosts(locale: SeoLocale): BlogPost[] {
  return BLOG_SLUGS.map((slug) => BLOG_DATA[slug][locale]);
}
