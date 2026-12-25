"use client";

import { useRef, useState, type ComponentProps, type PointerEvent } from "react";
import Link from "next/link";

/** A link over a large area, with its label taking the place of the mouse cursor. */
export function CursorLink({
  label,
  children,
  className = "",
  ...props
}: ComponentProps<typeof Link> & { label: string }) {
  const pill = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);

  function follow(event: PointerEvent, jump = false) {
    if (event.pointerType !== "mouse" || !pill.current) return;
    const { style } = pill.current;
    if (jump) style.transitionProperty = "none";
    style.translate = `${event.clientX}px ${event.clientY}px`;
    if (jump) {
      // Apply the position before transitions return, so the label starts at the mouse.
      void pill.current.offsetWidth;
      style.transitionProperty = "";
    }
    setVisible(true);
  }

  return (
    <Link
      {...props}
      className={`${className} ${visible ? "cursor-none" : ""}`}
      onPointerEnter={(event) => follow(event, true)}
      onPointerMove={(event) => follow(event)}
      onPointerLeave={() => setVisible(false)}
      onClick={() => setVisible(false)}
    >
      {children}
      <span
        ref={pill}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-30 transition-[translate] duration-450 ease-settle"
      >
        <span
          className={`block -translate-1/2 glass rounded-full px-6 py-2 text-small whitespace-nowrap transition-[scale,opacity] duration-450 ease-settle ${visible ? "" : "scale-50 opacity-0"}`}
        >
          {label}
        </span>
      </span>
    </Link>
  );
}
