"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { flushSync } from "react-dom";
import { categories, demoCover, projects, selectedCount, type Category, type Project } from "@/data/projects";
import type { Dictionary, Locale } from "@/lib/i18n";
import { runTransition } from "@/lib/transition";
import { Arrow } from "./arrow";
import { Archive } from "./archive";
import { ProjectSheet } from "./project-sheet";

const HASH = "#project-";

type Filter = Category | "selected" | "all";

const filters: { id: Filter; items: Project[] }[] = [
  { id: "selected" as const, items: projects.slice(0, selectedCount) },
  { id: "all" as const, items: projects },
  ...categories.map((id) => ({ id, items: projects.filter((project) => project.category === id) })),
].filter(({ items }) => items.length > 0);

const archive = projects.slice(selectedCount);
const hasDemoCovers = projects.some((project) => !project.image);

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
    runTransition("filter", () => flushSync(() => setFilter(next)));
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
      {hasDemoCovers && <p className="mt-4 text-[0.9375rem] text-ink-muted">{t.demoNote}</p>}

      <ul ref={grid} className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-12 lg:gap-x-10 lg:gap-y-20">
        {visible.map((project, index) => (
          <li
            key={project.id}
            data-card
            // Wide and narrow swap sides on every row.
            className={index % 4 === 0 || index % 4 === 3 ? "md:col-span-7" : "md:col-span-5"}
            style={{ "--card": `card-${project.slug}` } as CSSProperties}
          >
            <ProjectCard project={project} index={index} locale={locale} t={t} onOpen={() => show(project)} />
          </li>
        ))}
      </ul>

      {filter === "selected" && <Archive items={archive} locale={locale} t={t} onOpen={show} />}

      <ProjectSheet project={selected} open={open} onClose={close} locale={locale} t={t} />
    </>
  );
}

type CardProps = { project: Project; index: number; locale: Locale; t: Dictionary; onOpen: () => void };

function ProjectCard({ project, index, locale, t, onOpen }: CardProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const demo = demoCover(project);
  const src = imageFailed ? demo : (project.image ?? demo);

  return (
    <article className="group relative">
      <div className="relative aspect-[404/316] overflow-hidden rounded-[28px] bg-container after:absolute after:inset-0 after:rounded-[28px] after:border after:border-black/5 md:aspect-auto md:h-80 lg:h-[34rem] dark:after:border-white/10">
        <div className="absolute inset-0 transition-transform duration-700 ease-luxe motion-safe:group-hover:scale-[1.03]">
          <Image
            src={src}
            alt=""
            fill
            // The demo covers are SVG and need no resizing.
            unoptimized={src === demo}
            onError={() => setImageFailed(true)}
            sizes="(min-width: 1360px) 830px, (min-width: 768px) 64vw, 94vw"
            className="drift object-cover"
          />
        </div>
        <span
          aria-hidden="true"
          className="absolute right-5 bottom-5 z-10 hidden translate-y-3 items-center gap-2 rounded-full bg-surface px-5 py-3 text-[0.9375rem] font-medium text-ink opacity-0 transition duration-500 ease-luxe group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 md:flex"
        >
          {t.viewCase}
          <Arrow className="size-4 transition-transform duration-500 ease-luxe group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
      <div className="mt-5 grid grid-cols-[2.25rem_1fr_auto] items-baseline gap-x-2 font-mono text-[0.8125rem] text-ink-muted">
        <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
        <div className="font-sans text-base">
          <h3 className="text-2xl tracking-tight text-ink md:text-3xl">
            {/* The button covers the whole card. */}
            <button type="button" onClick={onOpen} aria-haspopup="dialog" className="text-left after:absolute after:inset-0 after:rounded-[28px]">
              {project.title}
            </button>
          </h3>
          {project.subject && <p className="mt-1">{project.subject[locale]}</p>}
        </div>
        <span>{t.categories[project.category]}</span>
      </div>
    </article>
  );
}
