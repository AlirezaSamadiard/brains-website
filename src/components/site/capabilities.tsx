"use client";

import * as React from "react";
import { useLang } from "@/components/site/language-context";
import { BrandCursor, SectionHead } from "@/components/site/brand";
import { AnswerSheetCard, AskCursor, Check, DropPanelCard, VoicePill, PiBoardCard } from "@/components/site/demo-cards";
import { CodeSnippet, SpinningCube } from "@/components/site/sections";
import { cn } from "@/lib/utils";

const STEP_MS = 5200;

/* "everything inside": a list of skills on one side and a live screen on
 * the other. It plays through the skills by itself until the visitor
 * picks one. */
export function Capabilities() {
  const { t } = useLang();
  const items = t.explore.items;
  const [active, setActive] = React.useState(0);
  const [auto, setAuto] = React.useState(true);
  const [paused, setPaused] = React.useState(false);

  React.useEffect(() => {
    if (!auto || paused) return;
    const id = window.setTimeout(() => setActive((a) => (a + 1) % items.length), STEP_MS);
    return () => window.clearTimeout(id);
  }, [active, auto, paused, items.length]);

  // the footer dock opens a skill here
  React.useEffect(() => {
    const open = (e: Event) => {
      const i = (e as CustomEvent<number>).detail;
      if (typeof i === "number") {
        setActive(i);
        setAuto(false);
      }
    };
    window.addEventListener("bb-explore", open);
    return () => window.removeEventListener("bb-explore", open);
  }, []);

  const item = items[active];

  return (
    <section id="capabilities" className="scroll-mt-16 bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHead kicker={t.explore.kicker} title={t.explore.title} body={t.explore.body} />

        <div
          className="mt-14 grid gap-6 lg:grid-cols-[320px_1fr]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* the skills */}
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0" role="tablist" aria-label={t.explore.kicker}>
            {items.map((it, i) => {
              const on = i === active;
              return (
                <button
                  key={it.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => {
                    setActive(i);
                    setAuto(false);
                  }}
                  className={cn(
                    "relative flex shrink-0 items-center gap-3 overflow-hidden rounded-2xl border px-4 py-3 text-start transition-all",
                    on ? "border-[#111114] bg-[#111114] text-white shadow-lg" : "border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400"
                  )}
                >
                  <span className={cn("w-6 font-mono text-[12px]", on ? "text-white/50" : "text-neutral-400")}>{String(i + 1).padStart(2, "0")}</span>
                  <span className="whitespace-nowrap text-[15px] font-bold">{it.t}</span>
                  {on && <BrandCursor className="ms-auto h-4 w-4" />}
                  {on && auto && !paused && (
                    <span
                      key={`bar-${active}`}
                      aria-hidden
                      className="absolute bottom-0 left-0 h-[3px] animate-bb-fill"
                      style={{ background: "var(--bb-cursor)", animationDuration: `${STEP_MS}ms` }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* the screen */}
          <div className="overflow-hidden rounded-[28px] border border-black/10 bg-[#111114] p-2 shadow-[0_40px_80px_-40px_rgba(17,17,20,0.6)]">
            <div className="flex h-8 items-center gap-2 px-3" dir="ltr">
              <span className="traffic-light tl-red" />
              <span className="traffic-light tl-yellow" />
              <span className="traffic-light tl-green" />
              <span className="flex-1 truncate text-center font-mono text-[11px] text-white/45">Brains · {item.t}</span>
              <span className="w-12" />
            </div>
            <div className="relative grid min-h-[360px] place-items-center overflow-hidden rounded-[22px] bg-[#F6F6F8] bg-dotgrid p-6 sm:min-h-[400px]">
              <div aria-hidden className="absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-20 blur-3xl" style={{ background: "var(--bb-cursor)" }} />
              <div key={item.id} className="relative animate-bb-rise">
                <Preview id={item.id} />
              </div>
            </div>
            <div className="grid gap-4 px-4 pb-4 pt-5 text-white sm:grid-cols-[1.2fr_1fr] sm:px-5">
              <p key={`d-${item.id}`} className="text-[15px] leading-relaxed text-white/75 animate-bb-rise">{item.d}</p>
              <ul className="space-y-2">
                {item.points.map((p) => (
                  <li key={p} className="flex items-center gap-2 text-[14px] text-white/90">
                    <Check className="shrink-0" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Preview({ id }: { id: string }) {
  const { t } = useLang();
  switch (id) {
    case "talk":
      return (
        <div className="flex flex-col items-center gap-10">
          <AskCursor question={t.hero.askBubble} answer={t.hero.answerBubble} />
          <VoicePill />
        </div>
      );
    case "board":
      return <PiBoardCard width={420} />;
    case "three":
      return (
        <div className="flex flex-col items-center gap-12">
          <SpinningCube size={230} />
          <div className="flex max-w-[360px] flex-wrap justify-center gap-1.5">
            {t.explore.models.map((m) => (
              <span key={m} className="rounded-full border border-black/10 bg-white px-2.5 py-1 text-[12px] font-semibold text-neutral-700">
                {m}
              </span>
            ))}
          </div>
        </div>
      );
    case "docs":
      return (
        <div className="flex flex-col items-center gap-4">
          <DropPanelCard width={320} />
          <div className="flex flex-wrap justify-center gap-1.5">
            {t.drop.actions.map((a, i) => (
              <span
                key={a}
                className={cn("rounded-full px-3 py-1 text-[12px] font-semibold", i === 3 ? "text-[var(--bb-cursor-ink)]" : "border border-black/10 bg-white text-neutral-700")}
                style={i === 3 ? { background: "var(--bb-cursor)" } : undefined}
              >
                {a}
              </span>
            ))}
          </div>
        </div>
      );
    case "exams":
      return <AnswerSheetCard width={300} />;
    case "code":
      return (
        <div className="scale-[1.3]">
          <CodeSnippet />
        </div>
      );
    case "buddies":
      return (
        <div className="grid grid-cols-2 gap-3">
          {t.explore.buddyNames.map((n, i) => (
            <div
              key={n}
              className={cn(
                "flex w-[150px] items-center gap-2.5 rounded-2xl border bg-white p-3 shadow-sm",
                i === 1 ? "border-[var(--bb-cursor)] ring-2 ring-[var(--bb-cursor)]/30" : "border-black/10"
              )}
            >
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#111114] text-[15px] font-extrabold text-white">{n.slice(0, 1)}</span>
              <span className="text-[14px] font-bold text-[#111114]">{n}</span>
            </div>
          ))}
        </div>
      );
    case "jobs":
      return (
        <div className="w-[320px] rounded-2xl border border-black/10 bg-white p-4 shadow-desktop">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">agent</div>
          <div className="mt-0.5 text-[15px] font-bold text-[#111114]">{t.explore.jobTitle}</div>
          <ol className="mt-3 space-y-2">
            {t.explore.jobSteps.map((s, i) => (
              <li key={s} className="flex items-center gap-2.5 text-[13px] text-neutral-700 animate-bb-rise" style={{ animationDelay: `${i * 0.5}s` }}>
                <Check />
                {s}
              </li>
            ))}
          </ol>
        </div>
      );
    default:
      return null;
  }
}
