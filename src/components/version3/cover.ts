import { demoPhotos } from "@/data/demo-photos";
import { projects, type Project } from "@/data/projects";

/** The real cover once a project has one, a demo photo until then. */
export const coverOf = (project: Project): string | undefined => project.image ?? demoPhotos[project.slug];

export const isDemo = (project: Project) => !project.image && project.slug in demoPhotos;

export const anyDemo = projects.some(isDemo);
