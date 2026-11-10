"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/* The site's accent is the visitor's Brains cursor color — the same six
 * colors as Settings › Cursor in the app (BBCursorColor), blue by default. */
export const CURSOR_COLORS = [
  { id: "blue", hex: "#3380FF", ink: "#FFFFFF" },
  { id: "red", hex: "#FF3B4E", ink: "#FFFFFF" },
  { id: "green", hex: "#22C55E", ink: "#FFFFFF" },
  { id: "purple", hex: "#A855F7", ink: "#FFFFFF" },
  { id: "yellow", hex: "#F5B400", ink: "#1A1400" },
  { id: "black", hex: "#111114", ink: "#FFFFFF" },
] as const;

export type CursorColorId = (typeof CURSOR_COLORS)[number]["id"];

const KEY = "bb-cursor";
const Ctx = React.createContext<{ color: CursorColorId; setColor: (c: CursorColorId) => void }>({
  color: "blue",
  setColor: () => {},
});

function apply(id: CursorColorId) {
  const c = CURSOR_COLORS.find((x) => x.id === id) ?? CURSOR_COLORS[0];
  const s = document.documentElement.style;
  s.setProperty("--bb-cursor", c.hex);
  s.setProperty("--bb-cursor-ink", c.ink);
}

export function CursorColorProvider({ children }: { children: React.ReactNode }) {
  const [color, setState] = React.useState<CursorColorId>("blue");

  React.useEffect(() => {
    let saved: string | null = null;
    try {
      saved = window.localStorage.getItem(KEY);
    } catch {
      /* private mode */
    }
    const found = CURSOR_COLORS.find((c) => c.id === saved);
    if (found) {
      apply(found.id);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- read once from storage
      setState(found.id);
    }
  }, []);

  const setColor = React.useCallback((id: CursorColorId) => {
    setState(id);
    apply(id);
    try {
      window.localStorage.setItem(KEY, id);
    } catch {
      /* private mode */
    }
  }, []);

  return <Ctx.Provider value={{ color, setColor }}>{children}</Ctx.Provider>;
}

export const useCursorColor = () => React.useContext(Ctx);

/* Six swatches, like the app's Settings › Cursor. */
export function CursorColorPicker({ label, className }: { label: string; className?: string }) {
  const { color, setColor } = useCursorColor();
  return (
    <div className={cn("inline-flex items-center gap-3 rounded-full border border-black/10 bg-white/90 py-1.5 pl-4 pr-2 shadow-sm backdrop-blur rtl:pl-2 rtl:pr-4", className)}>
      <span className="text-[12px] font-semibold text-neutral-500">{label}</span>
      <div className="flex items-center gap-1" role="radiogroup" aria-label={label}>
        {CURSOR_COLORS.map((c) => (
          <button
            key={c.id}
            type="button"
            role="radio"
            aria-checked={color === c.id}
            aria-label={c.id}
            onClick={() => setColor(c.id)}
            className={cn(
              "grid h-7 w-7 place-items-center rounded-full transition-all hover:bg-neutral-100",
              color === c.id && "bg-neutral-100 ring-2 ring-[var(--bb-cursor)]"
            )}
          >
            <svg viewBox="-12 -12 24 24" className="h-3.5 w-3.5" aria-hidden>
              <path d="M 0 -6.9 L -6 3.5 L 6 3.5 Z" transform="rotate(-35)" fill={c.hex} />
            </svg>
          </button>
        ))}
      </div>
    </div>
  );
}

/* The app's Settings › Cursor tiles, in miniature, for the hero desk. */
export function CursorSwatches() {
  const { color, setColor } = useCursorColor();
  return (
    <div className="grid grid-cols-3 gap-1.5" role="radiogroup" aria-label="cursor color">
      {CURSOR_COLORS.map((c) => {
        const on = color === c.id;
        return (
          <button
            key={c.id}
            type="button"
            role="radio"
            aria-checked={on}
            aria-label={c.id}
            onClick={() => setColor(c.id)}
            className="relative grid h-11 place-items-center rounded-lg bg-[#1C1C21] transition-transform hover:scale-[1.04]"
            style={on ? { boxShadow: `0 0 0 2px ${c.id === "black" ? "#FFFFFF" : c.hex}` } : undefined}
          >
            <svg viewBox="-12 -12 24 24" className="h-4 w-4 overflow-visible" aria-hidden>
              <path
                d="M 0 -6.9 L -6 3.5 L 6 3.5 Z"
                transform="rotate(-35)"
                fill={c.hex}
                style={{ filter: `drop-shadow(0 0 3px ${c.id === "black" ? "rgba(255,255,255,0.9)" : c.hex})` }}
              />
            </svg>
            {on && <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-white" />}
          </button>
        );
      })}
    </div>
  );
}
