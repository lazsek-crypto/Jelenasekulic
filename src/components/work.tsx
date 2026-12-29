"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { categories, projects, type Category, type Project } from "@/data/projects";
import type { Dictionary, Locale } from "@/lib/i18n";
import { BehancePreview } from "./behance-preview";
import { ProjectSheet } from "./project-sheet";

const HASH = "#project-";

/**
 * Rows of three with one or two rows of two mixed in, so every row is full
 * for any number of projects. Returns a 12-column span per card.
 */
function spans(count: number) {
  const pairs = count === 1 ? 1 : (3 - (count % 3)) % 3;
  const triples = (count - pairs * 2) / 3;
  const rows = Array.from({ length: Math.max(0, triples) }, () => 3);
  if (pairs > 0) rows.unshift(2);
  if (pairs > 1) rows.splice(Math.ceil(rows.length / 2), 0, 2);
  return rows.flatMap((size) => Array.from({ length: size }, () => 12 / size));
}

const usedCategories = categories.filter((id) => projects.some((project) => project.category === id));

// Shown under the preview while it loads, or if the browser blocks it.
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
  const columns = spans(visible.length);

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

      <ul ref={grid} className="mt-8 grid gap-x-4 gap-y-9 md:grid-cols-2 lg:grid-cols-12 lg:gap-x-5 lg:gap-y-12">
        {projects.map((project) => {
          // Filtered-out cards stay mounted, so their previews do not load again.
          const position = visible.indexOf(project);
          const half = columns[position] === 6;
          return (
            <li
              key={project.id}
              data-card
              hidden={position < 0}
              className={half ? "lg:col-span-6" : "lg:col-span-4"}
              style={{ viewTransitionName: `card-${project.slug}` }}
            >
              <ProjectCard project={project} half={half} locale={locale} t={t} onOpen={() => show(project)} />
            </li>
          );
        })}
      </ul>

      <ProjectSheet project={selected} open={open} onClose={close} locale={locale} t={t} />
    </>
  );
}

type CardProps = { project: Project; half: boolean; locale: Locale; t: Dictionary; onOpen: () => void };

function ProjectCard({ project, half, locale, t, onOpen }: CardProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const image = imageFailed ? undefined : project.localImage;

  return (
    <article className="group relative">
      <div
        className={`relative flex aspect-[404/316] flex-col justify-between overflow-hidden rounded-[24px] p-6 md:p-7 ${tones[projects.indexOf(project) % tones.length]}`}
      >
        <span className="font-mono text-[0.8125rem]" aria-hidden="true">
          {t.categories[project.category]}
        </span>
        <span className="font-display text-5xl leading-none font-medium tracking-[-0.03em] text-balance md:text-4xl lg:text-5xl" aria-hidden="true">
          {project.title}
        </span>
        <div className="absolute inset-0 transition-transform duration-700 ease-emphasized motion-safe:group-hover:scale-[1.03]">
          {image ? (
            <Image
              src={image}
              alt=""
              fill
              onError={() => setImageFailed(true)}
              sizes={`(min-width: 1360px) ${half ? "650px" : "430px"}, (min-width: 1024px) ${half ? "48vw" : "32vw"}, (min-width: 768px) 48vw, 94vw`}
              className="object-cover"
            />
          ) : (
            <BehancePreview id={project.id} />
          )}
        </div>
      </div>
      <div className="mt-4 flex items-start justify-between gap-4 px-2">
        <div>
          <h3 className="text-2xl tracking-tight">
            {/* The button covers the whole card, so a tap never lands in the iframe. */}
            <button type="button" onClick={onOpen} aria-haspopup="dialog" className="text-left after:absolute after:inset-0 after:rounded-[24px]">
              {project.title}
            </button>
          </h3>
          {project.subject && <p className="mt-0.5 text-ink-muted">{project.subject[locale]}</p>}
          <p className="mt-2 font-mono text-[0.8125rem] text-ink-muted">{t.categories[project.category]}</p>
        </div>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="mt-1 size-6 shrink-0 transition-transform duration-500 ease-emphasized motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1" aria-hidden="true">
          <path d="M6 18L18 6M8 6h10v10" />
        </svg>
      </div>
    </article>
  );
}
