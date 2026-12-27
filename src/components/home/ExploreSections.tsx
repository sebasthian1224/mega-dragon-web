import Link from "next/link";
import { ArrowRight, LayoutGrid, MapPin, Sparkles } from "lucide-react";

const shortcuts = [
  {
    title: "Categorías",
    description:
      "Hogar, juguetería, tecnología, ferretería, belleza y artículos de temporada.",
    href: "/categorias",
    cta: "Ver categorías",
    icon: LayoutGrid,
    iconBg: "bg-brand-red text-white",
  },
  {
    title: "Promociones",
    description:
      "Descubre lo recién llegado, ofertas especiales y novedades en tienda.",
    href: "/promociones",
    cta: "Ver promociones",
    icon: Sparkles,
    iconBg: "bg-amber-400 text-red-950",
  },
  {
    title: "Ubicación",
    description:
      "Encuéntranos en Calles La Habana y Cien Fuegos, consulta horarios y mapa.",
    href: "/ubicacion",
    cta: "Cómo llegar",
    icon: MapPin,
    iconBg: "bg-brand-red text-white",
  },
] as const;

export function ExploreSections() {
  return (
    <section className="bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-brand-red-soft px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-brand-red">
            Accesos directos
          </span>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Explora Mega Dragón
          </h2>
          <p className="mt-2 text-base text-muted">
            Elige lo que necesitas consultar y navega directo a cada sección.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {shortcuts.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-red-100 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-brand-red/40 hover:shadow-md"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-red via-brand-gold to-brand-red opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                />

                <div>
                  <span
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-xl shadow-sm ${item.iconBg}`}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-xl font-bold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>

                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-red transition-colors group-hover:text-brand-red-dark">
                  {item.cta}
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
