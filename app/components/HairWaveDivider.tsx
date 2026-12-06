import React from "react";

export type WaveVariant = "sweeping" | "flowing" | "cascade" | "gentle";

interface HairWaveDividerProps {
  /** Cor de fundo da seção anterior ("transparent" para sobrepor mídia como na Hero) */
  fromColor?: string;
  /** Cor de fundo da próxima seção */
  toColor: string;
  /** Cor do fio principal acompanhando a curva */
  strandColor?: string;
  /** Cor do segundo fio mais sutil */
  accentStrandColor?: string;
  /** Variação da curvatura e altura para que cada dobra seja única */
  variant?: WaveVariant;
  className?: string;
}

interface WaveKnot {
  x: number;
  y: number;
  /** Inclinação da tangente (dy / dx) garantindo suavidade contínua */
  slope: number;
  inLen: number;
  outLen: number;
}

interface WaveConfig {
  heightClass: string;
  reverse?: boolean;
  mainKnots: WaveKnot[];
  veilKnots: WaveKnot[];
}

const WAVE_CONFIGS: Record<WaveVariant, WaveConfig> = {
  // Onda ampla assimétrica: 1 crista longa + 1 dobra curta alta + vale alongado
  sweeping: {
    heightClass: "h-14 sm:h-20 lg:h-24",
    mainKnots: [
      { x: 0, y: 48, slope: -0.14, inLen: 110, outLen: 160 },
      { x: 340, y: 24, slope: 0.08, inLen: 130, outLen: 110 },
      { x: 640, y: 74, slope: 0.04, inLen: 120, outLen: 90 },
      { x: 900, y: 30, slope: -0.06, inLen: 85, outLen: 170 },
      { x: 1440, y: 48, slope: -0.14, inLen: 160, outLen: 110 },
    ],
    veilKnots: [
      { x: 0, y: 56, slope: 0.1, inLen: 130, outLen: 140 },
      { x: 460, y: 76, slope: -0.05, inLen: 150, outLen: 110 },
      { x: 820, y: 22, slope: 0.06, inLen: 110, outLen: 160 },
      { x: 1160, y: 66, slope: -0.08, inLen: 100, outLen: 120 },
      { x: 1440, y: 56, slope: 0.1, inLen: 130, outLen: 140 },
    ],
  },

  // Mergulho curto seguido de onda extensa em ritmo reverso
  flowing: {
    heightClass: "h-12 sm:h-16 lg:h-20",
    reverse: true,
    mainKnots: [
      { x: 0, y: 42, slope: 0.15, inLen: 100, outLen: 110 },
      { x: 260, y: 76, slope: -0.06, inLen: 95, outLen: 190 },
      { x: 760, y: 26, slope: 0.04, inLen: 180, outLen: 130 },
      { x: 1120, y: 68, slope: -0.1, inLen: 110, outLen: 110 },
      { x: 1440, y: 42, slope: 0.15, inLen: 100, outLen: 110 },
    ],
    veilKnots: [
      { x: 0, y: 52, slope: -0.12, inLen: 120, outLen: 150 },
      { x: 420, y: 20, slope: 0.07, inLen: 140, outLen: 120 },
      { x: 900, y: 74, slope: -0.05, inLen: 170, outLen: 130 },
      { x: 1440, y: 52, slope: -0.12, inLen: 120, outLen: 150 },
    ],
  },

  // 4 cristas de tamanhos completamente distintos
  cascade: {
    heightClass: "h-16 sm:h-24 lg:h-28",
    mainKnots: [
      { x: 0, y: 54, slope: -0.16, inLen: 95, outLen: 95 },
      { x: 230, y: 24, slope: 0.09, inLen: 80, outLen: 140 },
      { x: 580, y: 78, slope: -0.04, inLen: 120, outLen: 100 },
      { x: 860, y: 34, slope: 0.05, inLen: 90, outLen: 170 },
      { x: 1190, y: 70, slope: -0.12, inLen: 100, outLen: 95 },
      { x: 1440, y: 54, slope: -0.16, inLen: 95, outLen: 95 },
    ],
    veilKnots: [
      { x: 0, y: 46, slope: 0.12, inLen: 130, outLen: 150 },
      { x: 380, y: 76, slope: -0.08, inLen: 120, outLen: 110 },
      { x: 740, y: 22, slope: 0.04, inLen: 120, outLen: 190 },
      { x: 1160, y: 66, slope: -0.09, inLen: 130, outLen: 100 },
      { x: 1440, y: 46, slope: 0.12, inLen: 130, outLen: 150 },
    ],
  },

  // Onda suave longa + ondulação curta delicada
  gentle: {
    heightClass: "h-11 sm:h-15 lg:h-18",
    reverse: true,
    mainKnots: [
      { x: 0, y: 46, slope: 0.1, inLen: 150, outLen: 180 },
      { x: 520, y: 72, slope: -0.06, inLen: 170, outLen: 110 },
      { x: 880, y: 26, slope: 0.05, inLen: 110, outLen: 130 },
      { x: 1180, y: 58, slope: -0.08, inLen: 95, outLen: 100 },
      { x: 1440, y: 46, slope: 0.1, inLen: 150, outLen: 180 },
    ],
    veilKnots: [
      { x: 0, y: 54, slope: -0.09, inLen: 140, outLen: 120 },
      { x: 360, y: 26, slope: 0.06, inLen: 110, outLen: 180 },
      { x: 920, y: 74, slope: -0.07, inLen: 160, outLen: 140 },
      { x: 1440, y: 54, slope: -0.09, inLen: 140, outLen: 120 },
    ],
  },
};

function buildSmoothDoubleCyclePath(
  knots: WaveKnot[],
  yOffset = 0,
  closed = false
): string {
  const repeatedKnots: WaveKnot[] = [
    ...knots.slice(0, -1),
    ...knots.map((k) => ({ ...k, x: k.x + 1440 })),
  ];

  const first = repeatedKnots[0];
  let d = `M${first.x},${(first.y + yOffset).toFixed(1)}`;

  for (let i = 0; i < repeatedKnots.length - 1; i++) {
    const a = repeatedKnots[i];
    const b = repeatedKnots[i + 1];

    const cp1x = (a.x + a.outLen).toFixed(1);
    const cp1y = (a.y + yOffset + a.outLen * a.slope).toFixed(1);
    const cp2x = (b.x - b.inLen).toFixed(1);
    const cp2y = (b.y + yOffset - b.inLen * b.slope).toFixed(1);
    const ex = b.x.toFixed(1);
    const ey = (b.y + yOffset).toFixed(1);

    d += ` C${cp1x},${cp1y} ${cp2x},${cp2y} ${ex},${ey}`;
  }

  return closed ? `${d} L2880,108 L0,108 Z` : d;
}

export function HairWaveDivider({
  fromColor = "transparent",
  toColor,
  strandColor = "#A94E36",
  accentStrandColor = "#E9C9B8",
  variant = "sweeping",
  className = "",
}: HairWaveDividerProps) {
  const config = WAVE_CONFIGS[variant];
  const veilFill = buildSmoothDoubleCyclePath(config.veilKnots, 0, true);
  const mainFill = buildSmoothDoubleCyclePath(config.mainKnots, 0, true);
  const strandMain = buildSmoothDoubleCyclePath(config.mainKnots, -6, false);
  const strandSecondary = buildSmoothDoubleCyclePath(config.veilKnots, 4, false);

  const mainSlideClass = config.reverse
    ? "animate-wave-slow-reverse"
    : "animate-wave-slow";

  return (
    <div
      aria-hidden="true"
      style={{
        backgroundColor: fromColor === "transparent" ? undefined : fromColor,
      }}
      className={`pointer-events-none relative -my-px w-full overflow-hidden leading-none select-none ${config.heightClass} ${className}`}
    >
      {/* Camada 1: Onda translúcida de fundo em ritmo e tamanho diferentes (respiração vertical) */}
      <div className="animate-wave-swell-alt absolute inset-0">
        <svg
          viewBox="0 0 2880 96"
          preserveAspectRatio="none"
          className="animate-wave-veil absolute inset-y-0 left-0 h-full w-[200%] max-w-none"
        >
          <path d={veilFill} fill={toColor} fillOpacity="0.34" />
        </svg>
      </div>

      {/* Camada 2: Borda principal dinâmica + fio Cobre acompanhando a curva */}
      <div className="animate-wave-swell absolute inset-0">
        <svg
          viewBox="0 0 2880 96"
          preserveAspectRatio="none"
          className={`absolute inset-y-0 left-0 h-full w-[200%] max-w-none ${mainSlideClass}`}
        >
          <path d={mainFill} fill={toColor} />
          <path
            d={strandMain}
            fill="none"
            stroke={strandColor}
            strokeWidth="1.9"
            strokeOpacity="0.62"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Camada 3: Fio secundário Rosé cruzando em trajetória própria */}
      <div className="animate-wave-swell-alt absolute inset-0">
        <svg
          viewBox="0 0 2880 96"
          preserveAspectRatio="none"
          className="animate-wave-shimmer absolute inset-y-0 left-0 h-full w-[200%] max-w-none"
        >
          <path
            d={strandSecondary}
            fill="none"
            stroke={accentStrandColor}
            strokeWidth="1.3"
            strokeOpacity="0.72"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
}
