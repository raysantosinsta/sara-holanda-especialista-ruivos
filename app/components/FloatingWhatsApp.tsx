import { buildWhatsAppUrl } from "@/app/data/salon";
import { WhatsAppIcon } from "./Icons";

export function FloatingWhatsApp() {
  return (
    <div className="fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6">
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Agendar avaliação pelo WhatsApp"
        className="group flex items-center gap-2.5 rounded-full bg-copper px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-cream shadow-2xl shadow-wine/35 ring-2 ring-cream/60 transition-all hover:scale-105 hover:bg-copper-hover"
      >
        <WhatsAppIcon className="h-5 w-5 shrink-0" />
        <span>Agendar no WhatsApp</span>
      </a>
    </div>
  );
}
