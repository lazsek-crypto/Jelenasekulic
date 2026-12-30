import { projects, type Project } from "@/data/projects";
import type { Locale } from "@/lib/i18n";
import { v3Copy } from "./copy";

/** A project, the words that lead to it and the punctuation that closes it. */
export type Mention = { project: Project; before: string; after: string };

function parse(locale: Locale): Mention[] {
  // Every second part is a slug: words, slug, words, slug, …, last words.
  const parts = v3Copy[locale].sentence.split(/\[([\w-]+)\]/);
  const mentions: Mention[] = [];
  for (let i = 1; i < parts.length; i += 2) {
    const project = projects.find(({ slug }) => slug === parts[i]);
    if (!project) throw new Error(`Version 3 (${locale}): the sentence mentions an unknown project, "${parts[i]}"`);
    mentions.push({
      project,
      before: parts[i - 1].replace(/^[.,;]+/, "").trim(),
      after: parts[i + 1].match(/^[.,;]*/)![0],
    });
  }
  const missing = projects.filter((project) => mentions.filter((mention) => mention.project === project).length !== 1);
  if (missing.length > 0) {
    throw new Error(`Version 3 (${locale}): the sentence must mention each project once. Check: ${missing.map(({ slug }) => slug).join(", ")}`);
  }
  return mentions;
}

export const sentences: Record<Locale, Mention[]> = { en: parse("en"), me: parse("me") };

/** What follows a project, up to the next full stop. Empty after the last one. */
export function rest(locale: Locale, slug: string): Mention[] {
  const after = sentences[locale].slice(sentences[locale].findIndex(({ project }) => project.slug === slug) + 1);
  return after.slice(0, after.findIndex(({ after: mark }) => mark.includes(".")) + 1);
}

export const capitalise = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
