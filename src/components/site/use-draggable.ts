"use client";

import * as React from "react";

/**
 * useDraggable — lets any absolutely-positioned element be dragged
 * with the mouse or touch. Returns props to spread on the element
 * and a position state we can persist per element.
 *
 * Keeps the element within the parent container's bounds so items
 * can't be dragged off the page on mobile.
 */
let topZ = 20;

export function useDraggable(initial: { x: number; y: number }) {
  const [pos, setPos] = React.useState(initial);
  const [dragging, setDragging] = React.useState(false);
  const startRef = React.useRef<{ mx: number; my: number; px: number; py: number } | null>(null);
  const parentRef = React.useRef<HTMLElement | null>(null);

  function onPointerDown(e: React.PointerEvent) {
    // ignore drags that start on a button / link inside the card
    const target = e.target as HTMLElement;
    if (target.closest("a,button,[data-no-drag]")) return;

    e.preventDefault();
    e.stopPropagation();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    setDragging(true);
    startRef.current = {
      mx: e.clientX,
      my: e.clientY,
      px: pos.x,
      py: pos.y,
    };
    // bump z-index to bring the dragged card to front
    (e.currentTarget as HTMLElement).style.zIndex = "45";
    // Find the nearest *positioned* ancestor (the one the absolute element
    // is positioned relative to). Using `parentElement` directly breaks
    // when the immediate parent is a wrapper like `hidden xl:block` —
    // such wrappers are `position: static` with `offsetHeight: 0`
    // (absolute children don't contribute to parent height), so any
    // clamp math against `parent.offsetHeight` collapses to 0 and the
    // item can't be dragged. Walking up to the first `relative`/`absolute`
    // ancestor gives us the real container with real dimensions.
    let node: HTMLElement | null = (e.currentTarget as HTMLElement).parentElement;
    while (node) {
      const p = getComputedStyle(node).position;
      if (p === "relative" || p === "absolute" || p === "fixed") break;
      node = node.parentElement;
    }
    parentRef.current = node;
  }

  function onPointerMove(e: React.PointerEvent) {
    if (!dragging || !startRef.current) return;
    // the desk may be CSS-scaled; convert screen pixels to desk pixels
    const box = parentRef.current;
    const k = box && box.offsetWidth ? box.getBoundingClientRect().width / box.offsetWidth : 1;
    const dx = (e.clientX - startRef.current.mx) / (k || 1);
    const dy = (e.clientY - startRef.current.my) / (k || 1);
    let nx = startRef.current.px + dx;
    let ny = startRef.current.py + dy;
    // clamp within parent (allow some bleed for fun)
    const parent = parentRef.current;
    if (parent) {
      const w = (e.currentTarget as HTMLElement).offsetWidth;
      const h = (e.currentTarget as HTMLElement).offsetHeight;
      const minX = -w * 0.4;
      const maxX = parent.offsetWidth - w * 0.6;
      const minY = -h * 0.1;
      const maxY = parent.offsetHeight - h * 0.2;
      nx = Math.max(minX, Math.min(maxX, nx));
      ny = Math.max(minY, Math.min(maxY, ny));
    }
    setPos({ x: nx, y: ny });
  }

  function onPointerUp(e: React.PointerEvent) {
    setDragging(false);
    startRef.current = null;
    const el = e.currentTarget as HTMLElement;
    try {
      el.releasePointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
    // keep the last-dragged item on top, but below the headline column
    // (z 40) and the sticky nav. React's currentTarget is gone after the
    // handler returns, so the element is captured first.
    topZ = Math.min(topZ + 1, 39);
    el.style.zIndex = String(topZ);
  }

  return {
    pos,
    setPos,
    dragging,
    handlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp,
      onPointerCancel: onPointerUp,
      style: {
        transform: `translate(${pos.x}px, ${pos.y}px)`,
        willChange: dragging ? "transform" : "auto",
      },
    },
  };
}
