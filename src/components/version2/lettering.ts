/**
 * Fits capitals into a box by changing the width axis of the typeface.
 *
 * Advance widths of Anybody Black at wdth 50, 100 and 150, in 1/1000 em.
 * The axis is linear between those points.
 */
const advances: Record<string, [number, number, number]> = {
  A: [380, 787, 1195], B: [372, 734, 1097], C: [370, 727, 1084], D: [370, 728, 1085], E: [251, 606, 962],
  F: [250, 564, 877], G: [372, 753, 1134], H: [372, 750, 1128], I: [187, 350, 513], J: [368, 728, 1087],
  K: [383, 704, 1025], L: [254, 553, 853], M: [604, 1006, 1408], N: [480, 869, 1258], O: [368, 749, 1130],
  P: [372, 702, 1033], Q: [368, 749, 1130], R: [376, 724, 1074], S: [375, 737, 1100], T: [310, 690, 1069],
  U: [372, 754, 1137], V: [386, 751, 1116], W: [609, 1110, 1610], X: [404, 753, 1102], Y: [398, 770, 1143],
  Z: [254, 626, 998], "0": [372, 672, 971], "1": [328, 634, 941], "2": [372, 688, 1005], "3": [366, 684, 1001],
  "4": [402, 678, 955], "5": [366, 678, 989], "6": [366, 684, 1003], "7": [322, 612, 903], "8": [366, 675, 984],
  "9": [366, 687, 1009], " ": [100, 262, 425],
};

export const capHeight = 0.675;

/** Drops accents for the lookup: Č is as wide as C. */
const base = (char: string) => char.normalize("NFD")[0];

/** The wdth value at which `text` is `target` em long, and the length it really gets. */
export function widthFor(text: string, target: number) {
  const [narrow, normal, wide] = [0, 1, 2].map(
    (master) => [...text.toUpperCase()].reduce((sum, char) => sum + (advances[base(char)] ?? advances.O)[master], 0) / 1000,
  );
  const wdth =
    target <= normal ? 100 - (50 * (normal - target)) / (normal - narrow) : 100 + (50 * (target - normal)) / (wide - normal);
  const clamped = Math.round(Math.min(150, Math.max(50, wdth)));
  const length =
    clamped <= 100 ? normal - ((100 - clamped) / 50) * (normal - narrow) : normal + ((clamped - 100) / 50) * (wide - normal);
  return { wdth: clamped, length };
}

/** Font size, width and remaining horizontal scale for capitals that fill w by h. */
export function fit(text: string, w: number, h: number) {
  const size = h / capHeight;
  const { wdth, length } = widthFor(text, w / size);
  return { size, wdth, scale: w / (length * size) };
}
