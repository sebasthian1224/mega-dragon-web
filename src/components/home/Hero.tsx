import {
  ArrowRight,
  Clock,
  MapPin,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { FacadeCard } from "@/components/home/FacadeCard";
import { getWhatsAppUrl, siteConfig } from "@/data/siteConfig";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-gradient-to-br from-[#d9232a] via-brand-red to-[#850d12] text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 h-80 w-80 rounded-full bg-amber-300/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 h-72 w-72 rounded-full bg-black/25 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-amber-200 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
              <span>Importadora & Centro Comercial en {siteConfig.city}</span>
            </div>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:leading-[1.12]">
              Todo lo que buscas en{" "}
              <span className="text-amber-300">variedad y novedades</span> en el
              corazón de Riobamba
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
              En{" "}
              <strong className="font-semibold text-white">
                {siteConfig.name}
              </strong>{" "}
              reunimos productos importados para el hogar, juguetería,
              tecnología, ferretería, belleza y temporada en un solo lugar.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={siteConfig.maps.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3.5 text-base font-bold text-red-950 shadow-lg shadow-black/20 transition-all hover:bg-amber-300"
              >
                <MapPin className="h-5 w-5 text-red-950" aria-hidden="true" />
                <span>Cómo llegar</span>
                <ArrowRight className="h-4 w-4 text-red-950" aria-hidden="true" />
              </a>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-base font-semibold text-gray-900 shadow-lg shadow-black/20 transition-all hover:bg-gray-50"
              >
                <MessageCircle className="h-5 w-5 text-green-600" aria-hidden="true" />
                <span>Consultar por WhatsApp</span>
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/90">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-amber-300" aria-hidden="true" />
                {siteConfig.address}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-amber-300" aria-hidden="true" />
                Domingo desde las 9:00 a.m.
              </span>
            </div>
          </div>

          <div className="pb-4 lg:col-span-6 lg:pb-0">
            <FacadeCard />
          </div>
        </div>
      </div>
    </section>
  );
}
