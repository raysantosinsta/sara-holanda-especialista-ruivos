"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { SALON_PHOTOS, TESTIMONIALS } from "@/app/data/salon";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  SparkleIcon,
} from "./Icons";
import { CurtainReveal, StaggerItem } from "./ScrollReveal";

const EXPERIENCE_STEPS = [
  {
    title: "Diagnóstico sem pressa",
    description:
      "Conversamos sobre o que você deseja, avaliamos a saúde do fio e definimos juntas a fórmula ideal para o seu tom de pele.",
  },
  {
    title: "Ambiente acolhedor e reservado",
    description:
      "Um espaço elegante, pensado para você relaxar enquanto sua nova cor ganha vida com cuidado individualizado.",
  },
  {
    title: "Guia pós-salão para durar mais",
    description:
      "Você sai sabendo exatamente como lavar, hidratar e manter o brilho do seu ruivo radiante até o próximo retoque.",
  },
];

function SalonPhotoCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const total = SALON_PHOTOS.length;

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || isPaused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 5200);

    return () => window.clearInterval(timer);
  }, [isPaused, total]);

  function handlePrev() {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }

  function handleNext() {
    setActiveIndex((prev) => (prev + 1) % total);
  }

  function handleTouchStart(e: React.TouchEvent<HTMLDivElement>) {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  }

  function handleTouchEnd(e: React.TouchEvent<HTMLDivElement>) {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
    touchStartX.current = null;
  }

  const currentPhoto = SALON_PHOTOS[activeIndex];

  return (
    <div
      className="mx-auto w-full max-w-[440px]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Moldura principal editorial */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        role="region"
        aria-roledescription="carrossel"
        aria-label="Fotos do espaço do salão"
        className="relative aspect-[3/4] w-full overflow-hidden rounded-[2rem] border border-rose bg-rose-soft/40 shadow-2xl shadow-wine/10"
      >
        {SALON_PHOTOS.map((photo, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={photo.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-all duration-700 ease-out ${
                isActive
                  ? "z-10 scale-100 opacity-100"
                  : "pointer-events-none z-0 scale-[1.03] opacity-0"
              }`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 440px"
                priority={idx === 0}
                className="object-cover"
              />
            </div>
          );
        })}

        {/* Moldura interna sutil */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 z-20 rounded-[1.5rem] border border-cream/30"
        />

        {/* Scrim leve apenas na base para leitura confortável */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-32 bg-gradient-to-t from-wine-deep/75 via-wine-deep/25 to-transparent"
        />

        {/* Selo superior leve */}
        <div className="absolute top-5 left-5 right-5 z-30 flex items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full border border-cream/35 bg-cream/85 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-wine backdrop-blur-md">
            O Espaço • Atelier &amp; Cuidado
          </span>
          <span className="rounded-full bg-wine-deep/65 px-2.5 py-1 text-[11px] font-medium tracking-[0.14em] text-cream backdrop-blur-md">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(total).padStart(2, "0")}
          </span>
        </div>

        {/* Rodapé do card com legenda + controles de navegação */}
        <div className="absolute inset-x-5 bottom-5 z-30 flex items-end justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-rose">
              Ambiente Acolhedor &amp; Exclusivo
            </p>
            <p className="mt-0.5 truncate font-serif text-lg text-cream sm:text-xl">
              {currentPhoto.caption}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Foto anterior do salão"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/35 bg-cream/90 text-wine shadow-md backdrop-blur-md transition-all hover:border-copper hover:bg-copper hover:text-cream"
            >
              <ChevronLeftIcon className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Próxima foto do salão"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/35 bg-cream/90 text-wine shadow-md backdrop-blur-md transition-all hover:border-copper hover:bg-copper hover:text-cream"
            >
              <ChevronRightIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Miniaturas clicáveis abaixo da foto principal */}
      <div
        className="mt-4 grid grid-cols-4 gap-3"
        role="tablist"
        aria-label="Selecionar foto do salão"
      >
        {SALON_PHOTOS.map((photo, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={photo.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Ver foto ${idx + 1} do espaço`}
              onClick={() => setActiveIndex(idx)}
              className={`relative aspect-[3/4] overflow-hidden rounded-2xl border transition-all duration-300 ${
                isActive
                  ? "border-copper ring-2 ring-copper/45 ring-offset-2 ring-offset-cream"
                  : "border-rose/70 opacity-65 hover:opacity-100"
              }`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="110px"
                className="object-cover"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function ExperienceSection() {
  return (
    <section id="experiencia" className="bg-cream py-18 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <CurtainReveal delayMs={0}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-copper">
                Experiência no Salão
              </p>
            </CurtainReveal>
            <CurtainReveal delayMs={90}>
              <h2 className="mt-3 font-serif text-3xl leading-tight font-medium text-wine sm:text-4xl">
                Mais do que um horário marcado: um{" "}
                <span className="italic text-copper">ritual pensado</span> para
                você.
              </h2>
            </CurtainReveal>
            <CurtainReveal delayMs={180}>
              <p className="mt-4 text-sm leading-relaxed text-wine/75 sm:text-base">
                Desde a conversa inicial até a finalização diante do espelho, cada
                etapa foi desenhada para que você se sinta acolhida, ouvida e
                segura. Sem correria, sem fórmulas prontas — apenas o cuidado que o
                seu cabelo merece.
              </p>
            </CurtainReveal>

            <div className="mt-8 space-y-5">
              {EXPERIENCE_STEPS.map((step, idx) => (
                <StaggerItem key={step.title} delayMs={idx * 90}>
                  <div className="flex items-start gap-4 rounded-2xl border border-rose/80 bg-rose-soft/35 p-4.5">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-copper/12 text-copper">
                      <SparkleIcon className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl font-medium text-wine">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-wine/75">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <SalonPhotoCarousel />
          </div>
        </div>

        {/* Depoimentos */}
        <div className="mt-16 border-t border-wine/10 pt-14">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <CurtainReveal delayMs={0}>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-copper">
                  O que dizem as clientes
                </p>
              </CurtainReveal>
              <CurtainReveal delayMs={90}>
                <h3 className="mt-2 font-serif text-3xl font-medium text-wine">
                  Confiança sentida no espelho
                </h3>
              </CurtainReveal>
            </div>
            <p className="text-xs uppercase tracking-[0.16em] text-wine/60">
              Experiências reais de transformação
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item, idx) => (
              <StaggerItem key={item.author} delayMs={idx * 90}>
                <blockquote className="flex h-full flex-col justify-between rounded-3xl border border-rose bg-rose-soft/40 p-6 sm:p-7">
                  <p className="font-serif text-lg leading-relaxed italic text-wine">
                    “{item.quote}”
                  </p>
                  <footer className="mt-6 border-t border-wine/10 pt-4">
                    <p className="text-sm font-semibold text-wine">
                      {item.author}
                    </p>
                    <p className="text-xs text-copper">{item.service}</p>
                  </footer>
                </blockquote>
              </StaggerItem>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
