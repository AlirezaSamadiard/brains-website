"use client";

import * as React from "react";
import { X } from "lucide-react";
import { useLang } from "@/components/site/language-context";
import { DownloadButtons, Wordmark } from "@/components/site/brand";

/* Full-screen menu for phones and tablets. */
export function MobileNav({
  open,
  onClose,
  links,
}: {
  open: boolean;
  onClose: () => void;
  links: { label: string; href: string }[];
}) {
  const { t } = useLang();

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex flex-col bg-white bg-dotgrid" role="dialog" aria-modal="true">
      <div className="flex h-14 items-center justify-between border-b border-black/5 px-4">
        <Wordmark className="h-7 w-auto" />
        <button
          type="button"
          onClick={onClose}
          aria-label={t.nav.close}
          className="grid h-9 w-9 place-items-center rounded-lg border border-black/10 bg-white text-black"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
      <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-4 py-6">
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            onClick={onClose}
            className="rounded-xl px-3 py-3 text-2xl font-extrabold tracking-tight text-[#111114] transition-colors hover:bg-neutral-100"
          >
            {l.label}
          </a>
        ))}
      </nav>
      <div className="border-t border-black/5 px-4 pb-8 pt-5">
        <DownloadButtons
          mac={t.hero.downloadMac}
          macSub={t.hero.downloadMacSub}
          windows={t.hero.downloadWindows}
          windowsSub={t.hero.downloadWindowsSub}
        />
      </div>
    </div>
  );
}
