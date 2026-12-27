export const siteConfig = {
  name: "Mega Dragón Centro Comercial",
  shortName: "Mega Dragón",
  tagline: "Importadora & Variedad en un solo lugar",
  city: "Riobamba, Ecuador",
  address: "Calles La Habana y Cien Fuegos, 060101, Riobamba",
  plusCode: "8999+8GX Riobamba",
  scheduleSummary:
    "Lunes a Sábado (Por confirmar) | Domingo (Desde las 9:00 a.m.)",
  scheduleDetails: [
    {
      days: "Lunes a Sábado",
      hours: "Desde las 9:00 a.m a 6:30pm ",
      isConfirmed: false,
    },
    {
      days: "Domingo",
      hours: "Desde las 9:00 a.m.",
      isConfirmed: true,
    },
  ],
  whatsapp: {
    number: "593986066278",
    displayNumber: "+593 98 606 6278",
    defaultMessage:
      "Hola, me gustaría consultar disponibilidad y precios de productos en Mega Dragón Centro Comercial Riobamba.",
  },
  maps: {
    url: "https://www.google.com/maps/search/?api=1&query=Mega+Drag%C3%B3n+Centro+Comercial+Riobamba",
    embedUrl:
      "https://www.google.com/maps?q=Calles+La+Habana+y+Cien+Fuegos,+Riobamba,+Ecuador&output=embed",
  },
  social: {
    tiktok: {
      handle: "@mega.dragon.riobamba",
      url: "https://www.tiktok.com/@mega.dragon.riobamba",
    },
  },
  navigation: [
    { label: "Inicio", href: "/" },
    { label: "Categorías", href: "/categorias" },
    { label: "Promociones", href: "/promociones" },
    { label: "Ubicación", href: "/ubicacion" },
  ],
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const message = customMessage ?? siteConfig.whatsapp.defaultMessage;
  return `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(
    message
  )}`;
}
