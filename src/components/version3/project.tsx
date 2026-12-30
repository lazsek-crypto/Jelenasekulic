import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import { projects } from "@/data/projects";
import { dictionaries, type Locale } from "@/lib/i18n";
import { v3Copy } from "./copy";
import { v3Metadata } from "./document";
import { fit } from "./fit";
import { External, Frame, Write } from "./frame";
import { Name } from "./home";
import { v3Path } from "./paths";
import { capitalise, rest } from "./sentence";
import { Words } from "./words";

export const projectParams = () => projects.map(({ slug }) => ({ slug }));

export function projectMetadata(locale: Locale, slug: string): Metadata {
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  const kind = project.subject?.[locale] ?? dictionaries[locale].categories[project.category];
  return v3Metadata(locale, { title: project.title, description: `${project.title}. ${kind}. ${dictionaries[locale].metaDescription}` });
}

export function V3Project({ locale, slug }: { locale: Locale; slug: string }) {
  const t = dictionaries[locale];
  const c = v3Copy[locale];
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  const next = rest(locale, slug);

  const facts: [string, string | number][] = [[t.category, t.categories[project.category]]];
  if (project.year) facts.push([t.year, project.year]);
  if (project.role) facts.push([t.role, project.role[locale]]);

  return (
    <Frame locale={locale} page={slug}>
      <h1 className="fit title" style={{ ...fit(project.title), viewTransitionName: project.slug }}>
        <Words text={project.title} />
      </h1>

      <div className="project">
        <div className="work">
          {project.image ? (
            <Image src={project.image} alt={project.title} width={1616} height={1264} sizes="(max-width: 899px) 100vw, 75vw" priority />
          ) : (
            <>
              <p>{t.loadingProject}</p>
              <iframe
                src={`https://www.behance.net/embed/project/${project.id}?ilo0=1`}
                title={`${project.title}, Behance`}
                loading="lazy"
                allow="fullscreen; clipboard-write"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </>
          )}
        </div>
        <div className="facts">
          {project.subject && <p>{project.subject[locale]}</p>}
          <dl>
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <External href={project.behance} locale={locale} className="button">
            {t.viewBehance}
          </External>
        </div>
      </div>

      {/* The sentence goes on from here. After the last project it ends with the email. */}
      {next.length > 0 && (
        <nav className="text on sentence" aria-label={c.next}>
          {next.map((mention, i) => (
            <Fragment key={mention.project.id}>
              {i === 0 ? capitalise(mention.before) : mention.before} <Name mention={mention} locale={locale} />{" "}
            </Fragment>
          ))}
        </nav>
      )}
      <p id="contact" className={next.length > 0 ? "contact" : "text on"}>
        <Write locale={locale} />
      </p>
      <p className="back">
        <a href={v3Path(locale)}>{c.back}</a>
      </p>
    </Frame>
  );
}
