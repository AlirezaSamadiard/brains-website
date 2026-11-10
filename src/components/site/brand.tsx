"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site-config";
import { WORDMARK_SVG } from "@/components/site/wordmark-svg";

/* Brand DNA: black ink on white, the brain-B wordmark, and the Brains
 * cursor — a tilted triangle in the visitor's cursor color (see
 * cursor-color.tsx). Every accent on the site reads var(--bb-cursor). */
export const BRAND_GRADIENT = "var(--bb-cursor)";

/* The "Brains" wordmark, inline so the i's dot follows the cursor color.
 * Always black on white, as the brand asks. */
export function Wordmark({ className, fit = "height" }: { className?: string; fit?: "height" | "width" }) {
  return (
    <span
      className={cn(
        "bb-wordmark select-none [&>svg]:block",
        fit === "height" ? "inline-block [&>svg]:h-full [&>svg]:w-auto" : "block [&>svg]:h-auto [&>svg]:w-full",
        className
      )}
      dangerouslySetInnerHTML={{ __html: WORDMARK_SVG }}
    />
  );
}

/* Brains' on-screen cursor: an equilateral triangle tilted -35°, glowing
 * in its own color, exactly like the app's pointer. */
export function BrandCursor({ className, glow = true }: { className?: string; glow?: boolean }) {
  return (
    <svg viewBox="-12 -12 24 24" className={cn("overflow-visible", className)} aria-hidden>
      <path
        d="M 0 -6.9 L -6 3.5 L 6 3.5 Z"
        transform="rotate(-35)"
        fill="var(--bb-cursor)"
        style={glow ? { filter: "drop-shadow(0 0 3px var(--bb-cursor))" } : undefined}
      />
    </svg>
  );
}

export function AppleLogo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
      <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.8q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25-.8 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
    </svg>
  );
}

export function WindowsLogo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-12.9-1.801" />
    </svg>
  );
}

/* The two download buttons, used in the hero, pricing and the final CTA. */
export function DownloadButtons({
  mac,
  macSub,
  windows,
  windowsSub,
  className,
  dark = false,
}: {
  mac: string;
  macSub: string;
  windows: string;
  windowsSub: string;
  className?: string;
  dark?: boolean;
}) {
  return (
    <div className={cn("flex flex-col items-stretch gap-3 sm:flex-row sm:items-start sm:justify-center sm:gap-4", className)}>
      <div className="flex flex-col items-center gap-1.5">
        <a
          href={site.downloads.mac}
          download
          className={cn(
            "inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-[15px] font-semibold transition-all hover:-translate-y-0.5 sm:w-auto",
            dark ? "bg-white text-[#111114] hover:bg-neutral-100" : "bg-[#111114] text-white shadow-[0_10px_24px_-10px_rgba(17,17,20,0.6)] hover:bg-black"
          )}
        >
          <AppleLogo className="h-4 w-4" />
          {mac}
        </a>
        <span className={cn("text-[12px]", dark ? "text-white/60" : "text-neutral-500")}>{macSub}</span>
      </div>
      <div className="flex flex-col items-center gap-1.5">
        <a
          href={site.downloads.windows}
          download
          className={cn(
            "inline-flex w-full items-center justify-center gap-2 rounded-xl border px-5 py-3 text-[15px] font-semibold transition-all hover:-translate-y-0.5 sm:w-auto",
            dark ? "border-white/25 bg-white/5 text-white hover:bg-white/10" : "border-neutral-300 bg-white text-[#111114] hover:border-neutral-400"
          )}
        >
          <WindowsLogo className="h-4 w-4" />
          {windows}
        </a>
        <span className={cn("text-[12px]", dark ? "text-white/60" : "text-neutral-500")}>{windowsSub}</span>
      </div>
    </div>
  );
}

/* Section heading used by every section below the hero. */
export function SectionHead({ kicker, title, body, className }: { kicker: string; title: string; body?: string; className?: string }) {
  return (
    <div className={cn("mx-auto max-w-2xl text-center", className)}>
      <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3 py-1 text-[12px] font-semibold uppercase tracking-[0.14em] text-neutral-600">
        <span className="h-2 w-2 rounded-full" style={{ background: BRAND_GRADIENT }} />
        {kicker}
      </div>
      <h2 className="text-balance text-3xl font-extrabold tracking-tight text-[#111114] sm:text-5xl">{title}</h2>
      {body && <p className="mt-4 text-pretty text-base leading-relaxed text-neutral-600 sm:text-lg">{body}</p>}
    </div>
  );
}
