"use client";

import { useRef, useState, type PointerEvent } from "react";
import { demoCover, type Project } from "@/data/projects";
import type { Dictionary, Locale } from "@/lib/i18n";
import { Arrow } from "./arrow";

const PREVIEW_WIDTH = 300;

type Props = { items: Project[]; locale: Locale; t: Dictionary; onOpen: (project: Project) => void };

export function Archive({ items, locale, t, onOpen }: Props) {
  const preview = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<Project | null>(null);
  const [visible, setVisible] = useState(false);

  // The preview trails the pointer through a CSS transition on transform.
  const follow = (event: PointerEvent) => {
    const element = preview.current;
    if (!element || event.pointerType !== "mouse") return;
    const flip = event.clientX + PREVIEW_WIDTH + 60 > window.innerWidth;
    const x = event.clientX + (flip ? -PREVIEW_WIDTH - 32 : 32);
    element.style.transform = `translate3d(${x}px, ${event.clientY - 118}px, 0)`;
  };

  return (
    <div className="mt-24 md:mt-36">
      <h3 className="flex items-baseline gap-3 text-3xl tracking-tight md:text-4xl">
        {t.archiveTitle}
        <span className="font-mono text-[0.8125rem] font-normal tracking-normal text-ink-muted">{items.length}</span>
      </h3>
      <ul className="mt-8 border-b border-line" onPointerMove={follow} onPointerLeave={() => setVisible(false)}>
        {items.map((project) => (
          <li key={project.id} className="row-line">
            <button
              type="button"
              onClick={() => onOpen(project)}
              onPointerEnter={(event) => {
                if (event.pointerType !== "mouse") return;
                setHovered(project);
                setVisible(true);
              }}
              aria-haspopup="dialog"
              className="group grid w-full grid-cols-[1fr_auto] items-baseline gap-x-4 py-5 text-left transition-colors duration-500 ease-luxe md:grid-cols-12 md:gap-x-6 md:px-4 md:py-6 md:hover:bg-container"
            >
              <span className="font-display text-2xl font-medium tracking-tight transition-transform duration-500 ease-luxe md:col-span-4 md:text-3xl motion-safe:md:group-hover:translate-x-2">
                {project.title}
              </span>
              <span className="col-start-1 text-ink-muted md:col-span-5 md:col-start-5">{project.subject?.[locale]}</span>
              <span className="col-start-2 row-start-1 flex items-center justify-end gap-4 font-mono text-[0.8125rem] md:col-span-3 md:col-start-10 md:justify-between">
                {t.categories[project.category]}
                <Arrow className="hidden size-5 transition-transform duration-500 ease-luxe md:block motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1" />
              </span>
            </button>
          </li>
        ))}
      </ul>

      <div
        ref={preview}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-30 hidden w-[300px] transition-transform duration-500 ease-luxe lg:[@media(hover:hover)]:block"
      >
        <div className={`aspect-[404/316] overflow-hidden rounded-[20px] bg-container transition duration-500 ease-luxe ${visible ? "" : "scale-90 opacity-0"}`}>
          {hovered && (
            // eslint-disable-next-line @next/next/no-img-element -- a decorative thumbnail, loaded only on hover
            <img src={hovered.image ?? demoCover(hovered)} alt="" className="size-full object-cover" />
          )}
        </div>
      </div>
    </div>
  );
}
