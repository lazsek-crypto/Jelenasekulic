"use client";

import { useEffect, useRef, useState } from "react";

const interactions = ["scroll", "pointerdown", "keydown", "touchstart"] as const;

/** Resolves on the first scroll, tap or key press of the visit. Shared by all cards. */
let firstInteraction: Promise<void> | undefined;
function waitForInteraction() {
  firstInteraction ??= new Promise((resolve) => {
    if (window.scrollY > 0) return resolve();
    const done = () => {
      for (const name of interactions) window.removeEventListener(name, done);
      resolve();
    };
    for (const name of interactions) window.addEventListener(name, done, { passive: true });
  });
  return firstInteraction;
}

/**
 * The official Behance embed used as a picture. It mounts once the visitor has
 * started using the page and the card is close to the screen.
 */
export function BehancePreview({ id }: { id: number }) {
  const holder = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const element = holder.current;
    if (!element) return;
    let cancelled = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        setMounted(true);
      },
      { rootMargin: "400px 0px" },
    );
    waitForInteraction().then(() => {
      if (!cancelled) observer.observe(element);
    });
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={holder} className={`absolute inset-0 ${mounted && !loaded ? "skeleton" : ""}`} inert>
      {mounted && (
        <iframe
          src={`https://www.behance.net/embed/project/${id}?ilo0=1`}
          title="Behance"
          tabIndex={-1}
          referrerPolicy="strict-origin-when-cross-origin"
          onLoad={() => setLoaded(true)}
          // Keeps the cover's own proportions, so the sides are never cropped. The
          // caption bar at the bottom falls outside the card, which has its own
          // caption. The light colour scheme keeps an empty frame transparent.
          className="pointer-events-none absolute inset-x-0 top-0 aspect-[404/316] w-full border-0 [color-scheme:light]"
        />
      )}
    </div>
  );
}
