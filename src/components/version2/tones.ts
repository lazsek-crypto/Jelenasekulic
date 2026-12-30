/** Spine colours: [paper, ink]. Neighbours on the shelf are chosen to contrast. */
const tones: Record<string, [string, string]> = {
  sherpas: ["#0f3d2e", "#ffb3c7"],
  "mental-ecology": ["#ffb3c7", "#8c1023"],
  "dr-trade": ["#ff5a1f", "#1c0f2e"],
  diplomat: ["#5c0f28", "#ffc93c"],
  "square-26": ["#ffc93c", "#171717"],
  "wildlife-watching": ["#14603c", "#f3f07a"],
  simtex: ["#b9d6f5", "#1a237e"],
  "radio-bar": ["#c4122f", "#ffe0e4"],
  "bar-info": ["#10264f", "#86dbea"],
  "digital-collage": ["#d5b5f2", "#6e1029"],
  lxxvi: ["#cfd3d1", "#141414"],
  domestico: ["#a3420f", "#ffe3b8"],
  rezident: ["#1d1d1f", "#d9f26b"],
  "fos-media": ["#00736b", "#ffffff"],
  calendar: ["#ffd2b0", "#0f4f42"],
  chiara: ["#ebe6fa", "#40207a"],
};

export const toneOf = (slug: string) => tones[slug] ?? (["#1d1d1f", "#ffffff"] as const);
