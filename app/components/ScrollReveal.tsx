"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface CurtainRevealProps {
  children: ReactNode;
  delayMs?: number;
  className?: string;
}

/**
 * Top 1 — Editorial Curtain Reveal:
 * O conteúdo sobe suavemente dentro de uma máscara limpa (overflow-hidden),
 * com suporte a stagger via delayMs.
 */
export function CurtainReveal({
  children,
  delayMs = 0,
  className = "",
}: CurtainRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      const timer = window.setTimeout(() => setIsVisible(true), 0);
      return () => window.clearTimeout(timer);
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`overflow-hidden pb-1 -mb-1 ${className}`}>
      <div
        style={{ transitionDelay: `${delayMs}ms` }}
        className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isVisible
            ? "translate-y-0 opacity-100"
            : "translate-y-8 opacity-0"
        }`}
      >
        {children}
      </div>
    </div>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  delayMs?: number;
  className?: string;
}

/**
 * Complemento do Top 1 para cards, botões e blocos em cascata suave.
 */
export function StaggerItem({
  children,
  delayMs = 0,
  className = "",
}: StaggerItemProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      const timer = window.setTimeout(() => setIsVisible(true), 0);
      return () => window.clearTimeout(timer);
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Top 3 — Leitura Progressiva + Traço Cobre no Scroll:
 * Conforme a visitante rola pela história da Sara, cada parágrafo ilumina
 * progressivamente e o destaque principal ganha um traço Cobre/Rosé contínuo.
 */
export function ProgressiveStory() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const paraRefs = useRef<Array<HTMLParagraphElement | null>>([]);
  const [levels, setLevels] = useState<number[]>([0.28, 0.28, 0.28]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      const timer = window.setTimeout(() => setLevels([1, 1, 1]), 0);
      return () => window.clearTimeout(timer);
    }

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const vh = window.innerHeight || 800;
      const startY = vh * 0.9;
      const endY = vh * 0.54;

      const nextLevels = [0, 1, 2].map((index) => {
        const el = paraRefs.current[index];
        if (!el) return 0.28;
        const rect = el.getBoundingClientRect();
        const raw = (startY - rect.top) / Math.max(1, startY - endY);
        return Math.min(1, Math.max(0, raw));
      });

      setLevels((prev) =>
        prev.every((val, i) => Math.abs(val - nextLevels[i]) < 0.015)
          ? prev
          : nextLevels
      );
    };

    const scheduleUpdate = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  const p1Opacity = 0.28 + levels[0] * 0.72;
  const p2Opacity = 0.28 + levels[1] * 0.72;
  const p3Opacity = 0.28 + levels[2] * 0.72;
  const underlineScale = Math.min(1, Math.max(0, (levels[2] - 0.15) / 0.75));

  return (
    <div
      ref={containerRef}
      className="space-y-5 text-center text-sm leading-relaxed sm:text-base"
    >
      <p
        ref={(el) => {
          paraRefs.current[0] = el;
        }}
        style={{ opacity: p1Opacity }}
        className="text-cream transition-opacity duration-150 ease-out"
      >
        Eu acredito que ficar ruiva não é apenas escolher um número na tabela de
        tintas — é viver uma virada real de autoestima e presença.
      </p>

      <p
        ref={(el) => {
          paraRefs.current[1] = el;
        }}
        style={{ opacity: p2Opacity }}
        className="text-cream transition-opacity duration-150 ease-out"
      >
        Ao longo da minha trajetória dedicada à colorimetria e ao universo dos
        cabelos ruivos, percebi quantas mulheres chegavam até mim frustradas:
        com medo de danificar os fios, cansadas de cores que desbotavam rápido
        ou inseguras por nunca terem encontrado um tom que realmente iluminasse
        seu rosto.
      </p>

      <p
        ref={(el) => {
          paraRefs.current[2] = el;
        }}
        style={{ opacity: p3Opacity }}
        className="text-cream transition-opacity duration-150 ease-out"
      >
        Por isso, construí um atendimento focado em{" "}
        <span className="relative inline-block font-semibold text-rose">
          precisão técnica, escuta e saúde capilar
          <span
            aria-hidden="true"
            style={{ transform: `scaleX(${underlineScale})` }}
            className="absolute right-0 -bottom-0.5 left-0 h-[1.5px] origin-left bg-gradient-to-r from-copper via-rose to-copper transition-transform duration-150 ease-out"
          />
        </span>
        . Cada cabelo passa por uma análise completa de histórico, textura e
        visagismo antes de qualquer mistura ser preparada. Meu compromisso é
        entregar um ruivo impecável hoje e fios saudáveis para você amar todos
        os dias.
      </p>
    </div>
  );
}
