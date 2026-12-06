import { SALON_CONFIG, buildWhatsAppUrl } from "@/app/data/salon";
import {
  ClockIcon,
  InstagramIcon,
  MapPinIcon,
  WhatsAppIcon,
} from "./Icons";
import { CurtainReveal, StaggerItem } from "./ScrollReveal";

export function BookingFooter() {
  return (
    <footer
      id="agendamento"
      className="relative overflow-hidden bg-wine-deep text-cream"
    >
      {/* Bloco Principal de Chamada Final */}
      <div className="relative border-b border-rose/15 py-20 sm:py-26">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-1/4 h-72 w-72 rounded-full bg-copper/20 blur-3xl"
        />

        <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
          <CurtainReveal delayMs={0}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-rose">
              Agendamento Personalizado
            </p>
          </CurtainReveal>

          <CurtainReveal delayMs={90}>
            <h2 className="mt-4 font-serif text-3xl leading-tight font-medium text-cream sm:text-5xl">
              Pronta para se olhar no espelho e{" "}
              <span className="italic text-rose">se apaixonar</span> pelo seu
              ruivo?
            </h2>
          </CurtainReveal>

          <CurtainReveal delayMs={180}>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-cream/80 sm:text-base">
              Os horários de atendimento são limitados para garantir atenção
              total a cada cabelo. Clique abaixo, envie uma foto atual dos seus
              fios e vamos planejar o seu ruivo perfeito.
            </p>
          </CurtainReveal>

          <StaggerItem delayMs={240}>
            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-copper px-8 py-4.5 text-sm font-semibold tracking-wide text-cream shadow-xl shadow-black/30 transition-all hover:-translate-y-0.5 hover:bg-copper-hover sm:w-auto"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Agendar avaliação pelo WhatsApp
              </a>

              <a
                href={SALON_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-rose/30 px-7 py-4 text-sm font-medium text-rose transition-colors hover:border-rose hover:bg-rose/10 sm:w-auto"
              >
                <InstagramIcon className="h-4 w-4" />
                {SALON_CONFIG.instagramHandle}
              </a>
            </div>
          </StaggerItem>
        </div>
      </div>

      {/* Informações Práticas & Localização */}
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:px-8 md:grid-cols-3">
        <div>
          <p className="font-serif text-2xl font-medium text-cream">
            {SALON_CONFIG.brandName}
          </p>
          <p className="mt-1 text-[11px] uppercase tracking-[0.22em] text-rose/80">
            {SALON_CONFIG.brandSubtitle}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-cream/70">
            Coloração personalizada, visagismo de tom e cuidado profundo com a
            saúde dos fios ruivos.
          </p>
        </div>

        <div className="space-y-3 text-sm text-cream/80">
          <div className="flex items-start gap-3">
            <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-rose" />
            <div>
              <p className="font-medium text-cream">Localização</p>
              <p className="text-cream/75">{SALON_CONFIG.addressLine}</p>
              <p className="text-cream/75">{SALON_CONFIG.cityState}</p>
              <a
                href={SALON_CONFIG.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block text-xs uppercase tracking-[0.14em] text-rose underline underline-offset-4 hover:text-cream"
              >
                Abrir no Google Maps
              </a>
            </div>
          </div>
        </div>

        <div className="space-y-3 text-sm text-cream/80">
          <div className="flex items-start gap-3">
            <ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-rose" />
            <div>
              <p className="font-medium text-cream">Atendimento</p>
              <p className="text-cream/75">{SALON_CONFIG.openingHours}</p>
              <p className="mt-2 text-xs text-rose/85">
                WhatsApp:{" "}
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 transition-colors hover:text-cream"
                >
                  {SALON_CONFIG.whatsappDisplay}
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-rose/10 py-5 text-center text-xs text-cream/55">
        <p>
          © 2026 {SALON_CONFIG.brandName} —{" "}
          {SALON_CONFIG.brandSubtitle}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
