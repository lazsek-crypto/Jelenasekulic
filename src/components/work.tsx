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

const usedCategories = categories.filter((id) => projects.some((project) => project.category === id));

// Colours for projects that have no cover image yet.
const tones = [
  "bg-band text-on-band",
  "bg-container text-ink",
  "bg-container-high text-ink",
  "bg-accent-soft text-on-accent-soft",
  "bg-ink text-surface",
];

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
        {(["all", ...usedCategories] as const).map((id) => (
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

      <ul ref={grid} className="mt-8 grid gap-4 md:grid-cols-12 lg:gap-5">
        {visible.map((project, index) => {
          const span = layout[index % layout.length];
          return (
            <li key={project.slug} data-card className={span} style={{ viewTransitionName: `card-${project.slug}` }}>
              <ProjectCard project={project} span={span} locale={locale} t={t} onOpen={() => show(project)} />
            </li>
          );
        })}
      </ul>

      <ProjectSheet project={selected} open={open} onClose={close} locale={locale} t={t} />
    </>
  );
}

type CardProps = { project: Project; span: string; locale: Locale; t: Dictionary; onOpen: () => void };

function ProjectCard({ project, span, locale, t, onOpen }: CardProps) {
  const [coverFailed, setCoverFailed] = useState(false);

  // Without a cover, or if the cover cannot load, the name becomes the image.
  if (!project.cover || coverFailed) {
    return (
      <button
        type="button"
        onClick={onOpen}
        aria-haspopup="dialog"
        className={`group flex h-full min-h-60 w-full flex-col justify-between gap-10 rounded-[28px] p-6 text-left md:min-h-72 md:p-7 lg:min-h-80 ${tones[projects.indexOf(project) % tones.length]}`}
      >
        <span className="flex w-full items-start justify-between gap-4 font-mono text-[0.8125rem]">
          {t.categories[project.category]}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="size-7 shrink-0 transition-transform duration-500 ease-emphasized motion-safe:group-hover:rotate-90" aria-hidden="true">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </span>
        <span>
          <span className="block font-display text-5xl leading-none font-medium tracking-[-0.03em] text-balance md:text-4xl lg:text-5xl xl:text-6xl">{project.title}</span>
          {project.subject && <span className="mt-3 block text-lg">{project.subject[locale]}</span>}
        </span>
      </button>
    );
  }

  const full = span === layout[7];
  return (
    <button type="button" onClick={onOpen} aria-haspopup="dialog" className="group block w-full rounded-[28px] pb-6 text-left">
      <span
        className={`relative block aspect-[4/3] overflow-hidden rounded-[28px] bg-container md:aspect-auto ${
          span === third ? "md:h-72 lg:h-88" : "md:h-80 lg:h-[30rem]"
        }`}
      >
        <Image
          src={project.cover}
          alt=""
          fill
          onError={() => setCoverFailed(true)}
          sizes={`(min-width: 1360px) ${full ? "1312px" : span === wide ? "760px" : span === narrow ? "640px" : "470px"}, (min-width: 768px) ${full ? "96vw" : span === third ? "46vw" : "56vw"}, 94vw`}
          className="object-cover transition-transform duration-700 ease-emphasized motion-safe:group-hover:scale-105"
        />
      </span>
      <span className="mt-4 flex items-start justify-between gap-4 px-2">
        <span>
          <span className="block font-display text-2xl font-medium tracking-tight">{project.title}</span>
          {project.subject && <span className="mt-0.5 block text-ink-muted">{project.subject[locale]}</span>}
        </span>
        <span className="mt-1.5 shrink-0 font-mono text-[0.8125rem]">{t.categories[project.category]}</span>
      </span>
    </button>
  );
}
