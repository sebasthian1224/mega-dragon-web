import { Clock, ExternalLink, MapPin, Navigation } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export function LocationMap() {
  return (
    <section
      id="ubicacion"
      className="scroll-mt-20 bg-[#FFF7F5] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-brand-red-soft px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-brand-red">
            Visítanos
          </span>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-4xl">
            Ubicación y horarios de atención
          </h2>
          <p className="mt-3 text-base text-muted">
            Encuéntranos fácilmente en {siteConfig.city} y planifica tu visita.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-2xl border border-red-200/80 bg-white p-6 shadow-sm sm:p-8 lg:col-span-5">
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-foreground">
                  {siteConfig.name}
                </h3>
                <p className="mt-1 text-sm text-muted">{siteConfig.city}</p>
              </div>

              <div className="flex items-start gap-3.5 rounded-xl border border-red-100 bg-[#FFF7F5]/60 p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-red text-white">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Dirección
                  </p>
                  <p className="mt-1 text-sm font-medium text-foreground">
                    {siteConfig.address}
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    Plus Code:{" "}
                    <span className="font-mono font-semibold text-foreground">
                      {siteConfig.plusCode}
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-xl border border-red-100 bg-[#FFF7F5]/60 p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-400 text-foreground">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="w-full">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Horario de atención
                  </p>
                  <ul className="mt-2 space-y-2 text-sm">
                    {siteConfig.scheduleDetails.map((schedule) => (
                      <li
                        key={schedule.days}
                        className="flex items-center justify-between gap-2 border-b border-red-100 pb-1.5 last:border-b-0 last:pb-0"
                      >
                        <span className="font-medium text-foreground">
                          {schedule.days}
                        </span>
                        <span
                          className={
                            schedule.isConfirmed
                              ? "rounded-md bg-brand-red-soft px-2 py-0.5 text-xs font-semibold text-brand-red"
                              : "text-xs font-medium text-muted"
                          }
                        >
                          {schedule.hours}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-2">
              <a
                href={siteConfig.maps.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-red px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-red-dark"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                Abrir en Google Maps
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-red-200/80 bg-white shadow-md lg:col-span-7">
            <iframe
              title={`Mapa de ubicación de ${siteConfig.name} en Riobamba`}
              src={siteConfig.maps.embedUrl}
              className="h-[340px] w-full border-0 sm:h-[420px] lg:h-full lg:min-h-[420px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
