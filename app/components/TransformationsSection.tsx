"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  TRANSFORMATIONS,
  type TransformationItem,
  buildWhatsAppUrl,
} from "@/app/data/salon";
import { EditorialPlate } from "./EditorialPlate";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  PauseIcon,
  PlayIcon,
  VolumeOffIcon,
  VolumeOnIcon,
  WhatsAppIcon,
} from "./Icons";
import { CurtainReveal, StaggerItem } from "./ScrollReveal";

interface VideoCardProps {
  item: TransformationItem;
  index: number;
  isActive: boolean;
  onStartPlay: (id: string) => void;
  onStopPlay: () => void;
}

function TransformationVideoCard({
  item,
  index,
  isActive,
  onStartPlay,
  onStopPlay,
}: VideoCardProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasError, setHasError] = useState(false);

  // Quando este card se torna ativo pelo clique, inicia o vídeo com som
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !isActive) return;

    video.currentTime = 0;
    video.defaultMuted = false;
    video.muted = false;
    video.removeAttribute("muted");
    video.volume = 1;

    video.play().catch(() => {
      // Fallback caso o navegador exija mudo em algum ambiente restrito
      video.muted = true;
      video.play().catch(() => {});
    });
  }, [isActive]);

  function handleActivateCard() {
    setIsPaused(false);
    setIsMuted(false);
    onStartPlay(item.id);
  }

  function handleTogglePlay() {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play().catch(() => {});
      setIsPaused(false);
    } else {
      video.pause();
      setIsPaused(true);
    }
  }

  function handleToggleMute() {
    const video = videoRef.current;
    if (!video) return;

    const nextMuted = !isMuted;
    video.muted = nextMuted;
    video.defaultMuted = nextMuted;
    if (nextMuted) {
      video.setAttribute("muted", "");
    } else {
      video.removeAttribute("muted");
      video.volume = 1;
    }
    setIsMuted(nextMuted);
  }

  return (
    <article
      data-card-index={index}
      className="group flex w-[84%] shrink-0 snap-start flex-col overflow-hidden rounded-3xl border border-rose/85 bg-white/70 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-wine/10 sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]"
    >
      {/* Área do vídeo vertical: exibe capa garantida até a visitante clicar */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-wine-deep">
        {hasError ? (
          <EditorialPlate
            variant={item.fallbackVariant}
            badge={item.category}
            caption={item.highlight}
            className="h-full w-full"
          />
        ) : !isActive ? (
          <button
            type="button"
            onClick={handleActivateCard}
            aria-label={`Assistir transformação ${index + 1}`}
            className="relative block h-full w-full cursor-pointer text-left"
          >
            <Image
              src={item.coverUrl}
              alt={item.toneName}
              fill
              sizes="(max-width: 640px) 84vw, (max-width: 1024px) 48vw, 32vw"
              priority={index < 3}
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />

            {/* Scrim suave para destacar o botão central */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-wine-deep/15 transition-colors duration-300 group-hover:bg-wine-deep/25"
            />

            {/* Botão Play central elegante */}
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-15 w-15 items-center justify-center rounded-full border border-cream/60 bg-cream/90 text-wine shadow-2xl backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-copper group-hover:bg-copper group-hover:text-cream">
                <PlayIcon className="ml-0.5 h-6 w-6" />
              </span>
            </span>
          </button>
        ) : (
          <>
            <video
              ref={videoRef}
              src={item.videoUrl}
              poster={item.coverUrl}
              autoPlay
              playsInline
              preload="auto"
              onEnded={onStopPlay}
              onError={() => setHasError(true)}
              className="h-full w-full object-cover"
            />

            {/* Scrim sutil apenas na base para leitura dos controles */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-wine-deep/65 to-transparent"
            />

            {/* Controles discretos durante a reprodução */}
            <div className="absolute right-3.5 bottom-3.5 z-20 flex items-center gap-2">
              <button
                type="button"
                onClick={handleTogglePlay}
                aria-label={isPaused ? "Reproduzir vídeo" : "Pausar vídeo"}
                title={isPaused ? "Reproduzir" : "Pausar"}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-rose/30 bg-wine-deep/75 text-cream backdrop-blur-md transition-colors hover:border-copper hover:bg-copper"
              >
                {isPaused ? (
                  <PlayIcon className="ml-0.5 h-4 w-4" />
                ) : (
                  <PauseIcon className="h-4 w-4" />
                )}
              </button>

              <button
                type="button"
                onClick={handleToggleMute}
                aria-label={isMuted ? "Ativar som do vídeo" : "Silenciar vídeo"}
                title={isMuted ? "Ativar som" : "Silenciar"}
                className={`flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-md transition-colors ${
                  !isMuted
                    ? "border-copper bg-copper text-cream"
                    : "border-rose/30 bg-wine-deep/75 text-cream hover:border-copper hover:bg-copper"
                }`}
              >
                {isMuted ? (
                  <VolumeOffIcon className="h-4 w-4" />
                ) : (
                  <VolumeOnIcon className="h-4 w-4" />
                )}
              </button>
            </div>
          </>
        )}
      </div>

      {/* Apenas o link de conversão abaixo do vídeo */}
      <div className="px-5 py-4">
        <a
          href={buildWhatsAppUrl(
            `Olá, Sara! Vi a transformação #${index + 1} no seu site e quero um resultado assim.`
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-copper transition-colors hover:text-wine"
        >
          Quero um resultado assim →
        </a>
      </div>
    </article>
  );
}

export function TransformationsSection() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [playingId, setPlayingId] = useState<string | null>(null);

  const total = TRANSFORMATIONS.length;

  function handleScrollSync() {
    const track = trackRef.current;
    if (!track) return;

    const cards = Array.from(
      track.querySelectorAll<HTMLElement>("[data-card-index]")
    );
    if (cards.length === 0) return;

    const currentScroll = track.scrollLeft;
    let closestIndex = 0;
    let smallestDistance = Infinity;

    for (const card of cards) {
      const idx = Number(card.dataset.cardIndex ?? 0);
      const distance = Math.abs(card.offsetLeft - currentScroll);
      if (distance < smallestDistance) {
        smallestDistance = distance;
        closestIndex = idx;
      }
    }

    setActiveIndex(closestIndex);
  }

  function scrollToIndex(targetIndex: number) {
    const track = trackRef.current;
    if (!track) return;

    const cards = Array.from(
      track.querySelectorAll<HTMLElement>("[data-card-index]")
    );
    const targetCard = cards[targetIndex];
    if (!targetCard) return;

    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const nextLeft = Math.min(targetCard.offsetLeft, maxScroll);
    track.scrollTo({ left: nextLeft, behavior: "smooth" });
  }

  function handleStep(direction: "prev" | "next") {
    const track = trackRef.current;
    if (!track) return;

    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const firstCard = track.querySelector<HTMLElement>("[data-card-index]");
    const stepSize = firstCard ? firstCard.offsetWidth + 24 : track.clientWidth;

    if (direction === "next") {
      if (track.scrollLeft >= maxScroll - 16) {
        track.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        track.scrollTo({
          left: Math.min(track.scrollLeft + stepSize, maxScroll),
          behavior: "smooth",
        });
      }
    } else {
      if (track.scrollLeft <= 16) {
        track.scrollTo({ left: maxScroll, behavior: "smooth" });
      } else {
        track.scrollTo({
          left: Math.max(track.scrollLeft - stepSize, 0),
          behavior: "smooth",
        });
      }
    }
  }

  return (
    <section id="transformacoes" className="bg-cream py-18 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Cabeçalho + Controles de Navegação */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <CurtainReveal delayMs={0}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-copper">
                Transformações Reais em Movimento
              </p>
            </CurtainReveal>
            <CurtainReveal delayMs={90}>
              <h2 className="mt-3 font-serif text-3xl leading-tight font-medium text-wine sm:text-4xl lg:text-[2.75rem]">
                Ruivos reais pensados para{" "}
                <span className="italic text-copper">cada mulher</span>.
              </h2>
            </CurtainReveal>
            <CurtainReveal delayMs={180}>
              <p className="mt-3 text-sm leading-relaxed text-wine/75 sm:text-base">
                Toque em qualquer transformação para assistir ao vídeo completo e
                ver o brilho e movimento dos fios.
              </p>
            </CurtainReveal>
          </div>

          <div className="flex items-center gap-3 self-start md:self-auto">
            <span className="mr-1 font-serif text-lg text-wine/70">
              {String(activeIndex + 1).padStart(2, "0")}{" "}
              <span className="text-wine/35">/</span>{" "}
              {String(total).padStart(2, "0")}
            </span>

            <button
              type="button"
              onClick={() => handleStep("prev")}
              aria-label="Vídeo anterior"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-wine/20 bg-cream text-wine transition-all hover:border-copper hover:bg-copper hover:text-cream"
            >
              <ChevronLeftIcon className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() => handleStep("next")}
              aria-label="Próximo vídeo"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-wine/20 bg-wine text-cream transition-all hover:border-copper hover:bg-copper"
            >
              <ChevronRightIcon className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Carrossel com capa fixa e clique para iniciar o vídeo */}
        <div className="relative mt-10">
          <div
            ref={trackRef}
            onScroll={handleScrollSync}
            role="region"
            aria-roledescription="carrossel"
            aria-label="Vídeos de transformações reais"
            className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2"
          >
            {TRANSFORMATIONS.map((item, idx) => (
              <TransformationVideoCard
                key={item.id}
                item={item}
                index={idx}
                isActive={playingId === item.id}
                onStartPlay={(id) => setPlayingId(id)}
                onStopPlay={() => setPlayingId(null)}
              />
            ))}
          </div>
        </div>

        {/* Indicadores de slide */}
        <div className="mt-6 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div
            className="flex items-center gap-2"
            role="tablist"
            aria-label="Selecionar vídeo da transformação"
          >
            {TRANSFORMATIONS.map((item, idx) => {
              const isCurrent = activeIndex === idx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`Ir para vídeo ${idx + 1}: ${item.toneName}`}
                  onClick={() => scrollToIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    isCurrent
                      ? "w-7 bg-copper"
                      : "w-2 bg-wine/20 hover:bg-wine/45"
                  }`}
                />
              );
            })}
          </div>

          <p className="text-[11px] uppercase tracking-[0.16em] text-wine/55">
            Deslize ou use as setas para ver todas as 10 transformações
          </p>
        </div>

        {/* Chamada intermediária de conversão */}
        <StaggerItem delayMs={100}>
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
                "Olá, Sara! Vi os vídeos das transformações no site e quero descobrir qual tom de ruivo valoriza mais o meu rosto."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-wine px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-cream transition-colors hover:bg-copper"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Falar com a Especialista
            </a>
          </div>
        </StaggerItem>
      </div>
    </section>
  );
}
