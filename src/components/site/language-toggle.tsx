"use client";

import * as React from "react";
import { Globe, Check } from "lucide-react";
import { useLang } from "@/components/site/language-context";
import { cn } from "@/lib/utils";

/**
 * LanguageToggle — a small button that switches between English and Farsi.
 * Renders a globe icon + current language code; clicking cycles EN → FA → EN.
 */
export function LanguageToggle({ className }: { className?: string }) {
  const { lang, toggle } = useLang();
  const [open, setOpen] = React.useState(false);

  return (
    <div className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Toggle language"
        aria-expanded={open}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[13px] font-medium text-neutral-700 transition-colors hover:bg-black/5",
          open && "bg-black/5"
        )}
      >
        <Globe className="h-3.5 w-3.5" />
        <span className="tabular-nums">{lang.toUpperCase()}</span>
        <svg
          viewBox="0 0 12 12"
          className={cn("h-2.5 w-2.5 transition-transform", open && "rotate-180")}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <path d="M2 4 L6 8 L10 4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <>
          {/* click-away overlay */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setOpen(false)}
            aria-hidden
          />
          <div className="absolute right-0 z-50 mt-1 w-[150px] overflow-hidden rounded-lg border border-black/10 bg-white shadow-lg">
            <button
              type="button"
              onClick={() => {
                toggle();
                setOpen(false);
              }}
              className="flex w-full items-center justify-between px-3 py-2 text-sm hover:bg-neutral-100"
            >
              <span className="flex items-center gap-2">
                <span className="text-base leading-none">🇬🇧</span>
                <span>English</span>
              </span>
              {lang === "en" && <Check className="h-3.5 w-3.5 text-blue-600" />}
            </button>
            <button
              type="button"
              onClick={() => {
                toggle();
                setOpen(false);
              }}
              className="flex w-full items-center justify-between px-3 py-2 text-sm hover:bg-neutral-100"
            >
              <span className="flex items-center gap-2">
                <span className="text-base leading-none">🇮🇷</span>
                <span>فارسی</span>
              </span>
              {lang === "fa" && <Check className="h-3.5 w-3.5 text-blue-600" />}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
