import { ArrowUpRight, MessageCircle, Sparkles, Tag } from "lucide-react";
import { TikTokIcon } from "@/components/ui/TikTokIcon";
import { newlyArrivedPromos } from "@/data/categories";
import { getWhatsAppUrl, siteConfig } from "@/data/siteConfig";

export function PromosBanner() {
  return (
    <section
      id="promociones"
      className="relative scroll-mt-20 overflow-hidden bg-gradient-to-br from-[#b8161c] via-brand-red to-[#6e0a0e] py-16 text-white sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-amber-300/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 h-72 w-72 rounded-full bg-black/25 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/40 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-amber-200 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
              Recién llegado y promociones
            </span>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-4xl">
              Novedades destacadas en tienda
            </h2>
            <p className="mt-2 text-base text-white/90">
              Descubre los ingresos más recientes y consulta por unidades
              disponibles antes de tu visita.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={siteConfig.social.tiktok.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white backdrop-blur-sm transition-colors hover:border-amber-300/60 hover:bg-white/20 sm:text-sm"
            >
              <TikTokIcon className="h-4 w-4 text-amber-300" />
              <span>Síguenos en TikTok • {siteConfig.social.tiktok.handle}</span>
            </a>

            <a
              href={getWhatsAppUrl(
                "Hola Mega Dragón, quiero conocer todas las promociones y productos recién llegados."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-amber-300 transition-colors hover:text-amber-200"
            >
              Preguntar por novedades
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {newlyArrivedPromos.map((promo) => (
            <article
              key={promo.id}
              className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-white p-6 text-foreground shadow-xl shadow-black/15 transition-transform duration-200 hover:-translate-y-1"
            >
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-red via-brand-gold to-brand-red"
              />

              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-brand-red-soft px-2.5 py-1 text-xs font-semibold text-brand-red">
                    <Tag className="h-3 w-3" aria-hidden="true" />
                    {promo.tag}
                  </span>
                  <span className="text-xs font-medium text-muted">
                    {promo.category}
                  </span>
                </div>

                <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-brand-gold">
                  {promo.subtitle}
                </p>
                <h3 className="mt-1 text-lg font-bold leading-snug text-foreground">
                  {promo.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {promo.description}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-3 border-t border-border-subtle pt-4">
                {promo.validUntil ? (
                  <span className="text-xs font-medium text-muted">
                    {promo.validUntil}
                  </span>
                ) : (
                  <span />
                )}

                <a
                  href={getWhatsAppUrl(promo.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-brand-red px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-red-dark"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  Consultar
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
