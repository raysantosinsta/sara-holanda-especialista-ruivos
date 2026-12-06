"use client";

import { useState } from "react";
import { SALON_CONFIG, buildWhatsAppUrl } from "@/app/data/salon";
import { WhatsAppIcon } from "./Icons";

const NAV_LINKS = [
  { href: "#transformacoes", label: "Transformações" },
  { href: "#especialidades", label: "Especialidades" },
  { href: "#especialista", label: "A Especialista" },
  { href: "#experiencia", label: "Experiência" },
  { href: "#duvidas", label: "Dúvidas" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-wine/10 bg-cream/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
        <a
          href="#"
          className="group flex flex-col leading-none"
          aria-label="Início — Sara Holanda Especialista em Ruivos"
        >
          <span className="font-serif text-2xl font-semibold tracking-tight text-wine sm:text-[26px]">
            {SALON_CONFIG.brandName}
          </span>
          <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.24em] text-copper">
            {SALON_CONFIG.brandSubtitle}
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navegação principal">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-wine/80 transition-colors hover:text-copper"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-copper px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-cream shadow-sm transition-all hover:bg-copper-hover hover:shadow-md sm:inline-flex"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Agendar Avaliação
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-wine/15 text-wine transition-colors hover:bg-rose-soft lg:hidden"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          >
            <span className="sr-only">Menu</span>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              className="h-5 w-5"
            >
              {menuOpen ? (
                <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-wine/10 bg-cream px-5 py-5 lg:hidden">
          <nav className="flex flex-col gap-3.5" aria-label="Menu mobile">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="py-1 font-serif text-xl text-wine transition-colors hover:text-copper"
              >
                {item.label}
              </a>
            ))}
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-copper px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-cream"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Agendar pelo WhatsApp
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
