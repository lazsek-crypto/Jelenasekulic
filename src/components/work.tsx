"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { categories, projects, selectedCount, type Category, type Project } from "@/data/projects";
import type { Dictionary, Locale } from "@/lib/i18n";
import { BehancePreview } from "./behance-preview";
import { ProjectSheet } from "./project-sheet";

const HASH = "#project-";

type Filter = Category | "selected" | "all";

const filters: { id: Filter; items: Project[] }[] = [
  { id: "selected" as const, items: projects.slice(0, selectedCount) },
  { id: "all" as const, items: projects },
  ...categories.map((id) => ({ id, items: projects.filter((project) => project.category === id) })),
].filter(({ items }) => items.length > 0);

const archive = projects.slice(selectedCount);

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
  const [filter, setFilter] = useState<Filter>("selected");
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

  const changeFilter = (next: Filter) => {
    if (next === filter) return;
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setFilter(next);
      return;
    }
    document.startViewTransition(() => flushSync(() => setFilter(next)));
  };

  const visible = filters.find(({ id }) => id === filter)?.items ?? projects;

  return (
    <>
      <div
        role="group"
        aria-label={t.filterLabel}
        className="-mx-4 flex gap-2 overflow-x-auto px-4 py-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0"
      >
        {filters.map(({ id, items }) => (
          <button
            key={id}
            type="button"
            aria-pressed={filter === id}
            onClick={() => changeFilter(id)}
            className="group/chip min-h-11 shrink-0 rounded-full border border-line px-4 text-[0.9375rem] font-medium whitespace-nowrap transition-colors hover:bg-container-high aria-pressed:border-transparent aria-pressed:bg-ink aria-pressed:text-surface"
          >
            {t.categories[id]}
            {(id === "selected" || id === "all") && (
              <span className="ml-2 font-mono text-[0.8125rem] font-normal text-ink-muted group-aria-pressed/chip:text-surface">{items.length}</span>
            )}
          </button>
        ))}
      </div>

      <ul ref={grid} className="mt-10 grid gap-x-10 gap-y-12 md:grid-cols-2 md:gap-y-14">
        {/* Filtered-out cards stay mounted, so their previews do not load again. */}
        {projects.map((project) => (
          <li key={project.id} data-card hidden={!visible.includes(project)} style={{ viewTransitionName: `card-${project.slug}` }}>
            <ProjectCard project={project} locale={locale} t={t} onOpen={() => show(project)} />
          </li>
        ))}
      </ul>

      {filter === "selected" && archive.length > 0 && (
        <div className="mt-24 md:mt-32">
          <h3 className="flex items-baseline gap-3 text-2xl tracking-tight md:text-3xl">
            {t.archiveTitle}
            <span className="font-mono text-[0.8125rem] font-normal tracking-normal text-ink-muted">{archive.length}</span>
          </h3>
          <ul className="mt-6 border-b border-line">
            {archive.map((project) => (
              <li key={project.id} className="border-t border-line">
                <button
                  type="button"
                  onClick={() => show(project)}
                  aria-haspopup="dialog"
                  className="group grid w-full grid-cols-[1fr_auto] items-baseline gap-x-4 py-5 text-left transition-colors hover:text-accent md:grid-cols-[4fr_5fr_3fr]"
                >
                  <span className="font-display text-xl font-medium tracking-tight md:text-2xl">{project.title}</span>
                  <span className="col-start-1 text-ink-muted md:col-start-2">{project.subject?.[locale]}</span>
                  <span className="col-start-2 row-start-1 flex items-center justify-end gap-4 font-mono text-[0.8125rem] md:col-start-3 md:justify-between">
                    {t.categories[project.category]}
                    <Arrow className="hidden md:block" />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <ProjectSheet project={selected} open={open} onClose={close} locale={locale} t={t} />
    </>
  );
}

type CardProps = { project: Project; locale: Locale; t: Dictionary; onOpen: () => void };

function ProjectCard({ project, locale, t, onOpen }: CardProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const image = imageFailed ? undefined : project.localImage;

  return (
    <article className="group @container relative">
      {/* Behance covers are 404:316. The frame leaves out the last 74px, where Behance puts its caption bar. */}
      <div className="relative h-[calc(100cqw*316/404-74px)] overflow-hidden rounded-[24px] bg-container after:absolute after:inset-0 after:rounded-[24px] after:border after:border-black/5 dark:after:border-white/10">
        <div className="absolute inset-0 transition-transform duration-700 ease-emphasized motion-safe:group-hover:scale-[1.03]">
          {image ? (
            <Image
              src={image}
              alt=""
              fill
              onError={() => setImageFailed(true)}
              sizes="(min-width: 1152px) 536px, (min-width: 768px) 46vw, 94vw"
              className="object-cover"
            />
          ) : (
            <BehancePreview id={project.id} />
          )}
        </div>
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <div>
          <h3 className="text-xl tracking-tight md:text-2xl">
            {/* The button covers the whole card, so a tap never lands in the iframe. */}
            <button type="button" onClick={onOpen} aria-haspopup="dialog" className="text-left after:absolute after:inset-0 after:rounded-[24px]">
              {project.title}
            </button>
          </h3>
          {project.subject && <p className="mt-0.5 text-ink-muted">{project.subject[locale]}</p>}
        </div>
        <p className="flex shrink-0 items-center gap-2 font-mono text-[0.8125rem] text-ink-muted">
          <Arrow className="hidden opacity-0 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100 md:block" />
          {t.categories[project.category]}
        </p>
      </div>
    </article>
  );
}

function Arrow({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={`size-5 shrink-0 ${className}`} aria-hidden="true">
      <path d="M6 18L18 6M8 6h10v10" />
    </svg>
  );
}
