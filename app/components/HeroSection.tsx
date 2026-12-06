import { buildWhatsAppUrl } from "@/app/data/salon";
import { EditorialPlate } from "./EditorialPlate";
import { ArrowRightIcon, WhatsAppIcon } from "./Icons";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-cream pt-10 pb-16 sm:pt-14 sm:pb-24">
      {/* Brilho sutil de fundo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 h-[420px] w-[420px] rounded-full bg-rose/45 blur-3xl"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        {/* Coluna Editorial de Copy */}
        <div className="animate-fade-up lg:col-span-7">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-wine/15 bg-rose-soft/70 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-wine">
            <span className="h-1.5 w-1.5 rounded-full bg-copper" />
            Especialista em Ruivos • Atendimento Sob Medida
          </div>

          <h1 className="mt-6 font-serif text-[2.6rem] leading-[1.06] font-medium tracking-tight text-wine sm:text-5xl lg:text-[3.65rem]">
            O ruivo que{" "}
            <span className="italic text-copper">ilumina o seu rosto</span>,
            desperta olhares e preserva a saúde dos seus fios.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-wine/80 sm:text-lg">
            Coloração personalizada por visagismo, fórmulas exclusivas para o
            seu tom de pele e cuidado profundo para você conquistar um ruivo
            vibrante, elegante e cheio de brilho — sem abrir mão da maciez do
            seu cabelo.
          </p>

          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-copper px-7 py-4 text-sm font-semibold tracking-wide text-cream shadow-lg shadow-copper/20 transition-all hover:-translate-y-0.5 hover:bg-copper-hover hover:shadow-xl hover:shadow-copper/25"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Agendar avaliação pelo WhatsApp
            </a>

            <a
              href="#transformacoes"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-wine/20 bg-transparent px-6 py-4 text-sm font-medium text-wine transition-colors hover:border-copper hover:text-copper"
            >
              Ver transformações reais
              <ArrowRightIcon className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-wine/10 pt-6 text-xs font-medium uppercase tracking-[0.15em] text-wine/70">
            <span>Diagnóstico Individualizado</span>
            <span className="hidden text-copper sm:inline">•</span>
            <span>Visagismo de Tom</span>
            <span className="hidden text-copper sm:inline">•</span>
            <span>Correção de Cor &amp; Manutenção</span>
          </div>
        </div>

        {/* Coluna Visual Editorial */}
        <div className="animate-fade-up-delay-1 relative lg:col-span-5">
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <EditorialPlate
              variant="hero"
              badge="Assinatura em Ruivos"
              caption="Ruivo Acobreado Luminoso"
              className="aspect-[3/4] w-full rounded-[2rem] shadow-2xl shadow-wine/15"
            />

            {/* Card Flutuante Editorial */}
            <div className="animate-fade-up-delay-2 absolute -bottom-5 left-4 right-4 rounded-2xl border border-rose/60 bg-cream/95 p-4 shadow-xl shadow-wine/10 backdrop-blur-md sm:-left-6 sm:right-auto sm:max-w-[270px] sm:p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-copper">
                Fórmula Exclusiva
              </p>
              <p className="mt-1 font-serif text-lg leading-snug text-wine">
                “Cada tom é criado para acender a beleza natural da sua pele.”
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
