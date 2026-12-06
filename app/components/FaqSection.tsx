"use client";

import { useState } from "react";
import { FAQ_ITEMS } from "@/app/data/salon";
import { CurtainReveal, StaggerItem } from "./ScrollReveal";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="duvidas"
      className="border-t border-wine/10 bg-rose-soft/35 py-18 sm:py-22"
    >
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="text-center">
          <CurtainReveal delayMs={0}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-copper">
              Dúvidas Frequentes
            </p>
          </CurtainReveal>
          <CurtainReveal delayMs={90}>
            <h2 className="mt-3 font-serif text-3xl leading-tight font-medium text-wine sm:text-4xl">
              Tudo o que você precisa saber antes de{" "}
              <span className="italic text-copper">ficar ruiva</span>
            </h2>
          </CurtainReveal>
        </div>

        <div className="mt-10 space-y-3.5">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <StaggerItem key={item.question} delayMs={idx * 70}>
                <div className="overflow-hidden rounded-2xl border border-rose bg-cream transition-colors">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-serif text-xl font-medium text-wine sm:text-[22px]">
                      {item.question}
                    </span>
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-wine/20 text-sm text-copper transition-transform duration-300 ${
                        isOpen ? "rotate-45 border-copper bg-copper text-cream" : ""
                      }`}
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </button>

                  {isOpen && (
                    <div className="border-t border-wine/10 px-6 py-4 text-sm leading-relaxed text-wine/80 sm:text-base">
                      {item.answer}
                    </div>
                  )}
                </div>
              </StaggerItem>
            );
          })}
        </div>
      </div>
    </section>
  );
}
