"use client";

import { useState, type CSSProperties } from "react";

const LINES = [
  { text: "everythin", className: "" },
  { text: "is", className: "ml-[41.5%]" },
  { text: "entropy", className: "ml-[22%]" },
];

const FULL_NAME = LINES.map((line) => line.text).join("");

/** Drift grows along the name: the first letter holds still, the last strays furthest. */
function driftFor(position: number): CSSProperties {
  const amount = position / (FULL_NAME.length - 1);
  const x = (Math.sin(position * 2.3) * 0.32 * amount).toFixed(2);
  const y = (Math.cos(position * 1.7) * 0.42 * amount).toFixed(2);
  const turn = Math.round(Math.sin(position * 3.1) * 38 * amount);
  return { transform: `translate(${x}em, ${y}em) rotate(${turn}deg)` };
}

const DRIFTS = Array.from(FULL_NAME, (_, position) => driftFor(position));

export function Name() {
  const [drifting, setDrifting] = useState(false);

  return (
    <h1
      className="cursor-default select-none whitespace-nowrap text-name max-sm:text-[20vw]"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setDrifting(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") setDrifting(false);
      }}
      onPointerUp={(event) => {
        if (event.pointerType !== "mouse") setDrifting((value) => !value);
      }}
    >
      <span className="sr-only">{FULL_NAME}</span>
      {LINES.map((line, index) => {
        const start = LINES.slice(0, index).reduce(
          (total, previous) => total + previous.text.length,
          0,
        );
        return (
          <span
            key={line.text}
            aria-hidden="true"
            className={`block ${line.className}`}
          >
            {Array.from(line.text, (letter, offset) => (
              <span
                key={offset}
                className="inline-block transition-transform duration-900 ease-settle motion-reduce:transform-none!"
                style={drifting ? DRIFTS[start + offset] : undefined}
              >
                {letter}
              </span>
            ))}
          </span>
        );
      })}
    </h1>
  );
}
