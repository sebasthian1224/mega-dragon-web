import type { Category, Promo } from "@/types";

export const categories: Category[] = [
  {
    id: "hogar-decoracion",
    name: "Hogar y Decoración",
    description:
      "Organizadores, menaje de cocina, textiles, iluminación y detalles modernos para renovar cada espacio de tu casa.",
    iconName: "Home",
    badge: "Alta demanda",
    highlights: ["Cocina y comedor", "Organización", "Iluminación LED"],
    whatsappMessage:
      "Hola Mega Dragón, quiero consultar disponibilidad en la categoría Hogar y Decoración.",
  },
  {
    id: "jugueteria",
    name: "Juguetería",
    description:
      "Juegos didácticos, figuras de acción, muñecas, carros y entretenimiento seguro para todas las edades.",
    iconName: "Gamepad2",
    badge: "Para toda edad",
    highlights: ["Didácticos", "Pistas y carros", "Regalos"],
    whatsappMessage:
      "Hola Mega Dragón, quiero consultar opciones y precios en la categoría Juguetería.",
  },
  {
    id: "tecnologia-accesorios",
    name: "Tecnología y Accesorios",
    description:
      "Audífonos, parlantes, cables de carga rápida, soportes, luces para streaming y gadgets prácticos del día a día.",
    iconName: "Smartphone",
    highlights: ["Audio y parlantes", "Carga rápida", "Accesorios PC"],
    whatsappMessage:
      "Hola Mega Dragón, necesito información sobre productos de Tecnología y Accesorios.",
  },
  {
    id: "ferreteria",
    name: "Ferretería",
    description:
      "Herramientas manuales y eléctricas, candados, cintas, adhesivos y soluciones prácticas para reparaciones en casa.",
    iconName: "Wrench",
    highlights: ["Herramientas", "Seguridad", "Mantenimiento"],
    whatsappMessage:
      "Hola Mega Dragón, quiero consultar herramientas y artículos de Ferretería.",
  },
  {
    id: "novedades-temporada",
    name: "Novedades y Temporada",
    description:
      "Artículos virales, regalos originales, decoración festiva, útiles escolares y lanzamientos por temporada.",
    iconName: "Sparkles",
    badge: "Recién llegado",
    highlights: ["Regalos", "Temporada", "Tendencias"],
    whatsappMessage:
      "Hola Mega Dragón, me interesa conocer las Novedades y artículos de Temporada disponibles.",
  },
  {
    id: "belleza-cuidado",
    name: "Belleza y Cuidado",
    description:
      "Cosméticos, brochas, organizadores de maquillaje, cuidado facial, cepillos y accesorios de uso personal.",
    iconName: "Heart",
    highlights: ["Skincare", "Accesorios", "Estética"],
    whatsappMessage:
      "Hola Mega Dragón, quiero consultar productos de Belleza y Cuidado personal.",
  },
];

export const newlyArrivedPromos: Promo[] = [
  {
    id: "promo-hogar-importado",
    title: "Nueva colección de organización para el hogar",
    subtitle: "Recién llegado",
    description:
      "Contenedores herméticos, repisas modulares y sets de cocina importados con precios especiales de lanzamiento.",
    tag: "Nuevo ingreso",
    category: "Hogar y Decoración",
    whatsappMessage:
      "Hola Mega Dragón, quiero consultar por la nueva colección de organización para el hogar recién llegada.",
    validUntil: "Hasta agotar stock",
  },
  {
    id: "promo-gadgets-audio",
    title: "Audífonos inalámbricos y parlantes portátiles",
    subtitle: "Tecnología práctica",
    description:
      "Modelos Bluetooth recargables, aros de luz LED y accesorios para celular listos para entrega inmediata en tienda.",
    tag: "Destacado",
    category: "Tecnología y Accesorios",
    whatsappMessage:
      "Hola Mega Dragón, me interesa la promoción de audífonos y parlantes portátiles.",
    validUntil: "Disponible en tienda",
  },
  {
    id: "promo-temporada-regalos",
    title: "Especial de novedades, juguetes y detalles",
    subtitle: "Variedad de temporada",
    description:
      "Encuentra sets de regalo, lámparas decorativas y juguetes de tendencia para sorprender sin gastar de más.",
    tag: "Precio especial",
    category: "Novedades y Temporada",
    whatsappMessage:
      "Hola Mega Dragón, quiero consultar las promociones de novedades, juguetes y detalles de temporada.",
    validUntil: "Visítanos este domingo",
  },
];
