import {
  Gamepad2,
  Heart,
  Home,
  MessageCircle,
  Smartphone,
  Sparkles,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { categories } from "@/data/categories";
import { getWhatsAppUrl } from "@/data/siteConfig";
import type { CategoryIconName } from "@/types";

const categoryIconMap: Record<CategoryIconName, LucideIcon> = {
  Home,
  Gamepad2,
  Smartphone,
  Wrench,
  Sparkles,
  Heart,
};

export function Categories() {
  return (
    <section
      id="categorias"
      className="scroll-mt-20 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-brand-red-soft px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-brand-red">
            Nuestras Categorías
          </span>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-4xl">
            Variedad importada para cada necesidad
          </h2>
          <p className="mt-3 text-base text-muted sm:text-lg">
            Explora nuestras secciones principales y consulta disponibilidad
            directamente por WhatsApp.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => {
            const Icon = categoryIconMap[category.iconName];

            return (
              <article
                key={category.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border-subtle bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-brand-red/30 hover:shadow-md"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-red via-brand-gold to-brand-red opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                />

                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-600 text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>

                    {category.badge && (
                      <span className="rounded-full border border-brand-gold/40 bg-brand-gold-soft px-2.5 py-0.5 text-xs font-semibold text-foreground">
                        {category.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-foreground">
                    {category.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {category.description}
                  </p>

                  {category.highlights && category.highlights.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {category.highlights.map((item) => (
                        <span
                          key={item}
                          className="rounded-md bg-surface px-2.5 py-1 text-xs font-medium text-muted"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-6 border-t border-border-subtle pt-4">
                  <a
                    href={getWhatsAppUrl(category.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-brand-red-soft/50 px-4 py-2.5 text-sm font-semibold text-brand-red transition-colors hover:border-brand-red hover:bg-brand-red hover:text-white"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Consultar disponibilidad
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
