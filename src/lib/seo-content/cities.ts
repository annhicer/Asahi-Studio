import type { FaqItem, SeoLocale } from "@/lib/seo";

export type CitySlug = "guadalajara" | "ciudad-de-mexico" | "monterrey" | "queretaro" | "puebla";

export type CityContent = {
  slug: CitySlug;
  name: string;
  region: string;
  zones: string[];
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  h1: string;
  lead: string;
  localContextTitle: string;
  localContextParagraphs: string[];
  sectorsTitle: string;
  sectors: { name: string; detail: string }[];
  faqs: FaqItem[];
};

export const CITY_SLUGS: CitySlug[] = [
  "guadalajara",
  "ciudad-de-mexico",
  "monterrey",
  "queretaro",
  "puebla",
];

const CITIES_DATA: Record<CitySlug, Record<SeoLocale, CityContent>> = {
  guadalajara: {
    es: {
      slug: "guadalajara",
      name: "Guadalajara",
      region: "Jalisco, México",
      zones: [
        "Providencia",
        "Andares",
        "Zapopan",
        "Chapultepec",
        "Tlaquepaque",
        "Puerta de Hierro",
      ],
      metaTitle: "Diseño Web en Guadalajara | Landing Pages y Sitios Profesionales | Asahi Studio",
      metaDescription:
        "Diseño y desarrollo web en Guadalajara y Zapopan. Landing pages que convierten desde $250 USD (~$5,000 MXN), e-commerce en Shopify y automatizaciones con IA.",
      keywords:
        "diseño web en guadalajara, páginas web guadalajara, agencia diseño web guadalajara, landing pages zapopan, desarrollo web jalisco",
      h1: "Diseño web en Guadalajara para negocios que quieren resultados medibles.",
      lead: "Operamos desde Guadalajara y CDMX ayudando a empresas en Zapopan, Providencia, Andares y toda la ZMG a captar clientes con landing pages rápidas, sitios multipágina y tiendas en línea.",
      localContextTitle: "Competir digitalmente en la Zona Metropolitana de Guadalajara",
      localContextParagraphs: [
        "Guadalajara concentra uno de los ecosistemas tecnológicos, inmobiliarios y médicos más dinámicos de México. Hoy tus clientes comparan tres o cuatro opciones en Google y desde el celular antes de mandar un mensaje por WhatsApp.",
        "Un sitio lento o hecho con una plantilla genérica encarece tus campañas en Google Ads en zonas competitivas como Andares, Providencia o Chapultepec. En Asahi Studio construimos páginas a medida en Next.js y Webflow con 95+ en PageSpeed, SEO local y formularios listos para convertir.",
      ],
      sectorsTitle: "Sectores que impulsamos en Guadalajara y Zapopan",
      sectors: [
        {
          name: "Clínicas médicas, estéticas y dentales",
          detail:
            "Landing pages por tratamiento con agenda directa y WhatsApp para reducir el costo por paciente.",
        },
        {
          name: "Inmobiliarias y desarrollos en ZMG",
          detail:
            "Sitios rápidos con captación de leads calificados para preventas en Zapopan, Providencia y Valle Real.",
        },
        {
          name: "Startups tecnológicas y SaaS en Jalisco",
          detail:
            "Landing pages de conversión y plataformas en Next.js con integraciones de pagos e IA.",
        },
        {
          name: "Marcas D2C, gastronomía y retail local",
          detail: "Tiendas en Shopify y catálogos optimizados para envíos locales y nacionales.",
        },
      ],
      faqs: [
        {
          q: "¿Cuánto cuesta diseñar una página web en Guadalajara?",
          a: "Nuestros paquetes inician en $250–$350 USD (~$5,000–$7,000 MXN) para Landing Express, $350–$750 USD (~$7,000–$15,000 MXN) para Growth y $750+ USD (~$15,000+ MXN) para desarrollos Pro.",
        },
        {
          q: "¿Podemos tener reunión de descubrimiento si estoy en Guadalajara o Zapopan?",
          a: "Sí. Trabajamos con sesiones ágiles por videollamada para acelerar tiempos y también podemos coordinar reuniones presenciales en la ZMG para proyectos Growth o Pro.",
        },
        {
          q: "¿Incluyen optimización para aparecer en Google en Guadalajara?",
          a: "Sí. Configuramos SEO técnico, estructura semántica, metadatos locales y te orientamos para alinear tu sitio con tu perfil de Google Business.",
        },
        {
          q: "¿En cuánto tiempo entregan una landing page en Guadalajara?",
          a: "Landing Express se entrega en 3 a 5 días hábiles. Proyectos Growth y tiendas en línea toman de 10 a 25 días hábiles según el alcance.",
        },
        {
          q: "¿Aceptan transferencia SPEI y emiten factura en México?",
          a: "Sí, aceptamos pago en pesos mexicanos (MXN) vía SPEI o en USD con tarjeta, y emitimos factura fiscal en México.",
        },
      ],
    },
    en: {
      slug: "guadalajara",
      name: "Guadalajara",
      region: "Jalisco, Mexico",
      zones: [
        "Providencia",
        "Andares",
        "Zapopan",
        "Chapultepec",
        "Tlaquepaque",
        "Puerta de Hierro",
      ],
      metaTitle: "Web Design in Guadalajara | High-Conversion Websites | Asahi Studio",
      metaDescription:
        "Custom web design and development in Guadalajara & Zapopan. High-converting landing pages from $250 USD (~$5,000 MXN), Shopify stores, and AI automations.",
      keywords:
        "web design guadalajara, website agency guadalajara, landing pages zapopan, web development jalisco",
      h1: "Web design in Guadalajara built for measurable growth.",
      lead: "With roots in Guadalajara and Mexico City, we help companies across Zapopan, Providencia, and Andares turn search and ad traffic into qualified leads.",
      localContextTitle: "Standing out in Guadalajara's tech and business hub",
      localContextParagraphs: [
        "Guadalajara is home to one of Mexico's most competitive tech, real estate, and healthcare markets. Prospective clients compare multiple providers on mobile before ever sending a message.",
        "We engineer bespoke Next.js and Webflow websites with 95+ PageSpeed, local SEO foundations, and clear conversion paths.",
      ],
      sectorsTitle: "Industries we serve in Guadalajara",
      sectors: [
        {
          name: "Medical, dental & aesthetic clinics",
          detail: "Treatment-specific landing pages with instant WhatsApp and booking flows.",
        },
        {
          name: "Real estate & developments",
          detail:
            "Fast lead-capture sites for residential and commercial projects across Zapopan and ZMG.",
        },
        {
          name: "Tech startups & SaaS",
          detail: "Conversion landing pages and custom Next.js web apps with AI workflows.",
        },
        {
          name: "D2C brands & local retail",
          detail: "Shopify stores optimized for local and nationwide shipping across Mexico.",
        },
      ],
      faqs: [
        {
          q: "How much does a website cost in Guadalajara?",
          a: "Packages start at $250–$350 USD (~$5,000–$7,000 MXN) for Landing Express, $350–$750 USD (~$7,000–$15,000 MXN) for Growth, and $750+ USD (~$15,000+ MXN) for Pro.",
        },
        {
          q: "Do you work with bilingual teams in Guadalajara?",
          a: "Yes. We design and write both Spanish (es-MX) and English (en-US) websites with proper hreflang SEO.",
        },
        {
          q: "How fast is delivery?",
          a: "3–5 business days for Landing Express; 10–25 business days for Growth websites and stores.",
        },
        {
          q: "Is local SEO included?",
          a: "Yes—technical SEO, structured data, and local metadata aligned with Google Business Profile.",
        },
        {
          q: "Can we pay in MXN or USD?",
          a: "Both. We accept SPEI in MXN as well as USD payments via Stripe or wire transfer.",
        },
      ],
    },
  },

  "ciudad-de-mexico": {
    es: {
      slug: "ciudad-de-mexico",
      name: "Ciudad de México",
      region: "CDMX, México",
      zones: ["Polanco", "Roma Norte", "Condesa", "Santa Fe", "Coyoacán", "Del Valle"],
      metaTitle: "Diseño Web en Ciudad de México (CDMX) | Páginas que Convierten | Asahi Studio",
      metaDescription:
        "Estudio de diseño y desarrollo web en CDMX. Landing pages de alta conversión desde $250 USD (~$5,000 MXN), sitios corporativos, Shopify y automatizaciones con IA.",
      keywords:
        "diseño web cdmx, páginas web ciudad de méxico, agencia web polanco, diseño web roma condesa, landing pages cdmx",
      h1: "Diseño web en Ciudad de México (CDMX) con velocidad y conversión real.",
      lead: "Ayudamos a empresas, despachos y marcas en Polanco, Roma Norte, Condesa, Santa Fe y toda la CDMX a destacar en el mercado más competido del país.",
      localContextTitle: "Por qué la velocidad y el SEO deciden quién gana en CDMX",
      localContextParagraphs: [
        "En la Ciudad de México el costo por clic en Google Ads y Meta Ads es el más alto del país. Enviar ese tráfico a una página pesada o genérica quema presupuesto cada semana.",
        "Nuestro enfoque combina diseño editorial de alto nivel (sin plantillas), copy orientado a conversión y arquitectura técnica limpia en Next.js o Webflow para que tu sitio cargue en menos de un segundo y escale orgánicamente en Google.",
      ],
      sectorsTitle: "Sectores con los que trabajamos en CDMX",
      sectors: [
        {
          name: "Despachos legales, contables y consultoras B2B",
          detail:
            "Sitios multipágina con autoridad visual, SEO por especialidad y captación de clientes corporativos.",
        },
        {
          name: "Salud privada, estética y bienestar",
          detail:
            "Landing pages específicas por procedimiento en Polanco, Roma, Del Valle y Santa Fe.",
        },
        {
          name: "Fintech, startups y productos digitales",
          detail: "Landing pages de adquisición, pruebas A/B y aplicaciones a medida en Next.js.",
        },
        {
          name: "Arquitectura, diseño y marcas de lujo",
          detail:
            "Portafolios editoriales y tiendas en línea con estética refinada y carga ultrarrápida.",
        },
      ],
      faqs: [
        {
          q: "¿Cuál es el precio de una página web en Ciudad de México?",
          a: "Landing Express va de $250 a $350 USD (~$5,000–$7,000 MXN), Growth de $350 a $750 USD (~$7,000–$15,000 MXN) y Pro desde $750+ USD (~$15,000+ MXN).",
        },
        {
          q: "¿Pueden mejorar una página web existente que ya tenemos en CDMX?",
          a: "Sí. Realizamos rediseños completos cuidando tus URLs posicionadas con redirecciones 301 para mejorar velocidad y tasa de conversión sin perder tráfico.",
        },
        {
          q: "¿El sitio funciona bien para campañas en Google Ads en CDMX?",
          a: "Sí. Al lograr puntuaciones altas en PageSpeed y relevancia de copy, mejoras tu Nivel de Calidad en Google Ads y reduces el costo por clic.",
        },
        {
          q: "¿Cuánto tiempo tarda un proyecto web?",
          a: "Desde 3–5 días hábiles para Landing Express hasta 2–4 semanas para sitios multipágina, e-commerce o desarrollos a medida.",
        },
        {
          q: "¿Trabajan con empresas en inglés y español?",
          a: "Sí. Implementamos sitios bilingües (ES/EN) con etiquetas hreflang correctas para captar tanto mercado local en CDMX como clientes internacionales.",
        },
      ],
    },
    en: {
      slug: "ciudad-de-mexico",
      name: "Mexico City",
      region: "CDMX, Mexico",
      zones: ["Polanco", "Roma Norte", "Condesa", "Santa Fe", "Coyoacán", "Del Valle"],
      metaTitle: "Web Design in Mexico City (CDMX) | Conversion-First Studio | Asahi Studio",
      metaDescription:
        "Web design and development studio in Mexico City (CDMX). High-converting landing pages from $250 USD, corporate websites, Shopify stores, and AI automation.",
      keywords:
        "web design mexico city, cdmx web design agency, landing pages mexico city, nextjs studio cdmx",
      h1: "Web design in Mexico City (CDMX) engineered for speed & conversion.",
      lead: "We partner with companies, studios, and brands across Polanco, Roma Norte, Condesa, and Santa Fe to win in Mexico's most competitive digital market.",
      localContextTitle: "Why speed and SEO decide who wins in CDMX",
      localContextParagraphs: [
        "Mexico City has the highest ad CPCs in the country. Sending paid traffic to a slow template wastes budget every single week.",
        "We combine bespoke editorial design, direct-response copy, and fast Next.js or Webflow engineering so your site loads fast and ranks organically.",
      ],
      sectorsTitle: "Sectors we serve in Mexico City",
      sectors: [
        {
          name: "B2B consultancies & legal/finance firms",
          detail: "Multi-page authority websites with service-level SEO and lead capture.",
        },
        {
          name: "Private clinics & wellness",
          detail: "High-intent landing pages across Polanco, Roma, Del Valle, and Santa Fe.",
        },
        {
          name: "Fintech & digital products",
          detail: "Acquisition landing pages, A/B testing, and custom Next.js apps.",
        },
        {
          name: "Architecture & lifestyle brands",
          detail: "Editorial portfolios and Shopify storefronts built for mobile shoppers.",
        },
      ],
      faqs: [
        {
          q: "How much does a website cost in Mexico City?",
          a: "Landing Express is $250–$350 USD (~$5,000–$7,000 MXN), Growth is $350–$750 USD (~$7,000–$15,000 MXN), and Pro starts at $750+ USD (~$15,000+ MXN).",
        },
        {
          q: "Can you redesign an existing site without losing SEO?",
          a: "Yes. We map redirects and preserve high-performing URLs while upgrading speed and UX.",
        },
        {
          q: "Do you build bilingual ES/EN sites?",
          a: "Yes, with proper hreflang architecture for both Mexican and international audiences.",
        },
        {
          q: "How fast can we launch?",
          a: "3–5 business days for Landing Express and 10–25 business days for full sites or stores.",
        },
        {
          q: "Do you integrate with CRMs and WhatsApp?",
          a: "Yes—HubSpot, Pipedrive, Notion, email flows, and direct WhatsApp lead routing.",
        },
      ],
    },
  },

  monterrey: {
    es: {
      slug: "monterrey",
      name: "Monterrey",
      region: "Nuevo León, México",
      zones: [
        "San Pedro Garza García",
        "Valle Oriente",
        "Distrito Tec",
        "Cumbres",
        "Apodaca",
        "Santa Catarina",
      ],
      metaTitle: "Diseño Web en Monterrey | Páginas Web Industriales y B2B | Asahi Studio",
      metaDescription:
        "Diseño y desarrollo web en Monterrey y San Pedro Garza García. Sitios B2B, landing pages de conversión desde $250 USD (~$5,000 MXN) y automatizaciones con IA.",
      keywords:
        "diseño web monterrey, páginas web monterrey, agencia web san pedro garza garcía, diseño web industrial nuevo león",
      h1: "Diseño web en Monterrey para empresas B2B, industria y marcas en crecimiento.",
      lead: "Diseñamos sitios web corporativos, landing pages de generación de leads y sistemas a medida para negocios en Monterrey, San Pedro Garza García y toda el área metropolitana de Nuevo León.",
      localContextTitle:
        "Presencia digital a la altura del mercado industrial y comercial de Nuevo León",
      localContextParagraphs: [
        "Monterrey es el motor industrial y de nearshoring de México. Proveedores B2B, logística, manufactura y servicios especializados en San Pedro y Apodaca necesitan sitios web bilingües (español e inglés) que transmitan solidez a compradores de México y Estados Unidos.",
        "En Asahi Studio creamos páginas rápidas, estructuradas para búsquedas comerciales en Google y conectadas a tu proceso de ventas para que cada cotización llegue directo a tu equipo.",
      ],
      sectorsTitle: "Sectores clave que atendemos en Monterrey",
      sectors: [
        {
          name: "Industria, manufactura y nearshoring B2B",
          detail:
            "Sitios bilingües ES/EN con fichas de capacidades, certificaciones y formularios de RFQ.",
        },
        {
          name: "Servicios corporativos y despachos en San Pedro",
          detail: "Diseño sobrio y profesional con arquitectura SEO por línea de servicio.",
        },
        {
          name: "Clínicas, educación y bienes raíces",
          detail:
            "Landing pages optimizadas para campañas de pago en Valle Oriente, Cumbres y Carretera Nacional.",
        },
        {
          name: "E-commerce y distribución",
          detail: "Tiendas en Shopify y catálogos B2B con cotizador automatizado.",
        },
      ],
      faqs: [
        {
          q: "¿Hacen páginas web bilingües para empresas de nearshoring en Monterrey?",
          a: "Sí. Desarrollamos sitios en español e inglés con SEO internacional (hreflang es-MX y en-US) para captar compradores tanto en México como en Estados Unidos.",
        },
        {
          q: "¿Cuánto cuesta una página web profesional en Monterrey?",
          a: "Landing Express va de $250 a $350 USD (~$5,000–$7,000 MXN), Growth de $350 a $750 USD (~$7,000–$15,000 MXN) y Pro desde $750+ USD (~$15,000+ MXN).",
        },
        {
          q: "¿Trabajan 100% remoto con empresas de Nuevo León?",
          a: "Sí. Llevamos todo el proceso con entregas claras por videollamada, tablero de avance y respuesta en menos de 24 horas hábiles.",
        },
        {
          q: "¿Pueden conectar el formulario de cotizaciones a nuestro CRM?",
          a: "Sí. Integramos con HubSpot, Pipedrive, Salesforce, correo corporativo y automatizaciones en n8n o Make.",
        },
        {
          q: "¿En cuánto tiempo podemos lanzar?",
          a: "Una Landing Express está lista en 3 a 5 días hábiles; sitios B2B multipágina toman entre 14 y 25 días hábiles.",
        },
      ],
    },
    en: {
      slug: "monterrey",
      name: "Monterrey",
      region: "Nuevo León, Mexico",
      zones: ["San Pedro Garza García", "Valle Oriente", "Distrito Tec", "Cumbres", "Apodaca"],
      metaTitle: "Web Design in Monterrey | B2B & Nearshoring Websites | Asahi Studio",
      metaDescription:
        "Bilingual web design and development for Monterrey & San Pedro Garza García. B2B websites, high-conversion landing pages from $250 USD, and AI automation.",
      keywords:
        "web design monterrey, b2b website agency monterrey, nearshoring web design mexico, san pedro garza garcia",
      h1: "Web design in Monterrey for B2B, industrial & nearshoring leaders.",
      lead: "We build fast bilingual websites, lead-generation landing pages, and custom systems for companies in Monterrey, San Pedro Garza García, and Nuevo León.",
      localContextTitle: "Digital credibility for Mexico's industrial & nearshoring hub",
      localContextParagraphs: [
        "Buyers from the US and Mexico evaluate suppliers online before requesting an RFQ. A slow or outdated website costs deals before your sales team ever speaks to a prospect.",
        "We craft clean, bilingual ES/EN websites on Next.js and Webflow with international SEO and instant CRM lead routing.",
      ],
      sectorsTitle: "Key industries in Monterrey",
      sectors: [
        {
          name: "Industrial, manufacturing & nearshoring",
          detail: "Bilingual ES/EN websites with capabilities, certifications, and RFQ forms.",
        },
        {
          name: "Corporate services in San Pedro",
          detail: "Refined multi-page sites structured for Google search.",
        },
        {
          name: "Healthcare & real estate",
          detail: "High-converting landing pages for paid search and social campaigns.",
        },
        {
          name: "E-commerce & wholesale",
          detail: "Shopify stores and custom B2B quote portals.",
        },
      ],
      faqs: [
        {
          q: "Do you build bilingual websites for nearshoring suppliers?",
          a: "Yes—full es-MX and en-US localization with international hreflang SEO.",
        },
        {
          q: "What are your pricing tiers?",
          a: "Landing Express $250–$350 USD (~$5,000–$7,000 MXN), Growth $350–$750 USD (~$7,000–$15,000 MXN), and Pro $750+ USD (~$15,000+ MXN).",
        },
        {
          q: "Can you integrate RFQ forms with our CRM?",
          a: "Yes—HubSpot, Pipedrive, Notion, email, or custom webhooks.",
        },
        {
          q: "How long does a project take?",
          a: "3–5 business days for Landing Express; 14–25 business days for full B2B sites.",
        },
        {
          q: "Do you offer ongoing maintenance?",
          a: "Yes, optional monthly support plans are available after launch.",
        },
      ],
    },
  },

  queretaro: {
    es: {
      slug: "queretaro",
      name: "Querétaro",
      region: "Querétaro, México",
      zones: ["Juriquilla", "Centro Sur", "El Marqués", "Zibatá", "Milenio III", "Corregidora"],
      metaTitle: "Diseño Web en Querétaro | Páginas Web Profesionales y SEO | Asahi Studio",
      metaDescription:
        "Diseño de páginas web en Querétaro, Juriquilla y El Marqués. Landing pages desde $250 USD (~$5,000 MXN), sitios corporativos, tiendas online y automatización.",
      keywords:
        "diseño web querétaro, páginas web querétaro, agencia diseño web querétaro, landing pages juriquilla",
      h1: "Diseño web en Querétaro para empresas y marcas en expansión.",
      lead: "Creamos landing pages de alta conversión, sitios web corporativos y tiendas en línea para negocios en Querétaro, Juriquilla, Zibatá y el corredor industrial de El Marqués.",
      localContextTitle: "Aprovecha el crecimiento acelerado de Querétaro en buscadores",
      localContextParagraphs: [
        "Querétaro es una de las ciudades con mayor crecimiento inmobiliario, industrial y de servicios del Bajío. Sin embargo, muchos negocios locales aún dependen solo de redes sociales o sitios lentos que no posicionan en Google.",
        "Con un sitio web rápido, enfocado en conversión y con SEO local bien estructurado, puedes captar clientes con intención real de compra en Querétaro y todo el Bajío sin depender únicamente de pauta pagada.",
      ],
      sectorsTitle: "Negocios que impulsamos en Querétaro",
      sectors: [
        {
          name: "Inmobiliarias y desarrollos residenciales",
          detail:
            "Landing pages rápidas para captar prospectos en Zibatá, Juriquilla y El Refugio.",
        },
        {
          name: "Proveedores industriales y logística en El Marqués",
          detail: "Sitios corporativos bilingües con SEO técnico y cotizador directo.",
        },
        {
          name: "Clínicas, educación y servicios profesionales",
          detail: "Páginas claras orientadas a generar citas por formulario y WhatsApp.",
        },
        {
          name: "Comercio local y marcas del Bajío",
          detail: "Tiendas en línea en Shopify listas para vender en todo México.",
        },
      ],
      faqs: [
        {
          q: "¿Cuánto cuesta hacer una página web en Querétaro?",
          a: "Landing Express desde $250–$350 USD (~$5,000–$7,000 MXN), paquete Growth de $350–$750 USD (~$7,000–$15,000 MXN) y desarrollos Pro desde $750+ USD (~$15,000+ MXN).",
        },
        {
          q: "¿Mi página aparecerá en Google cuando busquen mis servicios en Querétaro?",
          a: "Construimos la base de SEO técnico y local (títulos, encabezados, velocidad y datos estructurados) para que Google indexe y posicione tus servicios correctamente.",
        },
        {
          q: "¿Cuánto tardan en entregar el sitio?",
          a: "De 3 a 5 días hábiles para Landing Express y de 10 a 21 días para sitios completos.",
        },
        {
          q: "¿Incluyen conexión con WhatsApp y Google Analytics?",
          a: "Sí, todos los paquetes incluyen medición en Google Analytics 4 y botones o formularios conectados a WhatsApp y correo.",
        },
        {
          q: "¿Puedo escalar mi sitio después con un blog o más servicios?",
          a: "Sí. Diseñamos la arquitectura pensando en crecimiento para que puedas agregar páginas o artículos sin rehacer tu web.",
        },
      ],
    },
    en: {
      slug: "queretaro",
      name: "Querétaro",
      region: "Querétaro, Mexico",
      zones: ["Juriquilla", "Centro Sur", "El Marqués", "Zibatá", "Milenio III"],
      metaTitle: "Web Design in Querétaro | Fast SEO Websites | Asahi Studio",
      metaDescription:
        "Web design and development in Querétaro & Bajío. High-converting landing pages from $250 USD (~$5,000 MXN), corporate sites, and Shopify stores.",
      keywords: "web design queretaro, website development queretaro, landing pages bajio mexico",
      h1: "Web design in Querétaro for growing businesses in the Bajío.",
      lead: "We build conversion-focused landing pages, corporate websites, and e-commerce stores for companies across Querétaro, Juriquilla, and El Marqués.",
      localContextTitle: "Capture high-intent search demand in Querétaro",
      localContextParagraphs: [
        "Querétaro is one of Mexico's fastest-growing industrial and residential hubs, yet many local businesses still rely on slow templates or social media alone.",
        "We build fast, SEO-ready websites that turn local and regional Google searches into real inquiries.",
      ],
      sectorsTitle: "Industries we serve in Querétaro",
      sectors: [
        {
          name: "Real estate & residential developments",
          detail: "Lead-generation landing pages for Zibatá, Juriquilla, and Centro Sur.",
        },
        {
          name: "Industrial & aerospace suppliers",
          detail: "Bilingual ES/EN corporate websites built for B2B buyers.",
        },
        {
          name: "Healthcare & professional services",
          detail: "Conversion-first pages with WhatsApp and booking integrations.",
        },
        {
          name: "Regional retail & D2C",
          detail: "Shopify stores configured for nationwide shipping across Mexico.",
        },
      ],
      faqs: [
        {
          q: "How much does a website cost in Querétaro?",
          a: "Landing Express is $250–$350 USD (~$5,000–$7,000 MXN), Growth is $350–$750 USD (~$7,000–$15,000 MXN), and Pro starts at $750+ USD (~$15,000+ MXN).",
        },
        {
          q: "Is technical SEO included?",
          a: "Yes—metadata, structured data, fast Core Web Vitals, and local keyword structure.",
        },
        {
          q: "How long does delivery take?",
          a: "3–5 business days for Landing Express; 10–21 business days for full websites.",
        },
        {
          q: "Do you integrate WhatsApp and GA4?",
          a: "Yes, both are included in every tier.",
        },
        {
          q: "Can we expand the site later?",
          a: "Yes, our modular Next.js and Webflow architecture scales cleanly.",
        },
      ],
    },
  },

  puebla: {
    es: {
      slug: "puebla",
      name: "Puebla",
      region: "Puebla, México",
      zones: ["Angelópolis", "Lomas de Angelópolis", "Cholula", "La Paz", "Zavaleta", "Centro"],
      metaTitle: "Diseño Web en Puebla | Landing Pages y Tiendas en Línea | Asahi Studio",
      metaDescription:
        "Diseño y desarrollo web en Puebla, Angelópolis y Cholula. Landing pages desde $250 USD (~$5,000 MXN), sitios web con SEO y tiendas en Shopify.",
      keywords:
        "diseño web puebla, páginas web puebla, agencia web angelópolis, diseño web cholula, tiendas en línea puebla",
      h1: "Diseño web en Puebla pensado para atraer clientes y vender más.",
      lead: "Ayudamos a empresas, clínicas, marcas y emprendedores en Puebla, Angelópolis y Cholula a tener una presencia web rápida, profesional y lista para posicionar en Google.",
      localContextTitle: "Destaca en el mercado digital de Puebla y Angelópolis",
      localContextParagraphs: [
        "Desde negocios locales en Cholula y La Paz hasta desarrollos y clínicas en Angelópolis y Lomas, tener una página web rápida y bien estructurada marca la diferencia entre parecer uno más o liderar tu categoría.",
        "En Asahi Studio evitamos plantillas genéricas: diseñamos a medida, redactamos copy enfocado en ventas e implementamos SEO técnico para que cada visita tenga mayor probabilidad de contactarte.",
      ],
      sectorsTitle: "Sectores con los que colaboramos en Puebla",
      sectors: [
        {
          name: "Clínicas, consultorios y hospitales privados",
          detail: "Landing pages claras por especialidad con botón directo a citas y WhatsApp.",
        },
        {
          name: "Bienes raíces en Angelópolis y Lomas",
          detail:
            "Sitios rápidos para captar compradores e inversionistas con medición de campañas.",
        },
        {
          name: "Universidades, academias y servicios educativos",
          detail: "Páginas de captación de alumnos para ciclos de inscripción y diplomados.",
        },
        {
          name: "Comercio, marcas artesanales y e-commerce",
          detail: "Tiendas en Shopify listas para cobrar con tarjeta, SPEI y OXXO en todo México.",
        },
      ],
      faqs: [
        {
          q: "¿Cuánto cuesta diseñar una página web en Puebla?",
          a: "Landing Express va de $250 a $350 USD (~$5,000–$7,000 MXN), Growth de $350 a $750 USD (~$7,000–$15,000 MXN) y Pro desde $750+ USD (~$15,000+ MXN).",
        },
        {
          q: "¿En cuánto tiempo está lista mi página?",
          a: "Entre 3 y 5 días hábiles para Landing Express, y de 10 a 25 días hábiles para sitios completos o tiendas en línea.",
        },
        {
          q: "¿Pueden ayudarme con el contenido y los textos?",
          a: "Sí. Todos los paquetes incluyen redacción de copy estratégico enfocado en conversión.",
        },
        {
          q: "¿El sitio se ve bien en celular?",
          a: "Sí, diseñamos mobile-first pensando en que la mayoría de los clientes en Puebla navegan y cotizan desde su teléfono.",
        },
        {
          q: "¿Cómo iniciamos el proyecto?",
          a: "Escríbenos desde nuestra página de contacto o WhatsApp; agendamos una llamada breve de 15 minutos y te enviamos propuesta clara el mismo día.",
        },
      ],
    },
    en: {
      slug: "puebla",
      name: "Puebla",
      region: "Puebla, Mexico",
      zones: ["Angelópolis", "Lomas de Angelópolis", "Cholula", "La Paz", "Zavaleta"],
      metaTitle: "Web Design in Puebla | High-Conversion Websites | Asahi Studio",
      metaDescription:
        "Custom web design and development in Puebla, Angelópolis, and Cholula. Landing pages from $250 USD (~$5,000 MXN), SEO websites, and Shopify stores.",
      keywords: "web design puebla, website agency puebla, landing pages angelopolis cholula",
      h1: "Web design in Puebla built to attract leads and convert.",
      lead: "We help businesses, clinics, and brands in Puebla, Angelópolis, and Cholula launch fast, custom websites built to rank on Google.",
      localContextTitle: "Stand out in Puebla's growing digital market",
      localContextParagraphs: [
        "From local brands in Cholula to clinics and developments in Angelópolis, a fast, custom website immediately sets you apart from template competitors.",
        "We deliver conversion copy, bespoke design, and technical SEO ready for Google Search and paid campaigns.",
      ],
      sectorsTitle: "Sectors we serve in Puebla",
      sectors: [
        {
          name: "Private clinics & healthcare",
          detail: "Specialty landing pages with WhatsApp and direct appointment booking.",
        },
        {
          name: "Real estate in Angelópolis & Lomas",
          detail: "Fast lead-capture websites with campaign tracking.",
        },
        {
          name: "Education & training",
          detail: "Enrollment landing pages for courses and academic programs.",
        },
        {
          name: "Local retail & e-commerce",
          detail: "Shopify stores configured for nationwide Mexican payments and shipping.",
        },
      ],
      faqs: [
        {
          q: "How much does a website cost in Puebla?",
          a: "Landing Express is $250–$350 USD (~$5,000–$7,000 MXN), Growth is $350–$750 USD (~$7,000–$15,000 MXN), and Pro starts at $750+ USD (~$15,000+ MXN).",
        },
        {
          q: "How fast is delivery?",
          a: "3–5 business days for Landing Express; 10–25 business days for full websites or stores.",
        },
        {
          q: "Is copywriting included?",
          a: "Yes, every package includes conversion-focused copywriting.",
        },
        {
          q: "Are sites mobile-first?",
          a: "Yes—optimized for mobile speed and Core Web Vitals.",
        },
        {
          q: "How do we get started?",
          a: "Reach out via our contact page or WhatsApp for a quick 15-minute discovery call.",
        },
      ],
    },
  },
};

export function getCityContent(slug: string, locale: SeoLocale): CityContent | null {
  if (!CITY_SLUGS.includes(slug as CitySlug)) return null;
  return CITIES_DATA[slug as CitySlug][locale];
}

export function getAllCities(locale: SeoLocale): CityContent[] {
  return CITY_SLUGS.map((slug) => CITIES_DATA[slug][locale]);
}
