"use client";

import * as React from "react";
import { useLang } from "@/components/site/language-context";
import { BrandCursor, DownloadButtons, Wordmark } from "@/components/site/brand";
import { CursorSwatches } from "@/components/site/cursor-color";
import {
  AnswerSheetCard,
  Check,
  CircleTo3DCard,
  DropPanelCard,
  Folder,
  VoicePill,
  PiBoardCard,
  Window,
} from "@/components/site/demo-cards";
import { cn } from "@/lib/utils";

/* The phone hero. The desk becomes things you can touch: Brains' cursor
 * draws a lasso around the wordmark, little desk items float around it,
 * and the app's cards sit in a deck you swipe through with your thumb. */
export function MobileHero() {
  const { t } = useLang();
  return (
    <div className="relative overflow-hidden px-4 pb-14 pt-8 md:hidden">
      {/* the wordmark, circled by Brains */}
      <div className="relative mx-auto mt-4 w-full max-w-[380px] pb-6 pt-14">
        <Floating className="left-0 top-0 -rotate-6" delay={0}>
          <div className="origin-top-left scale-[0.78]">
            <VoicePill />
          </div>
        </Floating>
        <Floating className="right-1 top-1 rotate-6" delay={0.6}>
          <div className="origin-top-right scale-[0.72]">
            <Folder label={t.hero.folderExams} />
          </div>
        </Floating>

        <div className="relative mx-auto w-fit">
          <div className="rounded-[24px] border border-black/[0.06] bg-white px-3 py-2.5 shadow-[0_24px_50px_-26px_var(--bb-cursor)]">
            <Wordmark fit="width" className="w-[min(70vw,300px)]" />
          </div>
          <Lasso />
        </div>

        <Floating className="-bottom-3 left-2 rotate-[-4deg]" delay={1.1}>
          <span className="rounded-lg border-2 border-[var(--bb-cursor)] bg-white px-2 py-0.5 font-mono text-[12px] font-bold text-[#111114] shadow-sticker">x = 24 m</span>
        </Floating>
        <Floating className="-bottom-4 right-3 rotate-[5deg]" delay={0.3}>
          <span className="flex items-center gap-1.5 rounded-full bg-[#111114] px-2.5 py-1 text-[11px] font-semibold text-white shadow-sticker">
            <Check /> {t.students.checked}
          </span>
        </Floating>
      </div>

      <div className="mt-8 text-center">
        <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white/90 px-3 py-1 text-[12px] font-semibold text-neutral-600 shadow-sm">
          <BrandCursor className="h-3.5 w-3.5" />
          {t.hero.kicker}
        </div>
        <p className="text-balance text-[30px] font-extrabold leading-[1.05] tracking-tight text-[#111114]">{t.hero.headline}</p>
        <p className="mx-auto mt-3 max-w-[340px] text-pretty text-[15px] leading-relaxed text-neutral-600">{t.hero.subhead}</p>
      </div>

      <div className="mt-7">
        <DownloadButtons
          mac={t.hero.downloadMac}
          macSub={t.hero.downloadMacSub}
          windows={t.hero.downloadWindows}
          windowsSub={t.hero.downloadWindowsSub}
        />
      </div>

      <Deck />
    </div>
  );
}

/* a desk item that bobs gently */
function Floating({ className, delay, children }: { className?: string; delay: number; children: React.ReactNode }) {
  return (
    <div className={cn("pointer-events-none absolute z-10", className)}>
      <div className="animate-bb-bob" style={{ animationDelay: `${delay}s` }}>
        {children}
      </div>
    </div>
  );
}

/* Brains' cursor drawing a lasso around the wordmark, on a loop */
const LASSO = "M 160 6 C 260 4, 318 30, 316 62 C 314 100, 240 118, 158 116 C 70 114, 6 96, 6 60 C 6 26, 66 6, 150 8";
function Lasso() {
  // drawn on a fixed 322×122 box, centred on the wordmark and scaled with
  // it, so the cursor's offset-path and the stroke line up exactly
  return (
    <div className="pointer-events-none absolute left-1/2 top-1/2 h-[122px] w-[322px] -translate-x-1/2 -translate-y-1/2 scale-[1.07]" aria-hidden>
      <svg viewBox="0 0 322 122" className="absolute inset-0 h-full w-full overflow-visible">
        <path
          d={LASSO}
          fill="none"
          pathLength={1}
          className="animate-bb-lasso"
          style={{ stroke: "var(--bb-cursor)", strokeWidth: 2.5, strokeLinecap: "round", strokeDasharray: 1 }}
        />
      </svg>
      <span className="bb-lasso-cursor absolute left-0 top-0" style={{ offsetPath: `path("${LASSO}")` }}>
        <BrandCursor className="h-5 w-5" />
      </span>
    </div>
  );
}

/* the swipeable deck of app cards */
function Deck() {
  const { t } = useLang();
  const cards = React.useMemo(
    () => [
      { key: "3d", label: t.explore.items[2].t, node: <CircleTo3DCard /> },
      { key: "board", label: t.explore.items[1].t, node: <PiBoardCard /> },
      { key: "sheet", label: t.explore.items[4].t, node: <AnswerSheetCard /> },
      {
        key: "drop",
        label: t.explore.items[3].t,
        node: (
          <div className="grid h-full place-items-center">
            <DropPanelCard width={260} />
          </div>
        ),
      },
      {
        key: "cursor",
        label: t.hero.cursorColor,
        node: (
          <Window title={t.hero.cursorSettings}>
            <div className="p-3">
              <CursorSwatches />
            </div>
          </Window>
        ),
      },
    ],
    [t]
  );

  const [order, setOrder] = React.useState(() => cards.map((_, i) => i));
  const [dx, setDx] = React.useState(0);
  const [fly, setFly] = React.useState<0 | 1 | -1>(0);
  const [touched, setTouched] = React.useState(false);
  const start = React.useRef<{ x: number; y: number; horizontal: boolean | null } | null>(null);

  const next = (dir: 1 | -1) => {
    setFly(dir);
    setTouched(true);
    window.setTimeout(() => {
      setOrder((o) => [...o.slice(1), o[0]]);
      setFly(0);
      setDx(0);
    }, 260);
  };

  const onDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest("button,a")) return;
    start.current = { x: e.clientX, y: e.clientY, horizontal: null };
  };
  const onMove = (e: React.PointerEvent) => {
    const s = start.current;
    if (!s) return;
    const mx = e.clientX - s.x;
    const my = e.clientY - s.y;
    if (s.horizontal === null && (Math.abs(mx) > 6 || Math.abs(my) > 6)) {
      s.horizontal = Math.abs(mx) > Math.abs(my);
      if (s.horizontal) (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    }
    if (s.horizontal) setDx(mx);
  };
  const onUp = () => {
    const s = start.current;
    start.current = null;
    if (!s?.horizontal) return;
    if (Math.abs(dx) > 80) next(dx > 0 ? 1 : -1);
    else setDx(0);
  };

  const top = order[0];

  return (
    <div className="mt-12">
      <div className="mb-4 flex items-center justify-between px-1">
        <span className="text-[13px] font-bold text-[#111114]">{cards[top].label}</span>
      </div>

      <div
        className="relative mx-auto h-[330px] w-full max-w-[340px] select-none touch-pan-y"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        {order
          .slice(0, 4)
          .reverse()
          .map((ci) => {
            const depth = order.indexOf(ci);
            const isTop = depth === 0;
            const x = isTop ? (fly ? fly * 480 : dx) : 0;
            const rot = isTop ? x / 18 : depth % 2 ? 3 : -3;
            return (
              <div
                key={cards[ci].key}
                className={cn(
                  "absolute inset-x-0 top-0 rounded-[22px] bg-white p-2 shadow-[0_24px_48px_-24px_rgba(17,17,20,0.45)] ring-1 ring-black/5",
                  isTop ? "cursor-grab active:cursor-grabbing" : "",
                  !(isTop && dx && !fly) && "transition-transform duration-300 ease-out"
                )}
                style={{
                  transform: `translate(${x}px, ${depth * 14}px) rotate(${rot}deg) scale(${1 - depth * 0.05})`,
                  zIndex: 10 - depth,
                  opacity: depth > 2 ? 0 : 1,
                }}
              >
                <div className="h-[290px] overflow-hidden rounded-2xl [&>*]:!w-full">{cards[ci].node}</div>
              </div>
            );
          })}
      </div>

      {/* dots */}
      <div className="mt-8 flex items-center justify-center gap-1.5">
        {cards.map((c, i) => (
          <span
            key={c.key}
            className={cn("h-1.5 rounded-full transition-all", i === top ? "w-6" : "w-1.5 bg-neutral-300")}
            style={i === top ? { background: "var(--bb-cursor)" } : undefined}
          />
        ))}
      </div>
      <span className={cn("mt-3 flex items-center justify-center gap-1.5 text-[12px] font-semibold text-neutral-500 transition-opacity", touched && "opacity-0")}>
          <span className="animate-bb-swipe inline-block">👆</span>
          {t.hero.swipeHint}
        </span>
    </div>
  );
}
