"use client";

import { startTransition, useState, ViewTransition } from "react";
import Image from "next/image";
import { PROJECTS, type Discipline } from "@/lib/projects";

const FILTERS: { label: string; value: Discipline | null }[] = [
  { label: "All", value: null },
  { label: "UX/UI", value: "UX/UI" },
  { label: "Branding", value: "Branding" },
  { label: "Graphic", value: "Graphic design" },
];

export function WorksGrid() {
  const [filter, setFilter] = useState<Discipline | null>(null);
  const shown = PROJECTS.filter(
    (project) => !filter || project.disciplines.includes(filter),
  );

  return (
    <>
      <div
        role="group"
        aria-label="Filter works"
        className="mt-10 flex flex-wrap gap-2 border-t border-line py-6 text-small"
      >
        {FILTERS.map(({ label, value }) => (
          <button
            key={label}
            type="button"
            aria-pressed={filter === value}
            onClick={() => startTransition(() => setFilter(value))}
            className="h-10 cursor-pointer rounded-full border border-line px-4 transition-colors duration-(--duration-feedback) hover:border-quiet aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-ground lg:h-8.5"
          >
            {label}
          </button>
        ))}
      </div>

      <ul className="grid gap-x-4 gap-y-16 pt-10 pb-42 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((project, index) => (
          <ViewTransition key={project.id}>
            <li className="group">
              <div className="relative h-100 overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  preload={index === 0}
                  sizes="(min-width: 64rem) max(38vw, 40rem), 40rem"
                  className="object-cover transition-transform duration-(--duration-image) ease-settle group-hover:scale-107"
                />
              </div>
              <h2 className="mt-4 text-body text-quiet transition-colors duration-(--duration-feedback) group-hover:text-ink">
                {project.name}
              </h2>
            </li>
          </ViewTransition>
        ))}
      </ul>
    </>
  );
}
