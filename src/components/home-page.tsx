import type { ReactNode } from "react";
import { site } from "@/data/site";
import { dictionaries, type Locale } from "@/lib/i18n";
import { CopyEmail } from "./copy-email";
import { Emphasis } from "./emphasis";
import { ExternalLink } from "./external-link";
import { Header } from "./header";
import { LocalTime } from "./local-time";
import { Mark } from "./mark";
import { ServiceIcon } from "./service-icon";
import { Work } from "./work";

const container = "mx-auto w-full max-w-[1360px] px-4 md:px-6";
const section = `${container} pt-28 md:pt-44`;
const heading = "text-5xl leading-[0.98] tracking-[-0.035em] md:text-7xl";

// The accent changes with the card, so the drawings stay visible on every tone.
const serviceTones = [
  "bg-container",
  "bg-accent-soft text-on-accent-soft",
  "bg-ink text-surface [--accent:#8fa0ff] dark:[--accent:#2742c7]",
  "bg-band text-on-band [--accent:#aab7ff]",
];
const serviceOffsets = ["lg:top-28", "lg:top-32", "lg:top-36", "lg:top-40"];

export function HomePage({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  const { nav, menu, mainNav, theme, language } = t;

  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: site.url,
    jobTitle: "Graphic and digital designer",
    sameAs: [site.behance, site.linkedin],
  };

  return (
    <div id="top">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <a href="#main" className="btn btn-filled fixed top-4 left-4 z-50 -translate-y-24 focus:translate-y-0">
        {t.skip}
      </a>
      <Header locale={locale} t={{ nav, menu, mainNav, theme, language }} />

      <main id="main">
        <section className={container}>
          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-1 border-b border-line py-4 font-mono text-[0.8125rem]">
            <p className="flex items-center gap-3">
              <span className="pulse relative size-2 rounded-full bg-[#2e9e5b]" aria-hidden="true" />
              {t.status}
            </p>
            <p className="flex gap-8 text-ink-muted">
              <span>{t.statusPlace}</span>
              <LocalTime label={t.localTime} />
            </p>
          </div>

          <div className="grid gap-x-6 gap-y-10 py-8 lg:grid-cols-12 lg:py-6">
            <h1 className="self-center text-[15.5vw] leading-[0.9] tracking-[-0.05em] sm:text-[13vw] lg:col-span-9 lg:text-[min(10.6vw,9.75rem)]">
              {t.heroTitle.map((line, index) => (
                <span key={line} className={`block whitespace-nowrap ${index === 2 ? "pl-[0.9em] lg:pl-[1.9em]" : ""}`}>
                  <Emphasis text={line} className="text-accent" />{" "}
                </span>
              ))}
            </h1>
            <div className="hero-mark grid place-items-center rounded-[28px] bg-container py-12 lg:col-span-3 lg:py-10">
              <Mark className="w-40 lg:w-[58%]" />
            </div>
          </div>

          <div className="flex flex-col gap-7 border-t border-line py-7 lg:flex-row lg:items-center lg:justify-between">
            <p className="max-w-[40ch] text-lg leading-relaxed text-ink-muted md:text-xl">{t.heroText}</p>
            <div className="flex flex-wrap gap-3">
              <a href="#work" className="btn btn-filled">
                {t.exploreWork}
              </a>
              <a href="#contact" className="btn btn-outlined">
                {t.getInTouch}
              </a>
            </div>
          </div>
        </section>

        <Marquee items={t.disciplines} />

        <section id="work" className={section}>
          <SectionLabel number="01" label={t.labels.work} />
          <h2 className={`${heading} mt-8 mb-10`}>
            <Emphasis text={t.workTitle} />
          </h2>
          <Work locale={locale} t={t} />
          <div className="mt-14 flex justify-center">
            <ExternalLink href={site.behance} newTab={t.newTab} className="btn btn-outlined">
              {t.behanceProfile}
            </ExternalLink>
          </div>
        </section>

        <SplitSection id="about" number="02" label={t.labels.about} title={t.aboutTitle}>
          <p className="font-display text-2xl leading-snug tracking-tight text-pretty md:text-[2.125rem]">{t.aboutText[0]}</p>
          <p className="mt-8 max-w-[56ch] text-lg leading-relaxed text-ink-muted">{t.aboutText[1]}</p>
          <dl className="mt-14">
            {[
              [t.skillsTitle, t.skills] as const,
              [t.toolsTitle, t.tools] as const,
            ].map(([title, items]) => (
              <div key={title} className="grid gap-x-6 gap-y-2 border-t border-line py-6 sm:grid-cols-[9rem_1fr]">
                <dt className="pt-1 font-mono text-[0.8125rem] text-ink-muted">{title}</dt>
                <dd className="text-lg leading-relaxed">{items.join(", ")}</dd>
              </div>
            ))}
          </dl>
          <ExternalLink href={site.linkedin} newTab={t.newTab} className="btn btn-filled mt-4">
            {t.linkedinExperience}
          </ExternalLink>
        </SplitSection>

        <SplitSection id="services" number="03" label={t.labels.services} title={t.servicesTitle}>
          {/* On desktop the cards stack on top of each other while scrolling. */}
          <ul className="space-y-4 lg:space-y-10">
            {t.services.map((service, index) => (
              <li
                key={service.title}
                className={`flex min-h-72 flex-col justify-between gap-12 rounded-[28px] p-6 md:p-10 lg:sticky lg:min-h-[23rem] ${serviceOffsets[index]} ${serviceTones[index]}`}
              >
                <div className="flex items-start justify-between">
                  <ServiceIcon index={index} />
                  <span className="font-mono text-[0.8125rem]" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div>
                  <h3 className="text-3xl tracking-tight md:text-4xl">{service.title}</h3>
                  <p className="mt-3 max-w-[44ch] text-lg leading-relaxed">{service.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </SplitSection>

        <SplitSection id="process" number="04" label={t.labels.process} title={t.processTitle}>
          <ol className="border-b border-line">
            {t.process.map((step, index) => (
              <li key={step.title} className="row-line group grid grid-cols-[4.5rem_1fr] py-10 md:grid-cols-[8rem_1fr] md:py-14">
                <span
                  aria-hidden="true"
                  className="font-serif text-5xl leading-none text-ink-muted italic transition duration-500 ease-luxe group-hover:text-accent md:text-7xl motion-safe:group-hover:translate-x-2"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-3xl tracking-tight md:text-4xl">{step.title}</h3>
                  <p className="mt-3 max-w-[48ch] text-lg leading-relaxed text-ink-muted">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </SplitSection>

        <section id="contact" className={section}>
          <div className="relative overflow-hidden rounded-[28px] bg-band px-6 pt-8 pb-8 text-on-band md:px-14 md:pt-12 md:pb-14">
            {/* The accent from the ć, cropped by the block. */}
            <span className="absolute -top-24 -right-10 h-[34rem] w-40 rotate-[39deg] rounded-full bg-white/[0.07] md:right-24 md:h-[60rem] md:w-72" aria-hidden="true" />
            <div className="relative">
              <p className="font-mono text-[0.8125rem]">05 / {t.labels.contact}</p>
              <h2 className="mt-20 max-w-[11ch] text-[15vw] leading-[0.92] tracking-[-0.045em] md:mt-36 md:text-[min(10vw,9rem)]">
                <Emphasis text={t.contactTitle} />
              </h2>
              <div className="mt-14 flex flex-col gap-8 border-t border-current/25 pt-8 lg:flex-row lg:items-center lg:justify-between">
                <p className="max-w-[40ch] text-lg leading-relaxed">{t.contactText}</p>
                <div className="flex flex-wrap gap-3">
                  {site.email && (
                    <>
                      <a href={`mailto:${site.email}`} className="btn bg-on-band text-band">
                        {t.emailMe}
                      </a>
                      <CopyEmail email={site.email} label={t.copyEmail} copiedLabel={t.copied} />
                    </>
                  )}
                </div>
              </div>
              <div className="mt-8 flex flex-wrap gap-x-8 gap-y-1">
                <ExternalLink href={site.linkedin} newTab={t.newTab} className="inline-flex gap-1.5 py-2.5">
                  <span className="link">{t.linkedinMessage}</span>
                </ExternalLink>
                <ExternalLink href={site.behance} newTab={t.newTab} className="inline-flex gap-1.5 py-2.5">
                  <span className="link">{t.behanceProfile}</span>
                </ExternalLink>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className={`${container} flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-8 text-[0.9375rem] text-ink-muted`}>
        <p className="py-3">© 2026 Jelena Sekulić</p>
        <ExternalLink href="https://nanostar.me" newTab={t.newTab} className="inline-flex gap-1 py-3 transition-colors hover:text-ink">
          <span className="link">{t.builtBy}</span>
        </ExternalLink>
      </footer>
    </div>
  );
}

function SectionLabel({ number, label }: { number: string; label: string }) {
  return (
    <p className="border-t border-line pt-4 font-mono text-[0.8125rem] text-ink-muted">
      {number} / {label}
    </p>
  );
}

type SplitProps = { id: string; number: string; label: string; title: string; children: ReactNode };

/** The heading stays in view on desktop while the right column scrolls. */
function SplitSection({ id, number, label, title, children }: SplitProps) {
  return (
    <section id={id} className={section}>
      <SectionLabel number={number} label={label} />
      <div className="mt-8 grid gap-x-6 gap-y-12 lg:grid-cols-12">
        <h2 className={`${heading} lg:sticky lg:top-28 lg:col-span-5 lg:self-start`}>
          <Emphasis text={title} />
        </h2>
        <div className="lg:col-span-7">{children}</div>
      </div>
    </section>
  );
}

/** Two identical halves; the second one makes the loop seamless. */
function Marquee({ items }: { items: string[] }) {
  return (
    <div className="overflow-hidden border-y border-line py-5 md:py-7">
      <div className="marquee">
        {[false, true].map((copy) => (
          <ul key={String(copy)} aria-hidden={copy} className="flex shrink-0">
            {[...items, ...items].map((item, index) => (
              <li key={index} aria-hidden={index >= items.length} className="flex items-center font-display text-2xl tracking-tight whitespace-nowrap md:text-4xl">
                {item}
                <span className="mx-7 h-6 w-1.5 rotate-[39deg] rounded-full bg-accent md:mx-10 md:h-8 md:w-2" aria-hidden="true" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
