import { MapPin, MessageCircle, PackageCheck } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

const highlights = [
  {
    title: "6 líneas principales de productos",
    description:
      "Hogar, juguetería, tecnología, ferretería, belleza y artículos de temporada en constante renovación.",
    icon: PackageCheck,
    accentClass: "bg-brand-red text-white shadow-sm",
  },
  {
    title: "Consulta rápida antes de visitarnos",
    description:
      "Escríbenos por WhatsApp para verificar disponibilidad de productos específicos al instante.",
    icon: MessageCircle,
    accentClass: "bg-amber-400 text-foreground shadow-sm",
  },
  {
    title: "Ubicación fácil de encontrar",
    description: `Calles La Habana y Cien Fuegos · Plus Code ${siteConfig.plusCode}`,
    icon: MapPin,
    accentClass: "bg-brand-red text-white shadow-sm",
  },
] as const;

export function Highlights() {
  return (
    <section
      aria-label="Beneficios principales"
      className="border-b border-red-100 bg-[#FFF7F5] py-10 sm:py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-start gap-4 rounded-2xl border border-red-100 bg-white p-5 shadow-sm transition-all hover:border-brand-red/30 hover:shadow-md"
              >
                <span
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${item.accentClass}`}
                >
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-sm font-bold text-foreground sm:text-base">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
