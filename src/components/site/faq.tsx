"use client";

import * as React from "react";
import { useLang } from "@/components/site/language-context";
import { SectionHead } from "@/components/site/brand";
import { cn } from "@/lib/utils";

export function FAQ() {
  const { t, lang } = useLang();
  const [open, setOpen] = React.useState<number | null>(0);
  return (
    <section id="faq" aria-label={t.faq.title} className="scroll-mt-16 bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHead kicker={t.nav.faq} title={t.faq.title} />
        <div className="mt-12 divide-y divide-neutral-200 overflow-hidden rounded-3xl border border-neutral-200 bg-white">
          {t.faq.items.map((f, i) => {
            const isOpen = open === i;
            const id = `faq-${lang}-${i}`;
            return (
              <div key={id}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={id}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-start transition-colors hover:bg-neutral-50 sm:px-8"
                >
                  <span className="text-[17px] font-bold text-[#111114]">{f.q}</span>
                  <span className={cn("grid h-7 w-7 shrink-0 place-items-center rounded-full border border-neutral-200 text-lg text-neutral-500 transition-transform", isOpen && "rotate-45")}>+</span>
                </button>
                {isOpen && (
                  <p id={id} className="px-6 pb-6 text-[15px] leading-relaxed text-neutral-600 sm:px-8">
                    {f.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
