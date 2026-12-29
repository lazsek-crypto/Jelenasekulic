"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Project } from "@/data/projects";
import { site } from "@/data/site";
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
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (open && !element.open) {
      element.showModal();
      scroller.current?.scrollTo(0, 0);
    }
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

          <div ref={scroller} className="flex-1 overflow-y-auto overscroll-contain px-4 py-4 md:px-8 md:py-8">
            <Figure image={project.images[0]} locale={locale} />
            <div className="px-2 md:px-0">
              <p className="mt-6 text-lg leading-relaxed">{project.summary[locale]}</p>
              <dl className="mt-6 grid gap-x-6 gap-y-4 border-t border-line pt-5 sm:grid-cols-[1.4fr_1fr_auto]">
                {[
                  [t.role, project.role[locale]],
                  [t.category, t.categories[project.category]],
                  [t.year, project.year],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt className="font-mono text-[0.8125rem] text-ink-muted">{label}</dt>
                    <dd className="mt-1">{value}</dd>
                  </div>
                ))}
              </dl>
              {project.sample && <p className="mt-6 rounded-2xl bg-accent-soft px-5 py-4 text-on-accent-soft">{t.sampleNote}</p>}
            </div>
            <div className="mt-6 grid gap-4">
              {project.images.slice(1).map((image) => (
                <Figure key={image.src} image={image} locale={locale} />
              ))}
            </div>
          </div>

          <div className="border-t border-line p-4 md:px-8">
            <ExternalLink href={project.behance} newTab={t.newTab} className="btn btn-filled w-full">
              {project.behance === site.behance ? t.viewBehanceProfile : t.viewBehance}
            </ExternalLink>
          </div>
        </div>
      )}
    </dialog>
  );
}

function Figure({ image, locale }: { image: Project["images"][number]; locale: Locale }) {
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-container">
      <Image src={image.src} alt={image.alt[locale]} fill sizes="(min-width: 768px) 656px, 94vw" className="object-cover" />
    </div>
  );
}
