"use client";

import { useState } from "react";
import Image from "next/image";
import { Store } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

interface BrandLogoProps {
  variant?: "light" | "dark";
}

export function BrandLogo({ variant = "light" }: BrandLogoProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="flex items-center gap-2.5 group">
      {!hasError ? (
        <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl border border-border-subtle/60 bg-white shadow-sm transition-transform group-hover:scale-105">
          <Image
            src="/images/logo-mega-dragon.png"
            alt={`Logo de ${siteConfig.name}`}
            fill
            sizes="40px"
            className="object-contain p-0.5"
            onError={() => setHasError(true)}
            priority
          />
        </div>
      ) : (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-red text-white shadow-sm transition-transform group-hover:scale-105">
          <Store className="h-5 w-5" aria-hidden="true" />
        </span>
      )}

      <div className="flex flex-col">
        <span
          className={`text-base font-bold leading-tight tracking-tight sm:text-lg ${
            variant === "dark" ? "text-white" : "text-foreground"
          }`}
        >
          {siteConfig.shortName}
        </span>
        <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-gold">
          Centro Comercial · Riobamba
        </span>
      </div>
    </div>
  );
}
