import { site } from "@/data/site";
import { dictionaries, type Locale } from "@/lib/i18n";
import { ExternalLink } from "./external-link";
import { Header } from "./header";
import { Mark } from "./mark";
import { ServiceIcon } from "./service-icon";
import { Work } from "./work";

const container = "mx-auto w-full max-w-[1360px] px-4 md:px-6";
const heading = "text-4xl tracking-tight md:text-6xl";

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
        <section className={`${container} grid gap-4 pt-7 lg:grid-cols-12 lg:gap-5`}>
          <div className="flex flex-col justify-between gap-10 px-2 pt-6 pb-4 lg:col-span-8 lg:min-h-[min(680px,calc(100svh-8rem))] lg:pt-10">
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.9375rem]">
              <span className="inline-flex items-center gap-2.5 rounded-full border border-line px-4 py-2 font-medium">
                <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
                {t.status}
              </span>
              <span className="px-1 text-ink-muted">{t.statusPlace}</span>
            </p>
            <h1 className="max-w-[11ch] text-[clamp(3.25rem,8.4vw,7.75rem)] leading-[0.95] tracking-[-0.04em]">{t.heroTitle}</h1>
            <div className="flex flex-col gap-7 xl:flex-row xl:items-end xl:justify-between">
              <p className="max-w-[36ch] text-lg leading-relaxed text-ink-muted md:text-xl">{t.heroText}</p>
              <div className="flex flex-wrap gap-3">
                <a href="#work" className="btn btn-filled">
                  {t.exploreWork}
                </a>
                <a href="#contact" className="btn btn-outlined">
                  {t.getInTouch}
                </a>
              </div>
            </div>
          </div>
          <div className="hero-mark grid place-items-center rounded-[28px] bg-container py-12 lg:col-span-4 lg:py-8">
            <Mark className="w-44 lg:w-[62%]" />
          </div>
        </section>

        <section id="work" className={`${container} pt-24 md:pt-36`}>
          <h2 className={`${heading} mb-8 px-2`}>{t.workTitle}</h2>
          <Work locale={locale} t={t} />
          <div className="mt-12 flex justify-center">
            <ExternalLink href={site.behance} newTab={t.newTab} className="btn btn-outlined">
              {t.behanceProfile}
            </ExternalLink>
          </div>
        </section>

        <section id="about" className={`${container} pt-24 md:pt-36`}>
          <div className="grid gap-12 rounded-[28px] bg-container px-6 py-10 md:p-14 lg:grid-cols-12 lg:gap-5">
            <h2 className={`${heading} lg:col-span-6`}>{t.aboutTitle}</h2>
            <div className="lg:col-span-5 lg:col-start-8">
              <div className="space-y-5 text-lg leading-relaxed">
                {t.aboutText.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <dl className="mt-10 space-y-6">
                {[
                  [t.skillsTitle, t.skills] as const,
                  [t.toolsTitle, t.tools] as const,
                ].map(([title, items]) => (
                  <div key={title}>
                    <dt className="font-mono text-[0.8125rem] text-ink-muted">{title}</dt>
                    <dd className="mt-3 flex flex-wrap gap-2">
                      {items.map((item) => (
                        <span key={item} className="rounded-full border border-line px-4 py-2 text-[0.9375rem]">
                          {item}
                        </span>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
              <ExternalLink href={site.linkedin} newTab={t.newTab} className="btn btn-filled mt-10">
                {t.linkedinExperience}
              </ExternalLink>
            </div>
          </div>
        </section>

        <section id="services" className={`${container} pt-24 md:pt-36`}>
          <h2 className={`${heading} mb-10 px-2`}>{t.servicesTitle}</h2>
          <ul className="grid gap-4 md:grid-cols-12 lg:gap-5">
            {t.services.map((service, index) => (
              <li
                key={service.title}
                className={`flex flex-col justify-between gap-12 rounded-[28px] border border-line p-6 md:p-8 ${index % 3 === 0 ? "bg-container md:col-span-7" : "md:col-span-5"}`}
              >
                <ServiceIcon index={index} />
                <div>
                  <h3 className="text-2xl tracking-tight md:text-3xl">{service.title}</h3>
                  <p className="mt-2 max-w-[44ch] text-lg leading-relaxed text-ink-muted">{service.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="process" className={`${container} grid gap-10 pt-24 md:pt-36 lg:grid-cols-12 lg:gap-5`}>
          <h2 className={`${heading} px-2 lg:sticky lg:top-28 lg:col-span-5 lg:self-start`}>{t.processTitle}</h2>
          <ol className="px-2 lg:col-span-6 lg:col-start-7">
            {t.process.map((step, index) => (
              <li key={step.title} className="grid grid-cols-[2.5rem_1fr] border-t border-line py-7 last:border-b">
                <span className="pt-2 font-mono text-[0.9375rem] text-accent">{index + 1}</span>
                <div>
                  <h3 className="text-2xl tracking-tight md:text-3xl">{step.title}</h3>
                  <p className="mt-2 max-w-[52ch] text-lg leading-relaxed text-ink-muted">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="contact" className={`${container} pt-24 md:pt-36`}>
          <div className="flex flex-col gap-10 rounded-[28px] bg-band px-6 py-12 text-on-band md:p-14 lg:py-20">
            <h2 className="max-w-[14ch] text-5xl leading-none tracking-[-0.03em] md:text-8xl">{t.contactTitle}</h2>
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <p className="max-w-[36ch] text-lg leading-relaxed">{t.contactText}</p>
              <div className="flex flex-wrap gap-3">
                {site.email && (
                  <a href={`mailto:${site.email}`} className="btn bg-on-band text-band">
                    {t.emailMe}
                  </a>
                )}
                <ExternalLink href={site.linkedin} newTab={t.newTab} className={`btn ${site.email ? "border border-current" : "bg-on-band text-band"}`}>
                  {t.linkedinMessage}
                </ExternalLink>
                <ExternalLink href={site.behance} newTab={t.newTab} className="btn border border-current">
                  Behance
                </ExternalLink>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className={`${container} flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-8 text-[0.9375rem] text-ink-muted`}>
        <p className="px-2 py-3">© 2026 Jelena Sekulić</p>
        <ExternalLink href="https://nanostar.me" newTab={t.newTab} className="inline-flex gap-1 rounded-full px-2 py-3 transition-colors hover:text-ink">
          {t.builtBy}
        </ExternalLink>
      </footer>
    </div>
  );
}
