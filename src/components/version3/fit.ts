import type { CSSProperties } from "react";

/** Advance widths of Special Gothic SemiBold in 1/1000 em. Accents do not change them. */
const advances: Record<string, number> = {
  A: 688, B: 647, C: 679, D: 685, E: 574, F: 522, G: 705, H: 692, I: 269, J: 405, K: 646, L: 526, M: 848,
  N: 684, O: 727, P: 621, Q: 727, R: 636, S: 618, T: 603, U: 660, V: 670, W: 931, X: 637, Y: 636, Z: 574,
  a: 521, b: 575, c: 524, d: 575, e: 530, f: 352, g: 556, h: 552, i: 250, j: 250, k: 521, l: 250, m: 831,
  n: 552, o: 561, p: 575, q: 575, r: 394, s: 479, t: 388, u: 552, v: 528, w: 743, x: 495, y: 511, z: 466,
  "0": 662, "1": 357, "2": 571, "3": 602, "4": 642, "5": 593, "6": 615, "7": 517, "8": 611, "9": 611, " ": 199,
};
/** Same as letter-spacing on .fit in version3.css. */
const tracking = -45;

const ems = (text: string) =>
  [...text].reduce((sum, char) => sum + (advances[char.normalize("NFD")[0]] ?? 600) + tracking, 0) / 1000;

/**
 * Length of a name on one line, and of its longest word when it takes a line
 * per word. The CSS divides the page width by these, so names fill the page
 * without any script or layout shift.
 */
export const fit = (text: string) =>
  ({
    "--line": ems(text).toFixed(3),
    "--word": Math.max(...text.split(" ").map(ems)).toFixed(3),
    "--words": text.split(" ").length,
  }) as CSSProperties;
