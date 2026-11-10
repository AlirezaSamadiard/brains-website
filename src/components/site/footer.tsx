"use client";

import * as React from "react";
import { Bot, Box, Code2, FileText, GraduationCap, Mic, PenLine, Users } from "lucide-react";
import { useLang } from "@/components/site/language-context";
import { BrandCursor, Wordmark } from "@/components/site/brand";
import { site } from "@/lib/site-config";
import { cn } from "@/lib/utils";

/* Footer: a ticker of skills, a dock where every icon opens that skill
 * in the explorer above, the link columns, and a giant wordmark with
 * Brains' cursor following the visitor around. */
export function Footer() {
  const { t } = useLang();
  const cols = [
    {
      title: t.footer.product,
      links: [
        { label: t.footer.features, href: "#features" },
        { label: t.footer.pricing, href: "#pricing" },
        { label: t.footer.download, href: "#download" },
        { label: t.footer.faq, href: "#faq" },
      ],
    },
    {
      title: t.footer.company,
      links: [
        { label: t.footer.privacy, href: "#faq" },
        { label: t.footer.support, href: `mailto:${site.email}` },
        { label: t.footer.contact, href: `mailto:${site.email}` },
      ],
    },
    {
      title: t.footer.connect,
      links: [
        { label: t.footer.instagram, href: site.social.instagram },
        { label: t.footer.x, href: site.social.x },
        { label: t.footer.youtube, href: site.social.youtube },
      ],
    },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-neutral-200 bg-white">
      <Marquee />

      <div className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
        <Dock />
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-3 gap-x-6 gap-y-10 px-4 py-16 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:gap-12">
        <div className="col-span-3 md:col-span-1">
          <Wordmark className="h-10" />
          <p className="mt-4 max-w-xs text-[15px] text-neutral-600">{t.footer.tagline}</p>
          <p className="mt-6 max-w-xs text-[13px] text-neutral-500">{t.footer.privacyNote}</p>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <h4 className="text-[13px] font-bold uppercase tracking-[0.12em] text-neutral-400">{c.title}</h4>
            <ul className="mt-4 space-y-2.5">
              {c.links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="text-[14px] font-medium text-neutral-700 transition-colors hover:text-black sm:text-[15px]"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <BigWordmark />

      <div className="relative border-t border-neutral-200 bg-white py-6 text-center text-[13px] text-neutral-500">{t.footer.copyright}</div>
    </footer>
  );
}

/* an endless ticker of what Brains does */
function Marquee() {
  const { t } = useLang();
  const row = (
    <div className="flex shrink-0 items-center gap-8 pe-8">
      {t.footer.marquee.map((m) => (
        <span key={m} className="flex items-center gap-8 whitespace-nowrap text-[clamp(20px,3vw,32px)] font-extrabold tracking-tight text-white">
          {m}
          <BrandCursor className="h-5 w-5" />
        </span>
      ))}
    </div>
  );
  return (
    <div className="flex overflow-hidden bg-[#111114] py-5" dir="ltr" aria-hidden>
      <div className="flex animate-bb-marquee marquee-pause">
        {row}
        {row}
      </div>
    </div>
  );
}

/* a dock of skills that swells under the pointer; clicking one opens it
 * in the explorer */
const DOCK = [
  { icon: Mic, i: 0 },
  { icon: PenLine, i: 1 },
  { icon: Box, i: 2 },
  { icon: FileText, i: 3 },
  { icon: GraduationCap, i: 4 },
  { icon: Code2, i: 5 },
  { icon: Users, i: 6 },
  { icon: Bot, i: 7 },
];

function Dock() {
  const { t } = useLang();
  const [mouseX, setMouseX] = React.useState<number | null>(null);
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);

  const scaleFor = (k: number) => {
    const el = refs.current[k];
    if (mouseX === null || !el) return 1;
    const r = el.getBoundingClientRect();
    const d = Math.abs(mouseX - (r.left + r.width / 2));
    return 1 + Math.max(0, 1 - d / 160) * 0.55;
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <span className="text-[13px] font-semibold text-neutral-500">{t.footer.dockHint}</span>
      <div
        className="flex items-end gap-2 rounded-[26px] border border-black/10 bg-white/80 px-3 pb-3 pt-3 shadow-[0_24px_50px_-24px_rgba(17,17,20,0.35)] backdrop-blur sm:gap-3"
        onMouseMove={(e) => setMouseX(e.clientX)}
        onMouseLeave={() => setMouseX(null)}
        dir="ltr"
      >
        {DOCK.map(({ icon: Icon, i }, k) => {
          const s = scaleFor(k);
          const label = t.explore.items[i]?.t ?? "";
          return (
            <button
              key={i}
              ref={(el) => {
                refs.current[k] = el;
              }}
              type="button"
              aria-label={label}
              onClick={() => {
                window.dispatchEvent(new CustomEvent("bb-explore", { detail: i }));
                document.getElementById("capabilities")?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="group relative grid h-11 w-11 origin-bottom place-items-center rounded-[14px] bg-[#111114] text-white transition-transform duration-150 ease-out hover:bg-[var(--bb-cursor)] hover:text-[var(--bb-cursor-ink)] sm:h-12 sm:w-12"
              style={{ transform: `scale(${s})`, marginInline: `${(s - 1) * 10}px` }}
            >
              <Icon className="h-5 w-5" strokeWidth={2} />
              <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-[#111114] px-2 py-1 text-[11px] font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100">
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* the giant wordmark; Brains' cursor drifts after the visitor's pointer
 * here, the way it follows you around in the app */
function BigWordmark() {
  const { t, lang } = useLang();
  const box = React.useRef<HTMLDivElement>(null);
  const dot = React.useRef<HTMLDivElement>(null);
  const [inside, setInside] = React.useState(false);

  React.useEffect(() => {
    const el = box.current;
    const d = dot.current;
    if (!el || !d) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tx = e.clientX - r.left + 18;
      ty = e.clientY - r.top + 14;
    };
    const tick = () => {
      x += (tx - x) * 0.14;
      y += (ty - y) * 0.14;
      d.style.transform = `translate(${x}px, ${y}px)`;
      raf = requestAnimationFrame(tick);
    };
    el.addEventListener("pointermove", move);
    raf = requestAnimationFrame(tick);
    return () => {
      el.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={box}
      className="relative px-4 pb-6 pt-4 sm:px-6"
      onPointerEnter={() => setInside(true)}
      onPointerLeave={() => setInside(false)}
    >
      <p className="mx-auto mb-4 max-w-6xl text-[clamp(18px,2.4vw,28px)] font-extrabold tracking-tight text-neutral-300">{t.footer.bigTagline}</p>
      <Wordmark fit="width" className="mx-auto max-w-6xl" />
      <div
        ref={dot}
        aria-hidden
        className={cn("pointer-events-none absolute left-0 top-0 z-10 transition-opacity duration-300", inside ? "opacity-100" : "opacity-0")}
      >
        <BrandCursor className="h-7 w-7" />
        <span className="ms-6 mt-1 inline-block whitespace-nowrap rounded-full px-2.5 py-1 text-[12px] font-semibold text-[var(--bb-cursor-ink)] shadow-md" style={{ background: "var(--bb-cursor)" }}>
          {lang === "fa" ? "سلام، من برینزم" : "hi, i'm Brains"}
        </span>
      </div>
    </div>
  );
}
