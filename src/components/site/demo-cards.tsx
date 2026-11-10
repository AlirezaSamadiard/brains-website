"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { useDraggable } from "@/components/site/use-draggable";
import { useLang } from "@/components/site/language-context";
import { BRAND_GRADIENT, BrandCursor } from "@/components/site/brand";

/* Little pieces of the real Brains app (whiteboard, answer sheet, drop
 * panel, circle → 3D), used on the hero desk and in the sections. */

const DRAGGED = "bb-desk-dragged";

/* An absolutely positioned item the visitor can drag around the desk.
 * It gives a small wiggle when the page opens (hintDelay seconds in) and
 * shows a "drag me" grip on hover, so people know it moves. */
export function Draggable({
  x,
  y,
  rotate = 0,
  z = 10,
  hintDelay,
  className,
  children,
}: {
  x: number;
  y: number;
  rotate?: number;
  z?: number;
  hintDelay?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const { t } = useLang();
  const { pos, handlers, dragging } = useDraggable({ x, y });
  const start = React.useRef({ x, y });
  React.useEffect(() => {
    // tell the hint the visitor has found out
    if (!dragging && (Math.abs(pos.x - start.current.x) > 6 || Math.abs(pos.y - start.current.y) > 6)) {
      window.dispatchEvent(new Event(DRAGGED));
    }
  }, [dragging, pos.x, pos.y]);
  return (
    <div
      {...handlers}
      className={cn("group absolute select-none", dragging ? "cursor-grabbing" : "cursor-grab", className)}
      style={{ ...handlers.style, zIndex: z }}
    >
      <div
        className={hintDelay !== undefined ? "animate-bb-wiggle" : undefined}
        style={hintDelay !== undefined ? { animationDelay: `${hintDelay + 0.6}s` } : undefined}
      >
        <div
          style={{ transform: `rotate(${rotate}deg) scale(${dragging ? 1.04 : 1})` }}
          className={cn(
            "relative rounded-2xl transition-[transform,filter] duration-200",
            dragging ? "drop-shadow-[0_28px_40px_rgba(0,0,0,0.28)]" : "group-hover:-translate-y-0.5"
          )}
        >
          {/* grip that appears on hover */}
          <span
            aria-hidden
            className={cn(
              "pointer-events-none absolute -top-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full bg-[#111114] px-2 py-0.5 text-[10px] font-semibold text-white opacity-0 shadow-md transition-opacity duration-150",
              !dragging && "group-hover:opacity-100"
            )}
          >
            <Grip />
            {t.hero.dragMe}
          </span>
          {/* outline in the cursor color while hovering / dragging */}
          <span
            aria-hidden
            className={cn(
              "pointer-events-none absolute -inset-1.5 rounded-[20px] border-2 border-dashed border-[var(--bb-cursor)] opacity-0 transition-opacity",
              dragging ? "opacity-100" : "group-hover:opacity-60"
            )}
          />
          {children}
        </div>
      </div>
    </div>
  );
}

function Grip() {
  return (
    <svg viewBox="0 0 10 14" className="h-2.5 w-2" fill="currentColor" aria-hidden>
      {[2, 7, 12].map((cy) => (
        <React.Fragment key={cy}>
          <circle cx="2.5" cy={cy} r="1.3" />
          <circle cx="7.5" cy={cy} r="1.3" />
        </React.Fragment>
      ))}
    </svg>
  );
}

/* "everything on this desk moves" note with a hand-drawn arrow, sitting
 * between the right-hand cards. Fades out once something is dragged. */
export function DragHint() {
  const { t } = useLang();
  const [gone, setGone] = React.useState(false);
  React.useEffect(() => {
    const hide = () => setGone(true);
    window.addEventListener(DRAGGED, hide);
    return () => window.removeEventListener(DRAGGED, hide);
  }, []);
  return (
    <div
      aria-hidden={gone}
      className={cn(
        "pointer-events-none absolute left-[850px] top-[234px] z-30 flex items-center gap-2 transition-all duration-500",
        gone ? "translate-y-2 opacity-0" : "opacity-100"
      )}
    >
      <svg viewBox="0 0 60 40" className="h-9 w-12 -scale-x-100 animate-bb-bob" fill="none" aria-hidden>
        <path d="M4 34 C 18 30, 34 22, 46 8" style={{ stroke: "var(--bb-cursor)" }} strokeWidth="2.6" strokeLinecap="round" />
        <path d="M37 9 L 47 6 L 47 17" style={{ stroke: "var(--bb-cursor)" }} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="flex items-center gap-2 whitespace-nowrap rounded-full bg-[#111114] px-3.5 py-2 text-[13px] font-semibold text-white shadow-desktop">
        <span className="text-base" aria-hidden>✋</span>
        {t.hero.dragHint}
      </span>
    </div>
  );
}

/* A window with a light title bar. */
export function Window({
  title,
  width,
  className,
  children,
}: {
  title: string;
  width?: number;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div style={{ width }} className={cn("overflow-hidden rounded-2xl border border-black/10 bg-white shadow-desktop", className)}>
      <div className="flex h-8 items-center gap-2 border-b border-black/[0.06] bg-neutral-50 px-3" dir="ltr">
        <div className="flex gap-1.5">
          <span className="traffic-light tl-red" />
          <span className="traffic-light tl-yellow" />
          <span className="traffic-light tl-green" />
        </div>
        <div className="flex-1 truncate text-center font-mono-sm text-neutral-500">{title}</div>
        <div className="w-9" />
      </div>
      {children}
    </div>
  );
}

/* The 2D whiteboard card: given → formula → plot → boxed answer. */
export function WhiteboardCard({ width }: { width?: number }) {
  const { t } = useLang();
  return (
    <Window title={t.hero.whiteboard} width={width}>
      <div className="space-y-2.5 p-3.5" dir="ltr">
        <Row label={t.hero.whiteboardStep1}>
          <span className="whitespace-nowrap font-mono text-[11px] text-neutral-800">a = 3 m/s² · t = 4 s</span>
        </Row>
        <Row label={t.hero.whiteboardStep2}>
          <span className="font-serif text-[17px] italic text-[#111114]">
            x = ½ a t<sup className="text-[11px]">2</sup>
          </span>
        </Row>
        <svg viewBox="0 0 220 84" className="w-full rounded-lg bg-neutral-50">
          <path d="M14 72 H210 M14 72 V8" stroke="#C9CBD3" strokeWidth="1.2" />
          <path d="M14 72 Q 110 70 200 12" fill="none" style={{ stroke: "var(--bb-cursor)" }} strokeWidth="3" strokeLinecap="round" />
          <circle cx="200" cy="12" r="4" style={{ fill: "var(--bb-cursor)" }} />
          <text x="186" y="30" fontSize="9" fill="#6B7280">24 m</text>
          <text x="196" y="82" fontSize="8" fill="#9CA3AF">t</text>
        </svg>
        <Row label={t.hero.whiteboardStep3}>
          <span className="rounded-md border-2 border-[var(--bb-cursor)] px-2 py-0.5 font-mono text-[13px] font-bold text-[#111114]">x = 24 m</span>
        </Row>
      </div>
    </Window>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="shrink-0 whitespace-nowrap text-[10px] font-semibold uppercase tracking-wider text-neutral-400">{label}</span>
      {children}
    </div>
  );
}

/* Circle → 3D: a photo with a hand-drawn lasso and the "make this 3D" chip. */
export function CircleTo3DCard({ width, image = "/grandpa-character.jpeg" }: { width?: number; image?: string }) {
  const { t } = useLang();
  return (
    <Window title={t.hero.threeDFile} width={width}>
      <div className="relative aspect-[5/4] bg-neutral-100">
        { }
        <img src={image} alt="" className="h-full w-full object-cover" loading="lazy" draggable={false} />
        <svg viewBox="0 0 100 80" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full">
          <path
            d="M50 9 C 74 8, 86 26, 84 42 C 82 62, 64 73, 47 72 C 27 71, 14 58, 16 40 C 18 22, 32 10, 52 11"
            fill="none"
            strokeWidth="1.6"
            strokeDasharray="3 2.2"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            style={{ strokeWidth: 3, stroke: "var(--bb-cursor)" }}
          />
        </svg>
        <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-white/95 px-3 py-1 text-[12px] font-semibold text-[#111114] shadow-sticker">
          <Cube className="h-3.5 w-3.5" />
          {t.hero.threeD}
        </div>
      </div>
    </Window>
  );
}

export function Cube({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden>
      <path d="M12 2 3 7v10l9 5 9-5V7z" />
      <path d="M3 7l9 5 9-5M12 12v10" />
    </svg>
  );
}

/* The exam answer sheet. */
export function AnswerSheetCard({ width }: { width?: number }) {
  const { t } = useLang();
  const rows = [
    { n: 1, a: "x = 24 m" },
    { n: 2, a: "x = ±2" },
    { n: 3, a: "F = 12 N" },
    { n: 4, a: "λ = 0.5 m" },
  ];
  return (
    <div style={{ width }} className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-desktop">
      <div className="px-4 pb-2 pt-3.5">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">{t.hero.sheetSubject}</div>
        <div className="text-[17px] font-extrabold text-[#111114]">{t.hero.sheet}</div>
      </div>
      <div className="space-y-1.5 px-3 pb-3.5" dir="ltr">
        {rows.map((r) => (
          <div key={r.n} className="flex items-center gap-2.5 rounded-lg bg-neutral-50 px-2.5 py-1.5">
            <span className="grid h-5 w-5 place-items-center rounded-full bg-[#111114] text-[10px] font-bold text-white">{r.n}</span>
            <span className="flex-1 font-mono text-[12.5px] text-neutral-800">{r.a}</span>
            <Check />
          </div>
        ))}
      </div>
    </div>
  );
}

export function Check({ className }: { className?: string }) {
  return (
    <span className={cn("grid h-4 w-4 place-items-center rounded-full text-[var(--bb-cursor-ink)]", className)} style={{ background: BRAND_GRADIENT }}>
      <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2.5 6.2 5 8.5l4.5-5" />
      </svg>
    </span>
  );
}

/* The drop zone that opens under the notch. */
export function DropPanelCard({ width }: { width?: number }) {
  const { t } = useLang();
  return (
    <div style={{ width }} className="rounded-[22px] bg-[#111114] p-2.5 shadow-desktop">
      <div className="mx-auto mb-2 h-1.5 w-16 rounded-full bg-white/15" />
      <div className="rounded-2xl border-2 border-dashed border-white/25 px-4 py-4 text-center">
        <div className="mx-auto mb-2 flex w-fit gap-1.5" dir="ltr">
          {["PDF", "DOCX", "XLSX"].map((f, i) => (
            <span
              key={f}
              className="rounded-md px-1.5 py-0.5 text-[9px] font-bold text-white"
              style={{ background: ["#EF4444", "#3B82F6", "#16A34A"][i], transform: `rotate(${(i - 1) * 7}deg)` }}
            >
              {f}
            </span>
          ))}
        </div>
        <div className="text-[14px] font-bold text-white">{t.hero.drop}</div>
        <div className="text-[11px] text-white/55">{t.hero.dropSub}</div>
      </div>
    </div>
  );
}

/* "listening…" pill with a live waveform. */
export function VoicePill() {
  const { t } = useLang();
  return (
    <div className="flex items-center gap-3 rounded-full border border-black/10 bg-white py-2 pl-2 pr-4 shadow-desktop rtl:pl-4 rtl:pr-2">
      <span className="grid h-8 w-8 place-items-center rounded-full" style={{ background: BRAND_GRADIENT }}>
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-[var(--bb-cursor-ink)]" fill="currentColor" aria-hidden>
          <path d="M12 15a3 3 0 0 0 3-3V6a3 3 0 1 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-2.1A7 7 0 0 0 19 12z" />
        </svg>
      </span>
      <span className="flex h-5 items-center gap-[3px]" aria-hidden>
        {[8, 14, 20, 12, 18, 9, 15, 6].map((h, i) => (
          <span key={i} className="w-[3px] rounded-full bg-[#111114] animate-bb-wave" style={{ height: h, animationDelay: `${i * 0.11}s` }} />
        ))}
      </span>
      <span className="text-[13px] font-semibold text-[#111114]">{t.hero.voice}</span>
    </div>
  );
}

/* The cursor with Brains' speech bubble beside it. */
export function AskCursor({ question, answer }: { question: string; answer: string }) {
  return (
    <div className="relative w-[250px]">
      <div className="rounded-2xl rounded-bl-md border border-black/10 bg-white px-3.5 py-2 text-[13px] font-medium text-neutral-700 shadow-sticker rtl:rounded-bl-2xl rtl:rounded-br-md">
        {question}
      </div>
      <div className="ml-9 mt-2 rounded-2xl rounded-tl-md px-3.5 py-2 text-[13px] font-semibold text-[var(--bb-cursor-ink)] shadow-sticker rtl:ml-0 rtl:mr-9 rtl:rounded-tl-2xl rtl:rounded-tr-md" style={{ background: BRAND_GRADIENT }}>
        {answer}
      </div>
      <BrandCursor className="absolute -bottom-7 left-0 h-9 w-7 drop-shadow-md rtl:left-auto rtl:right-0" />
    </div>
  );
}

/* A folder icon with a label. */
export function Folder({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <svg width="62" height="50" viewBox="0 0 64 52" fill="none" className="drop-shadow-md">
        <path d="M3 8c0-2.2 1.8-4 4-4h14l4 6h32c2.2 0 4 1.8 4 4v32c0 2.2-1.8 4-4 4H7c-2.2 0-4-1.8-4-4V8z" style={{ fill: "color-mix(in srgb, var(--bb-cursor) 70%, white)" }} />
        <path d="M3 15h58v31c0 2.2-1.8 4-4 4H7c-2.2 0-4-1.8-4-4V15z" style={{ fill: "var(--bb-cursor)" }} />
      </svg>
      <span className="rounded-md bg-white/85 px-1.5 py-0.5 text-[11px] font-medium text-neutral-700">{label}</span>
    </div>
  );
}

/* The 2D card the way the app really uses it: a device (a Raspberry Pi 4)
 * with Brains drawing leader lines to each part and labelling it. The
 * lines draw themselves one after another, on a loop. */
const PI_LABELS = [
  { text: "40 GPIO pins", path: "M150 62 L150 30 L118 30", lx: 18, ly: 22, w: 98 },
  { text: "CPU", path: "M160 128 L96 168 L72 168", lx: 22, ly: 171, w: 48 },
  { text: "USB 3.0", path: "M324 109 L352 109 L352 78", lx: 321, ly: 70, w: 62 },
  { text: "Ethernet", path: "M324 168 L352 168 L352 197", lx: 320, ly: 210, w: 64 },
  { text: "2× micro-HDMI", path: "M177 216 L177 237 L214 237", lx: 216, ly: 241, w: 92 },
  { text: "USB-C power", path: "M122 216 L122 237 L86 237", lx: 6, ly: 241, w: 78 },
];

export function PiBoardCard({ width }: { width?: number }) {
  const { t } = useLang();
  return (
    <Window title={`${t.hero.whiteboard} · raspberry pi 4`} width={width}>
      <div className="bg-[#FBFBFC] p-2" dir="ltr">
        <svg viewBox="0 0 400 252" className="block h-auto w-full" role="img" aria-label="Raspberry Pi 4 with its parts labelled">
          {/* board */}
          <rect x="70" y="46" width="250" height="168" rx="12" fill="#1E7A4B" />
          <rect x="70" y="46" width="250" height="168" rx="12" fill="none" stroke="#165C38" strokeWidth="2" />
          {[[80, 56], [310, 56], [80, 204], [310, 204]].map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="5" fill="#FBFBFC" stroke="#C9A227" strokeWidth="2" />
          ))}
          {/* traces */}
          <path d="M110 150 H140 M110 158 H146 M200 150 V190 M210 150 V190 M240 100 H300 M240 108 H300" stroke="#2A9A60" strokeWidth="1.4" />
          {/* GPIO header: 2 rows of 20 */}
          <rect x="104" y="52" width="164" height="18" rx="2" fill="#141416" />
          {Array.from({ length: 20 }).map((_, i) => (
            <g key={i}>
              <rect x={108 + i * 8} y="55" width="4" height="4" fill="#D4AF37" />
              <rect x={108 + i * 8} y="63" width="4" height="4" fill="#D4AF37" />
            </g>
          ))}
          {/* CPU, RAM, controller */}
          <rect x="138" y="104" width="46" height="46" rx="4" fill="#B9BCC4" stroke="#8C9099" />
          <text x="161" y="131" textAnchor="middle" fontSize="7" fontFamily="monospace" fill="#3A3D44">BCM2711</text>
          <rect x="196" y="108" width="34" height="26" rx="2" fill="#17171A" />
          <rect x="112" y="150" width="20" height="20" rx="2" fill="#17171A" />
          {/* USB stacks + ethernet on the right */}
          <rect x="290" y="76" width="34" height="30" rx="2" fill="#C7CAD1" stroke="#8C9099" />
          <rect x="290" y="112" width="34" height="30" rx="2" fill="#C7CAD1" stroke="#8C9099" />
          <rect x="296" y="82" width="22" height="6" fill="#2B6BE0" />
          <rect x="296" y="118" width="22" height="6" fill="#2B6BE0" />
          <rect x="290" y="150" width="34" height="36" rx="2" fill="#C7CAD1" stroke="#8C9099" />
          <rect x="298" y="160" width="18" height="16" fill="#2D2F35" />
          {/* bottom edge: USB-C, 2× micro-HDMI, audio */}
          <rect x="114" y="206" width="16" height="10" rx="3" fill="#B9BCC4" stroke="#8C9099" />
          <rect x="160" y="206" width="14" height="10" rx="2" fill="#B9BCC4" stroke="#8C9099" />
          <rect x="180" y="206" width="14" height="10" rx="2" fill="#B9BCC4" stroke="#8C9099" />
          <circle cx="226" cy="212" r="6" fill="#17171A" />

          {/* Brains' labels */}
          {PI_LABELS.map((l, i) => (
            <g key={l.text}>
              <path
                d={l.path}
                fill="none"
                pathLength={1}
                className="bb-draw-line"
                style={{ stroke: "var(--bb-cursor)", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round", strokeDasharray: 1, animationDelay: `${i * 0.45}s` }}
              />
              <circle cx={Number(l.path.split(" ")[0].slice(1))} cy={Number(l.path.split(" ")[1])} r="3.4" className="bb-draw-pop" style={{ fill: "var(--bb-cursor)", animationDelay: `${i * 0.45}s` }} />
              <g className="bb-draw-pop" style={{ animationDelay: `${i * 0.45 + 0.3}s` }}>
                <rect x={l.lx} y={l.ly - 13} width={l.w} height="19" rx="9.5" style={{ fill: "var(--bb-cursor)" }} />
                <text x={l.lx + l.w / 2} y={l.ly + 0.5} textAnchor="middle" fontSize="10.5" fontWeight="700" style={{ fill: "var(--bb-cursor-ink)" }} fontFamily="ui-sans-serif, system-ui, sans-serif">
                  {l.text}
                </text>
              </g>
            </g>
          ))}
        </svg>
      </div>
    </Window>
  );
}
