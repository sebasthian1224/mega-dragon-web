import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/data/siteConfig";

export function WhatsAppButton() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Consultar por WhatsApp a Mega Dragón Centro Comercial"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-lg ring-4 ring-white/80 transition-all hover:scale-105 hover:bg-[#1ebe5d] focus:outline-none focus:ring-brand-red sm:bottom-6 sm:right-6"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">Consultar por WhatsApp</span>
    </a>
  );
}
