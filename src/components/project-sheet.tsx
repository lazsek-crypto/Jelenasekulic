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
              {project.subject && <span className="block font-sans text-base font-normal tracking-normal text-ink-muted">{project.subject[locale]}</span>}
            </h2>
            <button type="button" onClick={onClose} aria-label={t.close} className="grid size-12 shrink-0 place-items-center rounded-full transition-colors hover:bg-container-high">
              <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <div className="relative flex-1 bg-container">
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
