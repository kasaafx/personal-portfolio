"use client";

import { useSyncExternalStore } from "react";

const ITEMS = [
  { id: "home", label: "Home" },
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "sound", label: "Sound" },
  { id: "contact", label: "Contact" },
];

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  window.addEventListener("resize", onChange);
  return () => {
    window.removeEventListener("scroll", onChange);
    window.removeEventListener("resize", onChange);
  };
}

/** The current section is the last one that has reached the middle of the screen. */
function getActiveIndex() {
  const page = document.documentElement;
  const last = ITEMS.length - 1;

  // The final section is too short to reach the middle on tall screens.
  if (window.scrollY > 0 && window.scrollY + window.innerHeight >= page.scrollHeight - 2) {
    return last;
  }

  for (let index = last; index > 0; index--) {
    const section = document.getElementById(ITEMS[index].id);
    if (section && section.getBoundingClientRect().top <= window.innerHeight / 2) {
      return index;
    }
  }
  return 0;
}

export function Nav() {
  const active = useSyncExternalStore(subscribe, getActiveIndex, () => 0);

  return (
    <nav
      aria-label="Main"
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 z-20 w-[min(100%-2*var(--edge),24.5rem)] -translate-x-1/2 rounded-full bg-bar p-1 text-small"
    >
      <ul className="relative grid grid-cols-5">
        {/* Columns are equal, so the marker moves by its own width per item. */}
        <li
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-1/5 rounded-full bg-ink transition-transform duration-450 ease-settle"
          style={{ transform: `translateX(${active * 100}%)` }}
        />
        {ITEMS.map((item, index) => (
          <li key={item.id} className="relative">
            <a
              href={`#${item.id}`}
              aria-current={index === active ? "location" : undefined}
              className="flex h-10 items-center justify-center rounded-full transition-colors duration-450 ease-settle hover:text-quiet aria-[current]:text-ground lg:h-8.5"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
