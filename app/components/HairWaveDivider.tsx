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
  /** Variação da curvatura para não repetir o mesmo desenho em sequência */
  variant?: WaveVariant;
  className?: string;
}

const WAVE_PATHS: Record<
  WaveVariant,
  {
    fillPath: string;
    strandMain: string;
    strandSecondary: string;
  }
> = {
  sweeping: {
    fillPath:
      "M-20,64 C240,14 520,86 840,46 C1090,14 1280,28 1460,60 L1460,104 L-20,104 Z",
    strandMain:
      "M-20,56 C240,8 520,80 840,38 C1090,6 1280,22 1460,52",
    strandSecondary:
      "M-20,71 C250,23 530,92 850,52 C1100,20 1290,34 1460,66",
  },
  flowing: {
    fillPath:
      "M-20,40 C260,82 540,14 880,50 C1150,78 1320,38 1460,26 L1460,104 L-20,104 Z",
    strandMain:
      "M-20,32 C260,76 540,8 880,44 C1150,72 1320,32 1460,20",
    strandSecondary:
      "M-20,46 C260,88 540,22 880,57 C1150,84 1320,44 1460,33",
  },
  cascade: {
    fillPath:
      "M-20,54 C320,18 620,82 960,34 C1190,4 1340,44 1460,56 L1460,104 L-20,104 Z",
    strandMain:
      "M-20,47 C320,10 620,74 960,26 C1190,-2 1340,38 1460,50",
    strandSecondary:
      "M-20,61 C320,24 620,88 960,41 C1190,12 1340,51 1460,63",
  },
  gentle: {
    fillPath:
      "M-20,46 C360,76 680,18 1040,48 C1240,65 1370,42 1460,36 L1460,104 L-20,104 Z",
    strandMain:
      "M-20,39 C360,69 680,11 1040,41 C1240,58 1370,35 1460,29",
    strandSecondary:
      "M-20,53 C360,82 680,25 1040,55 C1240,71 1370,49 1460,43",
  },
};

export function HairWaveDivider({
  fromColor = "transparent",
  toColor,
  strandColor = "#A94E36",
  accentStrandColor = "#E9C9B8",
  variant = "sweeping",
  className = "",
}: HairWaveDividerProps) {
  const paths = WAVE_PATHS[variant];

  return (
    <div
      aria-hidden="true"
      style={{
        backgroundColor: fromColor === "transparent" ? undefined : fromColor,
      }}
      className={`pointer-events-none relative -my-px w-full overflow-hidden leading-none select-none ${className}`}
    >
      <svg
        viewBox="0 0 1440 96"
        preserveAspectRatio="none"
        className="block h-11 w-full sm:h-16 lg:h-20"
      >
        {/* Preenchimento orgânico da próxima dobra */}
        <path d={paths.fillPath} fill={toColor} />

        {/* Fio principal acompanhando a curva da onda */}
        <path
          d={paths.strandMain}
          fill="none"
          stroke={strandColor}
          strokeWidth="1.6"
          strokeOpacity="0.52"
          strokeLinecap="round"
        />

        {/* Segundo fio delicado simulando brilho e movimento de mecha */}
        <path
          d={paths.strandSecondary}
          fill="none"
          stroke={accentStrandColor}
          strokeWidth="1.15"
          strokeOpacity="0.65"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
