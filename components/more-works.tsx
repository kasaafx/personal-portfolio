"use client";

import { useSyncExternalStore } from "react";
import Image from "next/image";
import { CursorLink } from "./cursor-link";
import { MORE } from "@/lib/projects";
import { subscribeToScroll } from "@/lib/scroll";

const SECTION_ID = "more-works";

/** Scroll distance after which the next picture replaces the current one. */
const STEP = 320;

/** The projects whose pictures are shown; the list names all of them. */
const PICTURED = MORE.slice(0, 4);

function getTop() {
  return document.getElementById(SECTION_ID)?.getBoundingClientRect().top ?? 0;
}

function getPicture() {
  const step = Math.floor(-getTop() / STEP);
  return Math.min(Math.max(step, 0), PICTURED.length - 1);
}

function getRevealed() {
  return getTop() < window.innerHeight / 2;
}

/**
 * The list of names holds still while a picture rises over it and changes with
 * the scroll. After the last picture both leave together.
 */
export function MoreWorks() {
  const picture = useSyncExternalStore(subscribeToScroll, getPicture, () => 0);
  const revealed = useSyncExternalStore(subscribeToScroll, getRevealed, () => true);

  return (
    <section id={SECTION_ID} aria-labelledby="more-works-title">
      <h2 id="more-works-title" className="sr-only">
        More works
      </h2>

      <div
        className="relative"
        style={{ height: `calc(100svh + ${PICTURED.length * STEP}px)` }}
      >
        <div className="sticky top-0 grid h-svh grid-cols-4 content-start gap-x-gutter gap-y-10 px-edge pt-26 lg:grid-cols-12">
          <ul className="col-span-full text-small lg:col-span-3">
            {MORE.map((project) => (
              <li key={project.id}>
                {project.disciplines.join(", ")} — {project.location}
              </li>
            ))}
          </ul>
          <div className="col-span-full lg:col-span-9">
            <ul className="text-lead leading-none font-semibold">
              {MORE.map((project, index) => (
                <li
                  key={project.id}
                  className={`transition-opacity duration-900 ease-settle ${revealed ? "" : "opacity-10"}`}
                  style={{ transitionDelay: `${index * 70}ms` }}
                >
                  {project.name}
                </li>
              ))}
            </ul>
            <span
              aria-hidden="true"
              className="mt-10 inline-block rounded-full bg-ink px-6 py-2 text-small text-ground lg:mt-26"
            >
              View all works
            </span>
          </div>
        </div>

        <CursorLink
          href="/works"
          label="View all works"
          aria-label="View all works"
          className="absolute inset-0 z-10 px-edge pt-[100svh]"
        >
          <span className="sticky top-[20svh] ml-auto block h-[80svh] w-3/5 lg:mx-auto lg:w-1/3">
            {PICTURED.map((project, index) => (
              <span
                key={project.id}
                className={`absolute inset-x-0 top-0 ${index % 2 ? "aspect-15/16 max-h-[60svh]" : "aspect-video"} ${index === picture ? "" : "opacity-0"}`}
              >
                <Image
                  src={project.image}
                  alt=""
                  fill
                  sizes="(min-width: 64rem) 50vw, 90vw"
                  className="object-cover"
                />
              </span>
            ))}
          </span>
        </CursorLink>
      </div>
    </section>
  );
}
