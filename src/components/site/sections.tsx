"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { useLang } from "@/components/site/language-context";
import { cn } from "@/lib/utils";
import { BRAND_GRADIENT, BrandCursor, DownloadButtons, SectionHead } from "@/components/site/brand";
import { Check, Cube, DropPanelCard, PiBoardCard } from "@/components/site/demo-cards";

/* ===== how it works: three steps ===== */
export function HowItWorks() {
  const { t } = useLang();
  return (
    <section id="how" className="scroll-mt-16 bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHead kicker={t.how.kicker} title={t.how.title} />
        <ol className="-mx-4 mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 md:pb-0">
          {t.how.steps.map((s, i) => (
            <li key={i} className="relative w-[82%] shrink-0 snap-center rounded-3xl border border-neutral-200 bg-[#FAFAFB] p-7 md:w-auto">
              <div className="mb-6 flex items-center justify-between">
                <span className="grid h-12 min-w-12 place-items-center rounded-2xl bg-[#111114] px-3 font-mono text-[15px] font-bold text-white" dir="ltr">
                  {s.k}
                </span>
                <span className="text-5xl font-extrabold text-neutral-200">0{i + 1}</span>
              </div>
              <h3 className="text-xl font-extrabold text-[#111114]">{s.t}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-neutral-600">{s.d}</p>
              {i < 2 && (
                <span aria-hidden className="absolute -right-4 top-1/2 z-10 hidden h-8 w-8 -translate-y-1/2 place-items-center rounded-full border border-neutral-200 bg-white text-neutral-400 md:grid rtl:-left-4 rtl:right-auto rtl:rotate-180">
                  →
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const ICONS: Record<string, React.ReactNode> = {
  board: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="13" rx="2" />
      <path d="M7 13l3-3 3 2 4-4M8 21l4-4 4 4" />
    </svg>
  ),
  cube: <Cube />,
  file: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
      <path d="M14 3v6h6M8 14h8M8 18h5" />
    </svg>
  ),
  exam: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 4h6M9 4a2 2 0 0 0-2 2H5v15h14V6h-2a2 2 0 0 0-2-2" />
      <path d="M8.5 13l2 2 4.5-4.5" />
    </svg>
  ),
  code: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16" />
    </svg>
  ),
  lang: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 5h9M8.5 3v2M6 5c1 4 4 7 7 8M11 5c-1 4-4 7-7 8M14 21l4-9 4 9M15.5 18h5" />
    </svg>
  ),
};

/* ===== features: a bento grid, each tile with a small live picture ===== */
export function Features() {
  const { t } = useLang();
  const [board, cube, file, exam, code, lang] = t.features.items;
  return (
    <section id="features" className="scroll-mt-16 bg-[#F6F6F8] py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHead kicker={t.features.kicker} title={t.features.title} />

        {/* the big tile: talk to your screen */}
        <div className="mt-14 grid items-center gap-8 overflow-hidden rounded-[28px] bg-[#111114] p-6 text-white sm:p-10 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <BrandCursor className="mb-5 h-9 w-9" />
            <h3 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{t.features.videoTitle}</h3>
            <p className="mt-3 max-w-md text-[16px] leading-relaxed text-white/70">{t.features.videoBody}</p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-white/10">
            <video src="/features-video.mp4" autoPlay muted loop playsInline preload="metadata" className="aspect-video w-full object-cover" />
          </div>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-6">
          <Tile className="lg:col-span-4" item={board} wide>
            <div className="w-full max-w-[340px] rotate-[-2deg] transition-transform duration-300 group-hover:rotate-0">
              <PiBoardCard />
            </div>
          </Tile>
          <Tile className="lg:col-span-2" item={cube}>
            <SpinningCube />
          </Tile>
          <Tile className="lg:col-span-2" item={file}>
            <FileFan />
          </Tile>
          <Tile className="lg:col-span-2" item={exam}>
            <ExamChecks />
          </Tile>
          <Tile className="lg:col-span-2" item={code}>
            <CodeSnippet />
          </Tile>
          <LanguageTile item={lang} />
        </div>
      </div>
    </section>
  );
}

type FeatureItem = { icon: string; t: string; d: string };

function Tile({ item, wide, className, children }: { item: FeatureItem; wide?: boolean; className?: string; children: React.ReactNode }) {
  return (
    <div
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-[28px] border border-neutral-200 bg-white p-3 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--bb-cursor)] hover:shadow-[0_30px_60px_-34px_var(--bb-cursor)]",
        wide && "sm:flex-row sm:items-stretch",
        className
      )}
    >
      {/* the picture */}
      <div className={cn("relative grid min-h-[210px] place-items-center overflow-hidden rounded-[20px] bg-cursor-soft bg-dotgrid px-4 py-6", wide ? "sm:order-2 sm:w-[55%]" : "")}>
        {children}
      </div>
      {/* the words */}
      <div className={cn("flex flex-1 flex-col px-4 pb-4 pt-5", wide && "sm:justify-center sm:px-6")}>
        <span className="mb-3 grid h-9 w-9 place-items-center rounded-xl bg-[#111114] text-white [&>svg]:h-[18px] [&>svg]:w-[18px]">{ICONS[item.icon]}</span>
        <h3 className={cn("font-extrabold tracking-tight text-[#111114]", wide ? "text-2xl" : "text-lg")}>{item.t}</h3>
        <p className="mt-1.5 text-[15px] leading-relaxed text-neutral-600">{item.d}</p>
      </div>
    </div>
  );
}

/* a cube that slowly turns; faces in the cursor color */
const LiveModel = dynamic(() => import("@/components/site/model-viewer").then((m) => m.ModelCanvas), {
  ssr: false,
  loading: () => <div className="h-full w-full" />,
});

/* any of the app's 3D models, spinning by itself; drag to turn */
export function MiniModel({ id, className }: { id: string; className?: string }) {
  const { lang } = useLang();
  const noop = React.useCallback(() => {}, []);
  return (
    <div className={className} data-no-drag>
      <LiveModel modelId={id} lang={lang} selected={null} onSelect={noop} showLabels={false} mini />
    </div>
  );
}

/* the app's real 3D atom, spinning, inside the lasso it was circled with */
export function SpinningCube({ size = 190 }: { size?: number }) {
  const { lang } = useLang();
  const noop = React.useCallback(() => {}, []);
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <LiveModel modelId="atom" lang={lang} selected={null} onSelect={noop} showLabels={false} mini />
      {/* the lasso it came from */}
      <svg viewBox="0 0 160 140" className="pointer-events-none absolute -inset-4 h-[calc(100%+32px)] w-[calc(100%+32px)]" aria-hidden>
        <path d="M80 10 C 128 10, 150 46, 146 76 C 140 116, 104 132, 74 130 C 34 128, 12 100, 14 68 C 16 34, 44 12, 84 12" fill="none" style={{ stroke: "var(--bb-cursor)" }} strokeWidth="1.6" strokeDasharray="5 4" strokeLinecap="round" />
      </svg>
      <BrandCursor className="pointer-events-none absolute -bottom-3 -right-3 h-6 w-6" />
    </div>
  );
}

/* three documents fanning out */
function FileFan() {
  const files = [
    { n: "PDF", c: "#EF4444", r: -12, x: -38 },
    { n: "DOCX", c: "#3B82F6", r: 0, x: 0 },
    { n: "XLSX", c: "#16A34A", r: 12, x: 38 },
  ];
  return (
    <div className="relative h-[130px] w-[200px]">
      {files.map((f) => (
        <div
          key={f.n}
          className="absolute left-1/2 top-2 h-[118px] w-[92px] rounded-xl border border-black/10 bg-white p-2.5 shadow-desktop transition-transform duration-300"
          style={{ transform: `translateX(calc(-50% + ${f.x}px)) rotate(${f.r}deg)` }}
        >
          <span className="rounded px-1.5 py-0.5 text-[9px] font-bold text-white" style={{ background: f.c }}>{f.n}</span>
          <div className="mt-3 space-y-1.5">
            <div className="h-1.5 w-full rounded bg-neutral-200" />
            <div className="h-1.5 w-4/5 rounded bg-neutral-200" />
            <div className="h-1.5 w-full rounded" style={{ background: "color-mix(in srgb, var(--bb-cursor) 45%, white)" }} />
            <div className="h-1.5 w-3/5 rounded bg-neutral-200" />
          </div>
        </div>
      ))}
    </div>
  );
}

/* the answers ticking in */
function ExamChecks() {
  const rows = ["x = 24 m", "x = ±2", "F = 12 N"];
  return (
    <div className="w-[210px] space-y-2" dir="ltr">
      {rows.map((r, i) => (
        <div
          key={r}
          className="flex items-center gap-2.5 rounded-xl border border-black/5 bg-white px-3 py-2 shadow-sm animate-bb-rise"
          style={{ animationDelay: `${i * 0.25}s` }}
        >
          <span className="grid h-5 w-5 place-items-center rounded-full bg-[#111114] text-[10px] font-bold text-white">{i + 1}</span>
          <span className="flex-1 font-mono text-[13px] text-neutral-800">{r}</span>
          <Check />
        </div>
      ))}
    </div>
  );
}

export function CodeSnippet() {
  return (
    <div className="w-[230px] overflow-hidden rounded-xl bg-[#111114] font-mono text-[11.5px] leading-relaxed shadow-desktop" dir="ltr">
      <div className="flex gap-1.5 border-b border-white/10 px-3 py-2">
        <span className="traffic-light tl-red" />
        <span className="traffic-light tl-yellow" />
        <span className="traffic-light tl-green" />
      </div>
      <div className="px-3 py-2.5 text-white/80">
        <div className="text-red-400 line-through decoration-red-400/60">user.name.trim()</div>
        <div>
          <span style={{ color: "var(--bb-cursor)" }}>user?.name</span>
          <span className="text-white/50"> ?? </span>
          <span className="text-emerald-300">{'""'}</span>
        </div>
        <div className="mt-1 text-white/40">{"// name can be missing"}</div>
      </div>
    </div>
  );
}

/* a wide dark strip: the same sentence in both languages */
function LanguageTile({ item }: { item: FeatureItem }) {
  return (
    <div className="group relative overflow-hidden rounded-[28px] bg-[#111114] p-7 text-white sm:p-9 lg:col-span-6">
      <div aria-hidden className="absolute -right-20 -top-24 h-64 w-64 rounded-full opacity-30 blur-3xl" style={{ background: "var(--bb-cursor)" }} />
      <div className="relative grid items-center gap-8 md:grid-cols-[1fr_1.2fr]">
        <div>
          <span className="mb-3 grid h-9 w-9 place-items-center rounded-xl bg-white/10 text-white [&>svg]:h-[18px] [&>svg]:w-[18px]">{ICONS[item.icon]}</span>
          <h3 className="text-2xl font-extrabold tracking-tight">{item.t}</h3>
          <p className="mt-1.5 max-w-md text-[15px] leading-relaxed text-white/70">{item.d}</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4" dir="ltr">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-white/40">english</div>
            <div className="mt-1 text-xl font-bold">“what does this graph mean?”</div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 font-[family-name:var(--font-vazirmatn)]" dir="rtl">
            <div className="text-[11px] font-semibold text-white/40">فارسی</div>
            <div className="mt-1 text-xl font-bold">«این نمودار یعنی چی؟»</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ===== drop a file ===== */
export function DropSection() {
  const { t } = useLang();
  return (
    <section className="bg-white py-24 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <SectionHead kicker={t.drop.kicker} title={t.drop.title} body={t.drop.body} className="lg:mx-0 lg:text-start" />
          <div className="mt-8 flex flex-wrap justify-center gap-2 lg:justify-start">
            {t.drop.actions.map((a, i) => (
              <span
                key={a}
                className={
                  i === 3
                    ? "rounded-full px-4 py-2 text-[14px] font-semibold text-[var(--bb-cursor-ink)]"
                    : "rounded-full border border-neutral-200 bg-white px-4 py-2 text-[14px] font-semibold text-neutral-700"
                }
                style={i === 3 ? { background: BRAND_GRADIENT } : undefined}
              >
                {a}
              </span>
            ))}
          </div>
          <p className="mt-5 text-center font-mono text-[13px] text-neutral-500 lg:text-start" dir="ltr">
            {t.drop.formats}
          </p>
        </div>

        {/* a little screen with the notch drop zone open */}
        <div className="relative mx-auto w-full max-w-[520px]">
          <div className="relative overflow-hidden rounded-[26px] border border-black/10 bg-gradient-to-b from-[color-mix(in_srgb,var(--bb-cursor)_12%,white)] to-[#F6F6F8] p-5 pt-0 shadow-desktop">
            <div className="mx-auto h-7 w-40 rounded-b-2xl bg-[#111114]" />
            <div className="mt-3 flex justify-center">
              <DropPanelCard width={300} />
            </div>
            <div className="mx-auto mt-5 max-w-[340px] rounded-2xl border border-black/10 bg-white p-4">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-9 place-items-center rounded-md bg-[#EF4444] text-[9px] font-bold text-white">PDF</span>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[14px] font-semibold text-[#111114]" dir="ltr">
                    {t.drop.fileName}
                  </div>
                  <div className="text-[12px] text-neutral-500">{t.drop.reading}</div>
                </div>
              </div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-neutral-100">
                <div className="h-full w-3/4 rounded-full animate-bb-progress" style={{ background: BRAND_GRADIENT }} />
              </div>
              <div className="mt-3 flex items-center gap-2 text-[12px] font-medium text-neutral-600">
                <Check />
                <span className="truncate">{t.drop.filled}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ===== students: the exam solver ===== */
export function Students() {
  const { t } = useLang();
  return (
    <section id="students" className="scroll-mt-16 overflow-hidden bg-[#111114] py-24 text-white sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1 text-[12px] font-semibold uppercase tracking-[0.14em] text-white/70">
            <span className="h-2 w-2 rounded-full" style={{ background: BRAND_GRADIENT }} />
            {t.students.kicker}
          </span>
          <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-tight sm:text-5xl">{t.students.title}</h2>
          <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-white/70 sm:text-lg">{t.students.body}</p>
          <ul className="mt-8 space-y-3">
            {t.students.bullets.map((b) => (
              <li key={b} className="flex items-start gap-3 text-[15px] text-white/85">
                <Check className="mt-0.5 shrink-0" />
                {b}
              </li>
            ))}
          </ul>
        </div>

        {/* a printed answer sheet */}
        <div className="relative mx-auto w-full max-w-[460px]">
          <div aria-hidden className="absolute -inset-10 rounded-full opacity-30 blur-3xl" style={{ background: BRAND_GRADIENT }} />
          <div className="relative rotate-[-1.5deg] rounded-2xl bg-white p-6 text-[#111114] shadow-2xl">
            <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
              <span className="text-lg font-extrabold">{t.students.sheetTitle}</span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-100 px-2.5 py-1 text-[11px] font-semibold text-neutral-600">
                <Check /> {t.students.checked}
              </span>
            </div>
            {[
              { q: t.students.q1, a: t.students.q1a },
              { q: t.students.q2, a: t.students.q2a },
            ].map((r, i) => (
              <div key={i} className="border-b border-dashed border-neutral-200 py-4 last:border-0">
                <div className="flex gap-2 text-[14px] leading-relaxed text-neutral-700">
                  <span className="font-bold text-[#111114]">{i + 1}.</span>
                  {r.q}
                </div>
                <div className="mt-2.5 inline-block rounded-lg border-2 border-[var(--bb-cursor)] px-3 py-1 font-mono text-[14px] font-bold" dir="ltr">
                  {r.a}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ===== who it's for ===== */
export function UseCases() {
  const { t } = useLang();
  return (
    <section className="bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHead kicker={t.useCases.kicker} title={t.useCases.title} />
        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          {t.useCases.items.map((u, i) => (
            <div key={u.who} className="flex flex-col gap-5 rounded-3xl border border-neutral-200 bg-[#FAFAFB] p-5 sm:flex-row sm:p-7">
              <div className="h-[140px] w-full shrink-0 overflow-hidden rounded-2xl border border-black/[0.06] bg-white shadow-sm sm:h-[128px] sm:w-[164px]" dir="ltr" aria-hidden>
                {i === 0 && <MiniBoard />}
                {i === 1 && <MiniForm />}
                {i === 2 && <MiniApp />}
                {i === 3 && <MiniCode />}
              </div>
              <div>
                <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--bb-cursor)]">{u.who}</span>
                <h3 className="mt-1 text-xl font-extrabold text-[#111114]">{u.t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-neutral-600">{u.d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* small drawings for the use-case cards, built at their real size */
function MiniBoard() {
  return (
    <div className="flex h-full flex-col p-3">
      <div className="flex items-center justify-between">
        <span className="text-[9px] font-semibold uppercase tracking-wider text-neutral-400">whiteboard</span>
        <span className="font-serif text-[13px] italic text-[#111114]">x = ½at²</span>
      </div>
      <svg viewBox="0 0 140 60" className="mt-2 w-full flex-1">
        <path d="M6 54 H136 M6 54 V4" stroke="#D4D6DD" strokeWidth="1.2" />
        <path d="M6 54 Q 76 52 130 8" fill="none" style={{ stroke: "var(--bb-cursor)" }} strokeWidth="3" strokeLinecap="round" />
        <circle cx="130" cy="8" r="3.5" style={{ fill: "var(--bb-cursor)" }} />
      </svg>
      <span className="mt-1 self-end rounded-md border-2 border-[var(--bb-cursor)] px-1.5 font-mono text-[10px] font-bold text-[#111114]">x = 24 m</span>
    </div>
  );
}

function MiniForm() {
  const rows: [string, string | null][] = [["name", null], ["total", "$1,240"], ["date", "2026-11-07"]];
  return (
    <div className="flex h-full flex-col gap-2 p-3">
      <div className="flex items-center gap-1.5">
        <span className="rounded bg-[#EF4444] px-1 text-[8px] font-bold text-white">PDF</span>
        <span className="text-[10px] font-semibold text-[#111114]">tax-form.pdf</span>
      </div>
      {rows.map(([k, v]) => (
        <div key={k} className="flex items-center gap-2">
          <span className="w-9 text-[9px] text-neutral-400">{k}</span>
          <span
            className="flex-1 border-b-2 pb-0.5 font-mono text-[10px] font-semibold"
            style={v ? { borderColor: "var(--bb-cursor)", color: "#111114" } : { borderColor: "#E5E5EA", borderStyle: "dashed" }}
          >
            {v ?? "\u00a0"}
          </span>
        </div>
      ))}
      <span className="mt-auto flex items-center gap-1 text-[9px] font-medium text-neutral-500">
        <Check className="h-3 w-3" /> filled
      </span>
    </div>
  );
}

function MiniApp() {
  return (
    <div className="relative h-full">
      <div className="flex h-5 items-center gap-1 border-b border-black/[0.06] bg-neutral-50 px-2">
        <span className="traffic-light tl-red !h-1.5 !w-1.5" />
        <span className="traffic-light tl-yellow !h-1.5 !w-1.5" />
        <span className="traffic-light tl-green !h-1.5 !w-1.5" />
      </div>
      <div className="flex h-[calc(100%-20px)]">
        <div className="w-9 space-y-1.5 border-r border-black/[0.06] bg-neutral-50 p-1.5">
          {[0, 1, 2, 3].map((n) => (
            <span key={n} className="block h-2 rounded bg-neutral-200" />
          ))}
        </div>
        <div className="relative flex-1 p-2">
          <div className="h-2 w-16 rounded bg-neutral-200" />
          <div className="mt-1.5 h-2 w-20 rounded bg-neutral-100" />
          {/* the setting Brains points at */}
          <span className="absolute bottom-4 right-3 rounded-md border border-black/10 bg-white px-2 py-1 text-[9px] font-semibold text-[#111114] ring-2 ring-[var(--bb-cursor)] ring-offset-2">
            export
          </span>
          <BrandCursor className="absolute bottom-10 right-14 h-5 w-5" />
        </div>
      </div>
    </div>
  );
}

function MiniCode() {
  return (
    <div className="h-full bg-[#111114] p-3 font-mono text-[10px] leading-relaxed text-white/80">
      <div className="text-red-400">TypeError: undefined</div>
      <div className="text-red-400/60 line-through">user.name.trim()</div>
      <div className="mt-1">
        <span style={{ color: "var(--bb-cursor)" }}>user?.name</span> ?? <span className="text-emerald-300">{'""'}</span>
      </div>
      <div className="mt-1 text-white/40">{"// name can be missing"}</div>
    </div>
  );
}

/* ===== the final call to action ===== */
export function FinalCTA() {
  const { t } = useLang();
  return (
    <section id="download" className="scroll-mt-16 bg-white px-4 pb-24 sm:px-6">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[32px] bg-[#111114] px-6 py-16 text-center text-white sm:py-20">
        <div aria-hidden className="absolute -top-40 left-1/2 h-80 w-[640px] -translate-x-1/2 rounded-full opacity-40 blur-3xl" style={{ background: BRAND_GRADIENT }} />
        { }
        <img src="/brains-logo.png" alt="" className="relative mx-auto h-20 w-20 drop-shadow-2xl" />
        <h2 className="relative mt-6 text-balance text-3xl font-extrabold tracking-tight sm:text-5xl">{t.cta.title}</h2>
        <p className="relative mt-3 text-[16px] text-white/70">{t.cta.body}</p>
        <DownloadButtons
          className="relative mt-9"
          dark
          mac={t.hero.downloadMac}
          macSub={t.hero.downloadMacSub}
          windows={t.hero.downloadWindows}
          windowsSub={t.hero.downloadWindowsSub}
        />
      </div>
    </section>
  );
}
