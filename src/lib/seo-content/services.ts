import type { FaqItem, SeoLocale } from "@/lib/seo";

export type ServiceSlug =
  "landing-pages" | "diseno-web" | "tiendas-en-linea" | "desarrollo-a-medida";

export type ServiceContent = {
  slug: ServiceSlug;
  jp: string;
  startingPriceUsd: string;
  priceDisplayUsd: string;
  priceDisplayMxn: string;
  delivery: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  eyebrow: string;
  h1: string;
  lead: string;
  introTitle: string;
  introParagraphs: string[];
  deliverablesTitle: string;
  deliverables: string[];
  idealForTitle: string;
  idealFor: string[];
  metrics: { value: string; label: string }[];
  faqs: FaqItem[];
};

export const SERVICE_SLUGS: ServiceSlug[] = [
  "landing-pages",
  "diseno-web",
  "tiendas-en-linea",
  "desarrollo-a-medida",
];

const SERVICES_DATA: Record<ServiceSlug, Record<SeoLocale, ServiceContent>> = {
  "landing-pages": {
    es: {
      slug: "landing-pages",
      jp: "速",
      startingPriceUsd: "250",
      priceDisplayUsd: "$250 – $750 USD",
      priceDisplayMxn: "~$5,000 – $15,000 MXN",
      delivery: "3–5 días hábiles",
      metaTitle: "Landing Pages que Convierten en México | Asahi Studio",
      metaDescription:
        "Diseñamos landing pages de alta conversión en México desde $250 USD (~$5,000 MXN). Sin plantillas, entrega en 3–5 días hábiles, SEO técnico y velocidad 95+ en PageSpeed.",
      keywords:
        "landing pages que convierten, landing pages méxico, diseño de landing page, agencia landing pages méxico, optimización de landing page",
      eyebrow: "Servicio · ランディングページ",
      h1: "Landing pages que convierten visitantes en clientes.",
      lead: "Diseñamos y desarrollamos landing pages a medida en México pensadas para bajar tu costo por lead en Google Ads, Meta Ads y tráfico orgánico. Entrega desde 3 días hábiles.",
      introTitle: "Por qué una landing page dedicada supera a un sitio genérico",
      introParagraphs: [
        "Cuando envías tráfico pagado o de búsqueda a una página genérica con diez distracciones, pierdes hasta el 70% de tu inversión antes de que el usuario entienda tu oferta. Una landing page estratégica elimina la fricción y guía al visitante paso a paso hacia una sola acción: cotizar, agendar o comprar.",
        "En Asahi Studio combinamos copywriting de respuesta directa, diseño editorial sin plantillas e ingeniería rápida en Next.js o Webflow. Cada página nace con SEO técnico base, eventos de conversión en Google Analytics y formularios conectados a tu correo o CRM.",
      ],
      deliverablesTitle: "Qué incluye tu landing page",
      deliverables: [
        "Arquitectura de persuasión y copy estratégico enfocado en conversión",
        "Diseño personalizado mobile-first (sin plantillas genéricas)",
        "Desarrollo ultrarrápido en Next.js o Webflow (95+ en PageSpeed)",
        "SEO técnico base: metadatos, estructura semántica y Schema JSON-LD",
        "Formularios conectados a tu correo, WhatsApp o CRM",
        "Integración con Google Analytics 4 y eventos de conversión",
        "Opción de test A/B por bloques y flujos de email en paquete Growth",
      ],
      idealForTitle: "Ideal para",
      idealFor: [
        "Negocios que corren campañas en Google Ads o Meta Ads y quieren bajar su CPL",
        "Lanzamientos de productos, cursos, servicios B2B o clínicas privadas",
        "Empresas que necesitan validar una oferta rápido (3 a 5 días hábiles)",
      ],
      metrics: [
        { value: "3–5 días", label: "Entrega Express" },
        { value: "95+", label: "PageSpeed objetivo" },
        { value: "$250 USD", label: "Desde (~$5,000 MXN)" },
      ],
      faqs: [
        {
          q: "¿Cuánto cuesta una landing page profesional en México?",
          a: "Nuestro paquete Landing Express va de $250 a $350 USD (~$5,000 a $7,000 MXN) y el paquete Growth (con casos de éxito, test A/B y email marketing) de $350 a $750 USD (~$7,000 a $15,000 MXN).",
        },
        {
          q: "¿En cuánto tiempo entregan la landing page?",
          a: "Una Landing Express se entrega en 3 a 5 días hábiles una vez aprobada la información inicial. Una landing Growth toma entre 7 y 14 días hábiles.",
        },
        {
          q: "¿Incluyen el copywriting y los textos?",
          a: "Sí. Estructuramos y redactamos el copy enfocado en conversión (titular, propuesta de valor, objeciones y llamados a la acción). Si ya tienes textos, los optimizamos.",
        },
        {
          q: "¿Puedo conectar la landing con WhatsApp, Google Ads o mi CRM?",
          a: "Totalmente. Conectamos formularios a tu correo, CRM (HubSpot, Pipedrive, Notion, Supabase), botón directo a WhatsApp y medición de conversiones para Google Ads y Meta Pixel.",
        },
        {
          q: "¿Usan plantillas de WordPress o Elementor?",
          a: "No. Diseñamos a medida y desarrollamos en Next.js o Webflow para lograr tiempos de carga menores a 1 segundo, código limpio y excelente puntuación en Core Web Vitals.",
        },
      ],
    },
    en: {
      slug: "landing-pages",
      jp: "速",
      startingPriceUsd: "250",
      priceDisplayUsd: "$250 – $750 USD",
      priceDisplayMxn: "~$5,000 – $15,000 MXN",
      delivery: "3–5 business days",
      metaTitle: "High-Conversion Landing Pages in Mexico | Asahi Studio",
      metaDescription:
        "Custom high-conversion landing pages starting at $250 USD (~$5,000 MXN). Zero templates, 3–5 business day delivery, technical SEO, and 95+ PageSpeed.",
      keywords:
        "high conversion landing pages, landing page design mexico, custom landing pages, webflow nextjs landing page",
      eyebrow: "Service · ランディングページ",
      h1: "Landing pages that turn clicks into customers.",
      lead: "We design and engineer custom landing pages built to lower your cost per lead on Google Ads, Meta Ads, and organic search. Delivered in as little as 3 business days.",
      introTitle: "Why a dedicated landing page outperforms a generic website",
      introParagraphs: [
        "Sending paid or search traffic to a cluttered homepage wastes up to 70% of your ad spend before visitors understand your offer. A strategic landing page removes friction and guides visitors toward one clear action: request a quote, book a call, or buy.",
        "At Asahi Studio we pair direct-response copywriting, custom editorial design, and fast Next.js or Webflow engineering—complete with technical SEO, GA4 conversion tracking, and CRM integration.",
      ],
      deliverablesTitle: "What is included",
      deliverables: [
        "Persuasion architecture and conversion-focused copywriting",
        "Custom mobile-first design (no recycled templates)",
        "Fast Next.js or Webflow build targeting 95+ PageSpeed",
        "Technical SEO foundations: metadata, semantic headings, JSON-LD",
        "Forms connected to email, WhatsApp, or your CRM",
        "Google Analytics 4 and conversion event tracking",
        "Optional A/B testing blocks and email flows in our Growth tier",
      ],
      idealForTitle: "Best suited for",
      idealFor: [
        "Businesses running Google Ads or Meta Ads looking to reduce CPL",
        "Product launches, B2B services, clinics, and lead-generation offers",
        "Teams that need to validate an offer fast (3–5 business days)",
      ],
      metrics: [
        { value: "3–5 days", label: "Express delivery" },
        { value: "95+", label: "Target PageSpeed" },
        { value: "$250 USD", label: "Starting (~$5,000 MXN)" },
      ],
      faqs: [
        {
          q: "How much does a custom landing page cost?",
          a: "Landing Express ranges from $250 to $350 USD (~$5,000–$7,000 MXN), while our Growth package (with case studies, A/B testing, and email automation) ranges from $350 to $750 USD (~$7,000–$15,000 MXN).",
        },
        {
          q: "How fast can you deliver?",
          a: "Landing Express ships in 3–5 business days after kickoff. Growth projects typically take 7–14 business days.",
        },
        {
          q: "Is copywriting included?",
          a: "Yes. We write conversion-focused copy tailored to your offer, or refine your existing messaging.",
        },
        {
          q: "Can you integrate WhatsApp, Google Ads, or a CRM?",
          a: "Yes—we connect forms to email, CRMs, WhatsApp, GA4, Google Ads conversions, and Meta Pixel.",
        },
        {
          q: "Do you use WordPress templates?",
          a: "No. Every page is custom designed and built on Next.js or Webflow for sub-second loads and strong Core Web Vitals.",
        },
      ],
    },
  },

  "diseno-web": {
    es: {
      slug: "diseno-web",
      jp: "美",
      startingPriceUsd: "350",
      priceDisplayUsd: "$350 – $750 USD",
      priceDisplayMxn: "~$7,000 – $15,000 MXN",
      delivery: "10–21 días hábiles",
      metaTitle: "Diseño y Desarrollo Web en México | Sitios Profesionales | Asahi Studio",
      metaDescription:
        "Diseño de páginas web profesionales en México con SEO técnico, velocidad optimizada y arquitectura multipágina. Paquetes desde $350 USD (~$7,000 MXN).",
      keywords:
        "diseño web méxico, diseño de páginas web méxico, agencia diseño web méxico, rediseño de página web, páginas web profesionales",
      eyebrow: "Servicio · ウェブデザイン",
      h1: "Diseño y desarrollo web en México pensado para posicionar y vender.",
      lead: "Construimos sitios web corporativos, portafolios y plataformas editoriales en Next.js y Webflow con arquitectura SEO multipágina, diseño atemporal y rendimiento real.",
      introTitle: "Un sitio web que trabaja por ti en Google las 24 horas",
      introParagraphs: [
        "Muchos sitios corporativos fallan por dos razones: parecen una plantilla idéntica a la competencia o están mal construidos para Google (lentos, sin jerarquía de encabezados y sin páginas de servicio indexables).",
        "En Asahi Studio diseñamos tu sitio web como un activo comercial: estructura clara de servicios, velocidad optimizada en móvil, SEO técnico listo para posicionar en México y una identidad visual que eleva la percepción de tu marca desde el primer segundo.",
      ],
      deliverablesTitle: "Qué incluye nuestro diseño web",
      deliverables: [
        "Arquitectura de información y mapa del sitio orientado a SEO",
        "Diseño UI/UX a medida con sistema tipográfico y de marca consistente",
        "Desarrollo responsivo en Next.js o Webflow con animaciones fluidas",
        "Optimización de Core Web Vitals (LCP, CLS, INP) e imágenes WebP",
        "Metadatos, Open Graph, sitemap dinámico y Schema JSON-LD",
        "Integración con formularios, WhatsApp, calendario y analítica",
        "2 rondas de revisiones y acompañamiento al lanzamiento",
      ],
      idealForTitle: "Ideal para",
      idealFor: [
        "Empresas y despachos que buscan renovar una web lenta o desactualizada",
        "Marcas B2B y estudios que necesitan credibilidad inmediata y captación orgánica",
        "Negocios en México que quieren posicionar múltiples servicios en Google",
      ],
      metrics: [
        { value: "10–21 días", label: "Tiempo de entrega" },
        { value: "100%", label: "Diseño a medida" },
        { value: "$350 USD", label: "Desde (~$7,000 MXN)" },
      ],
      faqs: [
        {
          q: "¿Cuánto cuesta un sitio web profesional en México?",
          a: "Un sitio web estratégico en paquete Growth va de $350 a $750 USD (~$7,000 a $15,000 MXN). Si necesitas integraciones complejas, dashboards o arquitectura a medida, entra en Pro desde $750+ USD (~$15,000+ MXN).",
        },
        {
          q: "¿También hacen rediseño de páginas web existentes?",
          a: "Sí. Auditamos tu sitio actual, conservamos tus URLs posicionadas mediante redirecciones 301 cuando aplica y migramos a una arquitectura más rápida y enfocada en conversión.",
        },
        {
          q: "¿El sitio queda optimizado para Google (SEO)?",
          a: "Sí. Todos los sitios incluyen SEO técnico base: títulos y meta descripciones únicas, jerarquía H1–H3, sitemap XML, robots.txt, datos estructurados JSON-LD y velocidad móvil optimizada.",
        },
        {
          q: "¿Podré editar textos o proyectos después?",
          a: "Sí. Podemos conectarlo a un CMS visual (Webflow CMS o panel administrativo en Supabase/Next.js) para que actualices contenido sin depender de código.",
        },
        {
          q: "¿El dominio y hosting están incluidos?",
          a: "Te asesoramos para registrar el dominio a tu nombre (tú siempre eres 100% dueño) y desplegamos en infraestructura moderna como Vercel o Webflow con SSL incluido.",
        },
      ],
    },
    en: {
      slug: "diseno-web",
      jp: "美",
      startingPriceUsd: "350",
      priceDisplayUsd: "$350 – $750 USD",
      priceDisplayMxn: "~$7,000 – $15,000 MXN",
      delivery: "10–21 business days",
      metaTitle: "Web Design & Development in Mexico | Custom Websites | Asahi Studio",
      metaDescription:
        "Custom web design and development in Mexico with technical SEO, fast mobile performance, and multi-page architecture. Starting at $350 USD (~$7,000 MXN).",
      keywords:
        "web design mexico, website development mexico, custom websites, website redesign, nextjs webflow studio",
      eyebrow: "Service · ウェブデザイン",
      h1: "Custom web design & development built to rank and convert.",
      lead: "We build multi-page business websites, portfolios, and editorial sites on Next.js and Webflow with clean SEO architecture, distinct visual identity, and fast load times.",
      introTitle: "A website that works for you on Google 24/7",
      introParagraphs: [
        "Most business websites underperform for two reasons: they look like a generic template, or they lack the technical SEO structure Google needs to rank them.",
        "We design your site as a revenue asset—clear service pages, strong mobile Core Web Vitals, structured data, and a refined brand presence.",
      ],
      deliverablesTitle: "What is included",
      deliverables: [
        "SEO-driven information architecture and sitemap",
        "Bespoke UI/UX design system tailored to your brand",
        "Responsive Next.js or Webflow development",
        "Core Web Vitals optimization and modern WebP assets",
        "Metadata, Open Graph, dynamic sitemap, and JSON-LD schema",
        "Forms, WhatsApp, booking, and analytics integrations",
        "2 rounds of revisions and launch support",
      ],
      idealForTitle: "Best suited for",
      idealFor: [
        "Companies redesigning a slow or outdated website",
        "B2B brands and studios looking for credibility and organic leads",
        "Businesses targeting multiple services and locations on Google",
      ],
      metrics: [
        { value: "10–21 days", label: "Typical timeline" },
        { value: "100%", label: "Custom designed" },
        { value: "$350 USD", label: "Starting (~$7,000 MXN)" },
      ],
      faqs: [
        {
          q: "How much does a custom website cost?",
          a: "Our Growth tier ranges from $350 to $750 USD (~$7,000–$15,000 MXN), and complex multi-system websites start at $750+ USD (~$15,000+ MXN).",
        },
        {
          q: "Do you handle website redesigns?",
          a: "Yes. We audit your current site, preserve rankings with proper redirects, and rebuild on a faster, conversion-ready stack.",
        },
        {
          q: "Is technical SEO included?",
          a: "Yes—unique titles and meta descriptions, semantic headings, XML sitemap, robots.txt, JSON-LD, and mobile speed optimization.",
        },
        {
          q: "Can my team edit content after launch?",
          a: "Yes. We can wire up Webflow CMS or a custom admin dashboard so your team can publish updates easily.",
        },
        {
          q: "Do I own my domain and code?",
          a: "Always 100%. We set up domain, hosting, and repositories directly under your ownership.",
        },
      ],
    },
  },

  "tiendas-en-linea": {
    es: {
      slug: "tiendas-en-linea",
      jp: "商",
      startingPriceUsd: "500",
      priceDisplayUsd: "$500 – $750+ USD",
      priceDisplayMxn: "~$10,000 – $15,000+ MXN",
      delivery: "14–25 días hábiles",
      metaTitle: "Tiendas en Línea y E-commerce en México | Shopify y Next.js | Asahi Studio",
      metaDescription:
        "Creamos tiendas en línea en México con Shopify o Next.js. Checkout optimizado, pagos con Stripe y Mercado Pago, SEO para productos y recuperación de carritos.",
      keywords:
        "tiendas en línea méxico, e-commerce méxico, tienda shopify méxico, crear tienda online méxico, desarrollo ecommerce",
      eyebrow: "Servicio · Eコマース",
      h1: "Tiendas en línea y e-commerce en México diseñadas para vender más.",
      lead: "Construimos tiendas online en Shopify o catálogos custom en Next.js con checkout sin fricción, pasarelas de pago locales (Stripe, Mercado Pago, PayPal) y SEO técnico por producto.",
      introTitle: "Vende en línea sin perder clientes en el checkout",
      introParagraphs: [
        "En México, más del 75% de las visitas a tiendas online llegan desde celular. Si tu catálogo tarda en cargar o el checkout pide demasiados pasos, el comprador abandona el carrito.",
        "Diseñamos experiencias de e-commerce mobile-first con fichas de producto persuasivas, carga instantánea, envíos configurados para México (Skydropx, Envia, tarifas locales) y automatizaciones de recuperación de carritos por correo o WhatsApp.",
      ],
      deliverablesTitle: "Qué incluye tu tienda en línea",
      deliverables: [
        "Diseño de tienda en Shopify o storefront custom en Next.js",
        "Fichas de producto optimizadas para conversión y SEO (Schema Product)",
        "Pasarelas de pago para México: Stripe, Mercado Pago, PayPal, OXXO/SPEI",
        "Configuración de envíos nacionales, impuestos y correos transaccionales",
        "Flujos de recuperación de carritos abandonados",
        "Medición de embudo e-commerce en GA4 y Meta Conversions API",
        "Capacitación para gestionar inventario, pedidos y cupones",
      ],
      idealForTitle: "Ideal para",
      idealFor: [
        "Marcas D2C de moda, belleza, suplementos, alimentos o lifestyle en México",
        "Negocios físicos que quieren abrir su canal de venta online profesional",
        "Tiendas actuales con baja conversión que necesitan optimizar su checkout",
      ],
      metrics: [
        { value: "14–25 días", label: "Lanzamiento" },
        { value: "Mobile 1st", label: "Checkout rápido" },
        { value: "$500+ USD", label: "Desde (~$10,000 MXN)" },
      ],
      faqs: [
        {
          q: "¿Conviene más Shopify o una tienda a medida en Next.js?",
          a: "Para el 80% de las marcas en México, Shopify es ideal por su gestión de inventario, envíos y pagos listos. Next.js es mejor cuando necesitas reglas de negocio especiales, catálogos B2B complejos o integraciones custom.",
        },
        {
          q: "¿Qué métodos de pago puedo aceptar en México?",
          a: "Configuramos tarjetas de crédito/débito (Stripe, Shopify Payments, Mercado Pago), meses sin intereses, PayPal y pagos en efectivo (OXXO) o transferencia SPEI.",
        },
        {
          q: "¿La tienda incluye SEO para aparecer en Google?",
          a: "Sí. Estructuramos colecciones, URLs limpias, metadatos por producto, sitemap automático y marcado estructurado para que tus productos puedan aparecer en resultados enriquecidos.",
        },
        {
          q: "¿Puedo migrar mi tienda actual de WooCommerce o Tiendanube?",
          a: "Sí. Migramos productos, clientes y redirecciones SEO para que no pierdas posicionamiento durante el cambio.",
        },
        {
          q: "¿Cuánto cuesta crear una tienda en línea?",
          a: "Dependiendo del tamaño del catálogo y si es Shopify o desarrollo a medida, los proyectos van desde $500–$750 USD (~$10,000–$15,000 MXN) en adelante.",
        },
      ],
    },
    en: {
      slug: "tiendas-en-linea",
      jp: "商",
      startingPriceUsd: "500",
      priceDisplayUsd: "$500 – $750+ USD",
      priceDisplayMxn: "~$10,000 – $15,000+ MXN",
      delivery: "14–25 business days",
      metaTitle: "E-commerce & Online Stores in Mexico | Shopify & Next.js | Asahi Studio",
      metaDescription:
        "High-converting Shopify and Next.js online stores for Mexico and LATAM. Optimized mobile checkout, Stripe & Mercado Pago, and product SEO.",
      keywords:
        "ecommerce mexico, shopify agency mexico, online store development, nextjs ecommerce",
      eyebrow: "Service · Eコマース",
      h1: "Online stores & e-commerce built for higher conversion.",
      lead: "We build Shopify stores and custom Next.js storefronts with frictionless mobile checkout, local payment gateways (Stripe, Mercado Pago, PayPal), and product-level SEO.",
      introTitle: "Sell online without losing buyers at checkout",
      introParagraphs: [
        "Over 75% of e-commerce traffic in Mexico browses on mobile. Slow product pages and clunky checkouts kill conversion before payment.",
        "We design mobile-first storefronts with persuasive product pages, fast load times, local shipping integrations, and abandoned-cart recovery flows.",
      ],
      deliverablesTitle: "What is included",
      deliverables: [
        "Shopify store setup or custom Next.js storefront",
        "Conversion-focused product pages with Product JSON-LD",
        "Payment gateways: Stripe, Mercado Pago, PayPal, and local options",
        "Shipping rules, taxes, and transactional emails",
        "Abandoned cart recovery flows",
        "GA4 e-commerce funnel and Meta Pixel / CAPI tracking",
        "Hands-on walkthrough to manage inventory and orders",
      ],
      idealForTitle: "Best suited for",
      idealFor: [
        "D2C brands in beauty, apparel, wellness, and specialty goods",
        "Brick-and-mortar businesses launching an online sales channel",
        "Existing stores looking to improve mobile checkout conversion",
      ],
      metrics: [
        { value: "14–25 days", label: "Time to launch" },
        { value: "Mobile 1st", label: "Fast checkout" },
        { value: "$500+ USD", label: "Starting (~$10,000 MXN)" },
      ],
      faqs: [
        {
          q: "Should I choose Shopify or custom Next.js?",
          a: "Shopify fits most retail brands thanks to built-in inventory and fulfillment. Custom Next.js is ideal for B2B catalogs, subscriptions, or custom checkout logic.",
        },
        {
          q: "Which payment gateways do you support?",
          a: "Stripe, Mercado Pago, PayPal, credit/debit cards, and local Mexican payment options.",
        },
        {
          q: "Is product SEO included?",
          a: "Yes—clean collection URLs, product metadata, sitemaps, and structured data.",
        },
        {
          q: "Can you migrate my store from WooCommerce?",
          a: "Yes. We migrate products and preserve SEO equity with 301 redirects.",
        },
        {
          q: "How much does an online store cost?",
          a: "Stores typically start at $500–$750+ USD (~$10,000–$15,000+ MXN) depending on catalog size and custom integrations.",
        },
      ],
    },
  },

  "desarrollo-a-medida": {
    es: {
      slug: "desarrollo-a-medida",
      jp: "創",
      startingPriceUsd: "750",
      priceDisplayUsd: "$750+ USD",
      priceDisplayMxn: "~$15,000+ MXN",
      delivery: "15–30 días hábiles",
      metaTitle: "Desarrollo Web a Medida, SaaS y Automatizaciones con IA en México | Asahi Studio",
      metaDescription:
        "Desarrollo web a medida en Next.js, Supabase, APIs, dashboards, membresías y automatizaciones con IA (n8n, OpenAI, WhatsApp API). Proyectos Pro desde $750+ USD.",
      keywords:
        "desarrollo web a medida méxico, desarrollo next.js méxico, automatización con ia méxico, desarrollo saas méxico, n8n make openai",
      eyebrow: "Servicio · カスタム開発 & AI",
      h1: "Desarrollo web a medida, SaaS y automatizaciones con IA.",
      lead: "Ingeniería seria en Next.js, TypeScript y Supabase para plataformas con dashboards, membresías, pagos recurrentes y flujos inteligentes con OpenAI, n8n y WhatsApp API.",
      introTitle: "Cuando una página normal se queda corta, construimos el sistema completo",
      introParagraphs: [
        "Si tu operación depende de hojas de cálculo manuales, procesos repetitivos en WhatsApp o software genérico que no se adapta a tu negocio, una solución a medida te devuelve decenas de horas a la semana y te permite escalar sin multiplicar costos.",
        "Desarrollamos MVPs, portales de clientes, paneles administrativos y agentes de IA conectados a tus bases de datos y CRM, con arquitectura segura, código mantenible y despliegue en la nube.",
      ],
      deliverablesTitle: "Capacidades técnicas",
      deliverables: [
        "Aplicaciones web y SaaS en Next.js, React y TypeScript",
        "Bases de datos, autenticación y APIs en Supabase / PostgreSQL",
        "Cobros recurrentes, membresías y suscripciones con Stripe",
        "Paneles administrativos y portales privados para clientes",
        "Automatizaciones con n8n, Make, Zapier y webhooks",
        "Agentes y flujos con IA (OpenAI / Gemini) conectados a WhatsApp y CRM",
        "Optimización de seguridad, performance y acompañamiento técnico",
      ],
      idealForTitle: "Ideal para",
      idealFor: [
        "Startups que necesitan lanzar un MVP funcional rápido y escalable",
        "Empresas que quieren automatizar atención, cotizaciones o seguimiento de leads",
        "Negocios con modelos de membresía, reservas o portales de clientes",
      ],
      metrics: [
        { value: "15–30 días", label: "MVP / Fase 1" },
        { value: "Next.js", label: "Stack moderno" },
        { value: "$750+ USD", label: "Desde (~$15,000 MXN)" },
      ],
      faqs: [
        {
          q: "¿Cuánto cuesta un desarrollo web a medida o MVP?",
          a: "Nuestro paquete Pro · SaaS & Apps inicia en $750+ USD (~$15,000+ MXN). Cotizamos por alcance y entregables claros tras una llamada de descubrimiento gratuita.",
        },
        {
          q: "¿Qué tipo de automatizaciones con IA implementan?",
          a: "Desde calificación automática de leads en WhatsApp y correo hasta asistentes conectados a tu base de conocimiento, generación de cotizaciones y sincronización con tu CRM usando OpenAI, n8n o Make.",
        },
        {
          q: "¿El código fuente queda a mi nombre?",
          a: "Sí, 100%. Entregamos el repositorio completo en GitHub, documentación técnica y accesos a la infraestructura bajo tus cuentas.",
        },
        {
          q: "¿Ofrecen soporte y evolución continua después del lanzamiento?",
          a: "Sí. Contamos con planes opcionales de mantenimiento y evolución mensual para agregar nuevas funcionalidades conforme crece tu operación.",
        },
        {
          q: "¿Pueden integrarse con sistemas que ya usamos?",
          a: "Sí. Integramos mediante APIs y webhooks con HubSpot, Pipedrive, Notion, Google Workspace, Stripe, Shopify, Slack y ERPs con API disponible.",
        },
      ],
    },
    en: {
      slug: "desarrollo-a-medida",
      jp: "創",
      startingPriceUsd: "750",
      priceDisplayUsd: "$750+ USD",
      priceDisplayMxn: "~$15,000+ MXN",
      delivery: "15–30 business days",
      metaTitle: "Custom Web Development, SaaS & AI Automations | Asahi Studio",
      metaDescription:
        "Custom Next.js, TypeScript, and Supabase web apps, dashboards, memberships, and AI automations (n8n, OpenAI, WhatsApp API). Starting at $750+ USD.",
      keywords:
        "custom web development mexico, nextjs saas development, ai automation agency, n8n openai integrations",
      eyebrow: "Service · カスタム開発 & AI",
      h1: "Custom web apps, SaaS & AI automations.",
      lead: "Production-grade Next.js, TypeScript, and Supabase engineering for dashboards, memberships, recurring billing, and AI workflows with OpenAI, n8n, and WhatsApp API.",
      introTitle: "When an off-the-shelf site isn't enough, we engineer the system",
      introParagraphs: [
        "If your team is slowed down by manual spreadsheets, repetitive lead follow-up, or rigid software, a custom web application or automation pipeline unlocks real leverage.",
        "We build MVPs, client portals, admin panels, and AI agents connected to your CRM and databases with clean, maintainable code.",
      ],
      deliverablesTitle: "Technical capabilities",
      deliverables: [
        "Web applications and SaaS on Next.js, React, and TypeScript",
        "Databases, auth, and APIs on Supabase / PostgreSQL",
        "Subscriptions, memberships, and billing via Stripe",
        "Custom admin dashboards and client portals",
        "Workflow automations with n8n, Make, Zapier, and webhooks",
        "AI agents (OpenAI / Gemini) connected to WhatsApp and CRM",
        "Security, Lighthouse performance, and launch support",
      ],
      idealForTitle: "Best suited for",
      idealFor: [
        "Founders launching a scalable MVP quickly",
        "Companies automating lead qualification, quotes, or onboarding",
        "Businesses running memberships, booking systems, or client portals",
      ],
      metrics: [
        { value: "15–30 days", label: "MVP / Phase 1" },
        { value: "Next.js", label: "Modern stack" },
        { value: "$750+ USD", label: "Starting (~$15,000 MXN)" },
      ],
      faqs: [
        {
          q: "How much does custom development cost?",
          a: "Pro · SaaS & Apps starts at $750+ USD (~$15,000+ MXN). We scope fixed deliverables after a free discovery call.",
        },
        {
          q: "What AI automations do you build?",
          a: "Lead qualification bots, WhatsApp/email assistants, automated quoting, and CRM sync pipelines powered by OpenAI, n8n, or Make.",
        },
        {
          q: "Do I own the source code?",
          a: "Yes, 100%. Everything lives in your GitHub and cloud accounts.",
        },
        {
          q: "Do you offer post-launch support?",
          a: "Yes—optional monthly retainers for ongoing features, monitoring, and optimization.",
        },
        {
          q: "Can you integrate with our existing tools?",
          a: "Yes, via REST APIs and webhooks (HubSpot, Notion, Stripe, Shopify, Google Workspace, Slack, and more).",
        },
      ],
    },
  },
};

export function getServiceContent(slug: string, locale: SeoLocale): ServiceContent | null {
  if (!SERVICE_SLUGS.includes(slug as ServiceSlug)) return null;
  return SERVICES_DATA[slug as ServiceSlug][locale];
}

export function getAllServices(locale: SeoLocale): ServiceContent[] {
  return SERVICE_SLUGS.map((slug) => SERVICES_DATA[slug][locale]);
}
