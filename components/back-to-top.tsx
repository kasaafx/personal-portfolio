"use client";

import { useSyncExternalStore } from "react";
import { subscribeToScroll } from "@/lib/scroll";

const getScrolled = () => window.scrollY > window.innerHeight;

function scrollToTop() {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: still ? "instant" : "smooth" });
}

/**
 * Sits beside the navigation bar once the first screen is out of view. Phones
 * have no room beside the bar, so there the bar narrows to let it in.
 */
export function BackToTop() {
  const scrolled = useSyncExternalStore(subscribeToScroll, getScrolled, () => false);

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={scrollToTop}
      className={`glass flex h-13.5 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full transition-all duration-450 ease-settle sm:absolute sm:left-full sm:ml-2 sm:w-13.5 ${scrolled ? "ml-2 w-13.5" : "invisible w-0 scale-50 opacity-0"}`}
      style={{ viewTransitionName: "back-to-top" }}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="size-4 shrink-0"
      >
        <path d="M8 14V2.5M3 7.5l5-5 5 5" />
      </svg>
    </button>
  );
}
