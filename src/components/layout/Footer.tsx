import Image from "next/image";
import Link from "next/link";
import { Clock, ExternalLink, MapPin, MessageCircle } from "lucide-react";
import { TikTokIcon } from "@/components/ui/TikTokIcon";
import { getWhatsAppUrl, siteConfig } from "@/data/siteConfig";

export function Footer() {
  return (
    <footer className="border-t border-red-900/40 bg-[#240709] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <Link href="/" className="inline-block">
              <Image
                src="/images/logo-mega-dragon.png"
                alt={siteConfig.name}
                width={280}
                height={76}
                className="h-16 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-red-100/80">
              Tu punto de encuentro en Riobamba para encontrar productos
              importados, novedades, artículos para el hogar, tecnología,
              juguetería y mucho más en un solo lugar.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-amber-300">
              Enlaces rápidos
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-red-100/80 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-red-100/80 transition-colors hover:text-white"
                >
                  <MessageCircle className="h-4 w-4 text-amber-300" aria-hidden="true" />
                  Consultar por WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.social.tiktok.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-red-100/80 transition-colors hover:text-white"
                >
                  <TikTokIcon className="h-4 w-4 text-amber-300" />
                  TikTok ({siteConfig.social.tiktok.handle})
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-amber-300">
              Ubicación y horarios
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-red-100/80">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-amber-300"
                  aria-hidden="true"
                />
                <span>
                  {siteConfig.address}
                  <span className="mt-0.5 block text-xs text-red-200/60">
                    Plus Code: {siteConfig.plusCode}
                  </span>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-amber-300"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  {siteConfig.scheduleDetails.map((item) => (
                    <p key={item.days}>
                      <span className="font-medium text-white">
                        {item.days}:
                      </span>{" "}
                      {item.hours}
                    </p>
                  ))}
                </div>
              </li>
            </ul>

            <a
              href={siteConfig.maps.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-xl border border-amber-300/40 bg-white/10 px-4 py-2 text-xs font-semibold text-amber-200 transition-colors hover:bg-brand-red hover:text-white"
            >
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              Abrir en Google Maps
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-center text-xs text-red-200/60 sm:flex-row sm:text-left">
          <p>
            © 2026 {siteConfig.name}. Todos los derechos reservados.
          </p>
          <p>{siteConfig.city}</p>
        </div>
      </div>
    </footer>
  );
}
