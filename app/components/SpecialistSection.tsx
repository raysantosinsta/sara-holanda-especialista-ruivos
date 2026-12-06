import { buildWhatsAppUrl } from "@/app/data/salon";
import { EditorialPlate } from "./EditorialPlate";
import { WhatsAppIcon } from "./Icons";

const CREDENTIALS = [
  { label: "Especialização", value: "Colorimetria & Ruivos" },
  { label: "Método Exclusivo", value: "Visagismo + Proteção" },
  { label: "Atendimento", value: "100% Personalizado" },
];

export function SpecialistSection() {
  return (
    <section
      id="especialista"
      className="relative overflow-hidden bg-wine py-20 text-cream sm:py-28"
    >
      {/* Brilho sutil em cobre */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-copper/20 blur-3xl"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
        {/* Retrato Editorial da Especialista */}
        <div className="lg:col-span-5">
          <div className="mx-auto max-w-md lg:max-w-none">
            <EditorialPlate
              variant="specialist"
              badge="A Especialista"
              caption="Colorimetria • Visagismo • Saúde Capilar"
              className="aspect-[3/4] w-full rounded-[2rem] border border-rose/20 shadow-2xl shadow-black/30"
            />
          </div>
        </div>

        {/* História & Autoridade */}
        <div className="lg:col-span-7">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-rose">
            Conheça quem cuida do seu cabelo
          </p>

          <h2 className="mt-3 font-serif text-3xl leading-tight font-medium text-cream sm:text-4xl lg:text-[2.8rem]">
            Prazer,{" "}
            <span className="italic text-rose">Sara Holanda</span>.
            Especialista em revelar a sua melhor versão em ruivos.
          </h2>

          <div className="mt-6 space-y-4 text-sm leading-relaxed text-cream/85 sm:text-base">
            <p>
              Eu acredito que ficar ruiva não é apenas escolher um número na
              tabela de tintas — é viver uma virada real de autoestima e
              presença.
            </p>
            <p>
              Ao longo da minha trajetória dedicada à colorimetria e ao universo
              dos cabelos ruivos, percebi quantas mulheres chegavam até mim
              frustradas: com medo de danificar os fios, cansadas de cores que
              desbotavam rápido ou inseguras por nunca terem encontrado um tom
              que realmente iluminasse seu rosto.
            </p>
            <p>
              Por isso, construí um atendimento focado em{" "}
              <strong className="font-semibold text-rose">
                precisão técnica, escuta e saúde capilar
              </strong>
              . Cada cabelo passa por uma análise completa de histórico, textura
              e visagismo antes de qualquer mistura ser preparada. Meu
              compromisso é entregar um ruivo impecável hoje e fios saudáveis
              para você amar todos os dias.
            </p>
          </div>

          <div className="mt-8 grid gap-4 border-y border-rose/20 py-6 sm:grid-cols-3">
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

          <div className="mt-8">
            <a
              href={buildWhatsAppUrl(
                "Olá, Sara! Li sua história no site e quero agendar minha avaliação para cuidar do meu ruivo com você."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-copper px-7 py-4 text-sm font-semibold tracking-wide text-cream shadow-lg shadow-black/25 transition-all hover:-translate-y-0.5 hover:bg-copper-hover"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Quero agendar minha avaliação com a Sara
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
