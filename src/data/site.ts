// ---------------------------------------------------------------------------
// ÚNICO LUGAR PARA EDITAR TEXTOS, PRECIOS Y CONTACTO
// ---------------------------------------------------------------------------
// El número de WhatsApp se cambia aquí abajo. Usa solo dígitos e incluye el
// código de país (Ecuador = 593). El resto de la web se actualiza solo.
// ---------------------------------------------------------------------------

export const WHATSAPP_NUMBER = "593987031109";
export const WHATSAPP_NUMBER_SECONDARY = "593987779094";

function formatEcuadorPhone(digits: string): string {
  const local = digits.startsWith("593") ? `0${digits.slice(3)}` : digits;
  const match = local.match(/^(\d{3})(\d{3})(\d{4})$/);
  return match ? `${match[1]} ${match[2]} ${match[3]}` : local;
}

export const WHATSAPP_DISPLAY = formatEcuadorPhone(WHATSAPP_NUMBER);
export const WHATSAPP_DISPLAY_SECONDARY = formatEcuadorPhone(
  WHATSAPP_NUMBER_SECONDARY,
);

export const WHATSAPP_DEFAULT_MESSAGE =
  "Hola, necesito información del Sistema de Facturación Electrónica OnlyFacturas.";

export function whatsappUrl(
  message: string = WHATSAPP_DEFAULT_MESSAGE,
  phone: string = WHATSAPP_NUMBER,
): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_MESSAGES = {
  hero: "Hola, necesito información del Sistema de Facturación Electrónica OnlyFacturas.",
  monthlyPlan:
    "Hola, me interesa el Plan Ilimitado de Facturación Electrónica desde $6,99 + IVA. ¿Me ayudan con información?",
  planUno:
    "Hola, me interesa el Plan Uno de Facturación Electrónica. ¿Me ayudan con información?",
  planDos:
    "Hola, me interesa el Plan Dos de Facturación Electrónica. ¿Me ayudan con información?",
  planTres:
    "Hola, me interesa el Plan Tres de Facturación Electrónica. ¿Me ayudan con información?",
  signaturePlan:
    "Hola, me interesa la Firma Electrónica Certificada. ¿Me ayudan con información?",
  signatureNatural:
    "Hola, me interesa la Firma Electrónica Certificada para persona natural. ¿Me ayudan con información?",
  signatureJuridica:
    "Hola, me interesa la Firma Electrónica Certificada para persona jurídica / representante legal de empresa. ¿Me ayudan con información?",
  transport:
    "Hola, represento a una cooperativa de transporte y quiero información sobre los descuentos especiales de OnlyFacturas.",
  group:
    "Hola, necesito información sobre el descuento para grupos de 5 personas en firmas electrónicas.",
  business:
    "Hola, quisiera saber qué plan de OnlyFacturas le conviene a mi negocio.",
  help: "Hola, tengo una duda sobre OnlyFacturas. ¿Me ayudan?",
} as const;

export const business = {
  name: "OnlyFacturas",
  category: "Empresa de software",
  tagline: "Optimiza tu tiempo",
  description:
    "OnlyFacturas es un sistema de facturación electrónica fácil de usar, capaz de emitir facturas, notas de crédito, retenciones, liquidaciones de compras y guías de remisión.",
  url: "https://onlyfacturas.com",
  email: "info@onlyfacturas.com",
  address: {
    street: "Galo Plaza y Juan Melo",
    reference: "diagonal a la Cooperativa de Transporte El Dorado",
    city: "Pelileo",
    province: "Tungurahua",
    country: "Ecuador",
    postalCode: "180701",
  },
  phones: [
    { label: WHATSAPP_DISPLAY, tel: `+${WHATSAPP_NUMBER}` },
    { label: WHATSAPP_DISPLAY_SECONDARY, tel: `+${WHATSAPP_NUMBER_SECONDARY}` },
  ],
  // Facebook verificado. Instagram y TikTok aparecen en los flyers oficiales
  // como «Onlyfacturas»; confirma las URLs definitivas si cambian.
  socials: [
    {
      id: "facebook",
      label: "Facebook",
      href: "https://www.facebook.com/onlyfacturas",
    },
    {
      id: "instagram",
      label: "Instagram",
      href: "https://www.instagram.com/onlyfacturas/",
    },
    {
      id: "tiktok",
      label: "TikTok",
      href: "https://www.tiktok.com/@onlyfacturas",
    },
  ],
  facebook: "https://www.facebook.com/onlyfacturas",
  facebookReviews: "https://www.facebook.com/onlyfacturas/reviews",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Galo+Plaza+y+Juan+Melo+Pelileo+Tungurahua+Ecuador",
} as const;

export const seo = {
  title: "OnlyFacturas | Factura desde el celular, sin instalar nada",
  description:
    "Emite facturas, notas de crédito, retenciones, liquidaciones de compras y guías de remisión desde cualquier dispositivo. Planes desde $6,99 + IVA/mes. Escríbenos por WhatsApp.",
  ogTitle: "OnlyFacturas | La factura que no te roba la mañana",
  ogDescription:
    "Facturación electrónica fácil y 100% en la nube desde $6,99 + IVA/mes. Firma electrónica en menos de 10 minutos.",
  ogImage: "/og-image.jpg",
  ogImageAlt:
    "OnlyFacturas: factura desde el celular, sin instalar nada. Desde $6,99 + IVA al mes.",
} as const;

export const content = {
  topbar: {
    location: "Pelileo, Tungurahua · Ecuador",
    note: "Atención directa por WhatsApp",
  },
  nav: [
    { label: "Inicio", href: "#inicio", children: [] },
    { label: "Quiénes somos", href: "#nosotros", children: [] },
    {
      label: "Facturación electrónica",
      href: "#planes",
      children: [
        {
          label: "Plan Uno",
          href: "#plan-uno",
          description: "Para empezar a facturar sin complicaciones.",
        },
        {
          label: "Plan Dos",
          href: "#plan-dos",
          description: "Para negocios en crecimiento.",
        },
        {
          label: "Plan Tres",
          href: "#plan-tres",
          description: "Para negocios con más movimiento.",
        },
        {
          label: "Plan Ilimitado",
          href: "#plan-ilimitado",
          description: "Desde $6,99 + IVA / mes.",
        },
      ],
    },
    {
      label: "Firmas electrónicas",
      href: "#firmas",
      children: [
        {
          label: "Personas naturales",
          href: "#firma-natural",
          description: "Trámites personales y facturación.",
        },
        {
          label: "Personas jurídicas",
          href: "#firma-juridica",
          description: "Representantes legales de empresas.",
        },
      ],
    },
    { label: "Comunidad", href: "#comunidad", children: [] },
    { label: "Contacto", href: "#contacto", children: [] },
  ],
  header: {
    cta: "Ver planes",
    ctaHref: "#planes",
    menuLabel: "Abrir menú de navegación",
  },
  hero: {
    index: "Facturación electrónica · Ecuador",
    title: {
      line1: "La factura",
      lineItalic: "que no te roba",
      line3: "la mañana.",
    },
    description:
      "Emite facturas, notas de crédito, retenciones, liquidaciones de compras y guías de remisión desde el celular, la tablet o la computadora. Sin instalar nada.",
    primaryCta: "Pedir informes por WhatsApp",
    secondaryCta: "Ver planes",
    invoice: {
      placeholder: "Vista previa · se reemplazará por captura real",
      heading: "Emitir factura",
      clientLabel: "Para",
      client: "Tu negocio",
      dateLabel: "Fecha",
      date: "Todos los días",
      detailLabel: "Detalle",
      rows: [
        { label: "Factura electrónica", meta: "ilimitada" },
        { label: "Notas de crédito", meta: "sin enredos" },
        { label: "Retenciones", meta: "al día" },
        { label: "Liquidaciones de compras", meta: "cuando toca" },
        { label: "Guías de remisión", meta: "incluidas" },
      ],
      totalLabel: "Desde",
      total: "$6,99",
      totalSuffix: "+ IVA / mes",
    },
    ledger: [
      {
        title: "5 comprobantes",
        text: "Facturas, notas de crédito, retenciones, liquidaciones y guías.",
      },
      {
        title: "4 pantallas",
        text: "Android, iOS, Windows y web. Elige desde dónde facturar.",
      },
      {
        title: "100% en la nube",
        text: "Sin instalar nada. Tus documentos, disponibles cuando los necesites.",
      },
      {
        title: "Desde $6,99 + IVA",
        text: "Plan mensual. Aceptamos todas las tarjetas.",
      },
    ],
    ticker: [
      "Facturación electrónica ilimitada",
      "Android · iOS · Windows · Web",
      "100% en la nube",
      "Firma electrónica en menos de 10 min",
      "Cumple con la normativa del SRI",
    ],
  },
  about: {
    index: "Quiénes somos",
    title: {
      lead: "Somos de Pelileo y facturamos ",
      highlight: "para todo el Ecuador.",
    },
    paragraphs: [
      "OnlyFacturas es una empresa de software de Pelileo, Tungurahua. Creamos un sistema de facturación electrónica fácil de usar para que comerciantes, transportistas y pymes emitan sus comprobantes sin complicarse.",
      "Emites desde el celular, la tablet o la computadora. Tus documentos quedan 100% en la nube, disponibles cuando los necesites, y tu negocio cumple con la normativa del SRI.",
    ],
    pills: [
      "Hecho en Pelileo",
      "100% en la nube",
      "Cumple normativa del SRI",
    ],
    primaryCta: "Habla con nosotros",
    secondaryCta: "Conoce los planes",
    stat: { value: "707", label: "personas siguen a OnlyFacturas en Facebook" },
  },
  benefits: {
    index: "Todo en una sola app",
    title: {
      lead: "Todo lo que facturas, ",
      italic: "desde el mismo bolsillo.",
    },
    description:
      "Cinco tipos de comprobantes, reportes de ventas e inventario y tu firma electrónica. Sin instalar nada: entras desde Android, iOS, Windows o el navegador.",
    rows: [
      {
        title: "Facturas electrónicas",
        text: "Ilimitadas. Las emites desde el celular, la tablet o la computadora.",
        tag: "Ilimitadas",
      },
      {
        title: "Notas de crédito",
        text: "Para ajustar o anular una operación sin pelear con el sistema.",
        tag: "Ajustes",
      },
      {
        title: "Retenciones",
        text: "Genera tus comprobantes de retención cuando tu negocio los necesita.",
        tag: "Tributario",
      },
      {
        title: "Liquidaciones de compras",
        text: "Cuando compras a alguien que no factura, el documento sale del mismo sistema.",
        tag: "Compras",
      },
      {
        title: "Guías de remisión",
        text: "Mueve tu mercadería con el comprobante que corresponde, sin otro programa.",
        tag: "Logística",
      },
      {
        title: "Firma electrónica",
        text: "Certificada y lista en menos de 10 minutos. Para persona natural o representante legal de empresa.",
        tag: "En línea",
      },
    ],
    aside: {
      label: "Todo en un solo sistema",
      bigNumber: "5",
      bigLabel: "tipos de comprobantes electrónicos en un solo sistema.",
      facts: [
        {
          label: "Dispositivos",
          value: "Android · iOS · Windows · Web",
        },
        {
          label: "En la nube",
          value: "100%: tus documentos disponibles cuando los necesites.",
        },
        {
          label: "Reportes",
          value: "Ventas e inventario para decidir con datos, no a ciegas.",
        },
        {
          label: "Normativa",
          value: "Cumple con la normativa del SRI.",
        },
      ],
      cta: "Ver planes",
    },
    devices: {
      label: "Elige tu pantalla",
      note: "Sin instalar nada. Entra desde donde estés.",
      words: ["Android", "iOS", "Windows", "Web"],
    },
    audience: {
      index: "Para quién es",
      description:
        "Vendas en mostrador, muevas carga o prestes servicios profesionales: factura sin complicarte desde donde estés.",
      title: {
        lead: "Si vendes algo, ",
        italic: "esto es para ti.",
      },
      rows: [
        {
          title: "Comercios y tiendas",
          text: "Factura en el mostrador o desde el móvil y mantén tus ventas organizadas.",
        },
        {
          title: "Camionetas y transporte",
          text: "Facturación electrónica para camionetas y descuentos especiales para cooperativas de transporte.",
        },
        {
          title: "Profesionales y pymes",
          text: "Emite tus comprobantes y gestiona tu negocio desde cualquier lugar.",
        },
      ],
      footnote:
        "También ofrecemos firma electrónica para personas naturales y representantes legales de empresa.",
      cta: "Cuéntanos qué vendes",
    },
  },
  pricing: {
    index: "Facturación electrónica",
    title: {
      lead: "Elige tu plan. ",
      italic: "Cero letra chica.",
    },
    description:
      "Facturación electrónica desde $6,99 + IVA al mes. Elige el plan que mejor se acomoda a tu negocio; si tienes dudas, te respondemos por WhatsApp antes de que pagues.",
    // Los planes Uno, Dos y Tres se cotizan según el volumen de facturación.
    // El Plan Ilimitado tiene precio público desde $6,99 + IVA / mes.
    plans: [
      {
        id: "plan-uno",
        name: "Plan Uno",
        eyebrow: "Para empezar",
        icon: "ph:rocket-launch-fill",
        accent: "lima",
        description:
          "Para emprendimientos y negocios que quieren dar el primer paso y empezar a facturar electrónicamente.",
        pricePrefix: "Precio",
        price: "A medida",
        priceSuffix: "según tu volumen de facturación",
        priceNote: "Te lo confirmamos por WhatsApp.",
        badge: null,
        cta: "Consultar Plan Uno",
        message: WHATSAPP_MESSAGES.planUno,
        featured: false,
      },
      {
        id: "plan-dos",
        name: "Plan Dos",
        eyebrow: "Para crecer",
        icon: "ph:chart-bar-fill",
        accent: "verde",
        description:
          "Para negocios en crecimiento que ya facturan seguido y quieren mantener sus ventas e inventario en orden.",
        pricePrefix: "Precio",
        price: "A medida",
        priceSuffix: "según tu volumen de facturación",
        priceNote: "Te lo confirmamos por WhatsApp.",
        badge: null,
        cta: "Consultar Plan Dos",
        message: WHATSAPP_MESSAGES.planDos,
        featured: false,
      },
      {
        id: "plan-tres",
        name: "Plan Tres",
        eyebrow: "Para más movimiento",
        icon: "ph:storefront-fill",
        accent: "tomate",
        description:
          "Para negocios con mayor movimiento diario que necesitan una facturación ágil, ordenada y sin interrupciones.",
        pricePrefix: "Precio",
        price: "A medida",
        priceSuffix: "según tu volumen de facturación",
        priceNote: "Te lo confirmamos por WhatsApp.",
        badge: null,
        cta: "Consultar Plan Tres",
        message: WHATSAPP_MESSAGES.planTres,
        featured: false,
      },
      {
        id: "plan-ilimitado",
        name: "Plan Ilimitado",
        eyebrow: "El más completo",
        icon: "ph:lightning-fill",
        accent: "lima",
        description:
          "Para el negocio que factura todos los días y no quiere pelear con el sistema.",
        pricePrefix: "Desde",
        price: "$6,99",
        priceSuffix: "+ IVA / mes",
        priceNote: "Todas las tarjetas. Sin formularios.",
        badge: "Facturación ilimitada",
        cta: "Pedir informes por WhatsApp",
        message: WHATSAPP_MESSAGES.monthlyPlan,
        featured: true,
      },
    ],
    includedLabel: "El Plan Ilimitado incluye",
    included: [
      "Facturación electrónica ilimitada",
      "Facturas, notas de crédito, retenciones, liquidaciones de compras y guías de remisión",
      "Android, iOS, Windows y web",
      "Reportes de ventas e inventario",
      "100% en la nube",
      "Cumple con la normativa del SRI",
      "Atención por WhatsApp",
    ],
    extras: [
      {
        title: "¿Cooperativa de transporte?",
        text: "Hay descuentos especiales para cooperativas y facturación electrónica para camionetas.",
        cta: "Consultar descuento",
        message: WHATSAPP_MESSAGES.transport,
      },
      {
        title: "¿Son 5 o más firmas?",
        text: "Descuento especial en firmas electrónicas para grupos de 5 personas.",
        cta: "Consultar por mi grupo",
        message: WHATSAPP_MESSAGES.group,
      },
      {
        title: "¿Cómo pagas?",
        text: "Aceptamos todas las tarjetas de crédito:",
        cta: null,
        message: null,
      },
    ],
    paymentMethods: [
      "Visa",
      "Mastercard",
      "American Express",
      "Diners Club",
      "Discover",
      "Alia",
    ],
    billingNote:
      "Precios de referencia en USD + IVA, según la información publicada por OnlyFacturas en Facebook. Confirma tarifas, alcance y condiciones vigentes por WhatsApp.",
  },
  signature: {
    index: "Firmas electrónicas",
    title: {
      lead: "Firmas para personas naturales ",
      italic: "y personas jurídicas.",
    },
    description:
      "Firma electrónica certificada lista en menos de 10 minutos, para tus trámites y para firmar tus facturas. Elige tu perfil y tu vigencia.",
    badge: "Lista en menos de 10 minutos",
    pricePrefix: "Desde",
    price: "$21,00",
    priceSuffix: "+ IVA / 1 año",
    termsLabel: "Elige tu vigencia",
    termsNote: "Precios + IVA",
    terms: [
      {
        years: "1 año",
        price: "$21,00",
        messageNatural:
          "Hola, me interesa la Firma Electrónica Certificada para persona natural por 1 año ($21,00 + IVA). ¿Me ayudan con información?",
        messageJuridica:
          "Hola, me interesa la Firma Electrónica Certificada para persona jurídica / representante legal por 1 año ($21,00 + IVA). ¿Me ayudan con información?",
      },
      {
        years: "2 años",
        price: "$32,00",
        messageNatural:
          "Hola, me interesa la Firma Electrónica Certificada para persona natural por 2 años ($32,00 + IVA). ¿Me ayudan con información?",
        messageJuridica:
          "Hola, me interesa la Firma Electrónica Certificada para persona jurídica / representante legal por 2 años ($32,00 + IVA). ¿Me ayudan con información?",
      },
      {
        years: "3 años",
        price: "$45,00",
        messageNatural:
          "Hola, me interesa la Firma Electrónica Certificada para persona natural por 3 años ($45,00 + IVA). ¿Me ayudan con información?",
        messageJuridica:
          "Hola, me interesa la Firma Electrónica Certificada para persona jurídica / representante legal por 3 años ($45,00 + IVA). ¿Me ayudan con información?",
      },
      {
        years: "4 años",
        price: "$58,50",
        messageNatural:
          "Hola, me interesa la Firma Electrónica Certificada para persona natural por 4 años ($58,50 + IVA). ¿Me ayudan con información?",
        messageJuridica:
          "Hola, me interesa la Firma Electrónica Certificada para persona jurídica / representante legal por 4 años ($58,50 + IVA). ¿Me ayudan con información?",
      },
      {
        years: "5 años",
        price: "$68,00",
        messageNatural:
          "Hola, me interesa la Firma Electrónica Certificada para persona natural por 5 años ($68,00 + IVA). ¿Me ayudan con información?",
        messageJuridica:
          "Hola, me interesa la Firma Electrónica Certificada para persona jurídica / representante legal por 5 años ($68,00 + IVA). ¿Me ayudan con información?",
      },
    ],
    termsFootnote:
      "Aplican para persona natural y representante legal de empresa.",
    groups: [
      {
        id: "firma-natural",
        title: "Personas naturales",
        text: "Para tus trámites personales y para firmar tus facturas electrónicas estés donde estés.",
        icon: "ph:user-circle-fill",
        points: [
          "Certificada y lista en menos de 10 minutos",
          "Vigencias de 1 a 5 años",
          "Uso en tus trámites y facturación electrónica",
        ],
        cta: "Solicitar firma personal",
        message: WHATSAPP_MESSAGES.signatureNatural,
      },
      {
        id: "firma-juridica",
        title: "Personas jurídicas",
        text: "Para representantes legales de empresas que firman documentos y facturas a nombre de la compañía.",
        icon: "ph:briefcase-fill",
        points: [
          "Certificada y lista en menos de 10 minutos",
          "Vigencias de 1 a 5 años",
          "Para representantes legales de empresa",
        ],
        cta: "Solicitar firma para empresa",
        message: WHATSAPP_MESSAGES.signatureJuridica,
      },
    ],
    footnote:
      "¿Son 5 personas o más? Hay descuento especial en firmas electrónicas.",
  },
  socialProof: {
    index: "En números",
    kicker: "Recomendación pública · Facebook",
    quote: "Fácil y seguro para usar.",
    author: "Cooperativa Transportes Flota Pelileo",
    role: "Recomendación pública en Facebook",
    date: "Octubre de 2024",
    sourceLabel: "Ver recomendación en Facebook",
    stats: [
      {
        value: 707,
        label: "personas siguen a OnlyFacturas en Facebook",
      },
      {
        value: 60,
        label: "veces compartida la publicación más reciente",
      },
    ],
    statNote:
      "Datos públicos de la página de Facebook de OnlyFacturas al 17 de diciembre de 2026.",
    communityLabel: "Para todo tipo de negocio",
    community: [
      "Comercios y tiendas",
      "Camionetas y cooperativas",
      "Profesionales independientes",
      "Representantes legales",
      "Pymes",
    ],
  },
  community: {
    index: "Comunidad",
    title: {
      lead: "Más que un sistema: ",
      highlight: "una comunidad que factura.",
    },
    description:
      "Publicamos promociones, novedades y consejos en nuestras redes. Estas son piezas reales de nuestra página de Facebook; síguenos para estar al día.",
    cta: "Ver página en Facebook",
    handle: "@onlyfacturas",
    posts: [
      {
        image: "post-navidad.jpg",
        alt: "Flyer de OnlyFacturas: esta Navidad regálale a tu negocio más ventas y cero estrés con la facturación.",
        date: "18 dic 2026",
        title: "Navidad con cero estrés",
        excerpt:
          "¡Esta Navidad, regálale a tu negocio más ventas y cero estrés con la facturación!",
        metric: "Novedad",
        href: "https://www.facebook.com/onlyfacturas/posts/pfbid0meiTi7wCHAwsFys2xiT58m1rqrYUBpjaiu9kyvvZbNfBLm9btsW2tNDPyBvAo4zBl",
      },
      {
        image: "post-ilimitada.jpg",
        alt: "Flyer de OnlyFacturas: facturación electrónica ilimitada desde $6,99 + IVA.",
        date: "16 dic 2026",
        title: "Facturación electrónica ilimitada",
        excerpt:
          "¿Necesitas facturar al instante desde cualquier lugar y tener tus documentos respaldados en la nube?",
        metric: "60 veces compartida",
        href: "https://www.facebook.com/onlyfacturas/posts/pfbid02ii24v8PHos3xgKrBmDqaoYSNvRGd2GXTSnaeYMLLn9jKJCiW2RxVeX84w4kyavhYl",
      },
      {
        image: "post-movil.jpg",
        alt: "Flyer de OnlyFacturas: la nueva era de la facturación electrónica móvil.",
        date: "23 sep 2026",
        title: "La nueva era de la facturación móvil",
        excerpt:
          "¡La nueva era de la facturación electrónica móvil ya está aquí!",
        metric: "10 me gusta",
        href: "https://www.facebook.com/onlyfacturas/posts/pfbid04trzuNhPikuai5RzVoz9LrUyJHeUxNiaaCwgPcnSuv67X9K3TyvtwkTSFQBzgiZFl",
      },
      {
        image: "post-firma.jpg",
        alt: "Flyer de OnlyFacturas: firmas electrónicas certificadas al instante, con precios por 1 a 5 años.",
        date: "27 nov 2025",
        title: "Tu firma electrónica certificada",
        excerpt:
          "¡Tu firma electrónica certificada al alcance de un clic! Soluciones inmediatas para tus trámites y facturación.",
        metric: "Firma electrónica",
        href: "https://www.facebook.com/onlyfacturas/posts/pfbid02kY4ZcvETFnAmSsFuFJBdFK34so6n5zQJKqK3ZWdGRvz8fCpNT3xY3tesXBKVoNxYl",
      },
    ],
  },
  faq: {
    index: "Preguntas frecuentes",
    title: {
      lead: "Lo que conviene saber ",
      italic: "antes de pagar.",
    },
    description:
      "Sin condiciones escondidas. Si algo no está acá, pregúntanos por WhatsApp y te responde una persona de OnlyFacturas.",
    helpLabel: "¿Tu duda no está acá?",
    items: [
      {
        question: "¿Qué puedo emitir exactamente?",
        answer:
          "Facturas, notas de crédito, retenciones, liquidaciones de compras y guías de remisión. La facturación electrónica es ilimitada y se hace desde el mismo sistema.",
      },
      {
        question: "¿Qué plan me conviene?",
        answer:
          "Escríbenos por WhatsApp y te recomendamos según lo que factura tu negocio. El Plan Ilimitado parte de $6,99 + IVA al mes y permite facturación electrónica ilimitada. Para los planes Uno, Dos y Tres te confirmamos disponibilidad, alcance y precio según tu volumen de facturación.",
      },
      {
        question: "¿Cuánto cuesta y qué debo confirmar?",
        answer:
          "El plan mensual se publica desde $6,99 + IVA y la firma electrónica certificada desde $21,00 + IVA al año, con vigencias de 1 a 5 años. Son precios de referencia: confirma por WhatsApp la tarifa y las condiciones vigentes antes de pagar.",
      },
      {
        question: "¿Tengo que instalar algún programa?",
        answer:
          "No. OnlyFacturas es 100% en la nube: funciona desde Android, iOS, Windows o el navegador, con conexión a internet. No tienes que descargar nada.",
      },
      {
        question: "¿Cumple con la normativa del SRI?",
        answer:
          "Sí. OnlyFacturas cumple con la normativa del SRI y te ayuda a mantener tu cumplimiento tributario al día. Si tienes un caso puntual, pregúntanos antes de emitir.",
      },
      {
        question: "¿La firma electrónica sirve para personas y empresas?",
        answer:
          "Para ambas: persona natural y representante legal de empresa. Está lista en menos de 10 minutos y sirve para tus trámites y para facturación electrónica.",
      },
      {
        question: "¿Cómo puedo pagar?",
        answer:
          "Aceptamos todas las tarjetas de crédito. Entre las principales marcas están Visa, Mastercard, American Express, Diners Club, Discover y Alia.",
      },
      {
        question: "¿Hay descuentos?",
        answer:
          "Sí. Hay descuentos especiales para cooperativas de transporte y un descuento especial en firmas electrónicas para grupos de 5 personas. Escríbenos y revisamos tu caso.",
      },
      {
        question: "¿Dónde están y cómo los contacto?",
        answer: `Estamos en Pelileo, Tungurahua, Ecuador: Galo Plaza y Juan Melo, diagonal a la Cooperativa de Transporte El Dorado. Escríbenos por WhatsApp al ${WHATSAPP_DISPLAY} o al ${WHATSAPP_DISPLAY_SECONDARY}, o al correo ${business.email}.`,
      },
    ],
  },
  finalCta: {
    index: "Contacto",
    title: {
      lead: "Deja de perseguir facturas. ",
      italic: "Empieza a emitirlas.",
    },
    description:
      "Escríbenos y pregunta lo que quieras: precios, firma electrónica, si sirve para tu tipo de negocio. Te responde una persona de OnlyFacturas, no un formulario.",
    primaryCta: "Escribir por WhatsApp",
    secondaryCta: `Llamar al ${WHATSAPP_DISPLAY}`,
    phoneHref: `tel:+${WHATSAPP_NUMBER}`,
    emailLabel: business.email,
    meta: [
      "Atención directa por WhatsApp",
      "Planes desde $6,99 + IVA",
      "Todas las tarjetas",
    ],
  },
  contactForm: {
    title: "Cuéntanos qué necesitas",
    description:
      "Completa tus datos y enviaremos tu consulta directo a nuestro WhatsApp para que te atienda una persona de OnlyFacturas.",
    nameLabel: "Nombre completo",
    namePlaceholder: "Ej.: María Torres",
    phoneLabel: "Teléfono o WhatsApp",
    phonePlaceholder: "098 000 0000",
    emailLabel: "Correo electrónico",
    emailPlaceholder: "tunegocio@correo.com",
    interestLabel: "¿En qué te podemos ayudar?",
    interestOptions: [
      "Plan Uno de facturación electrónica",
      "Plan Dos de facturación electrónica",
      "Plan Tres de facturación electrónica",
      "Plan Ilimitado de facturación electrónica",
      "Firma electrónica para persona natural",
      "Firma electrónica para persona jurídica",
      "Descuento para cooperativa de transporte",
      "Descuento para grupo de 5 firmas",
      "Otra consulta",
    ],
    messageLabel: "Mensaje",
    messagePlaceholder:
      "Cuéntanos qué vendes o qué necesitas facturar para ayudarte mejor.",
    consentLabel:
      "Acepto que OnlyFacturas me contacte por WhatsApp o teléfono para responder mi consulta.",
    submitLabel: "Enviar por WhatsApp",
    hint: "Al enviar se abrirá WhatsApp con tu mensaje listo. No se guardan tus datos en esta página.",
    successText:
      "¡Listo! Abrimos WhatsApp con tu mensaje. Si no se abrió, escríbenos al",
  },
  footer: {
    tagline:
      "Facturación electrónica fácil, 100% en la nube. Desde Pelileo, Tungurahua, para tu negocio.",
    navTitle: "Navegación",
    plansTitle: "Planes y servicios",
    contactTitle: "Contacto",
    plans: [
      { label: "Facturación electrónica", href: "#planes" },
      { label: "Plan Ilimitado", href: "#plan-ilimitado" },
      { label: "Firmas electrónicas", href: "#firmas" },
      { label: "Preguntas frecuentes", href: "#faq" },
    ],
    copyright: "© 2026 OnlyFacturas. Todos los derechos reservados.",
    note: "Precios de referencia en USD + IVA. Confirma condiciones vigentes por WhatsApp.",
    location: "Pelileo, Tungurahua · Ecuador",
  },
} as const;
