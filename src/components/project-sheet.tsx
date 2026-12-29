"use client";

import { useEffect, useRef } from "react";
import type { Project } from "@/data/projects";
import type { Dictionary, Locale } from "@/lib/i18n";
import { ExternalLink } from "./external-link";

type Props = {
  project: Project | null;
  open: boolean;
  onClose: () => void;
  locale: Locale;
  t: Dictionary;
};

/** Material 3 side sheet on desktop, bottom sheet on phones. Focus and Esc come from <dialog>. */
export function ProjectSheet({ project, open, onClose, locale, t }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (open && !element.open) element.showModal();
    if (!open && element.open) element.close();
  }, [open]);

  return (
    <dialog
      ref={dialog}
      className="sheet"
      aria-labelledby="sheet-title"
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && onClose()}
    >
      {project && (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-4 border-b border-line py-3 pr-3 pl-6 md:pl-8">
            <h2 id="sheet-title" className="text-2xl tracking-tight">
              {project.title}
            </h2>
            <button type="button" onClick={onClose} aria-label={t.close} className="grid size-12 shrink-0 place-items-center rounded-full transition-colors hover:bg-container-high">
              <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto overscroll-contain p-4 md:p-8">
            <div className="relative aspect-[404/316] overflow-hidden rounded-[20px] bg-container">
            <p className="absolute inset-0 grid place-items-center px-6 text-center text-ink-muted">{t.loadingProject}</p>
            {/* Mounted only while the sheet is open, so the page itself never loads Behance. */}
            {open && (
              <iframe
                key={project.id}
                src={`https://www.behance.net/embed/project/${project.id}?ilo0=1`}
                title={`${project.title}, Behance`}
                loading="lazy"
                allow="fullscreen; clipboard-write"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                className="absolute inset-0 size-full border-0 [color-scheme:light]"
              />
            )}
            </div>
            <div className="mt-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 px-2 md:px-0">
              {project.subject && <p className="text-xl leading-snug md:text-2xl">{project.subject[locale]}</p>}
              <p className="font-mono text-[0.8125rem] text-ink-muted">{t.categories[project.category]}</p>
            </div>
          </div>

          <div className="border-t border-line p-4 md:px-8">
            <ExternalLink href={project.behance} newTab={t.newTab} className="btn btn-filled w-full">
              {t.viewBehance}
            </ExternalLink>
          </div>
        </div>
      )}
    </dialog>
  );
}
