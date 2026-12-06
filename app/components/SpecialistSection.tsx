"use client";

import { useEffect, useRef, useState } from "react";
import { SALON_CONFIG, buildWhatsAppUrl } from "@/app/data/salon";
import { EditorialPlate } from "./EditorialPlate";
import {
  MaximizeIcon,
  PauseIcon,
  PlayIcon,
  VolumeOffIcon,
  VolumeOnIcon,
  WhatsAppIcon,
} from "./Icons";

const CREDENTIALS = [
  { label: "Especialização", value: "Colorimetria & Ruivos" },
  { label: "Método Exclusivo", value: "Visagismo + Proteção" },
  { label: "Atendimento", value: "100% Personalizado" },
];

type WebkitVideoElement = HTMLVideoElement & {
  webkitEnterFullscreen?: () => void;
};

export function SpecialistSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const [isWatchingWithSound, setIsWatchingWithSound] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [hasError, setHasError] = useState(false);

  // Sincroniza propriedade e atributo muted no DOM para destravar áudio com segurança
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = isMuted;
    video.defaultMuted = isMuted;
    if (isMuted) {
      video.setAttribute("muted", "");
    } else {
      video.removeAttribute("muted");
      video.volume = 1;
    }
  }, [isMuted]);

  function activateAudioAndPlay(restartFromStart: boolean) {
    const video = videoRef.current;
    if (!video) return;

    video.loop = false;
    if (restartFromStart) {
      video.currentTime = 0;
      setProgress(0);
    }
    video.defaultMuted = false;
    video.muted = false;
    video.removeAttribute("muted");
    video.volume = 1;

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          video.muted = false;
          video.volume = 1;
        })
        .catch(() => {});
    }

    setIsMuted(false);
    setIsPaused(false);
    setIsWatchingWithSound(true);
  }

  function handleWatchWithSound() {
    activateAudioAndPlay(true);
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

    if (!isWatchingWithSound) {
      activateAudioAndPlay(true);
      return;
    }

    const nextMuted = !isMuted;
    video.muted = nextMuted;
    video.defaultMuted = nextMuted;
    if (nextMuted) {
      video.setAttribute("muted", "");
    } else {
      video.removeAttribute("muted");
      video.volume = 1;
      if (video.paused) {
        video.play().catch(() => {});
        setIsPaused(false);
      }
    }
    setIsMuted(nextMuted);
  }

  function handleFullscreen() {
    const video = videoRef.current as WebkitVideoElement | null;
    const stage = stageRef.current;
    if (!video) return;

    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
      return;
    }

    if (video.requestFullscreen) {
      video.requestFullscreen().catch(() => {
        stage?.requestFullscreen?.().catch(() => {});
      });
    } else if (video.webkitEnterFullscreen) {
      video.webkitEnterFullscreen();
    } else if (stage?.requestFullscreen) {
      stage.requestFullscreen().catch(() => {});
    }
  }

  function handleTimeUpdate() {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    setProgress((video.currentTime / video.duration) * 100);
  }

  function handleEnded() {
    if (!isWatchingWithSound) return;

    const video = videoRef.current;
    if (video) {
      video.loop = true;
      video.muted = true;
      video.defaultMuted = true;
      video.setAttribute("muted", "");
      video.currentTime = 0;
      video.play().catch(() => {});
    }

    setIsWatchingWithSound(false);
    setIsMuted(true);
    setIsPaused(false);
    setProgress(0);
  }

  return (
    <section
      id="especialista"
      className="relative overflow-hidden bg-wine pt-14 pb-20 text-cream sm:pt-18 sm:pb-26"
    >
      {/* Cabeçalho editorial centralizado antes do vídeo full */}
      <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-rose">
          Conheça quem cuida do seu cabelo
        </p>

        <h2 className="mt-3 font-serif text-3xl leading-tight font-medium text-cream sm:text-4xl lg:text-[2.8rem]">
          Prazer, <span className="italic text-rose">Sara Holanda</span>.
          Especialista em revelar a sua melhor versão em ruivos.
        </h2>
      </div>

      {/* Palco Full-Width da Seção para vídeo 9:16 sem cortes no rosto */}
      <div
        ref={stageRef}
        className="relative mt-8 w-full overflow-hidden bg-wine-deep"
      >
        {/* Fundo ambiente cinematográfico visível apenas em telas médias/grandes para preencher toda a largura */}
        {!hasError && (
          <video
            src={SALON_CONFIG.specialistVideoUrl}
            autoPlay
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden h-full w-full scale-110 object-cover opacity-30 blur-3xl md:block"
          />
        )}

        {/* Brilho sutil em vinho nas laterais do desktop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-wine-deep/80 via-transparent to-wine-deep/80 md:block"
        />

        {/* Vídeo 9:16 principal: largura 100% no celular e altura proporcional visível em uma tela no desktop */}
        <div className="relative z-10 mx-auto flex w-full justify-center">
          {hasError ? (
            <EditorialPlate
              variant="specialist"
              badge="A Especialista"
              caption="Colorimetria • Visagismo • Saúde Capilar"
              className="aspect-[9/16] w-full max-h-[82svh] md:w-auto"
            />
          ) : (
            <div className="relative aspect-[9/16] w-full shrink-0 overflow-hidden bg-black/30 md:h-[70svh] md:max-h-[660px] md:w-auto md:shadow-2xl md:shadow-black/50">
              <video
                ref={videoRef}
                src={SALON_CONFIG.specialistVideoUrl}
                autoPlay
                muted={isMuted}
                loop={!isWatchingWithSound}
                playsInline
                preload="metadata"
                onTimeUpdate={handleTimeUpdate}
                onEnded={handleEnded}
                onError={() => setHasError(true)}
                className="h-full w-full object-cover"
              />

              {/* Botão visível imediatamente no topo direito para ativar/silenciar som */}
              <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleToggleMute}
                  aria-label={isMuted ? "Ativar som do vídeo" : "Silenciar vídeo"}
                  className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] backdrop-blur-md transition-all ${
                    isMuted
                      ? "border-rose/40 bg-wine-deep/80 text-cream hover:border-copper hover:bg-copper"
                      : "border-copper bg-copper text-cream shadow-lg"
                  }`}
                >
                  {isMuted ? (
                    <>
                      <VolumeOffIcon className="h-4 w-4" />
                      <span>Ativar som</span>
                    </>
                  ) : (
                    <>
                      <VolumeOnIcon className="h-4 w-4" />
                      <span>Som ativo</span>
                    </>
                  )}
                </button>
              </div>

              {/* Scrim discreto apenas no rodapé para manter controles legíveis sem cobrir o rosto */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 bg-gradient-to-t from-wine-deep/85 via-wine-deep/35 to-transparent"
              />

              {/* Modo A: Preview mudo com botão principal "Assistir apresentação com som" */}
              {!isWatchingWithSound ? (
                <div className="absolute inset-x-4 bottom-5 z-20 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleWatchWithSound}
                    className="inline-flex items-center gap-2.5 rounded-full bg-copper px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.13em] text-cream shadow-xl shadow-black/40 ring-1 ring-rose/40 transition-all hover:scale-[1.03] hover:bg-copper-hover"
                  >
                    <PlayIcon className="h-4 w-4 shrink-0" />
                    Assistir apresentação com som
                  </button>

                  <button
                    type="button"
                    onClick={handleFullscreen}
                    aria-label="Assistir em tela cheia"
                    title="Tela cheia"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-rose/35 bg-wine-deep/80 text-cream backdrop-blur-md transition-colors hover:border-copper hover:bg-copper"
                  >
                    <MaximizeIcon className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                /* Controles limpos durante a reprodução completa com som */
                <div className="absolute inset-x-4 bottom-4 z-20 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleTogglePlay}
                        aria-label={
                          isPaused ? "Continuar vídeo" : "Pausar vídeo"
                        }
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-rose/30 bg-wine-deep/80 text-cream backdrop-blur-md transition-colors hover:border-copper hover:bg-copper"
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
                        aria-label={isMuted ? "Ativar som" : "Silenciar"}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-rose/30 bg-wine-deep/80 text-cream backdrop-blur-md transition-colors hover:border-copper hover:bg-copper"
                      >
                        {isMuted ? (
                          <VolumeOffIcon className="h-4 w-4" />
                        ) : (
                          <VolumeOnIcon className="h-4 w-4" />
                        )}
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={handleFullscreen}
                      aria-label="Expandir para tela cheia"
                      title="Tela cheia"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-rose/30 bg-wine-deep/80 text-cream backdrop-blur-md transition-colors hover:border-copper hover:bg-copper"
                    >
                      <MaximizeIcon className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Barra de progresso minimalista */}
                  <div
                    className="h-1 w-full overflow-hidden rounded-full bg-cream/25"
                    aria-hidden="true"
                  >
                    <div
                      className="h-full rounded-full bg-copper transition-[width] duration-200"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* História, Credenciais e Chamada de Agendamento abaixo do vídeo */}
      <div className="mx-auto mt-14 max-w-4xl px-5 sm:px-8">
        <div className="space-y-4 text-center text-sm leading-relaxed text-cream/85 sm:text-base">
          <p>
            Eu acredito que ficar ruiva não é apenas escolher um número na
            tabela de tintas — é viver uma virada real de autoestima e
            presença.
          </p>
          <p>
            Ao longo da minha trajetória dedicada à colorimetria e ao universo
            dos cabelos ruivos, percebi quantas mulheres chegavam até mim
            frustradas: com medo de danificar os fios, cansadas de cores que
            desbotavam rápido ou inseguras por nunca terem encontrado um tom que
            realmente iluminasse seu rosto.
          </p>
          <p>
            Por isso, construí um atendimento focado em{" "}
            <strong className="font-semibold text-rose">
              precisão técnica, escuta e saúde capilar
            </strong>
            . Cada cabelo passa por uma análise completa de histórico, textura e
            visagismo antes de qualquer mistura ser preparada. Meu compromisso é
            entregar um ruivo impecável hoje e fios saudáveis para você amar
            todos os dias.
          </p>
        </div>

        <div className="mt-10 grid gap-6 border-y border-rose/20 py-7 text-center sm:grid-cols-3">
          {CREDENTIALS.map((cred) => (
            <div key={cred.label}>
              <p className="text-[11px] uppercase tracking-[0.18em] text-rose/75">
                {cred.label}
              </p>
              <p className="mt-1 font-serif text-xl text-cream">
                {cred.value}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href={buildWhatsAppUrl(
              "Olá, Sara! Assisti à sua apresentação no site e quero agendar minha avaliação para cuidar do meu ruivo com você."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 rounded-full bg-copper px-8 py-4 text-sm font-semibold tracking-wide text-cream shadow-lg shadow-black/25 transition-all hover:-translate-y-0.5 hover:bg-copper-hover"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Quero agendar minha avaliação com a Sara
          </a>
        </div>
      </div>
    </section>
  );
}
