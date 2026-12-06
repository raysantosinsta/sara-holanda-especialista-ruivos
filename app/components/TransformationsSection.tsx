"use client";

import { useState } from "react";
import {
  TRANSFORMATIONS,
  type TransformationItem,
  buildWhatsAppUrl,
} from "@/app/data/salon";
import { EditorialPlate } from "./EditorialPlate";
import { WhatsAppIcon } from "./Icons";

const FILTERS: Array<"Todos" | TransformationItem["category"]> = [
  "Todos",
  "Acobreado",
  "Strawberry Blonde",
  "Ruivo Intenso",
  "Ruivo Natural",
];

function getVariantFromId(id: string) {
  if (id.includes("strawberry")) return "strawberry" as const;
  if (id.includes("intenso")) return "intenso" as const;
  if (id.includes("natural")) return "natural" as const;
  return "acobreado" as const;
}

export function TransformationsSection() {
  const [activeFilter, setActiveFilter] = useState<
    "Todos" | TransformationItem["category"]
  >("Todos");

  const items =
    activeFilter === "Todos"
      ? TRANSFORMATIONS
      : TRANSFORMATIONS.filter((item) => item.category === activeFilter);

  return (
    <section id="transformacoes" className="bg-cream py-18 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-copper">
              Transformações Reais
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-tight font-medium text-wine sm:text-4xl lg:text-[2.75rem]">
              Ruivos reais pensados para{" "}
              <span className="italic text-copper">cada mulher</span>.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-wine/75 sm:text-base">
              Cada cabelo chega com uma história — e sai com uma assinatura de
              cor viva, harmônica e saudável.
            </p>
          </div>

          {/* Filtros de nuances */}
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filtrar transformações por tom de ruivo"
          >
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-all ${
                    isActive
                      ? "bg-wine text-cream shadow-sm"
                      : "border border-wine/15 bg-transparent text-wine/75 hover:border-copper hover:text-copper"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-11 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-rose/80 bg-white/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-wine/10"
            >
              <EditorialPlate
                variant={getVariantFromId(item.id)}
                badge={item.category}
                caption={item.highlight}
                className="aspect-[3/4] w-full transition-transform duration-500 group-hover:scale-[1.02]"
              />

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-copper">
                    {item.beforeState}
                  </p>
                  <h3 className="mt-1.5 font-serif text-2xl font-medium leading-snug text-wine">
                    {item.toneName}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-wine/75">
                    {item.story}
                  </p>
                </div>

                <div className="mt-4 border-t border-wine/10 pt-3">
                  <a
                    href={buildWhatsAppUrl(
                      `Olá, Sara! Vi a transformação "${item.toneName}" no seu site e gostaria de saber se esse tom funciona para o meu cabelo.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-copper transition-colors hover:text-wine"
                  >
                    Quero um resultado assim →
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Chamada intermediária de conversão */}
        <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-3xl border border-rose bg-rose-soft/60 px-6 py-7 text-center sm:flex-row sm:px-9 sm:text-left">
          <div>
            <p className="font-serif text-2xl font-medium text-wine">
              Quer descobrir qual desses tons valoriza mais o seu rosto?
            </p>
            <p className="mt-1 text-sm text-wine/75">
              Envie uma foto do seu cabelo atual pelo WhatsApp e receba uma
              orientação inicial personalizada.
            </p>
          </div>
          <a
            href={buildWhatsAppUrl(
              "Olá, Sara! Quero descobrir qual tom de ruivo valoriza mais o meu rosto e agendar minha avaliação."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-wine px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-cream transition-colors hover:bg-copper"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Falar com a Especialista
          </a>
        </div>
      </div>
    </section>
  );
}
