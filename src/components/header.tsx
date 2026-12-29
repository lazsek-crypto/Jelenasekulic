"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { htmlLang, localePath, type Dictionary, type Locale } from "@/lib/i18n";
import { runTransition } from "@/lib/transition";

const sections = ["work", "about", "process", "contact"] as const;
type Section = (typeof sections)[number];

function applyTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {
    // Storage can be blocked. The theme still changes for this visit.
  }
}

/** Switches the theme with a circle that grows out of the button. */
function toggleTheme(event: MouseEvent<HTMLButtonElement>) {
  const button = event.currentTarget.getBoundingClientRect();
  const x = button.left + button.width / 2;
  const y = button.top + button.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

  runTransition("theme", applyTheme)
    ?.ready.then(() =>
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 700, easing: "cubic-bezier(0.16, 1, 0.3, 1)", pseudoElement: "::view-transition-new(root)" },
      ),
    )
    .catch(() => {});
}

/** The section that crosses the middle of the screen, or null in the hero. */
function useActiveSection() {
  const [active, setActive] = useState<Section | null>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as Section;
          setActive((current) => (entry.isIntersecting ? id : current === id ? null : current));
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    for (const id of sections) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, []);
  return active;
}

type Props = {
  locale: Locale;
  t: Pick<Dictionary, "nav" | "menu" | "mainNav" | "theme" | "language">;
};

export function Header({ locale, t }: Props) {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const links = (className: string) =>
    sections.map((id) => (
      <a
        key={id}
        href={`#${id}`}
        onClick={() => setOpen(false)}
        aria-current={active === id ? "location" : undefined}
        className={`${className} rounded-full transition-colors aria-[current]:bg-accent-soft aria-[current]:text-on-accent-soft`}
      >
        <span className="link pb-0.5">{t.nav[id]}</span>
      </a>
    ));

  return (
    // The strip behind the bar has the page colour, so content scrolling past, such as
    // the filters, disappears before it reaches the bar.
    <header className="pointer-events-none sticky top-0 z-40 bg-linear-to-b from-surface from-85% to-transparent px-4 pt-3 pb-5 md:px-6">
      <div className="pointer-events-auto mx-auto max-w-5xl rounded-[32px] border border-line bg-container">
      <div className="flex items-center gap-1 p-1.5 pl-4 sm:gap-2 sm:p-2 sm:pl-5">
        <a href="#top" className="logo mr-auto rounded-full py-2 font-display text-base font-medium tracking-tight whitespace-nowrap sm:text-lg">
          Jelena Sekulić
        </a>
        <nav aria-label={t.mainNav} className="hidden items-center gap-1 text-[0.9375rem] font-medium md:flex">
          {links("px-4 py-2.5")}
        </nav>
        <div role="group" aria-label={t.language} className="flex rounded-full border border-line p-0.5 font-mono text-[0.8125rem] md:ml-2">
          {(["en", "me"] as const).map((code) => (
            // A full page load: each language has its own <html lang>.
            <a
              key={code}
              href={`${localePath[code]}${active ? `#${active}` : ""}`}
              hrefLang={htmlLang[code]}
              aria-current={locale === code ? "true" : undefined}
              className="grid h-9 min-w-9 place-items-center rounded-full px-2 transition-colors hover:bg-container-high aria-[current]:bg-ink aria-[current]:text-surface"
            >
              {code.toUpperCase()}
            </a>
          ))}
        </div>
        <button type="button" onClick={toggleTheme} aria-label={t.theme} title={t.theme} className="grid size-11 shrink-0 place-items-center rounded-full transition-colors hover:bg-container-high">
          <svg viewBox="0 0 24 24" className="size-5 transition-transform duration-700 ease-luxe dark:rotate-180" aria-hidden="true">
            <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor" />
          </svg>
        </button>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={t.menu}
          className="grid size-11 shrink-0 place-items-center rounded-full bg-container-high md:hidden"
        >
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 9h16M4 15h16"} />
          </svg>
        </button>
      </div>
      <nav id="mobile-nav" aria-label={t.mainNav} hidden={!open} className="border-t border-line p-2 md:hidden">
        <div className="flex flex-col font-display text-2xl">{links("px-4 py-3")}</div>
      </nav>
      </div>
    </header>
  );
}
