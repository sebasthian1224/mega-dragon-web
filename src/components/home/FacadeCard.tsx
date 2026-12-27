import Image from "next/image";
import { MapPin } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export function FacadeCard() {
  return (
    <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/25 bg-brand-red-dark/70 shadow-2xl shadow-black/25">
        <Image
          src="/images/fachada.jpeg"
          alt={`Fachada de ${siteConfig.name} en Riobamba`}
          fill
          sizes="(max-width: 1024px) 100vw, 45vw"
          className="h-full w-full object-cover"
          priority
        />

        <div className="absolute left-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-foreground shadow-md backdrop-blur-sm">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-brand-red" aria-hidden="true" />
          <span>Local Principal • Riobamba</span>
        </div>
      </div>
    </div>
  );
}
