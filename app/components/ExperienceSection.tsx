import { TESTIMONIALS } from "@/app/data/salon";
import { EditorialPlate } from "./EditorialPlate";
import { SparkleIcon } from "./Icons";

const EXPERIENCE_STEPS = [
  {
    title: "Diagnóstico sem pressa",
    description:
      "Conversamos sobre o que você deseja, avaliamos a saúde do fio e definimos juntas a fórmula ideal para o seu tom de pele.",
  },
  {
    title: "Ambiente acolhedor e reservado",
    description:
      "Um espaço elegante, pensado para você relaxar enquanto sua nova cor ganha vida com cuidado individualizado.",
  },
  {
    title: "Guia pós-salão para durar mais",
    description:
      "Você sai sabendo exatamente como lavar, hidratar e manter o brilho do seu ruivo radiante até o próximo retoque.",
  },
];

export function ExperienceSection() {
  return (
    <section id="experiencia" className="bg-cream py-18 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-copper">
              Experiência no Salão
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-tight font-medium text-wine sm:text-4xl">
              Mais do que um horário marcado: um{" "}
              <span className="italic text-copper">ritual pensado</span> para
              você.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-wine/75 sm:text-base">
              Desde a conversa inicial até a finalização diante do espelho, cada
              etapa foi desenhada para que você se sinta acolhida, ouvida e
              segura. Sem correria, sem fórmulas prontas — apenas o cuidado que o
              seu cabelo merece.
            </p>

            <div className="mt-8 space-y-5">
              {EXPERIENCE_STEPS.map((step) => (
                <div
                  key={step.title}
                  className="flex items-start gap-4 rounded-2xl border border-rose/80 bg-rose-soft/35 p-4.5"
                >
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-copper/12 text-copper">
                    <SparkleIcon className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-medium text-wine">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-wine/75">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <EditorialPlate
              variant="salon"
              badge="O Espaço"
              caption="Conforto, luz natural e atenção exclusiva"
              className="aspect-[4/3] w-full rounded-[2rem] border border-rose shadow-xl shadow-wine/8"
            />
          </div>
        </div>

        {/* Depoimentos */}
        <div className="mt-16 border-t border-wine/10 pt-14">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-copper">
                O que dizem as clientes
              </p>
              <h3 className="mt-2 font-serif text-3xl font-medium text-wine">
                Confiança sentida no espelho
              </h3>
            </div>
            <p className="text-xs uppercase tracking-[0.16em] text-wine/60">
              Experiências reais de transformação
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.author}
                className="flex flex-col justify-between rounded-3xl border border-rose bg-rose-soft/40 p-6 sm:p-7"
              >
                <p className="font-serif text-lg leading-relaxed italic text-wine">
                  “{item.quote}”
                </p>
                <footer className="mt-6 border-t border-wine/10 pt-4">
                  <p className="text-sm font-semibold text-wine">
                    {item.author}
                  </p>
                  <p className="text-xs text-copper">{item.service}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
