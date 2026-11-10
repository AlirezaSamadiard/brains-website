"use client";

import * as React from "react";
import { Bot, Brain, Cog, Keyboard, Lock, Mic, Palette, Volume2 } from "lucide-react";
import { useLang } from "@/components/site/language-context";
import { BrandCursor, SectionHead } from "@/components/site/brand";
import { PiBoardCard } from "@/components/site/demo-cards";
import { SpinningCube } from "@/components/site/sections";
import { cn } from "@/lib/utils";

/* A Mac desktop with every part of Brains open at once, and numbered
 * hotspots that explain each one. On phones the hotspots become a list. */
export function AppTour() {
  const { t } = useLang();
  const spots = t.tour.spots;
  const [active, setActive] = React.useState(0);
  const frame = React.useRef<HTMLDivElement>(null);
  const [scale, setScale] = React.useState(1);
  React.useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const fit = () => setScale(Math.min(1.2, el.clientWidth / 900));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // where each number sits on the desktop (percent of width/height)
  const pins = [
    { x: 50, y: 5 },
    { x: 46, y: 47 },
    { x: 17, y: 30 },
    { x: 80, y: 26 },
    { x: 79, y: 64 },
    { x: 17, y: 76 },
    { x: 46, y: 80 },
  ];

  return (
    <section id="tour" className="scroll-mt-16 bg-[#F6F6F8] py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHead kicker={t.tour.kicker} title={t.tour.title} body={t.tour.body} />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_300px]">
          {/* the desktop, drawn at 900×590 and scaled to fit */}
          <div ref={frame} className="relative overflow-hidden rounded-[26px] border border-black/10 shadow-[0_40px_80px_-40px_rgba(17,17,20,0.45)]" style={{ height: 590 * scale }}>
          <div className="absolute left-0 top-0 w-[900px] origin-top-left bg-[linear-gradient(160deg,#DCE3F2_0%,#EEE6F3_55%,#F7EBDD_100%)]" style={{ transform: `scale(${scale})`, height: 590 }} dir="ltr">
            {/* menu bar + notch island */}
            <div className="relative flex h-7 items-center justify-between bg-white/50 px-4 text-[11px] font-semibold text-neutral-700 backdrop-blur">
              <span>Brains · File · Edit · View</span>
              <span className="opacity-60">9:41</span>
              <div className={cn("absolute left-1/2 top-0 flex h-7 -translate-x-1/2 items-center gap-2 rounded-b-2xl bg-[#0B0B0D] px-4 text-[11px] font-semibold text-white transition-all", active === 0 && "h-9 px-6")}>
                <BrandCursor className="h-3 w-3" />
                <span className="flex h-3 items-end gap-[2px]">
                  {[5, 9, 12, 7, 10].map((h, i) => (
                    <span key={i} className="w-[2px] rounded-full bg-white animate-bb-wave" style={{ height: h, animationDelay: `${i * 0.12}s` }} />
                  ))}
                </span>
                {t.tour.island}
              </div>
            </div>

            <div className="relative h-[562px] w-full">
              {/* whiteboard card */}
              <div className={cn("absolute left-[3%] top-[8%] w-[34%] origin-top-left transition-all", active === 2 && "scale-[1.03] drop-shadow-2xl")}>
                <PiBoardCard />
              </div>

              {/* 3D window */}
              <div className={cn("absolute right-[3%] top-[6%] w-[30%] overflow-hidden rounded-2xl border border-black/10 bg-[#15161B] shadow-desktop transition-all", active === 3 && "scale-[1.03]")}>
                <div className="flex h-6 items-center gap-1 px-2">
                  <span className="traffic-light tl-red !h-2 !w-2" />
                  <span className="traffic-light tl-yellow !h-2 !w-2" />
                  <span className="traffic-light tl-green !h-2 !w-2" />
                </div>
                <div className="grid aspect-[4/3] place-items-center text-white">
                  <SpinningCube size={150} />
                </div>
                <div className="flex justify-center gap-1 pb-2">
                  {["explode", "labels", "reset"].map((b) => (
                    <span key={b} className="rounded-full bg-white/10 px-2 py-0.5 text-[8px] font-semibold text-white/80 sm:text-[9px]">{b}</span>
                  ))}
                </div>
              </div>

              {/* cursor buddy */}
              <div className={cn("absolute left-[44%] top-[40%] transition-all", active === 1 && "scale-125")}>
                <BrandCursor className="h-6 w-6 animate-bb-bob" />
                <span className="ml-5 mt-1 inline-block whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-semibold text-[var(--bb-cursor-ink)] shadow-md sm:text-[11px]" style={{ background: "var(--bb-cursor)" }}>
                  ← this is the GPIO header
                </span>
              </div>

              {/* chat window */}
              <div className={cn("absolute bottom-[6%] right-[3%] w-[33%] overflow-hidden rounded-2xl border border-black/10 bg-white shadow-desktop transition-all", active === 4 && "scale-[1.03]")}>
                <div className="flex gap-1 border-b border-black/5 px-2 py-1.5">
                  {["Brains", "Engineer", "Research"].map((b, i) => (
                    <span key={b} className={cn("rounded-md px-1.5 py-0.5 text-[8px] font-bold sm:text-[9px]", i === 0 ? "bg-[#111114] text-white" : "text-neutral-500")}>{b}</span>
                  ))}
                </div>
                <div className="space-y-1.5 p-2 text-[9px] sm:text-[10px]">
                  <div className="ml-auto w-fit max-w-[85%] rounded-xl rounded-br-sm bg-neutral-100 px-2 py-1 text-neutral-700">{t.tour.chatHi}</div>
                  <div className="w-fit max-w-[85%] rounded-xl rounded-bl-sm px-2 py-1 font-semibold text-[var(--bb-cursor-ink)]" style={{ background: "var(--bb-cursor)" }}>{t.tour.chatReply}</div>
                </div>
              </div>

              {/* agent & memory */}
              <div className={cn("absolute bottom-[6%] left-[3%] w-[30%] rounded-2xl border border-black/10 bg-white p-2.5 shadow-desktop transition-all", active === 5 && "scale-[1.03]")}>
                <div className="flex items-center gap-1.5 text-[9px] font-bold text-neutral-500 sm:text-[10px]">
                  <Bot className="h-3 w-3" /> agent
                </div>
                <div className="mt-1 truncate text-[10px] font-bold text-[#111114] sm:text-[11px]">{t.tour.job}</div>
                <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-neutral-100">
                  <div className="h-full w-2/3 rounded-full animate-bb-progress" style={{ background: "var(--bb-cursor)" }} />
                </div>
                <div className="mt-2 flex items-center gap-1 text-[9px] text-neutral-500">
                  <Brain className="h-3 w-3" /> memory · 12 facts
                </div>
              </div>

              {/* settings */}
              <div className={cn("absolute bottom-[6%] left-[36%] w-[28%] rounded-2xl border border-black/10 bg-white/95 p-2 shadow-desktop transition-all", active === 6 && "scale-[1.03]")}>
                <div className="grid grid-cols-4 gap-1">
                  {[Volume2, Mic, Keyboard, Palette, Lock, Cog, Brain, Bot].map((I, i) => (
                    <span key={i} className={cn("grid aspect-square place-items-center rounded-lg", i === 3 ? "text-[var(--bb-cursor-ink)]" : "bg-neutral-100 text-neutral-600")} style={i === 3 ? { background: "var(--bb-cursor)" } : undefined}>
                      <I className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                    </span>
                  ))}
                </div>
              </div>

              {/* hotspots */}
              {pins.map((p, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={spots[i].t}
                  onClick={() => setActive(i)}
                  className={cn(
                    "absolute z-20 grid h-7 w-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-[12px] font-extrabold shadow-lg ring-4 transition-transform hover:scale-110",
                    active === i ? "scale-110 text-[var(--bb-cursor-ink)] ring-white" : "bg-[#111114] text-white ring-white/70"
                  )}
                  style={{ left: `${p.x}%`, top: `${p.y}%`, ...(active === i ? { background: "var(--bb-cursor)" } : {}) }}
                >
                  {i + 1}
                  {active === i && <span className="absolute inset-0 animate-ping rounded-full" style={{ background: "var(--bb-cursor)", opacity: 0.35 }} />}
                </button>
              ))}
            </div>
          </div>

          </div>
          {/* the list */}
          <ol className="flex flex-col gap-2">
            {spots.map((s, i) => (
              <li key={s.t}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  className={cn(
                    "w-full rounded-2xl border p-4 text-start transition-all",
                    active === i ? "border-[#111114] bg-white shadow-md" : "border-transparent hover:bg-white/60"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={cn("grid h-6 w-6 shrink-0 place-items-center rounded-full text-[11px] font-extrabold", active === i ? "text-[var(--bb-cursor-ink)]" : "bg-neutral-200 text-neutral-600")}
                      style={active === i ? { background: "var(--bb-cursor)" } : undefined}
                    >
                      {i + 1}
                    </span>
                    <span className="text-[15px] font-bold text-[#111114]">{s.t}</span>
                  </div>
                  {active === i && <p className="mt-2 ps-9 text-[14px] leading-relaxed text-neutral-600">{s.d}</p>}
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
