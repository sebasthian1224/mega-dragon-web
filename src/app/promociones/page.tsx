import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { PromosBanner } from "@/components/home/PromosBanner";
import { TikTokIcon } from "@/components/ui/TikTokIcon";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Promociones y Novedades",
  description:
    "Conoce los productos recién llegados y las promociones destacadas de Mega Dragón Centro Comercial en Riobamba.",
};

export default function PromocionesPage() {
  return (
    <>
      <PromosBanner />

      <section className="bg-[#FFF7F5] py-14 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-red-200/80 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:p-8">
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-red text-white shadow-sm">
                <TikTokIcon className="h-6 w-6" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-gold">
                  Videos diarios de recién llegado
                </p>
                <h2 className="mt-1 text-xl font-bold text-foreground sm:text-2xl">
                  Síguenos en TikTok • {siteConfig.social.tiktok.handle}
                </h2>
                <p className="mt-1.5 max-w-xl text-sm text-muted">
                  Mira en video las novedades que ingresan cada semana, ofertas
                  relámpago y recorridos por nuestras secciones en Riobamba.
                </p>
              </div>
            </div>

            <a
              href={siteConfig.social.tiktok.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-brand-red px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-red-dark"
            >
              <TikTokIcon className="h-4 w-4 text-amber-300" />
              Ir a TikTok
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
