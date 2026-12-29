/**
 * Runs `update` inside a view transition. `kind` is set on <html> while it runs,
 * so globals.css can style each kind. Returns null where it is not supported or
 * the visitor prefers less motion; the update is then applied at once.
 */
export function runTransition(kind: "filter" | "theme", update: () => void): ViewTransition | null {
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    update();
    return null;
  }
  const root = document.documentElement;
  root.dataset.transition = kind;
  const transition = document.startViewTransition(update);
  transition.finished.finally(() => delete root.dataset.transition);
  return transition;
}
