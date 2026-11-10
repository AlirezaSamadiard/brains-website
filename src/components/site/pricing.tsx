"use client";

import * as React from "react";
import { useLang } from "@/components/site/language-context";
import { BRAND_GRADIENT, SectionHead } from "@/components/site/brand";
import { Check } from "@/components/site/demo-cards";
import { site } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function Pricing() {
  const { t, lang } = useLang();
  const [yearly, setYearly] = React.useState(false);
  const fmt = (n: number) => n.toLocaleString(lang === "fa" ? "fa-IR" : "en-US", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 });

  return (
    <section id="pricing" className="scroll-mt-16 bg-[#F6F6F8] py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHead kicker={t.pricing.kicker} title={t.pricing.title} />

        {/* monthly / yearly switch */}
        <div className="mt-10 flex justify-center">
          <div className="inline-flex items-center rounded-full border border-neutral-200 bg-white p-1 text-[14px] font-semibold">
            {[false, true].map((y) => (
              <button
                key={String(y)}
                type="button"
                onClick={() => setYearly(y)}
                aria-pressed={yearly === y}
                className={cn("rounded-full px-4 py-1.5 transition-colors", yearly === y ? "bg-[#111114] text-white" : "text-neutral-600 hover:text-black")}
              >
                {y ? t.pricing.yearly : t.pricing.monthly}
                {y && <span className={cn("ms-2 rounded-full px-1.5 py-0.5 text-[11px]", yearly ? "bg-white/15" : "bg-cursor-soft text-[var(--bb-cursor)]")}>{t.pricing.save}</span>}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid items-stretch gap-5 lg:grid-cols-3">
          {t.pricing.plans.map((p) => {
            const featured = p.id === "pro";
            // regular price per month, then the 50% launch price
            const regular = yearly ? p.priceYearly : p.price;
            const price = regular / 2;
            return (
              <div
                key={p.id}
                className={cn(
                  "relative flex flex-col rounded-3xl border bg-white p-7",
                  featured ? "border-2 border-[var(--bb-cursor)] shadow-[0_30px_60px_-30px_color-mix(in_srgb,var(--bb-cursor)_60%,transparent)]" : "border-neutral-200"
                )}
              >
                {featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full px-3 py-1 text-[12px] font-bold text-[var(--bb-cursor-ink)]" style={{ background: BRAND_GRADIENT }}>
                    {t.pricing.popular}
                  </span>
                )}
                <h3 className="text-lg font-extrabold capitalize text-[#111114]">{p.name}</h3>
                <p className="mt-1 text-[14px] text-neutral-500">{p.note}</p>
                {regular > 0 && (
                  <span className="mt-5 inline-flex w-fit items-center rounded-full bg-cursor-soft px-2.5 py-1 text-[11px] font-bold text-[var(--bb-cursor)]">
                    {t.pricing.launch}
                  </span>
                )}
                <div className={cn("flex items-baseline gap-2", regular > 0 ? "mt-3" : "mt-6")}>
                  {regular > 0 && <span className="text-2xl font-bold text-neutral-400 line-through decoration-2">${fmt(regular)}</span>}
                  <span className="text-5xl font-extrabold tracking-tight text-[#111114]">${fmt(price)}</span>
                  {regular > 0 && <span className="text-[14px] text-neutral-500">{t.pricing.perMonthShort}</span>}
                </div>
                {regular > 0 && yearly && (
                  <p className="mt-1 text-[12px] text-neutral-500">
                    ${fmt(price * 12)} {t.pricing.billedYearly}
                  </p>
                )}
                <ul className="mt-7 flex-1 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-[15px] text-neutral-700">
                      <Check className="mt-0.5 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href={p.id === "free" ? "#download" : `mailto:${site.email}?subject=${encodeURIComponent(`Brains ${p.id}`)}`}
                  className={cn(
                    "mt-8 rounded-xl px-5 py-3 text-center text-[15px] font-semibold transition-all hover:-translate-y-0.5",
                    featured ? "bg-[#111114] text-white hover:bg-black" : "border border-neutral-300 bg-white text-[#111114] hover:border-neutral-400"
                  )}
                >
                  {p.cta}
                </a>
              </div>
            );
          })}
        </div>
        <p className="mt-8 text-center text-[14px] font-semibold text-[#111114]">{t.pricing.launchNote}</p>
        <p className="mt-2 text-center text-[13px] text-neutral-500">{t.pricing.footnote}</p>
      </div>
    </section>
  );
}
