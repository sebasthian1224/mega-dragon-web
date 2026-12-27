"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MapPin, Menu, X } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-red-100 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          onClick={closeMenu}
          className="flex shrink-0 flex-col items-start justify-center"
        >
          <div className="relative h-14 w-[205px] sm:h-16 sm:w-[235px] md:h-[70px] md:w-[258px]">
            <Image
              src="/images/logo-mega-dragon.png"
              alt={siteConfig.name}
              fill
              sizes="(max-width: 640px) 205px, (max-width: 768px) 235px, 258px"
              className="object-contain object-left"
              priority
            />
          </div>
          <span className="mt-0.5 pl-[74px] text-[10px] font-bold uppercase leading-none tracking-wider text-neutral-700 sm:pl-[84px] md:pl-[92px] md:text-[11px]">
            CENTRO COMERCIAL • RIOBAMBA
          </span>
        </Link>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-7 md:flex"
        >
          {siteConfig.navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative py-1 text-sm transition-colors ${
                  isActive
                    ? "font-semibold text-brand-red after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-brand-red"
                    : "font-medium text-muted hover:text-brand-red"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center md:flex">
          <Link
            href="/ubicacion"
            className="inline-flex items-center gap-1.5 rounded-xl bg-brand-red px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-red-dark"
          >
            <MapPin className="h-4 w-4" aria-hidden="true" />
            Cómo llegar
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-red-100 text-foreground transition-colors hover:bg-[#FFF7F5] md:hidden"
        >
          {isMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="border-t border-red-100 bg-white px-4 pb-5 pt-3 shadow-lg md:hidden"
        >
          <nav
            aria-label="Navegación móvil"
            className="flex flex-col space-y-1"
          >
            {siteConfig.navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  aria-current={isActive ? "page" : undefined}
                  className={`rounded-lg px-3 py-2.5 text-base transition-colors ${
                    isActive
                      ? "bg-brand-red-soft font-semibold text-brand-red"
                      : "font-medium text-foreground hover:bg-brand-red-soft hover:text-brand-red"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 border-t border-red-100 pt-4">
            <Link
              href="/ubicacion"
              onClick={closeMenu}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-red px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-red-dark"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              Cómo llegar
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
