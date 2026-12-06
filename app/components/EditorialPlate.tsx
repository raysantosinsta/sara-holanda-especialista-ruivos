import React from "react";

type PlateVariant =
  | "hero"
  | "acobreado"
  | "strawberry"
  | "intenso"
  | "natural"
  | "specialist"
  | "salon";

interface EditorialPlateProps {
  variant: PlateVariant;
  badge?: string;
  caption?: string;
  className?: string;
}

const PLATE_PALETTES: Record<
  PlateVariant,
  {
    bg: string;
    glow: string;
    wave1: string;
    wave2: string;
    wave3: string;
    accentText: string;
    sublabel: string;
  }
> = {
  hero: {
    bg: "from-[#511D24] via-[#7A2F28] to-[#A94E36]",
    glow: "bg-[#E9C9B8]/30",
    wave1: "#D9805B",
    wave2: "#A94E36",
    wave3: "#E9C9B8",
    accentText: "text-cream",
    sublabel: "Cobre Luminoso • Visagismo Editorial",
  },
  acobreado: {
    bg: "from-[#6E2722] via-[#A94E36] to-[#D47A53]",
    glow: "bg-[#F7F1E9]/25",
    wave1: "#E4946B",
    wave2: "#B65336",
    wave3: "#F7F1E9",
    accentText: "text-cream",
    sublabel: "Reflexos Cobre & Dourado Quente",
  },
  strawberry: {
    bg: "from-[#A95A47] via-[#CE8268] to-[#E9C9B8]",
    glow: "bg-[#FFF6EE]/35",
    wave1: "#F3D6C6",
    wave2: "#D88E70",
    wave3: "#FFF8F2",
    accentText: "text-[#3A1218]",
    sublabel: "Dourado Solar & Cobre Rosado",
  },
  intenso: {
    bg: "from-[#320E14] via-[#511D24] to-[#8C2F2B]",
    glow: "bg-[#A94E36]/35",
    wave1: "#B44535",
    wave2: "#742126",
    wave3: "#E9C9B8",
    accentText: "text-cream",
    sublabel: "Profundidade & Saturação Luxuosa",
  },
  natural: {
    bg: "from-[#7C3A2C] via-[#BA6748] to-[#E2B093]",
    glow: "bg-[#F7F1E9]/30",
    wave1: "#E7B496",
    wave2: "#C36C4B",
    wave3: "#F7F1E9",
    accentText: "text-cream",
    sublabel: "Fundo Orgânico & Leveza Natural",
  },
  specialist: {
    bg: "from-[#3A1218] via-[#511D24] to-[#6E2A31]",
    glow: "bg-[#E9C9B8]/20",
    wave1: "#A94E36",
    wave2: "#E9C9B8",
    wave3: "#F7F1E9",
    accentText: "text-cream",
    sublabel: "Sara Holanda • Atelier de Colorimetria",
  },
  salon: {
    bg: "from-[#EAD4C6] via-[#E9C9B8] to-[#F7F1E9]",
    glow: "bg-[#A94E36]/15",
    wave1: "#A94E36",
    wave2: "#511D24",
    wave3: "#D8A58E",
    accentText: "text-[#511D24]",
    sublabel: "Ambiente Acolhedor & Exclusivo",
  },
};

export function EditorialPlate({
  variant,
  badge,
  caption,
  className = "",
}: EditorialPlateProps) {
  const palette = PLATE_PALETTES[variant];

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${palette.bg} ${className}`}
      role="img"
      aria-label={caption || palette.sublabel}
    >
      {/* Luz atmosférica editorial */}
      <div
        className={`pointer-events-none absolute -top-12 -right-12 h-56 w-56 rounded-full blur-3xl ${palette.glow}`}
      />
      <div
        className={`pointer-events-none absolute -bottom-16 -left-10 h-60 w-60 rounded-full blur-3xl ${palette.glow}`}
      />

      {/* Ondas orgânicas representando movimento e brilho dos fios */}
      <svg
        viewBox="0 0 400 500"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full opacity-55"
        aria-hidden="true"
      >
        <path
          d="M-30,110 C90,40 170,220 290,150 C360,110 410,160 440,120 L440,520 L-30,520 Z"
          fill={palette.wave2}
          fillOpacity="0.28"
        />
        <path
          d="M-20,210 C110,140 200,310 330,220 C390,180 420,230 440,200"
          fill="none"
          stroke={palette.wave1}
          strokeWidth="2.2"
          strokeOpacity="0.65"
        />
        <path
          d="M-20,255 C120,185 210,355 340,265 C400,225 425,275 445,245"
          fill="none"
          stroke={palette.wave3}
          strokeWidth="1.5"
          strokeOpacity="0.55"
        />
        <path
          d="M-20,305 C130,235 220,405 350,315 C405,275 430,320 450,295"
          fill="none"
          stroke={palette.wave1}
          strokeWidth="1.2"
          strokeOpacity="0.45"
        />
        <circle
          cx="200"
          cy="195"
          r="92"
          fill="none"
          stroke={palette.wave3}
          strokeWidth="0.9"
          strokeOpacity="0.35"
        />
      </svg>

      {/* Moldura fina editorial */}
      <div className="pointer-events-none absolute inset-3.5 border border-current/15 rounded-[inherit]" />

      {/* Conteúdo tipográfico editorial */}
      <div
        className={`relative z-10 flex h-full flex-col justify-between p-6 sm:p-7 ${palette.accentText}`}
      >
        <div className="flex items-center justify-between gap-3">
          {badge ? (
            <span className="inline-flex items-center rounded-full border border-current/25 bg-black/15 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] backdrop-blur-xs">
              {badge}
            </span>
          ) : (
            <span className="text-[11px] uppercase tracking-[0.22em] opacity-75">
              Editorial Ruivos
            </span>
          )}
          <span className="h-2.5 w-2.5 rounded-full bg-current/70" />
        </div>

        <div className="my-auto py-8 text-center">
          <p className="font-serif text-3xl sm:text-4xl italic font-medium tracking-tight opacity-95">
            {variant === "specialist"
              ? "Sara Holanda"
              : variant === "salon"
                ? "Atelier & Cuidado"
                : "Luz & Nuance"}
          </p>
          <p className="mt-2 text-xs uppercase tracking-[0.24em] opacity-75">
            {palette.sublabel}
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-current/15 pt-3 text-[11px] tracking-[0.14em] uppercase opacity-80">
          <span>{caption ?? "Coloração Sob Medida"}</span>
          <span>Studio</span>
        </div>
      </div>
    </div>
  );
}
