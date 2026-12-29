"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { categories, projects, type Category, type Project } from "@/data/projects";
import type { Dictionary, Locale } from "@/lib/i18n";
import { ProjectSheet } from "./project-sheet";

const HASH = "#project-";

// Bento rhythm on a 12-column grid. It repeats if more projects are added.
const wide = "md:col-span-7";
const narrow = "md:col-span-5";
const third = "md:col-span-4";
const layout = [wide, narrow, third, third, third, narrow, wide, "md:col-span-12"];

/** Cards that start below the fold slide into place the first time they are seen. */
function useReveal(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const cards = [...(ref.current?.querySelectorAll<HTMLElement>("[data-card]") ?? [])].filter(
      (card) => card.getBoundingClientRect().top > window.innerHeight,
    );
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        (entry.target as HTMLElement).dataset.reveal = "in";
        observer.unobserve(entry.target);
      }
    });
    for (const card of cards) {
      card.dataset.reveal = "out";
      observer.observe(card);
    }
    return () => observer.disconnect();
  }, [ref]);
}

export function Work({ locale, t }: { locale: Locale; t: Dictionary }) {
  const grid = useRef<HTMLUListElement>(null);
  const [filter, setFilter] = useState<Category | "all">("all");
  const [selected, setSelected] = useState<Project | null>(null);
  const [open, setOpen] = useState(false);
  const pushed = useRef(false);
  useReveal(grid);

  // The open project lives in the URL, so it can be shared and Back closes it.
  useEffect(() => {
    const sync = () => {
      const slug = location.hash.startsWith(HASH) ? location.hash.slice(HASH.length) : null;
      const project = projects.find((item) => item.slug === slug);
      if (project) setSelected(project);
      else pushed.current = false;
      setOpen(Boolean(project));
    };
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  const show = (project: Project) => {
    history.pushState(null, "", `${HASH}${project.slug}`);
    pushed.current = true;
    setSelected(project);
    setOpen(true);
  };

  const close = useCallback(() => {
    setOpen(false);
    if (!location.hash.startsWith(HASH)) return;
    if (pushed.current) history.back();
    else history.replaceState(null, "", location.pathname);
    pushed.current = false;
  }, []);

  const changeFilter = (next: Category | "all") => {
    if (next === filter) return;
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setFilter(next);
      return;
    }
    document.startViewTransition(() => flushSync(() => setFilter(next)));
  };

  const visible = projects.filter((project) => filter === "all" || project.category === filter);

  return (
    <>
      <div role="group" aria-label={t.filterLabel} className="flex flex-wrap gap-2">
        {(["all", ...categories] as const).map((id) => (
          <button
            key={id}
            type="button"
            aria-pressed={filter === id}
            onClick={() => changeFilter(id)}
            className="min-h-11 rounded-full border border-line px-5 text-[0.9375rem] font-medium transition-colors hover:bg-container-high aria-pressed:border-transparent aria-pressed:bg-ink aria-pressed:text-surface"
          >
            {t.categories[id]}
          </button>
        ))}
      </div>

      <ul ref={grid} className="mt-8 grid gap-x-4 gap-y-10 md:grid-cols-12 lg:gap-x-5">
        {visible.map((project, index) => {
          const span = layout[index % layout.length];
          const cover = project.images[0];
          const full = span === layout[7];
          return (
            <li key={project.slug} data-card className={span} style={{ viewTransitionName: `card-${project.slug}` }}>
              <button type="button" onClick={() => show(project)} aria-haspopup="dialog" className="group block w-full rounded-[28px] text-left">
                <span
                  className={`relative block aspect-[4/3] overflow-hidden rounded-[28px] bg-container md:aspect-auto ${
                    span === third ? "md:h-72 lg:h-88" : "md:h-80 lg:h-[30rem]"
                  }`}
                >
                  <Image
                    src={cover.src}
                    alt={cover.alt[locale]}
                    fill
                    sizes={`(min-width: 1360px) ${full ? "1312px" : span === wide ? "760px" : span === narrow ? "640px" : "470px"}, (min-width: 768px) ${full ? "96vw" : span === third ? "46vw" : "56vw"}, 94vw`}
                    className="object-cover transition-transform duration-700 ease-emphasized motion-safe:group-hover:scale-105"
                  />
                  {project.sample && (
                    <span className="absolute top-4 left-4 rounded-full bg-surface px-3 py-1.5 font-mono text-xs text-ink">{t.sample}</span>
                  )}
                </span>
                <span className="mt-4 flex items-start justify-between gap-4 px-2">
                  <span>
                    <span className="block font-display text-2xl font-medium tracking-tight">{project.title}</span>
                    <span className="mt-0.5 block text-ink-muted">{project.subject[locale]}</span>
                  </span>
                  <span className="mt-1.5 shrink-0 text-right font-mono text-[0.8125rem] text-ink-muted">
                    <span className="block text-ink">{t.categories[project.category]}</span>
                    <span className="mt-1 block">{project.year}</span>
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <ProjectSheet project={selected} open={open} onClose={close} locale={locale} t={t} />
    </>
  );
}
