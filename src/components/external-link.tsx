import type { ReactNode } from "react";

type Props = { href: string; newTab: string; className?: string; children: ReactNode };

export function ExternalLink({ href, newTab, className, children }: Props) {
  return (
    <a href={href} target="_blank" rel="noopener" className={className}>
      {children}
      <span aria-hidden="true">↗</span>
      <span className="sr-only">{newTab}</span>
    </a>
  );
}
