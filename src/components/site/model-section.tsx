"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { Box, RotateCcw, Tags } from "lucide-react";
import { useLang } from "@/components/site/language-context";
import { SectionHead } from "@/components/site/brand";
import type { ViewerHandle } from "@/components/site/model-viewer";
import MODELS from "@/lib/models.json";
import { cn } from "@/lib/utils";

// three.js only loads when this section is about to be seen
const ModelCanvas = dynamic(() => import("@/components/site/model-viewer").then((m) => m.ModelCanvas), {
  ssr: false,
  loading: () => <div className="grid h-full place-items-center text-sm text-neutral-400">loading 3D…</div>,
});

type Spec = { en: string; parts: { id: string; en: string; fa: string }[] };
const LIB = MODELS as unknown as Record<string, Spec>;

const ORDER = ["heart", "raspberry_pi", "piston_engine", "turbofan", "solar_system", "earth_layers", "dna", "neuron", "atom", "rocket", "jet", "wind_turbine", "car", "laptop", "phone", "bicycle"];
const FA_NAMES: Record<string, string> = {
  heart: "قلب انسان", raspberry_pi: "رزبری‌پای", piston_engine: "موتور پیستونی", turbofan: "موتور توربوفن", solar_system: "منظومه‌ی شمسی",
  earth_layers: "لایه‌های زمین", dna: "DNA", neuron: "نورون", atom: "اتم", rocket: "موشک", jet: "هواپیمای جت", wind_turbine: "توربین بادی",
  car: "خودرو", laptop: "لپ‌تاپ", phone: "گوشی", bicycle: "دوچرخه",
};

export function ModelSection() {
  const { t, lang } = useLang();
  const [model, setModel] = React.useState("heart");
  const [selected, setSelected] = React.useState<string | null>(null);
  const [exploded, setExploded] = React.useState(false);
  const [labels, setLabels] = React.useState(true);
  const [near, setNear] = React.useState(false);
  const viewer = React.useRef<ViewerHandle>(null);
  const box = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "400px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const spec = LIB[model];
  const name = (id: string) => (lang === "fa" ? FA_NAMES[id] : LIB[id]?.en.replace(/^(the|an?) /i, ""));
  const part = spec.parts.find((p) => p.id === selected);

  const pick = (id: string) => {
    setModel(id);
    setSelected(null);
    setExploded(false);
  };

  return (
    <section id="models" className="scroll-mt-16 overflow-hidden bg-[#0E0E11] py-24 text-white sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHead kicker={t.model3d.kicker} title={t.model3d.title} body={t.model3d.body} className="[&_h2]:text-white [&_p]:text-white/65" />

        <div className="mt-12 grid gap-5 lg:grid-cols-[1fr_300px]">
          {/* the viewer */}
          <div ref={box} className="relative h-[440px] overflow-hidden rounded-[28px] border border-white/10 bg-[radial-gradient(circle_at_50%_40%,#2A2D36_0%,#15161B_70%)] sm:h-[560px]">
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-dotgrid opacity-[0.07]" />
            {near && (
              <ModelCanvas ref={viewer} modelId={model} lang={lang} selected={selected} onSelect={setSelected} showLabels={labels} />
            )}

            {/* top bar */}
            <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between gap-2 p-4">
              <span className="rounded-full bg-white/10 px-3 py-1 text-[12px] font-semibold text-white/80 backdrop-blur">
                {name(model)} · {spec.parts.length} {t.model3d.parts}
              </span>
              <span className="hidden text-[12px] text-white/45 sm:block">{t.model3d.hint}</span>
            </div>

            {/* controls */}
            <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-center gap-2 p-4">
              <Ctl on={exploded} onClick={() => { setExploded(!exploded); viewer.current?.explode(!exploded); }} icon={<Box className="h-4 w-4" />}>
                {t.model3d.explode}
              </Ctl>
              <Ctl on={labels} onClick={() => setLabels(!labels)} icon={<Tags className="h-4 w-4" />}>
                {t.model3d.labels}
              </Ctl>
              <Ctl onClick={() => { viewer.current?.reset(); setExploded(false); setSelected(null); }} icon={<RotateCcw className="h-4 w-4" />}>
                {t.model3d.reset}
              </Ctl>
            </div>
          </div>

          {/* side panel */}
          <div className="flex flex-col gap-4">
            <div className="rounded-[22px] border border-white/10 bg-white/[0.04] p-5">
              <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/45">{t.model3d.selected}</div>
              <div className="mt-1 min-h-[32px] text-xl font-extrabold">{part ? (lang === "fa" ? part.fa : part.en) : t.model3d.none}</div>
              <div className="mt-4 flex max-h-[220px] flex-wrap gap-1.5 overflow-y-auto">
                {spec.parts.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelected(selected === p.id ? null : p.id)}
                    className={cn(
                      "rounded-full px-2.5 py-1 text-[12px] font-semibold transition-colors",
                      selected === p.id ? "text-[var(--bb-cursor-ink)]" : "bg-white/10 text-white/80 hover:bg-white/15"
                    )}
                    style={selected === p.id ? { background: "var(--bb-cursor)" } : undefined}
                  >
                    {lang === "fa" ? p.fa : p.en}
                  </button>
                ))}
              </div>
            </div>
            <div className="rounded-[22px] border border-white/10 bg-white/[0.04] p-5">
              <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/45">{t.model3d.library}</div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {ORDER.filter((id) => LIB[id]).map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => pick(id)}
                    className={cn(
                      "rounded-lg border px-2.5 py-1.5 text-[12px] font-semibold capitalize transition-colors",
                      model === id ? "border-[var(--bb-cursor)] bg-white text-[#111114]" : "border-white/10 text-white/75 hover:border-white/30"
                    )}
                  >
                    {name(id)}
                  </button>
                ))}
              </div>
              <p className="mt-4 text-[13px] leading-relaxed text-white/55">{t.model3d.circleNote}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Ctl({ on, onClick, icon, children }: { on?: boolean; onClick: () => void; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={cn(
        "flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold backdrop-blur transition-colors",
        on ? "text-[var(--bb-cursor-ink)]" : "bg-white/10 text-white hover:bg-white/20"
      )}
      style={on ? { background: "var(--bb-cursor)" } : undefined}
    >
      {icon}
      {children}
    </button>
  );
}
