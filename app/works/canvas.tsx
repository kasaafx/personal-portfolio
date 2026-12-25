"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import Image from "next/image";
import { ARTWORKS, MAX, SHEET } from "./artworks";

/** Share of the remaining distance covered per 60 Hz frame. */
const FOLLOW = 0.1;
/** How far a released drag keeps going, in milliseconds of its last speed. */
const GLIDE = 220;
const KEY_STEP = 160;

const KEYS: Record<string, [number, number]> = {
  ArrowLeft: [KEY_STEP, 0],
  ArrowRight: [-KEY_STEP, 0],
  ArrowUp: [0, KEY_STEP],
  ArrowDown: [0, -KEY_STEP],
};

/** Moves a position by whole sheets so that it lies between -margin and size - margin. */
const wrap = (value: number, size: number, margin: number) =>
  ((((value + margin) % size) + size) % size) - margin;

function atPageEnd() {
  const page = document.documentElement;
  return window.scrollY + window.innerHeight >= page.scrollHeight - 2;
}

/**
 * An endless sheet of pictures at the end of the page, moved by dragging,
 * scrolling or the arrow keys. Scrolling carries on from the page into the
 * sheet, and back into the page once the sheet is where it started.
 *
 * Each picture exists once and wraps to the other side when it leaves, so the
 * sheet must always be larger than the screen by at least one picture.
 */
export function Canvas() {
  const canvas = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = canvas.current;
    if (!root) return;
    const items = Array.from(root.children) as HTMLElement[];
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");

    const at = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    let scale = 1;
    let frame = 0;
    let before = 0;
    let drag: { id: number; x: number; y: number; time: number; vx: number; vy: number } | null =
      null;

    function draw() {
      items.forEach((item, index) => {
        const { x, y } = ARTWORKS[index];
        const left = wrap(x * scale + at.x, SHEET.width * scale, MAX.width * scale);
        const top = wrap(y * scale + at.y, SHEET.height * scale, MAX.height * scale);
        item.style.transform = `translate3d(${left}px, ${top}px, 0)`;
      });
    }

    function tick(now: number) {
      const frames = Math.min((now - before) / (1000 / 60), 4);
      before = now;
      const share = still.matches ? 1 : 1 - (1 - FOLLOW) ** frames;
      at.x += (target.x - at.x) * share;
      at.y += (target.y - at.y) * share;
      const settled = Math.hypot(target.x - at.x, target.y - at.y) < 0.1;
      if (settled) Object.assign(at, target);
      draw();
      frame = settled ? 0 : requestAnimationFrame(tick);
    }

    function move(x: number, y: number) {
      target.x += x;
      target.y += y;
      if (!frame) {
        before = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }

    /** The part of a vertical movement that belongs to the sheet; the rest is the page's. */
    function sheetShare(y: number) {
      if (y < 0) return atPageEnd() ? y : 0;
      return Math.min(y, Math.max(-target.y, 0));
    }

    function resize() {
      const { clientWidth, clientHeight } = root!;
      root!.style.removeProperty("--scale");
      scale = Math.max(
        Number(getComputedStyle(root!).getPropertyValue("--scale")),
        clientWidth / (SHEET.width - MAX.width),
        clientHeight / (SHEET.height - MAX.height),
      );
      root!.style.setProperty("--scale", String(scale));
      draw();
    }

    // Fingers scroll the page as usual until its end, and move the sheet from there.
    function onScroll() {
      root!.style.touchAction = atPageEnd() ? "none" : "pan-y";
    }

    function moveByDrag(event: PointerEvent, x: number, y: number, smooth: boolean) {
      if (event.pointerType === "mouse") {
        move(x, y);
        return;
      }
      const share = sheetShare(y);
      move(x, share);
      if (share !== y) {
        window.scrollBy({ top: share - y, behavior: smooth ? "smooth" : "instant" });
      }
    }

    function onPointerDown(event: PointerEvent) {
      if (drag || event.button !== 0) return;
      root!.setPointerCapture(event.pointerId);
      drag = {
        id: event.pointerId,
        x: event.clientX,
        y: event.clientY,
        time: event.timeStamp,
        vx: 0,
        vy: 0,
      };
    }

    function onPointerMove(event: PointerEvent) {
      if (drag?.id !== event.pointerId) return;
      const x = event.clientX - drag.x;
      const y = event.clientY - drag.y;
      const time = Math.max(event.timeStamp - drag.time, 1);
      drag = {
        id: drag.id,
        x: event.clientX,
        y: event.clientY,
        time: event.timeStamp,
        vx: x / time,
        vy: y / time,
      };
      moveByDrag(event, x, y, false);
    }

    function onPointerUp(event: PointerEvent) {
      if (drag?.id !== event.pointerId) return;
      const resting = event.timeStamp - drag.time > 80;
      if (!resting && !still.matches) {
        moveByDrag(event, drag.vx * GLIDE, drag.vy * GLIDE, true);
      }
      drag = null;
    }

    // The browser took over the gesture to scroll the page.
    function onPointerCancel() {
      drag = null;
    }

    function onWheel(event: WheelEvent) {
      // Ctrl and wheel is the browser's own zoom.
      if (event.ctrlKey) return;
      const unit = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : 1;
      const sideways = Math.abs(event.deltaX) > Math.abs(event.deltaY);
      const x = sideways ? -event.deltaX * unit : 0;
      const y = sideways ? 0 : sheetShare(-event.deltaY * unit);
      if (!x && !y) return;
      if (event.cancelable) event.preventDefault();
      move(x, y);
    }

    function onKeyDown(event: KeyboardEvent) {
      const step = KEYS[event.key];
      if (!step) return;
      const y = sheetShare(step[1]);
      if (!step[0] && !y) return;
      event.preventDefault();
      move(step[0], y);
    }

    const observer = new ResizeObserver(resize);
    observer.observe(root);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    root.addEventListener("pointerdown", onPointerDown);
    root.addEventListener("pointermove", onPointerMove);
    root.addEventListener("pointerup", onPointerUp);
    root.addEventListener("pointercancel", onPointerCancel);
    root.addEventListener("wheel", onWheel, { passive: false });
    root.addEventListener("keydown", onKeyDown);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      root.removeEventListener("pointerdown", onPointerDown);
      root.removeEventListener("pointermove", onPointerMove);
      root.removeEventListener("pointerup", onPointerUp);
      root.removeEventListener("pointercancel", onPointerCancel);
      root.removeEventListener("wheel", onWheel);
      root.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <div
      ref={canvas}
      role="group"
      tabIndex={0}
      aria-label="Artworks. Drag, scroll or use the arrow keys to look around."
      className="reveal relative h-svh cursor-grab touch-pan-y overflow-clip outline-none select-none [--scale:0.6] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink active:cursor-grabbing sm:[--scale:1]"
    >
      {ARTWORKS.map((artwork, index) => (
        <div
          key={index}
          className="absolute top-0 left-0 h-[calc(var(--height)*var(--scale)*1px)] w-[calc(var(--width)*var(--scale)*1px)] will-change-transform"
          style={
            {
              "--width": artwork.width,
              "--height": artwork.height,
              transform: `translate3d(calc(${artwork.x}px * var(--scale)), calc(${artwork.y}px * var(--scale)), 0)`,
            } as CSSProperties
          }
        >
          <Image
            src={artwork.image}
            alt={artwork.alt}
            fill
            draggable={false}
            sizes="(min-width: 40rem) 480px, 320px"
            className="object-cover"
          />
        </div>
      ))}
    </div>
  );
}
