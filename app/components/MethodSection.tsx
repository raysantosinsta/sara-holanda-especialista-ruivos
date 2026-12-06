import { METHOD_PILLARS } from "@/app/data/salon";
import { CurtainReveal, StaggerItem } from "./ScrollReveal";

export function MethodSection() {
  return (
    <section className="border-y border-wine/10 bg-rose-soft/45 py-16 sm:py-22">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <CurtainReveal delayMs={0}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-copper">
              Por que escolher uma especialista
            </p>
          </CurtainReveal>

          <CurtainReveal delayMs={90}>
            <h2 className="mt-3 font-serif text-3xl leading-tight font-medium text-wine sm:text-4xl">
              Ter um ruivo inesquecível não é sorte. É{" "}
              <span className="italic text-copper">técnica, visagismo</span> e
              cuidado.
            </h2>
          </CurtainReveal>

          <CurtainReveal delayMs={180}>
            <p className="mt-4 text-sm leading-relaxed text-wine/80 sm:text-base">
              Muitas mulheres adiam o sonho do ruivo por medo de manchar,
              ressecar ou errar o tom. Aqui, cada etapa é planejada para que o
              resultado pareça ter nascido com você.
            </p>
          </CurtainReveal>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {METHOD_PILLARS.map((pillar, idx) => (
            <StaggerItem key={pillar.number} delayMs={idx * 90}>
              <article className="group h-full rounded-3xl border border-rose bg-cream p-7 transition-all duration-300 hover:-translate-y-1 hover:border-copper/40 hover:shadow-lg hover:shadow-wine/5">
                <span className="font-serif text-3xl italic text-copper/80 transition-colors group-hover:text-copper">
                  {pillar.number}
                </span>
                <h3 className="mt-4 font-serif text-2xl font-medium leading-snug text-wine">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-wine/75">
                  {pillar.description}
                </p>
              </article>
            </StaggerItem>
          ))}
        </div>
      </div>
    </section>
  );
}
