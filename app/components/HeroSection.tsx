"use client";

import { useEffect, useRef, useState } from "react";
import { SALON_CONFIG, buildWhatsAppUrl } from "@/app/data/salon";
import { HairWaveDivider } from "./HairWaveDivider";
import { ArrowRightIcon, WhatsAppIcon } from "./Icons";

type HeroPhase = "playing" | "typing-headline" | "typing-subtitle" | "done";

const HEADLINE_PREFIX = "O ruivo que ";
const HEADLINE_HIGHLIGHT = "ilumina o seu rosto";
const HEADLINE_SUFFIX =
  ", desperta olhares e preserva a saúde dos seus fios.";
const FULL_HEADLINE = `${HEADLINE_PREFIX}${HEADLINE_HIGHLIGHT}${HEADLINE_SUFFIX}`;

const FULL_SUBTITLE =
  "Coloração personalizada por visagismo, fórmulas exclusivas para o seu tom de pele e cuidado profundo para você conquistar um ruivo vibrante, elegante e cheio de brilho — sem abrir mão da maciez do seu cabelo.";

export function HeroSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [phase, setPhase] = useState<HeroPhase>("playing");
  const [isDimmed, setIsDimmed] = useState(false);
  const [headlineCount, setHeadlineCount] = useState(0);
  const [subtitleCount, setSubtitleCount] = useState(0);

  // Verifica preferência de movimento reduzido e garante autoplay mudo no mobile
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const revealImmediately = () => {
      const video = videoRef.current;
      if (video) {
        video.loop = true;
      }
      setIsDimmed(true);
      setHeadlineCount(FULL_HEADLINE.length);
      setSubtitleCount(FULL_SUBTITLE.length);
      setPhase("done");
    };

    if (prefersReducedMotion) {
      const timer = window.setTimeout(revealImmediately, 0);
      return () => window.clearTimeout(timer);
    }

    const video = videoRef.current;
    if (!video) return;

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        revealImmediately();
      });
    }
  }, []);

  // Sequência de digitação: Headline -> Subtítulo -> Botões
  useEffect(() => {
    if (phase === "typing-headline") {
      if (headlineCount < FULL_HEADLINE.length) {
        const timer = window.setTimeout(() => {
          setHeadlineCount((prev) => prev + 1);
        }, 26);
        return () => window.clearTimeout(timer);
      }

      const nextTimer = window.setTimeout(() => {
        setPhase("typing-subtitle");
      }, 180);
      return () => window.clearTimeout(nextTimer);
    }

    if (phase === "typing-subtitle") {
      if (subtitleCount < FULL_SUBTITLE.length) {
        const timer = window.setTimeout(() => {
          setSubtitleCount((prev) => prev + 1);
        }, 14);
        return () => window.clearTimeout(timer);
      }

      const doneTimer = window.setTimeout(() => {
        setPhase("done");
      }, 140);
      return () => window.clearTimeout(doneTimer);
    }
  }, [phase, headlineCount, subtitleCount]);

  function handleVideoEnded() {
    const video = videoRef.current;
    if (video) {
      // Ativa loop contínuo após a primeira execução completa
      video.loop = true;
      video.currentTime = 0;
      video.play().catch(() => {});
    }

    setIsDimmed(true);

    window.setTimeout(() => {
      setPhase("typing-headline");
    }, 380);
  }

  function handleVideoError() {
    setIsDimmed(true);
    setHeadlineCount(FULL_HEADLINE.length);
    setSubtitleCount(FULL_SUBTITLE.length);
    setPhase("done");
  }

  const isVideoPure = phase === "playing" && !isDimmed;
  const showOverlayContent = phase !== "playing";
  const showActions = phase === "done";

  // Fatiamento para manter o destaque em itálico Cobre durante a digitação
  const prefixText = FULL_HEADLINE.slice(
    0,
    Math.min(headlineCount, HEADLINE_PREFIX.length)
  );
  const highlightStart = HEADLINE_PREFIX.length;
  const highlightEnd = highlightStart + HEADLINE_HIGHLIGHT.length;
  const highlightText =
    headlineCount > highlightStart
      ? FULL_HEADLINE.slice(
          highlightStart,
          Math.min(headlineCount, highlightEnd)
        )
      : "";
  const suffixText =
    headlineCount > highlightEnd
      ? FULL_HEADLINE.slice(highlightEnd, headlineCount)
      : "";

  const typedSubtitle = FULL_SUBTITLE.slice(0, subtitleCount);

  return (
    <section className="relative flex min-h-[calc(100svh-72px)] w-full items-center overflow-hidden bg-transparent">
      {/* Vídeo de abertura — inicia sem loop e 100% visível; ao terminar a 1ª vez, reduz opacidade e segue em loop contínuo */}
      <video
        ref={videoRef}
        src={SALON_CONFIG.heroVideoUrl}
        autoPlay
        muted
        playsInline
        preload="auto"
        onEnded={handleVideoEnded}
        onError={handleVideoError}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-out ${
          isDimmed ? "opacity-25" : "opacity-100"
        }`}
      />

      {/* Copywriting sobreposto em efeito de digitação (fundo transparente) */}
      <div
        aria-hidden={isVideoPure}
        className={`relative z-10 mx-auto w-full max-w-5xl px-5 pt-14 pb-22 sm:px-8 sm:pt-20 sm:pb-28 transition-opacity duration-500 ${
          showOverlayContent
            ? "opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <div className="mx-auto max-w-3xl text-center">
          {/* Selo superior */}
          <div
            className={`inline-flex items-center gap-2.5 rounded-full border border-wine/20 bg-cream/75 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-wine backdrop-blur-sm transition-all duration-500 ${
              showOverlayContent
                ? "translate-y-0 opacity-100"
                : "translate-y-2 opacity-0"
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-copper" />
            Especialista em Ruivos • Atendimento Sob Medida
          </div>

          {/* Headline com espaço reservado (evita salto de layout durante a digitação) */}
          <div className="mt-6 grid">
            <h1
              aria-hidden="true"
              className="invisible col-start-1 row-start-1 select-none font-serif text-[2.45rem] leading-[1.08] font-medium tracking-tight sm:text-5xl lg:text-[3.7rem]"
            >
              {HEADLINE_PREFIX}
              <span className="italic">{HEADLINE_HIGHLIGHT}</span>
              {HEADLINE_SUFFIX}
            </h1>

            <h1 className="col-start-1 row-start-1 font-serif text-[2.45rem] leading-[1.08] font-medium tracking-tight text-wine sm:text-5xl lg:text-[3.7rem]">
              {prefixText}
              {highlightText && (
                <span className="italic text-copper">{highlightText}</span>
              )}
              {suffixText}
              {phase === "typing-headline" && (
                <span
                  aria-hidden="true"
                  className="animate-caret ml-0.5 inline-block h-[0.9em] w-[2px] translate-y-1 bg-copper"
                />
              )}
            </h1>
          </div>

          {/* Subtítulo com espaço reservado */}
          <div className="mx-auto mt-6 grid max-w-2xl">
            <p
              aria-hidden="true"
              className="invisible col-start-1 row-start-1 select-none text-base leading-relaxed sm:text-lg"
            >
              {FULL_SUBTITLE}
            </p>

            <p className="col-start-1 row-start-1 text-base leading-relaxed text-wine/90 sm:text-lg">
              {typedSubtitle}
              {phase === "typing-subtitle" && (
                <span
                  aria-hidden="true"
                  className="animate-caret ml-0.5 inline-block h-[1em] w-[2px] translate-y-0.5 bg-copper"
                />
              )}
            </p>
          </div>

          {/* Botões de conversão e diferenciais após a digitação */}
          <div
            className={`transition-all duration-700 ease-out ${
              showActions
                ? "translate-y-0 opacity-100"
                : "pointer-events-none translate-y-3 opacity-0"
            }`}
          >
            <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-copper px-8 py-4 text-sm font-semibold tracking-wide text-cream shadow-lg shadow-copper/20 transition-all hover:-translate-y-0.5 hover:bg-copper-hover sm:w-auto"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Agendar avaliação pelo WhatsApp
              </a>

              <a
                href="#transformacoes"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-wine/25 bg-cream/65 px-7 py-4 text-sm font-medium text-wine backdrop-blur-sm transition-colors hover:border-copper hover:text-copper sm:w-auto"
              >
                Ver transformações reais
                <ArrowRightIcon className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 border-t border-wine/15 pt-6 text-xs font-medium uppercase tracking-[0.15em] text-wine/80">
              <span>Diagnóstico Individualizado</span>
              <span className="hidden text-copper sm:inline">•</span>
              <span>Visagismo de Tom</span>
              <span className="hidden text-copper sm:inline">•</span>
              <span>Correção de Cor &amp; Manutenção</span>
            </div>
          </div>
        </div>
      </div>

      {/* Onda orgânica de cabelo na borda inferior da Hero conectando à seção Método */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20">
        <HairWaveDivider
          fromColor="transparent"
          toColor="#F5EAE1"
          strandColor="#A94E36"
          accentStrandColor="#E9C9B8"
          variant="sweeping"
        />
      </div>
    </section>
  );
}
