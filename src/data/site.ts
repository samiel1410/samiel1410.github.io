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
    "Hola, me interesa el plan mensual de Facturación Electrónica desde $6,99 + IVA. ¿Me ayudan con información?",
  signaturePlan:
    "Hola, me interesa la Firma Electrónica Certificada. ¿Me ayudan con información?",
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
    reference: "Diagonal a la Cooperativa de Transporte El Dorado",
    city: "Pelileo",
    province: "Tungurahua",
    country: "Ecuador",
    postalCode: "180701",
  },
  phones: [
    { label: WHATSAPP_DISPLAY, tel: `+${WHATSAPP_NUMBER}` },
    { label: WHATSAPP_DISPLAY_SECONDARY, tel: `+${WHATSAPP_NUMBER_SECONDARY}` },
  ],
  facebook: "https://www.facebook.com/onlyfacturas",
  facebookReviews: "https://www.facebook.com/onlyfacturas/reviews",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Galo+Plaza+y+Juan+Melo+Pelileo+Tungurahua+Ecuador",
} as const;

export const seo = {
  title: "OnlyFacturas | Factura desde el celular, sin instalar nada",
  description:
    "Emite facturas, notas de crédito, retenciones, liquidaciones de compras y guías de remisión desde cualquier dispositivo. Desde $6,99 + IVA/mes. Escríbenos por WhatsApp.",
  ogTitle: "OnlyFacturas | La factura que no te roba la mañana",
  ogDescription:
    "Facturación electrónica fácil y 100% en la nube desde $6,99 + IVA/mes. Firma electrónica en menos de 10 minutos.",
  ogImage: "/og-image.jpg",
  ogImageAlt:
    "Portada de OnlyFacturas: La factura que no te roba la mañana. Facturación electrónica desde $6,99 + IVA al mes.",
} as const;

export const content = {
  topbar: {
    left: "OnlyFacturas · Facturación electrónica",
    center: "Pelileo, Tungurahua — Ecuador",
    right: "Planes desde $6,99 + IVA",
  },
  nav: [
    { label: "Lo que hace", href: "#beneficios", index: "01" },
    { label: "Precios", href: "#planes", index: "02" },
    { label: "La prueba", href: "#confianza", index: "03" },
    { label: "Dudas", href: "#faq", index: "04" },
  ],
  header: {
    cta: "Pedir informes",
    menuLabel: "Abrir menú de navegación",
  },
  hero: {
    index: "N.º 001 / Facturación electrónica · Ecuador",
    title: {
      line1: "La factura",
      lineItalic: "que no te roba",
      line3: "la mañana.",
    },
    description:
      "Emite facturas, notas de crédito, retenciones, liquidaciones de compras y guías de remisión desde el celular, la tablet o la computadora. Sin instalar nada.",
    primaryCta: "Pedir informes por WhatsApp",
    secondaryCta: "Ver precios",
    stamp: {
      top: "CERO",
      main: "PAPELEO",
      ring: "ONLYFACTURAS · OPTIMIZA TU TIEMPO · ECUADOR ·",
    },
    invoice: {
      placeholder: "PLACEHOLDER · REEMPLAZAR POR CAPTURA REAL",
      heading: "Comprobante de beneficios",
      number: "N.º 001-001-0000001",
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
      footerLeft: "Pago: todas las tarjetas",
      footerRight: "100% en la nube",
      barcodeText: "001 001 0000001 2026",
    },
    ledger: [
      {
        index: "01",
        title: "5 comprobantes",
        text: "Facturas, notas de crédito, retenciones, liquidaciones y guías.",
      },
      {
        index: "02",
        title: "4 pantallas",
        text: "Android, iOS, Windows y web. Elige desde dónde facturar.",
      },
      {
        index: "03",
        title: "100% en la nube",
        text: "Sin instalar nada. Tus documentos, disponibles cuando los necesites.",
      },
      {
        index: "04",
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
  benefits: {
    index: "01 / Lo que hace",
    title: {
      lead: "Todo lo que facturas, ",
      italic: "desde el mismo bolsillo.",
    },
    description:
      "Cinco tipos de comprobantes, reportes de ventas e inventario y tu firma electrónica. Sin instalar nada: entras desde Android, iOS, Windows o el navegador.",
    rows: [
      {
        n: "01",
        title: "Facturas electrónicas",
        text: "Ilimitadas. Las emites desde el celular, la tablet o la computadora.",
        tag: "Ilimitadas",
      },
      {
        n: "02",
        title: "Notas de crédito",
        text: "Para ajustar o anular una operación sin pelear con el sistema.",
        tag: "Ajustes",
      },
      {
        n: "03",
        title: "Retenciones",
        text: "Genera tus comprobantes de retención cuando tu negocio los necesita.",
        tag: "Tributario",
      },
      {
        n: "04",
        title: "Liquidaciones de compras",
        text: "Cuando compras a alguien que no factura, el documento sale del mismo sistema.",
        tag: "Compras",
      },
      {
        n: "05",
        title: "Guías de remisión",
        text: "Mueve tu mercadería con el comprobante que corresponde, sin otro programa.",
        tag: "Logística",
      },
      {
        n: "06",
        title: "Firma electrónica",
        text: "Certificada y lista en menos de 10 minutos. Para persona natural o representante legal de empresa.",
        tag: "En línea",
      },
    ],
    aside: {
      label: "Ficha técnica",
      code: "OF / 01",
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
      cta: "Ver precios",
    },
    devices: {
      label: "Dispositivos / Elige tu pantalla",
      note: "Sin instalar nada. Entra desde donde estés.",
      words: ["Android", "iOS", "Windows", "Web"],
    },
    audience: {
      index: "02 / Para quién",
      title: {
        lead: "Si vendes algo, ",
        italic: "esto es para ti.",
      },
      rows: [
        {
          n: "A",
          title: "Comercios y tiendas",
          text: "Factura en el mostrador o desde el móvil y mantén tus ventas organizadas.",
        },
        {
          n: "B",
          title: "Camionetas y transporte",
          text: "Facturación electrónica para camionetas y descuentos especiales para cooperativas de transporte.",
        },
        {
          n: "C",
          title: "Profesionales y pymes",
          text: "Emite tus comprobantes y gestiona tu negocio desde cualquier lugar.",
        },
      ],
      footnote:
        "También ofrecemos firma electrónica para personas naturales y representantes legales de empresa.",
      cta: "Cuéntanos qué vendes",
    },
  },
  socialProof: {
    index: "03 / La prueba",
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
  pricing: {
    index: "04 / Precios",
    title: {
      lead: "Dos precios. ",
      italic: "Cero letra chica.",
    },
    description:
      "El plan mensual arranca en $6,99 + IVA. La firma electrónica, en $21 + IVA al año. Si algo no queda claro, te lo decimos por WhatsApp antes de que pagues.",
    monthly: {
      anchor: "plan-facturacion",
      label: "Plan 01 — Mensual",
      name: "Facturación electrónica ilimitada.",
      summary:
        "Para el negocio que factura todos los días y no quiere pelear con el sistema.",
      pricePrefix: "Desde",
      price: "$6,99",
      priceSuffix: "+ IVA / mes",
      features: [
        "Facturación electrónica ilimitada",
        "Facturas, notas de crédito, retenciones, liquidaciones de compras y guías de remisión",
        "Android, iOS, Windows y web",
        "Reportes de ventas e inventario",
        "100% en la nube",
        "Cumple con la normativa del SRI",
        "Atención por WhatsApp",
      ],
      cta: "Pedir informes por WhatsApp",
      footnote: "Todas las tarjetas. Sin formularios.",
    },
    signature: {
      anchor: "plan-firma",
      label: "Plan 02 — Firma electrónica",
      badge: "Lista en menos de 10 minutos",
      name: "Firma electrónica certificada.",
      summary:
        "Para tus trámites y para firmar tus facturas. Persona natural o representante legal de empresa.",
      pricePrefix: "Desde",
      price: "$21,00",
      priceSuffix: "+ IVA / 1 año",
      termsLabel: "Elige tu vigencia",
      termsNote: "Precios + IVA",
      terms: [
        {
          years: "1 año",
          price: "$21,00",
          message:
            "Hola, me interesa la Firma Electrónica Certificada por 1 año ($21,00 + IVA). ¿Me ayudan con información?",
        },
        {
          years: "2 años",
          price: "$32,00",
          message:
            "Hola, me interesa la Firma Electrónica Certificada por 2 años ($32,00 + IVA). ¿Me ayudan con información?",
        },
        {
          years: "3 años",
          price: "$45,00",
          message:
            "Hola, me interesa la Firma Electrónica Certificada por 3 años ($45,00 + IVA). ¿Me ayudan con información?",
        },
        {
          years: "4 años",
          price: "$58,50",
          message:
            "Hola, me interesa la Firma Electrónica Certificada por 4 años ($58,50 + IVA). ¿Me ayudan con información?",
        },
        {
          years: "5 años",
          price: "$68,00",
          message:
            "Hola, me interesa la Firma Electrónica Certificada por 5 años ($68,00 + IVA). ¿Me ayudan con información?",
        },
      ],
      termsFootnote:
        "Aplican para persona natural y representante legal de empresa.",
      footnote:
        "¿Son 5 personas o más? Hay descuento especial en firmas electrónicas.",
      cta: "Solicitar mi firma",
      stamp: {
        top: "SIN",
        main: "SORPRESAS",
        ring: "PRECIO CLARO · ONLYFACTURAS · ECUADOR ·",
      },
    },
    extras: [
      {
        key: "A",
        title: "¿Cooperativa de transporte?",
        text: "Hay descuentos especiales para cooperativas y facturación electrónica para camionetas.",
        cta: "Consultar descuento",
        message: WHATSAPP_MESSAGES.transport,
      },
      {
        key: "B",
        title: "¿Son 5 o más firmas?",
        text: "Descuento especial en firmas electrónicas para grupos de 5 personas.",
        cta: "Consultar por mi grupo",
        message: WHATSAPP_MESSAGES.group,
      },
      {
        key: "C",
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
  faq: {
    index: "05 / Dudas",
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
    index: "06 / Empieza",
    title: {
      lead: "Deja de perseguir facturas. ",
      italic: "Empieza a emitirlas.",
    },
    description:
      "Escríbenos por WhatsApp y pregunta lo que quieras: precios, firma electrónica, si sirve para tu tipo de negocio. Te responde una persona de OnlyFacturas, no un formulario.",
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
  footer: {
    tagline:
      "Facturación electrónica fácil, 100% en la nube. Desde Pelileo, Tungurahua, para tu negocio.",
    navTitle: "Explora",
    plansTitle: "Planes",
    contactTitle: "Contacto",
    plans: [
      { label: "Facturación Electrónica", href: "#plan-facturacion" },
      { label: "Firma Electrónica Certificada", href: "#plan-firma" },
      { label: "Descuento para cooperativas", href: "#planes" },
      { label: "Preguntas frecuentes", href: "#faq" },
    ],
    copyright: "© 2026 OnlyFacturas. Todos los derechos reservados.",
    note: "Precios de referencia en USD + IVA. Confirma condiciones vigentes por WhatsApp.",
    location: "Pelileo, Tungurahua · Ecuador",
  },
} as const;
