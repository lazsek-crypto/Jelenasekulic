import Image from "next/image";
import { demoPhotos } from "@/data/demo-photos";
import type { Project } from "@/data/projects";

/** Where the subject stands, in percent from the left, for photos that get cropped at the sides. */
const focus: Record<string, number> = {
  sherpas: 42,
  "mental-ecology": 74,
  "square-26": 25,
  "wildlife-watching": 64,
  simtex: 70,
  "radio-bar": 32,
  "digital-collage": 40,
  "fos-media": 35,
  calendar: 65,
  chiara: 20,
};

/** The real cover once there is one, the demo photo until then. */
export const photoOf = (project: Project): string | undefined => project.image ?? demoPhotos[project.slug];

export function Photo({ project, sizes, priority }: { project: Project; sizes: string; priority?: boolean }) {
  const src = photoOf(project);
  if (!src) return null;
  return (
    <Image
      src={src}
      alt=""
      fill
      sizes={sizes}
      preload={priority}
      draggable={false}
      className="photo"
      style={project.image ? undefined : { objectPosition: `${focus[project.slug] ?? 50}% 50%` }}
    />
  );
}
