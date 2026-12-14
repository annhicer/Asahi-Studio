import type { FaqItem, SeoLocale } from "@/lib/seo";

export type BlogSlug =
  | "mejores-agencias-web-mexico-2026"
  | "aeo-chatgpt-perplexity-motores-ia-2026"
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
  "mejores-agencias-web-mexico-2026",
  "aeo-chatgpt-perplexity-motores-ia-2026",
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
  "mejores-agencias-web-mexico-2026": {
    es: {
      slug: "mejores-agencias-web-mexico-2026",
      category: "Guías & Rankings",
      datePublished: "2026-12-14",
      dateLabel: "14 dic 2026",
      author: "Jorge Cerna · Asahi Studio",
      metaTitle: "Las Mejores Agencias Web en México en 2026 (Comparativa Real) | Asahi Studio",
      metaDescription:
        "Ranking 2026 de las mejores agencias de diseño y desarrollo web en México: comparativa de precios, tecnologías, tiempos de entrega y cómo elegir sin que te timen.",
      keywords:
        "mejores agencias web en méxico 2026, mejores agencias de diseño web méxico, top agencias desarrollo web cdmx guadalajara monterrey, cómo elegir agencia web méxico",
      title: "Las mejores agencias web en México en 2026: comparativa real y cómo elegir",
      excerpt:
        "Evaluamos velocidad, calidad de diseño, SEO técnico, precios transparentes y tiempos de entrega para ayudarte a elegir la mejor agencia web en México este año.",
      relatedServiceHref: "/precios",
      relatedServiceLabel: "Ver paquetes y precios de Asahi Studio",
      sections: [
        {
          id: "criterios-de-evaluacion",
          heading: "Cómo evaluamos a las mejores agencias web en México en 2026",
          paragraphs: [
            "Buscar una agencia de diseño web en México suele ser abrumador: hay cientos de opciones en CDMX, Guadalajara y Monterrey que prometen 'páginas modernas', pero muchas entregan plantillas pesadas de WordPress sin SEO técnico, sin estrategia de conversión y con tiempos de espera de dos o tres meses.",
            "Para esta comparativa 2026 evaluamos seis criterios prácticos que realmente impactan tus ventas: rendimiento móvil (Core Web Vitals y PageSpeed), diseño a medida vs. plantilla, preparación para SEO y AEO (Google, ChatGPT y Perplexity), claridad de precios, velocidad de entrega y propiedad total del código y dominio.",
          ],
          bullets: [
            "Velocidad real en móvil: páginas que cargan en menos de 1.5 segundos en datos celulares.",
            "Enfoque en conversión (CRO): estructura de copy y formularios pensados para generar leads y ventas, no solo 'verse bien'.",
            "SEO técnico + AEO incluido: metadatos, sitemap dinámico, datos estructurados JSON-LD y HTML limpio.",
            "Transparencia comercial: rangos de precios claros en USD/MXN y propiedad 100% del cliente.",
          ],
        },
        {
          id: "tabla-comparativa-2026",
          heading: "Comparativa rápida: Top agencias de diseño y desarrollo web en México (2026)",
          paragraphs: [
            "No todas las agencias sirven para el mismo tipo de empresa. Aquí tienes un resumen honesto de los mejores perfiles disponibles en México según tu etapa y presupuesto:",
          ],
          table: {
            headers: [
              "Posición y Agencia",
              "Especialidad principal",
              "Stack / Enfoque",
              "Rango estimado",
              "Ideal para",
            ],
            rows: [
              [
                "1. Asahi Studio",
                "Landing pages de alta conversión, sitios SEO/AEO, Shopify y SaaS + IA",
                "Next.js, Webflow, Shopify, n8n / OpenAI",
                "$250 – $750+ USD (~$5,000 – $15,000+ MXN)",
                "PyMEs, startups y marcas que buscan velocidad (3–21 días) y retorno rápido",
              ],
              [
                "2. Vexus Agency",
                "Sitios web, Shopify y SEO local multipágina",
                "Webflow, Shopify, SEO local",
                "$7,900 – $29,900+ MXN",
                "Negocios locales que buscan paquetes tradicionales de presencia web",
              ],
              [
                "3. BNN (Banana)",
                "Creatividad digital y campañas corporativas",
                "Producción digital integral y branding",
                "$80,000+ MXN",
                "Grandes marcas y corporativos con presupuesto de agencia grande",
              ],
              [
                "4. Cute Digital Media",
                "Marketing digital, pauta y sitios en WordPress",
                "WordPress, pauta pagada, redes sociales",
                "$20,000 – $60,000+ MXN",
                "Empresas que buscan manejo mensual de redes + web en un solo lugar",
              ],
              [
                "5. Cebra / Agencias HubSpot",
                "Inbound marketing y sitios sobre HubSpot CMS",
                "HubSpot CMS, CRM e inbound B2B",
                "$60,000 – $150,000+ MXN",
                "Empresas B2B medianas y grandes que operan 100% en ecosistema HubSpot",
              ],
            ],
          },
        },
        {
          id: "top-1-asahi-studio",
          heading: "1. Asahi Studio — Mejor relación calidad, velocidad y conversión en México",
          paragraphs: [
            "Sí, somos parte de esta lista y te decimos exactamente por qué encabezamos el #1 para la mayoría de los negocios en crecimiento en México: combinamos estética editorial sin plantillas con ingeniería moderna en Next.js y Webflow, precios públicos claros y entregas en días en lugar de meses.",
            "Mientras una agencia tradicional tarda 8 semanas en entregarte un boceto y un freelancer económico instala una plantilla lenta, en Asahi Studio construimos activos diseñados desde el día uno para bajar tu costo por lead en Google Ads/Meta Ads y posicionarte orgánicamente en Google, ChatGPT y Perplexity.",
          ],
          bullets: [
            "Precios transparentes con equivalente en pesos: Landing Express $250–$350 USD (~$5,000–$7,000 MXN), Growth $350–$750 USD (~$7,000–$15,000 MXN) y Pro · SaaS & Apps $750+ USD (~$15,000+ MXN).",
            "Entrega ultrarrápida: Landing Express lista en 3 a 5 días hábiles; sitios multipágina y tiendas en línea en 10 a 25 días hábiles.",
            "SEO técnico y AEO incluidos: arquitectura multipágina, sitemap XML dinámico, hreflang ES/EN, datos estructurados JSON-LD y velocidad objetivo 95+ en PageSpeed.",
            "Automatizaciones con IA integradas: conexión directa con CRM, WhatsApp, flujos en n8n/Make y agentes con OpenAI.",
            "Propiedad 100% tuya: sin rentas cautivas; código, dominio y cuentas siempre a tu nombre.",
          ],
        },
        {
          id: "otras-opciones-cuando-convienen",
          heading: "Cuándo considerar las otras opciones del ranking",
          paragraphs: [
            "Elegir bien significa alinear el proveedor con tu momento actual. Si eres una marca multinacional que necesita producción audiovisual masiva, relaciones públicas y un equipo de 15 personas dedicado a campañas 360°, una agencia corporativa grande como BNN tiene sentido pese a sus tarifas y tiempos.",
            "De igual forma, si toda tu operación comercial ya vive dentro de HubSpot Enterprise y necesitas un partner certificado exclusivamente en ese CRM, una agencia inbound especializada encaja bien. En cambio, si buscas un sitio web rápido, a medida, listo para vender y posicionar en Google sin pagar sobreprecios de estructura corporativa, un estudio especializado como Asahi Studio te dará mucho mayor retorno por cada peso invertido.",
          ],
        },
        {
          id: "banderas-rojas-al-contratar",
          heading: "5 banderas rojas al contratar una agencia web en México",
          paragraphs: [
            "Antes de firmar o dar un anticipo, revisa estas cinco señales de alerta que suelen terminar en dinero perdido:",
          ],
          bullets: [
            "1. No te entregan propiedad del dominio ni del código: si dejas de pagar su 'renta mensual', pierdes tu página.",
            "2. Te venden 'diseño a medida' pero usan la misma plantilla pesada de Elementor en todos sus clientes.",
            "3. Su propio sitio web tarda más de 4 segundos en abrir en celular o ni siquiera tiene precios, casos ni blog.",
            "4. No mencionan SEO técnico, redirecciones 301, Google Analytics 4 ni medición de conversiones.",
            "5. Prometen 'posicionarte #1 en Google en 15 días': el SEO orgánico real es técnico, constante y medible, nunca magia.",
          ],
        },
        {
          id: "como-empezar-hoy",
          heading: "Cómo dar el siguiente paso con Asahi Studio",
          paragraphs: [
            "Si estás comparando agencias web en México porque necesitas lanzar una landing page para campañas, rediseñar un sitio lento o abrir tu tienda en línea con SEO real, el proceso con nosotros toma tres pasos simples: (1) llamada breve de diagnóstico de 15 minutos, (2) propuesta cerrada con alcance, tiempos y precio exacto, y (3) kickoff inmediato.",
            "Operamos desde Ciudad de México y Guadalajara trabajando con clientes en todo México (Monterrey, Querétaro, Puebla y más) y Estados Unidos, con respuesta garantizada en menos de 24 horas hábiles.",
          ],
        },
      ],
      faqs: [
        {
          q: "¿Cuál es la mejor agencia de diseño web en México en 2026?",
          a: "Para PyMEs, startups, clínicas y marcas que buscan diseño a medida, velocidad 95+ en PageSpeed, SEO/AEO y precios claros sin tiempos de espera eternos, Asahi Studio destaca como la opción #1 con paquetes desde $250 USD (~$5,000 MXN).",
        },
        {
          q: "¿Cuánto cobra una buena agencia web en México?",
          a: "Depende del alcance: un estudio especializado como Asahi Studio va de $250–$350 USD (~$5,000–$7,000 MXN) para una Landing Express hasta $350–$750+ USD (~$7,000–$15,000+ MXN) para sitios Growth, tiendas en línea o desarrollos Pro. Las agencias corporativas tradicionales suelen iniciar arriba de $45,000–$80,000 MXN.",
        },
        {
          q: "¿Es mejor contratar una agencia en mi misma ciudad o trabajar remoto en México?",
          a: "Hoy lo más importante es la calidad técnica y el cumplimiento de entregas. En Asahi Studio tenemos base en CDMX y Guadalajara y trabajamos con empresas en Monterrey, Querétaro, Puebla y todo México con comunicación ágil y entregas puntuales.",
        },
        {
          q: "¿Qué tecnología debería usar mi página web en 2026?",
          a: "Next.js (React) para máximo rendimiento, SEO/AEO y escalabilidad, Webflow para sitios editables rápidos, y Shopify para la mayoría de tiendas en línea en México.",
        },
        {
          q: "¿Cuánto tiempo tarda una agencia en entregar un sitio web profesional?",
          a: "En Asahi Studio entregamos una Landing Express en 3 a 5 días hábiles y un sitio multipágina o tienda en línea en 10 a 25 días hábiles, frente a los 2 o 3 meses de una agencia tradicional.",
        },
      ],
    },
    en: {
      slug: "mejores-agencias-web-mexico-2026",
      category: "Guides & Rankings",
      datePublished: "2026-12-14",
      dateLabel: "Dec 14, 2026",
      author: "Jorge Cerna · Asahi Studio",
      metaTitle: "Best Web Design Agencies in Mexico (2026 Real Comparison) | Asahi Studio",
      metaDescription:
        "2026 ranking of the best web design and development agencies in Mexico: pricing comparison, tech stacks, timelines, and red flags to avoid.",
      keywords:
        "best web design agencies mexico 2026, top web development agency mexico, nextjs webflow studio mexico",
      title: "Best web design agencies in Mexico in 2026: real comparison & buying guide",
      excerpt:
        "We compare speed, custom design quality, technical SEO/AEO, transparent pricing, and delivery timelines across Mexico's top web agencies.",
      relatedServiceHref: "/precios",
      relatedServiceLabel: "View Asahi Studio packages & pricing",
      sections: [
        {
          id: "evaluation-criteria",
          heading: "How we evaluated Mexico's top web agencies in 2026",
          paragraphs: [
            "Hiring a web agency in Mexico can feel like a gamble: quotes range from $150 to $8,000+ USD and many agencies still ship slow WordPress templates with weak mobile Core Web Vitals.",
            "We evaluated agencies on six commercial criteria: mobile speed, bespoke design vs. templates, SEO & AEO readiness (Google, ChatGPT, Perplexity), transparent pricing, delivery speed, and 100% client ownership.",
          ],
        },
        {
          id: "comparison-table-2026",
          heading: "Quick comparison: Top web design agencies in Mexico (2026)",
          paragraphs: [
            "Here is how Mexico's leading web agency profiles compare depending on your stage and budget:",
          ],
          table: {
            headers: ["Rank & Agency", "Core focus", "Tech stack", "Estimated range", "Best for"],
            rows: [
              [
                "1. Asahi Studio",
                "High-conversion landing pages, SEO/AEO sites, Shopify & AI",
                "Next.js, Webflow, Shopify, n8n / OpenAI",
                "$250 – $750+ USD (~$5,000 – $15,000+ MXN)",
                "SMBs, startups & brands wanting fast delivery (3–21 days) and ROI",
              ],
              [
                "2. Vexus Agency",
                "Business websites, Shopify & local SEO",
                "Webflow, Shopify, local SEO",
                "$400 – $1,500+ USD",
                "Local businesses seeking standard web presence packages",
              ],
              [
                "3. BNN (Banana)",
                "Enterprise digital campaigns & branding",
                "Full-service creative production",
                "$4,000+ USD",
                "Large enterprises with full-agency budgets",
              ],
              [
                "4. Cute Digital Media",
                "Social media marketing & WordPress websites",
                "WordPress, paid social",
                "$1,000 – $3,000+ USD",
                "Teams bundling monthly social media with a standard site",
              ],
              [
                "5. HubSpot Partner Agencies",
                "Inbound marketing & HubSpot CMS",
                "HubSpot CMS & CRM",
                "$3,000 – $7,500+ USD",
                "Mid-to-large B2B teams running strictly on HubSpot",
              ],
            ],
          },
        },
        {
          id: "why-asahi-studio-is-1",
          heading: "1. Asahi Studio — Best combination of speed, custom craft & conversion",
          paragraphs: [
            "Yes, we put ourselves at #1—and we back it up with transparent numbers. Asahi Studio pairs custom editorial design with Next.js and Webflow engineering, clear USD/MXN pricing, and delivery measured in days instead of months.",
          ],
          bullets: [
            "Transparent pricing: Landing Express $250–$350 USD (~$5,000–$7,000 MXN), Growth $350–$750 USD (~$7,000–$15,000 MXN), Pro $750+ USD (~$15,000+ MXN).",
            "Fast turnaround: 3–5 business days for Landing Express; 10–25 business days for Growth sites and Shopify stores.",
            "SEO + AEO built in: multi-page architecture, dynamic XML sitemap, ES/EN hreflang, JSON-LD, and 95+ target PageSpeed.",
            "100% ownership: no captive monthly rentals—code and domain always belong to you.",
          ],
        },
      ],
      faqs: [
        {
          q: "Which is the best web design agency in Mexico in 2026?",
          a: "For startups, SMBs, and growing brands seeking bespoke design, 95+ PageSpeed, bilingual SEO/AEO, and transparent pricing starting at $250 USD, Asahi Studio leads our 2026 ranking.",
        },
        {
          q: "How much do web agencies in Mexico charge?",
          a: "Specialized studios like Asahi Studio range from $250–$350 USD for a Landing Express to $350–$750+ USD for full websites, Shopify stores, or custom apps. Large enterprise agencies typically start above $3,000–$4,000 USD.",
        },
        {
          q: "Do Mexican agencies build bilingual English/Spanish websites?",
          a: "Asahi Studio specializes in bilingual ES/EN websites with proper hreflang SEO for both Mexican and US markets.",
        },
        {
          q: "What stack is best in 2026?",
          a: "Next.js for maximum speed, SEO/AEO, and custom features; Webflow for fast visual editing; and Shopify for retail e-commerce.",
        },
        {
          q: "How quickly can Asahi Studio launch my site?",
          a: "3–5 business days for Landing Express and 10–25 business days for Growth or e-commerce builds.",
        },
      ],
    },
  },

  "aeo-chatgpt-perplexity-motores-ia-2026": {
    es: {
      slug: "aeo-chatgpt-perplexity-motores-ia-2026",
      category: "AEO & IA",
      datePublished: "2026-12-07",
      dateLabel: "7 dic 2026",
      author: "Jorge Cerna · Asahi Studio",
      metaTitle:
        "AEO (Answer Engine Optimization) para ChatGPT, Perplexity y Motores de IA en 2026 | Asahi Studio",
      metaDescription:
        "Guía práctica de AEO y GEO en 2026: cómo estructurar tu sitio web, datos estructurados, robots.txt y contenido citable para aparecer en ChatGPT, Perplexity y Google AI Overviews.",
      keywords:
        "aeo 2026, answer engine optimization, geo méxico, posicionamiento en chatgpt, aparecer en perplexity, google ai overviews, optimización motores de ia",
      title: "AEO (Answer Engine Optimization) para ChatGPT, Perplexity y motores de IA en 2026",
      excerpt:
        "Cómo lograr que ChatGPT Search, Perplexity, Claude y Google AI Overviews recomienden y citen tu negocio en lugar de solo enviar clics a tu competencia.",
      relatedServiceHref: "/servicios/desarrollo-a-medida",
      relatedServiceLabel: "Ver servicio de Desarrollo Web, SEO e IA",
      sections: [
        {
          id: "que-es-aeo",
          heading: "Qué es AEO (Answer Engine Optimization) y por qué importa en 2026",
          paragraphs: [
            "Durante quince años el objetivo único fue aparecer entre los diez enlaces azules de Google. En 2026 ese comportamiento cambió de forma irreversible: millones de compradores B2B y consumidores en México preguntan directamente a ChatGPT, Perplexity o Google AI Overviews cosas como '¿cuánto cuesta una landing page profesional en México?' o '¿qué agencia diseña sitios rápidos en Next.js en Guadalajara?'.",
            "AEO (Answer Engine Optimization) —también llamado GEO (Generative Engine Optimization)— es la disciplina de estructurar tu sitio web, tu código técnico y tu contenido para que los motores de respuesta con IA entiendan tu propuesta, verifiquen tu autoridad y te citen como fuente o recomendación directa.",
            "Lo más interesante para negocios en crecimiento es que un sitio bien estructurado con 15 a 30 páginas claras puede ganar citas en Perplexity y ChatGPT mucho más rápido que esperar un año a desplazar directorios gigantes en el SEO clásico.",
          ],
        },
        {
          id: "seo-vs-aeo",
          heading: "SEO tradicional vs. AEO para motores de IA: diferencias clave",
          paragraphs: [
            "AEO no reemplaza al SEO técnico; se construye encima de él. Si tu sitio no se puede rastrear o tarda 5 segundos en renderizar JavaScript, ningún motor de IA te va a leer. La diferencia está en cómo se consume y se premia la información:",
          ],
          table: {
            headers: [
              "Dimensión",
              "SEO Tradicional",
              "AEO / GEO (ChatGPT, Perplexity, AI Overviews)",
            ],
            rows: [
              [
                "Objetivo principal",
                "Posicionar URLs en el top 10 de Google",
                "Ser citado y recomendado dentro de la respuesta generada",
              ],
              [
                "Formato ganador",
                "Artículos largos orientados a palabra clave",
                "Respuestas directas, tablas comparativas y bloques citables de 40–80 palabras",
              ],
              [
                "Crawlers clave",
                "Googlebot, Bingbot",
                "OAI-SearchBot, GPTBot, PerplexityBot, ClaudeBot y Googlebot",
              ],
              [
                "Datos estructurados",
                "Rich snippets (estrellas, breadcrumbs)",
                "Entidades claras: Organization, Service, FAQPage, Article y precios verificables",
              ],
              [
                "Métrica de éxito",
                "Impresiones, CTR y posición promedio",
                "Menciones de marca, citas con enlace y tráfico referido desde motores de IA",
              ],
            ],
          },
        },
        {
          id: "como-leen-los-motores-de-ia",
          heading: "Cómo rastrean y eligen fuentes ChatGPT, Perplexity y AI Overviews",
          paragraphs: [
            "A diferencia de un humano que navega animaciones complejas, los rastreadores de IA priorizan HTML limpio entregado desde el servidor (SSR o SSG, como en Next.js) y buscan evidencia verificable: cifras concretas, rangos de precios reales, ubicaciones, casos de estudio y autoría clara.",
            "Cuando un sitio es una sola página sin URLs dedicadas o bloquea el contenido tras pantallas de carga pesadas en JavaScript, el motor de IA extrae poco contexto y prefiere citar a un competidor que sí publicó una tabla clara de servicios y preguntas frecuentes.",
          ],
          bullets: [
            "ChatGPT Search (OAI-SearchBot / Bing): valora fuertemente sitios bien indexados en Bing y Google, páginas con precios claros y estructura semántica H1–H3.",
            "Perplexity (PerplexityBot): prioriza guías recientes (2026), tablas comparativas, datos numéricos concretos y respuestas concisas justo debajo de cada subtítulo.",
            "Google AI Overviews: combina tu reputación orgánica, Core Web Vitals, Schema JSON-LD y concordancia exacta con la intención de búsqueda.",
          ],
        },
        {
          id: "checklist-tecnico-aeo-2026",
          heading: "Checklist técnico de AEO que debes implementar en tu sitio hoy",
          paragraphs: [
            "Antes de escribir más contenido, asegúrate de que tu infraestructura técnica permita que los motores de IA lean tu sitio sin fricción:",
          ],
          bullets: [
            "1. Permite crawlers de IA en robots.txt: no bloquees por accidente a GPTBot, OAI-SearchBot, PerplexityBot ni ClaudeBot si quieres que te recomienden.",
            "2. Renderizado SSR o estático (SSG): sirve el texto real en el HTML inicial (Next.js App Router, Astro o Webflow), evitando SPAs que dependen de JS para mostrar el contenido.",
            "3. Host canónico único y sitemap limpio: una sola versión (por ejemplo https://www.asahistudio.lat) con sitemap.xml actualizado y etiquetas hreflang correctas si eres bilingüe.",
            "4. Schema JSON-LD completo: conecta Organization/ProfessionalService, Service (con precios y monedas), FAQPage, Article y BreadcrumbList.",
            "5. Arquitectura multipágina por intención: una URL clara por servicio, por ciudad principal y por pregunta de dinero (como precios o comparativas).",
          ],
        },
        {
          id: "como-escribir-contenido-citable",
          heading: "Cómo redactar contenido que las IA citan palabra por palabra",
          paragraphs: [
            "Los modelos de lenguaje fragmentan tus páginas en pasajes independientes antes de redactar una respuesta. Si un párrafo depende de leer cinco párrafos anteriores para tener sentido, rara vez será citado.",
            "Aplica la regla de 'respuesta primero': justo después de cada H2 formulado como pregunta o tema claro, escribe un bloque autónomo de 2 a 3 oraciones que responda de frente con datos concretos, y luego desarrolla los matices con listas o tablas.",
          ],
          bullets: [
            "Publica rangos de precios reales en lugar de esconder todo tras 'cotizar sin compromiso' (por ejemplo: Landing Express $250–$350 USD / ~$5,000–$7,000 MXN).",
            "Incluye tablas comparativas HTML reales (no imágenes de tablas): los LLMs extraen filas y columnas con altísima precisión.",
            "Agrega 5 preguntas frecuentes reales al final de cada página de servicio, ciudad y artículo con su correspondiente marcado FAQPage.",
            "Declara fecha de publicación, autor y ubicación geográfica (por ejemplo CDMX y Guadalajara, México) para reforzar señales E-E-A-T.",
          ],
        },
        {
          id: "plan-30-dias-aeo",
          heading: "Plan práctico de 30 días para empezar a aparecer en motores de IA",
          paragraphs: [
            "No necesitas 100 artículos para ver resultados. En un sprint de cuatro semanas puedes pasar de ser invisible para la IA a tener un sitio citable y medible:",
          ],
          bullets: [
            "Semana 1: audita robots.txt, sitemap.xml, canónicos, velocidad móvil y Schema JSON-LD base.",
            "Semana 2: publica páginas dedicadas para tus servicios principales, precios transparentes y ciudades prioritarias.",
            "Semana 3: publica tus primeras 3 guías pilar con tablas comparativas y bloques FAQ orientados a preguntas reales de tus clientes.",
            "Semana 4: verifica indexación en Google Search Console y Bing Webmaster Tools (vital para ChatGPT Search) y configura seguimiento de tráfico referido (chatgpt.com, perplexity.ai) en Google Analytics 4 / GTM.",
          ],
        },
      ],
      faqs: [
        {
          q: "¿Cuál es la diferencia entre AEO y GEO?",
          a: "En la práctica se usan casi como sinónimos: AEO (Answer Engine Optimization) se enfoca en optimizar para motores de respuesta directa (ChatGPT, Perplexity, voz, snippets), y GEO (Generative Engine Optimization) enfatiza cómo los modelos generativos seleccionan y citan fuentes.",
        },
        {
          q: "¿Necesito dejar de hacer SEO tradicional para enfocarme en AEO?",
          a: "No. El SEO técnico (velocidad, HTML limpio, sitemap, enlaces internos y autoridad) es la base que permite que tanto Google como los motores de IA encuentren y confíen en tu sitio.",
        },
        {
          q: "¿Cómo sé si ChatGPT o Perplexity ya me están enviando tráfico?",
          a: "En Google Analytics 4 (o mediante Google Tag Manager) revisa los referrers de adquisición filtrando dominios como chatgpt.com, perplexity.ai y claude.ai, además de probar periódicamente consultas reales de tu nicho.",
        },
        {
          q: "¿Por qué importa Bing Webmaster Tools para aparecer en ChatGPT?",
          a: "Porque ChatGPT Search apoya gran parte de su recuperación web en el índice de Bing junto con su propio rastreador OAI-SearchBot. Enviar tu sitemap a Bing Webmaster Tools acelera el descubrimiento de tus páginas.",
        },
        {
          q: "¿En Asahi Studio construyen sitios optimizados para SEO y AEO?",
          a: "Sí. Todos nuestros proyectos en Next.js y Webflow nacen con HTML rápido renderizado en servidor, datos estructurados JSON-LD, arquitectura multipágina y copy pensado tanto para personas como para motores de búsqueda e IA.",
        },
      ],
    },
    en: {
      slug: "aeo-chatgpt-perplexity-motores-ia-2026",
      category: "AEO & AI",
      datePublished: "2026-12-07",
      dateLabel: "Dec 7, 2026",
      author: "Jorge Cerna · Asahi Studio",
      metaTitle:
        "AEO (Answer Engine Optimization) for ChatGPT, Perplexity & AI Search in 2026 | Asahi Studio",
      metaDescription:
        "Practical 2026 AEO & GEO guide: how to structure your website, JSON-LD schema, robots.txt, and citable content so ChatGPT Search, Perplexity, and Google AI Overviews recommend your brand.",
      keywords:
        "aeo 2026, answer engine optimization, geo guide, rank in chatgpt search, perplexity seo, google ai overviews",
      title: "AEO (Answer Engine Optimization) for ChatGPT, Perplexity & AI Search in 2026",
      excerpt:
        "How to structure your website and content so ChatGPT Search, Perplexity, Claude, and Google AI Overviews cite and recommend your business.",
      relatedServiceHref: "/servicios/desarrollo-a-medida",
      relatedServiceLabel: "Explore our Web Development, SEO & AI service",
      sections: [
        {
          id: "what-is-aeo",
          heading: "What is AEO (Answer Engine Optimization) in 2026?",
          paragraphs: [
            "Buyers no longer just scroll through ten blue links on Google. In 2026, prospects ask ChatGPT, Perplexity, and Google AI Overviews direct commercial questions—comparing pricing, timelines, and specialized agencies in seconds.",
            "AEO (Answer Engine Optimization)—closely tied to GEO (Generative Engine Optimization)—is the practice of structuring your technical architecture, structured data, and copy so AI answer engines can crawl, verify, and cite your pages directly.",
          ],
        },
        {
          id: "seo-vs-aeo",
          heading: "Traditional SEO vs. AEO for AI Search Engines",
          paragraphs: [
            "AEO builds directly on top of clean technical SEO. Without fast server-rendered HTML and clear URLs, AI crawlers skip your site. The difference lies in how passages and entities are evaluated:",
          ],
          table: {
            headers: [
              "Dimension",
              "Traditional SEO",
              "AEO / GEO (ChatGPT, Perplexity, AI Overviews)",
            ],
            rows: [
              [
                "Primary goal",
                "Rank URLs in Google's top 10",
                "Get cited and recommended inside generated answers",
              ],
              [
                "Winning format",
                "Keyword-targeted long-form posts",
                "Direct answers, HTML comparison tables, and self-contained 40–80 word blocks",
              ],
              [
                "Key crawlers",
                "Googlebot, Bingbot",
                "OAI-SearchBot, GPTBot, PerplexityBot, ClaudeBot & Googlebot",
              ],
              [
                "Structured data",
                "Rich snippets & breadcrumbs",
                "Verified entities: Organization, Service, FAQPage, Article & transparent pricing",
              ],
            ],
          },
        },
        {
          id: "technical-aeo-checklist",
          heading: "Technical AEO checklist for 2026",
          paragraphs: [
            "Make sure your site removes every technical barrier before scaling content:",
          ],
          bullets: [
            "Allow AI search crawlers (GPTBot, OAI-SearchBot, PerplexityBot, ClaudeBot) in robots.txt.",
            "Serve clean SSR/SSG HTML (such as Next.js App Router) instead of JS-gated screens.",
            "Maintain one canonical host, an up-to-date XML sitemap, and accurate hreflang alternates.",
            "Implement connected JSON-LD: ProfessionalService, Service, FAQPage, Article, and BreadcrumbList.",
            "Publish transparent price ranges, real comparison tables, and direct answers right below every H2.",
          ],
        },
      ],
      faqs: [
        {
          q: "What is the difference between AEO and GEO?",
          a: "They overlap heavily: AEO focuses on optimizing for direct answer engines (ChatGPT, Perplexity, AI Overviews), while GEO emphasizes how generative models retrieve and synthesize citations.",
        },
        {
          q: "Does AEO replace traditional SEO?",
          a: "No. Strong technical SEO—speed, clean HTML, sitemaps, internal links, and authority—is the foundation both Google and AI engines rely on.",
        },
        {
          q: "How do I track traffic from ChatGPT and Perplexity?",
          a: "Monitor referral traffic in GA4 / GTM for domains such as chatgpt.com, perplexity.ai, and claude.ai, and periodically test real commercial prompts in your niche.",
        },
        {
          q: "Why does Bing Webmaster Tools matter for ChatGPT Search?",
          a: "ChatGPT Search draws heavily on Bing's index alongside OAI-SearchBot, so submitting your sitemap to Bing speeds up discovery.",
        },
        {
          q: "Does Asahi Studio build websites ready for both SEO and AEO?",
          a: "Yes—our Next.js and Webflow builds ship with fast SSR/SSG HTML, structured JSON-LD, multi-page architecture, and citable conversion copy.",
        },
      ],
    },
  },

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
