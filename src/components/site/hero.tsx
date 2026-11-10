"use client";

import * as React from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { useLang } from "@/components/site/language-context";
import { LanguageToggle } from "@/components/site/language-toggle";
import { MobileNav } from "@/components/site/mobile-nav";
import { MobileHero } from "@/components/site/hero-mobile";
import { MiniModel } from "@/components/site/sections";
import { BRAND_GRADIENT, BrandCursor, DownloadButtons, Wordmark } from "@/components/site/brand";
import { CursorSwatches } from "@/components/site/cursor-color";
import {
  AnswerSheetCard,
  AskCursor,
  CircleTo3DCard,
  Draggable,
  DragHint,
  DropPanelCard,
  Folder,
  VoicePill,
  PiBoardCard,
  Window,
} from "@/components/site/demo-cards";

/* The desk is laid out on a fixed 1200 × 820 canvas. The middle column
 * (x 330–870, y 40–560) is kept empty for the headline, so nothing can
 * cover it; the cards sit in the side columns and along the bottom.
 * Between 768 and 1199 px the whole canvas is scaled down to fit. */
const DESK_W = 1200;
const DESK_H = 820;

export function Hero() {
  const { t } = useLang();
  const [scale, setScale] = React.useState(1);

  React.useEffect(() => {
    const update = () => setScale(Math.min(1, (window.innerWidth - 32) / DESK_W));
    update();
    window.addEventListener("resize", update, { passive: true });
    return () => window.removeEventListener("resize", update);
  }, []);

  const downloads = (
    <DownloadButtons
      mac={t.hero.downloadMac}
      macSub={t.hero.downloadMacSub}
      windows={t.hero.downloadWindows}
      windowsSub={t.hero.downloadWindowsSub}
    />
  );

  return (
    <section id="top" className="relative overflow-hidden bg-dotgrid">
      <HeroNav />

      {/* soft brand glow behind the headline */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-24 h-[520px] w-[820px] -translate-x-1/2 rounded-full opacity-[0.18] blur-3xl"
        style={{ background: BRAND_GRADIENT }}
      />

      {/* ===== phones (< 768 px): circled wordmark + swipeable deck ===== */}
      <MobileHero />

      {/* ===== tablets and desktops: the draggable desk ===== */}
      <div className="relative mx-auto hidden md:block" style={{ width: DESK_W * scale, height: DESK_H * scale }}>
        <div
          className="absolute left-0 top-0"
          style={{ width: DESK_W, height: DESK_H, transform: `scale(${scale})`, transformOrigin: "top left" }}
          dir="ltr"
        >
          {/* headline column — always on top of the desk items */}
          <div className="absolute left-[330px] top-[56px] z-40 w-[540px]" dir="auto">
            <HeadlineBlock />
            <div className="mt-8">{downloads}</div>
            <p className="mt-6 text-center text-[13px] font-medium text-neutral-500">{t.hero.hint}</p>
          </div>

          {/* tells visitors the desk is theirs to mess with; hides after the first drag */}
          <DragHint />

          {/* left column */}
          <Draggable x={20} y={30} rotate={-3} z={12} hintDelay={0.2}>
            <CircleTo3DCard width={260} />
          </Draggable>
          <Draggable x={36} y={290} rotate={2} z={13} hintDelay={0.5}>
            <PiBoardCard width={288} />
          </Draggable>

          {/* right column */}
          <Draggable x={930} y={24} rotate={3} z={12} hintDelay={0.35}>
            <AnswerSheetCard width={244} />
          </Draggable>
          <Draggable x={912} y={300} rotate={-2.5} z={13} hintDelay={0.65}>
            <Window title="neuron · 3D" width={270}>
              <div className="relative h-[190px] bg-[radial-gradient(circle_at_50%_45%,#2A2D36_0%,#131418_75%)]">
                <MiniModel id="neuron" className="absolute inset-0" />
                <span className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white/85 backdrop-blur">
                  {t.hero.neuron}
                </span>
              </div>
            </Window>
          </Draggable>

          {/* bottom row */}
          <Draggable x={24} y={596} rotate={-2} z={14} hintDelay={0.8}>
            <Window title={t.hero.cursorSettings} width={236}>
              <div className="p-3">
                <div className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-neutral-400">{t.hero.cursorColor}</div>
                <CursorSwatches />
              </div>
            </Window>
          </Draggable>
          <Draggable x={268} y={548} rotate={-4} z={14}>
            <Folder label={t.hero.folderExams} />
          </Draggable>
          <Draggable x={330} y={650} rotate={-1} z={15} hintDelay={0.95}>
            <VoicePill />
          </Draggable>
          <Draggable x={600} y={610} rotate={0} z={16}>
            <AskCursor question={t.hero.askBubble} answer={t.hero.answerBubble} />
          </Draggable>
          <Draggable x={890} y={566} rotate={2} z={14} hintDelay={1.1}>
            <DropPanelCard width={280} />
          </Draggable>
          <Draggable x={1110} y={720} rotate={8} z={15}>
            <img src="/brains-logo.png" alt="" className="h-16 w-16 rounded-[14px] drop-shadow-lg" draggable={false} />
          </Draggable>
        </div>
      </div>

      {/* ===== the demo video, in normal flow so it never covers the desk ===== */}
      <div className="relative mx-auto max-w-[960px] px-4 pb-20 md:pb-28">
        <div className="overflow-hidden rounded-[22px] border border-black/10 bg-[#111114] p-1.5 shadow-[0_40px_80px_-24px_rgba(17,17,20,0.45)]">
          <div className="relative aspect-video w-full overflow-hidden rounded-[17px]">
            <video src="/hero-video.mp4" poster="/character-3.jpeg" playsInline controls preload="metadata" className="h-full w-full object-cover" />
          </div>
        </div>
        <p className="mt-4 text-center text-sm font-medium text-neutral-500">{t.hero.videoCaption}</p>
      </div>
    </section>
  );
}

function HeadlineBlock() {
  const { t } = useLang();
  return (
    <div className="text-center">
      <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white/90 px-3 py-1 text-[12px] font-semibold text-neutral-600 shadow-sm">
        <BrandCursor className="h-3.5 w-2.5" />
        {t.hero.kicker}
      </div>
      <h1 className="sr-only">Brains — {t.hero.headline}</h1>
      <div className="mx-auto w-fit rounded-[28px] border border-black/[0.06] bg-white p-3 shadow-[0_24px_60px_-28px_color-mix(in_srgb,var(--bb-cursor)_55%,transparent)]">
        <Wordmark fit="width" className="w-[min(72vw,420px)]" />
      </div>
      <p className="mx-auto mt-6 max-w-[520px] text-balance text-[26px] font-extrabold leading-[1.1] tracking-tight text-[#111114] sm:text-[34px]">
        {t.hero.headline}
      </p>
      <p className="mx-auto mt-4 max-w-[480px] text-pretty text-[15px] leading-relaxed text-neutral-600 sm:text-[17px]">{t.hero.subhead}</p>
    </div>
  );
}

function HeroNav() {
  const { t } = useLang();
  const [open, setOpen] = React.useState(false);
  const links = [
    { label: t.nav.features, href: "#features" },
    { label: t.nav.three, href: "#models" },
    { label: t.nav.tour, href: "#tour" },
    { label: t.nav.students, href: "#students" },
    { label: t.nav.pricing, href: "#pricing" },
    { label: t.nav.faq, href: "#faq" },
  ];
  return (
    <>
      <nav className="sticky top-0 z-50 w-full border-b border-black/5 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-[1240px] items-center justify-between gap-4 px-4 sm:px-6">
          <Link href="#top" aria-label="Brains" className="shrink-0">
            <Wordmark className="h-7 w-auto" />
          </Link>
          <div className="hidden items-center gap-7 text-[14px] font-medium text-neutral-700 lg:flex">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="transition-colors hover:text-black">
                {l.label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <LanguageToggle />
            <a
              href="#download"
              className="hidden rounded-lg bg-[#111114] px-3.5 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-black sm:inline-block"
            >
              {t.nav.getBB}
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={t.nav.menu}
              className="grid h-9 w-9 place-items-center rounded-lg border border-black/10 bg-white text-black transition-colors hover:bg-neutral-100 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </nav>
      <MobileNav open={open} onClose={() => setOpen(false)} links={links} />
    </>
  );
}
