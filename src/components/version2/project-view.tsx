"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Project } from "@/data/projects";
import type { Locale } from "@/lib/i18n";
import { fit } from "./lettering";
import { Letters, Plate } from "./plates";
import type { ShelfText } from "./shelf";

type Props = {
  project: Project | null;
  following: Project | null;
  /** Where the project stood on the shelf. The view grows out of it. */
  origin: DOMRect | null;
  toneStyle: (slug: string) => CSSProperties;
  onNext: (project: Project) => void;
  onClose: () => void;
  locale: Locale;
  t: ShelfText;
};

export function ProjectView({ project, following, origin, toneStyle, onNext, onClose, locale, t }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  // Kept while closing, so the view does not go blank on its way out.
  const [shown, setShown] = useState(project);
  if (project && project !== shown) setShown(project);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const from = origin
      ? `inset(${Math.max(0, origin.top)}px ${Math.max(0, innerWidth - origin.right)}px ${Math.max(0, innerHeight - origin.bottom)}px ${Math.max(0, origin.left)}px)`
      : "inset(100% 0 0 0)";
    const easing = "cubic-bezier(0.7, 0, 0.15, 1)";
    if (project && !element.open) {
      element.showModal();
      element.scrollTop = 0;
      if (!calm) element.animate({ clipPath: [from, "inset(0)"] }, { duration: 650, easing });
    }
    if (!project && element.open) {
      if (calm) return element.close();
      const animation = element.animate({ clipPath: ["inset(0)", from] }, { duration: 420, easing, fill: "forwards" });
      animation.onfinish = () => {
        element.close();
        animation.cancel();
      };
      return () => animation.cancel();
    }
    // `origin` is set together with `project`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [project]);

  const facts: [string, string | number][] = [];
  if (shown) {
    facts.push([t.category, t.categories[shown.category]]);
    if (shown.year) facts.push([t.year, shown.year]);
    if (shown.role) facts.push([t.role, shown.role[locale]]);
  }

  return (
    <dialog
      ref={dialog}
      className="view"
      aria-labelledby="view-title"
      style={shown ? toneStyle(shown.slug) : undefined}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      {shown && (
        <div key={shown.id} className="view-body">
          <div className="view-bar">
            <p>{shown.subject?.[locale] ?? t.categories[shown.category]}</p>
            <button type="button" className="button" onClick={onClose}>
              {t.close}
            </button>
          </div>
          <h2 id="view-title" className="sr-only">
            {shown.title}
          </h2>
          <Title text={shown.title} />

          <div className="view-main">
            <div className="embed">
              <Plate slug={shown.slug} title={shown.title} />
              {/* Mounted only while a project is open, so the page itself never loads Behance. */}
              {project && (
                <iframe
                  src={`https://www.behance.net/embed/project/${shown.id}?ilo0=1`}
                  title={`${shown.title}, Behance`}
                  allow="fullscreen; clipboard-write"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              )}
            </div>
            <div className="view-side">
              <dl>
                {facts.map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
              <a className="button button-solid" href={shown.behance} target="_blank" rel="noopener">
                {t.viewBehance}
                <span className="sr-only"> {t.newTab}</span>
              </a>
            </div>
          </div>

          {following && (
            <button
              type="button"
              className="view-next"
              style={toneStyle(following.slug)}
              onClick={() => {
                onNext(following);
                dialog.current?.scrollTo({ top: 0 });
              }}
            >
              <span>{t.next}</span>
              <span className="view-next-name">{following.title}</span>
            </button>
          )}
        </div>
      )}
    </dialog>
  );
}

/** The name across the full width: one line on wide screens, a line per word on narrow ones. */
function Title({ text }: { text: string }) {
  const upper = text.toUpperCase();
  const words = upper.split(" ");
  // Short names are not pulled wider than the typeface goes.
  const line = (value: string, h: number) => 1000 / Math.max(1, fit(value, 1000, h).scale);
  return (
    <>
      <svg className="title-wide" viewBox="0 0 1000 118" aria-hidden="true">
        <Letters text={upper} x={0} y={2} w={line(upper, 114)} h={114} />
      </svg>
      <svg className="title-tall" viewBox={`0 0 1000 ${words.length * 260}`} aria-hidden="true">
        {words.map((word, i) => (
          <Letters key={word} text={word} x={0} y={4 + i * 260} w={line(word, 230)} h={230} />
        ))}
      </svg>
    </>
  );
}
