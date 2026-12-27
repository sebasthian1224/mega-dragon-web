import type { Metadata } from "next";
import { Categories } from "@/components/home/Categories";

export const metadata: Metadata = {
  title: "Categorías",
  description:
    "Explora todas las categorías de Mega Dragón Centro Comercial en Riobamba: hogar, juguetería, tecnología, ferretería, novedades y belleza.",
};

export default function CategoriasPage() {
  return (
    <>
      <section className="border-b border-red-100 bg-gradient-to-b from-[#FFF7F5] to-white py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-brand-red-soft px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-brand-red">
            Catálogo por sección
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Nuestras Categorías
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-muted sm:text-lg">
            Encuentra productos importados para tu hogar, familia y proyectos en
            Riobamba, y consulta disponibilidad directa por WhatsApp.
          </p>
        </div>
      </section>

      <Categories />
    </>
  );
}
