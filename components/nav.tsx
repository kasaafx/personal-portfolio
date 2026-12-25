"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BackToTop } from "./back-to-top";
import { subscribeToScroll } from "@/lib/scroll";

const ITEMS = [
  { id: "home", label: "Home" },
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

const WORK = 1;

/** Home page sections in order, with the item each one belongs to. */
const SECTIONS = [
  { id: "home", item: 0 },
  { id: "work", item: WORK },
  { id: "about", item: 2 },
  { id: "more-works", item: WORK },
  { id: "contact", item: 3 },
];

/** The current section is the last one that has reached the middle of the screen. */
function getActiveIndex() {
  const page = document.documentElement;

  // The final section is too short to reach the middle on tall screens.
  if (window.scrollY > 0 && window.scrollY + window.innerHeight >= page.scrollHeight - 2) {
    return ITEMS.length - 1;
  }

  const current = SECTIONS.findLast(({ id }) => {
    // Next.js keeps the page in the document, hidden, after leaving it; then it has no boxes.
    const box = document.getElementById(id)?.getClientRects()[0];
    return box && box.top <= window.innerHeight / 2;
  });
  return current?.item ?? 0;
}

export function Nav() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const section = useSyncExternalStore(subscribeToScroll, getActiveIndex, () => 0);
  // Every other page shows work.
  const active = onHome ? section : WORK;

  function hrefFor(id: string) {
    if (onHome) return `#${id}`;
    return id === "work" ? "/works" : id === "home" ? "/" : `/#${id}`;
  }

  return (
    <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 z-20 flex w-[min(100%-2*var(--edge),26rem)] -translate-x-1/2">
      <nav
        aria-label="Main"
        className="glass min-w-0 grow rounded-full p-1.75 text-small"
        style={{ viewTransitionName: "site-nav" }}
      >
        <ul className="relative grid grid-cols-4">
          {/* Columns are equal, so the marker moves by its own width per item. */}
          <li
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-1/4 rounded-full bg-white/12 transition-transform duration-450 ease-settle"
            style={{ transform: `translateX(${active * 100}%)` }}
          />
          {ITEMS.map((item, index) => (
            <li key={item.id} className="relative">
              <Link
                href={hrefFor(item.id)}
                aria-current={index === active ? "location" : undefined}
                className="flex h-10 items-center justify-center rounded-full transition-colors duration-(--duration-feedback) hover:bg-white/8"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <BackToTop />
    </div>
  );
}
