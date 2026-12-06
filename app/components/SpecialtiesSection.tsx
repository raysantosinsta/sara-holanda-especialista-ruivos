import { SPECIALTIES, buildWhatsAppUrl } from "@/app/data/salon";
import { ArrowRightIcon } from "./Icons";
import { CurtainReveal, StaggerItem } from "./ScrollReveal";

export function SpecialtiesSection() {
  return (
    <section
      id="especialidades"
      className="border-t border-wine/10 bg-rose-soft/35 py-18 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <CurtainReveal delayMs={0}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-copper">
              Especialidades &amp; Nuances
            </p>
          </CurtainReveal>

          <CurtainReveal delayMs={90}>
            <h2 className="mt-3 font-serif text-3xl leading-tight font-medium text-wine sm:text-4xl lg:text-[2.75rem]">
              Qual é o <span className="italic text-copper">seu ruivo</span>{" "}
              ideal?
            </h2>
          </CurtainReveal>

          <CurtainReveal delayMs={180}>
            <p className="mt-4 text-sm leading-relaxed text-wine/75 sm:text-base">
              Do toque dourado sutil ao cobre profundo e vibrante — trabalhamos
              cada nuance com colorimetria de precisão e respeito ao seu fio.
            </p>
          </CurtainReveal>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SPECIALTIES.map((specialty, idx) => (
            <StaggerItem key={specialty.id} delayMs={(idx % 3) * 90}>
              <article className="group flex h-full flex-col justify-between rounded-3xl border border-rose bg-cream p-7 transition-all duration-300 hover:-translate-y-1 hover:border-copper/45 hover:shadow-xl hover:shadow-wine/8">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-wine/45">
                      {specialty.number}
                    </span>
                    <span
                      className="h-6 w-6 rounded-full border border-wine/15 shadow-inner"
                      style={{ backgroundColor: specialty.swatchColor }}
                      title={`Amostra de nuance: ${specialty.title}`}
                    />
                  </div>

                  <h3 className="mt-5 font-serif text-2xl font-medium text-wine">
                    {specialty.title}
                  </h3>

                  <p className="mt-2 font-serif text-base italic text-copper">
                    {specialty.tagline}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-wine/75">
                    {specialty.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-wine/10 pt-4">
                  <p className="text-xs font-medium text-wine/65">
                    {specialty.idealFor}
                  </p>
                  <a
                    href={buildWhatsAppUrl(specialty.whatsappText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-copper transition-colors group-hover:text-wine"
                  >
                    Avaliar esse tom
                    <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </article>
            </StaggerItem>
          ))}
        </div>
      </div>
    </section>
  );
}
