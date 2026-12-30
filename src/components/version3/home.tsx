import Image from "next/image";
import { Fragment } from "react";
import { site } from "@/data/site";
import type { Locale } from "@/lib/i18n";
import { coverOf } from "./cover";
import { fit } from "./fit";
import { Frame, Write } from "./frame";
import { v3Path } from "./paths";
import { sentences, type Mention } from "./sentence";
import { Words } from "./words";

export function V3Home({ locale }: { locale: Locale }) {
  return (
    <Frame locale={locale}>
      <h1 className="fit" style={fit(site.name)}>
        <Words text={site.name} />
      </h1>
      <p className="text sentence">
        {sentences[locale].map((mention) => (
          <Fragment key={mention.project.id}>
            {mention.before} <Name mention={mention} locale={locale} />{" "}
          </Fragment>
        ))}
        <span id="contact">
          <Write locale={locale} />
        </span>
      </p>
    </Frame>
  );
}

/** A project inside running text. Its cover stands in front of the name. */
export function Name({ mention: { project, after }, locale }: { mention: Mention; locale: Locale }) {
  const cover = coverOf(project);
  return (
    <span className="keep">
      <a className="name" href={v3Path(locale, project.slug)} style={{ viewTransitionName: project.slug }}>
        {cover && <Image className="thumb" src={cover} alt="" width={404} height={316} sizes="12vw" />}
        {project.title}
      </a>
      {after}
    </span>
  );
}
