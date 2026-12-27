import type { Metadata } from "next";
import { LocationMap } from "@/components/home/LocationMap";

export const metadata: Metadata = {
  title: "Ubicación y Horarios",
  description:
    "Dirección, horarios de atención y mapa interactivo de Mega Dragón Centro Comercial en Calles La Habana y Cien Fuegos, Riobamba.",
};

export default function UbicacionPage() {
  return <LocationMap />;
}
