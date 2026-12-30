"use client";

import { startTransition, useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { categories, projects, type Category, type Project } from "@/data/projects";
import type { Dictionary, Locale } from "@/lib/i18n";
import type { V2Copy } from "./copy";
import { widthFor } from "./lettering";
import { Photo } from "./photo";
import { Plate } from "./plates";
import { ProjectView } from "./project-view";
import { toneOf } from "./tones";

type Filter = Category | "all";
export type ShelfText = Pick<Dictionary, "categories" | "filterLabel" | "close" | "viewBehance" | "newTab" | "role" | "year" | "category"> & V2Copy;

const filters = [
  { id: "all" as Filter, items: projects },
  ...categories.map((id) => ({ id: id as Filter, items: projects.filter((project) => project.category === id) })),
].filter(({ items }) => items.length > 0);

const toneStyle = (slug: string) => {
  const [paper, ink] = toneOf(slug);
  return { "--paper": paper, "--ink": ink } as CSSProperties;
};

export function Shelf({ locale, t }: { locale: Locale; t: ShelfText }) {
  const shelf = useRef<HTMLUListElement>(null);
  const [filter, setFilter] = useState<Filter>("all");
  const [openSlug, setOpenSlug] = useState(projects[0].slug);
  const [viewing, setViewing] = useState<Project | null>(null);
  const [origin, setOrigin] = useState<DOMRect | null>(null);
  // The opening animation belongs to the first arrival, not to later changes.
  const [fresh, setFresh] = useState(true);
  // Only the open plate is drawn at first. The other fifteen follow once the page has settled.
  const [allDrawn, setAllDrawn] = useState(false);
  const pushed = useRef(false);
  const hover = useRef<ReturnType<typeof setTimeout>>(undefined);
  const drag = useRef<{ x: number; moved: boolean } | null>(null);

  const visible = filters.find(({ id }) => id === filter)?.items ?? projects;
  const openIndex = Math.max(0, visible.findIndex(({ slug }) => slug === openSlug));
  const current = visible[openIndex];

  // The contact section further down takes the colours of the open project.
  useEffect(() => {
    const [paper, ink] = toneOf(current.slug);
    document.documentElement.style.setProperty("--open-paper", paper);
    document.documentElement.style.setProperty("--open-ink", ink);
  }, [current.slug]);

  // The project being viewed lives in the URL, so it can be shared and Back closes it.
  useEffect(() => {
    const sync = () => {
      const project = projects.find(({ slug }) => slug === location.hash.slice(1)) ?? null;
      if (project) setOpenSlug(project.slug);
      else pushed.current = false;
      setViewing(project);
    };
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => startTransition(() => setAllDrawn(true)), 1500);
    return () => {
      clearTimeout(timer);
      clearTimeout(hover.current);
    };
  }, []);

  const isRows = () => getComputedStyle(shelf.current!).getPropertyValue("--rows").trim() === "1";

  /** `follow` keeps the tapped spine on screen when the shelf is stacked in rows. */
  const pull = (slug: string, follow = false) => {
    clearTimeout(hover.current);
    setFresh(false);
    setOpenSlug(slug);
    const list = shelf.current;
    if (!follow || !list || !isRows()) return;
    const spine = list.querySelector<HTMLElement>(".spine")!.offsetHeight;
    const top = list.getBoundingClientRect().top + visible.findIndex((item) => item.slug === slug) * spine;
    if (top < 12) window.scrollBy({ top: top - 12, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  const view = (project: Project) => {
    setOrigin(shelf.current?.querySelector(`[data-slug="${project.slug}"]`)?.getBoundingClientRect() ?? null);
    history.pushState(null, "", `#${project.slug}`);
    pushed.current = true;
    setViewing(project);
  };

  const next = (project: Project) => {
    history.replaceState(null, "", `#${project.slug}`);
    setOpenSlug(project.slug);
    setOrigin(null);
    setViewing(project);
  };

  const close = useCallback(() => {
    setViewing(null);
    if (!location.hash) return;
    if (pushed.current) history.back();
    else history.replaceState(null, "", location.pathname);
    pushed.current = false;
  }, []);

  const onKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (!step || !(event.target as HTMLElement).matches(".spine")) return;
    event.preventDefault();
    const project = visible[(openIndex + step + visible.length) % visible.length];
    pull(project.slug, true);
    shelf.current?.querySelector<HTMLElement>(`[data-slug="${project.slug}"] .spine`)?.focus({ preventScroll: isRows() });
  };

  // A finger drawn sideways across the standing spines runs through them.
  const onPointerDown = (event: PointerEvent) => {
    drag.current = event.pointerType === "mouse" || isRows() ? null : { x: event.clientX, moved: false };
  };
  const onPointerMove = (event: PointerEvent) => {
    if (!drag.current) return;
    if (!drag.current.moved && Math.abs(event.clientX - drag.current.x) < 10) return;
    drag.current.moved = true;
    const box = shelf.current!.getBoundingClientRect();
    const index = Math.floor(((event.clientX - box.left) / box.width) * visible.length);
    pull(visible[Math.min(visible.length - 1, Math.max(0, index))].slug);
  };

  return (
    <>
      <div className="filters" role="group" aria-label={t.filterLabel}>
        {filters.map(({ id, items }) => (
          <button key={id} type="button" aria-pressed={filter === id} onClick={() => {
              setFresh(false);
              setFilter(id);
            }}>
            {t.categories[id]}
            <sup>{items.length}</sup>
          </button>
        ))}
      </div>

      <ul
        ref={shelf}
        className="shelf"
        data-fresh={fresh || undefined}
        aria-label={t.shelf}
        style={{ "--n": visible.length } as CSSProperties}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={() => setTimeout(() => (drag.current = null))}
        onPointerCancel={() => (drag.current = null)}
        onClickCapture={(event) => {
          if (drag.current?.moved) event.stopPropagation();
        }}
      >
        {projects.map((project) => {
          const index = visible.indexOf(project);
          const hidden = index < 0;
          const open = project === current;
          return (
            <li
              key={project.id}
              data-slug={project.slug}
              data-open={open}
              data-hidden={hidden || undefined}
              style={{ ...toneStyle(project.slug), "--i": hidden ? visible.length : index, "--after": index > openIndex ? 1 : 0 } as CSSProperties}
            >
              <button
                type="button"
                className="spine"
                aria-expanded={open}
                aria-controls={`plate-${project.slug}`}
                onClick={() => (open ? view(project) : pull(project.slug, true))}
                onPointerEnter={(event) => {
                  if (event.pointerType !== "mouse" || isRows()) return;
                  clearTimeout(hover.current);
                  hover.current = setTimeout(() => pull(project.slug), 70);
                }}
                onPointerLeave={() => clearTimeout(hover.current)}
              >
                <span className="spine-name" style={{ fontStretch: `${widthFor(project.title, 7).wdth}%` }}>
                  {project.title}
                </span>
                <span className="spine-kind">{t.categories[project.category]}</span>
              </button>

              <div id={`plate-${project.slug}`} className="plate" inert={!open}>
                <div className="plate-sheet">
                  {(open || allDrawn) && (
                    <>
                      <Plate slug={project.slug} title={project.title} />
                      <div className="plate-photo">
                        <Photo project={project} sizes="(max-width: 1199px) 100vw, 60vw" priority={project === projects[0]} />
                      </div>
                    </>
                  )}
                </div>
                {/* The button covers the whole plate. */}
                <button type="button" className="plate-open" aria-haspopup="dialog" onClick={() => view(project)}>
                  <span>{project.subject?.[locale] ?? t.categories[project.category]}</span>
                  <span className="plate-cta">
                    {t.open}
                    <span className="sr-only">: {project.title}</span>
                  </span>
                </button>
              </div>
            </li>
          );
        })}
      </ul>

      <ProjectView
        project={viewing}
        following={viewing ? projects[(projects.indexOf(viewing) + 1) % projects.length] : null}
        origin={origin}
        toneStyle={toneStyle}
        onNext={next}
        onClose={close}
        locale={locale}
        t={t}
      />
    </>
  );
}
