import type { CSSProperties } from "react";
import { fit } from "./lettering";

/**
 * A plate sets a project's name on a 1000 x 1000 sheet in a way that says what
 * it is. A new project needs no entry here: it gets its words stacked.
 */
type Tone = "ink" | "paper";
type Box = { x: number; y: number; w: number; h: number };
type Item = Box & { text?: string; tone?: Tone; turn?: number };

const row = (text: string, y: number, h: number, tone?: Tone): Item => ({ text, x: 0, y, w: 1000, h, tone });
const block = (x: number, y: number, w: number, h: number, tone: Tone = "ink"): Item => ({ x, y, w, h, tone });

/** One letter per cell, with a gap between cells. */
function grid(letters: string[], columns: number, gap: number, top = 0): Item[] {
  const rows = Math.ceil(letters.length / columns);
  const w = (1000 - gap * (columns - 1)) / columns;
  const h = (1000 - top - gap * (rows - 1)) / rows;
  return letters.map((text, i) => ({
    text,
    x: (i % columns) * (w + gap),
    y: top + Math.floor(i / columns) * (h + gap),
    w,
    h,
  }));
}

/** Splits a line into letters whose widths follow `weight`. */
function wave(text: string, y: number, h: number, weight: (index: number) => number): Item[] {
  const weights = [...text].map((_, i) => weight(i));
  const unit = 1000 / weights.reduce((a, b) => a + b, 0);
  let x = 0;
  return [...text].map((letter, i) => {
    const item = { text: letter, x, y, w: weights[i] * unit, h };
    x += item.w;
    return item;
  });
}

const plates: Record<string, Item[]> = {
  // A climb.
  sherpas: [..."SHERPAS"].map((text, i) => {
    const h = 220 + i * 130;
    return { text, x: i * 144, y: 1000 - h, w: 136, h };
  }),
  // The same two words, closer and closer.
  "mental-ecology": [40, 58, 84, 122, 176, 390].reduce<{ y: number; items: Item[] }>(
    ({ y, items }, h, i) => ({ y: y + h + 26, items: [...items, row(i % 2 ? "ECOLOGY" : "MENTAL", y, h)] }),
    { y: 0, items: [] },
  ).items,
  // Two sides of a deal.
  "dr-trade": [row("DR", 0, 470), block(0, 500, 1000, 500), { text: "TRADE", x: 40, y: 540, w: 920, h: 420, tone: "paper" }],
  // A facade with eight windows.
  diplomat: grid([..."DIPLOMAT"], 2, 34),
  // A square, and what is in it.
  "square-26": [
    block(0, 0, 1000, 1000),
    { text: "SQUARE", x: 50, y: 50, w: 900, h: 150, tone: "paper" },
    { text: "26", x: 50, y: 235, w: 900, h: 715, tone: "paper" },
  ],
  // Something in the tall grass.
  "wildlife-watching": [
    row("WILDLIFE", 0, 400),
    row("WATCHING", 430, 300),
    block(0, 520, 1000, 480, "paper"),
    row("WATCHING", 550, 300),
    block(0, 715, 1000, 285, "paper"),
    row("WATCHING", 745, 255),
  ],
  // Warp and weft.
  simtex: Array.from({ length: 36 }, (_, i) => {
    const column = i % 6;
    const line = Math.floor(i / 6);
    const x = (column * 1000) / 6;
    const y = (line * 1000) / 6;
    const over = (column + line) % 2 === 0;
    const letter = { text: "SIMTEX"[(column + line) % 6], x: x + 18, y: y + 18, w: 131, h: 131, tone: over ? ("paper" as const) : undefined };
    return over ? [block(x, y, 1000 / 6 + 0.5, 1000 / 6 + 0.5), letter] : [letter];
  }).flat(),
  // A signal moving through the dial.
  "radio-bar": Array.from({ length: 6 }, (_, line) =>
    wave("RADIOBAR", line * 170, 150, (i) => 1.25 + Math.cos(((i - line * 1.4) / 8) * Math.PI * 2)),
  ).flat(),
  // Headline and columns.
  "bar-info": [row("BAR", 0, 300), block(0, 330, 1000, 16), row("INFO", 376, 624)],
  // Cut and pasted.
  "digital-collage": [..."DIGITALCOLLAGE"].flatMap((text, i) => {
    const column = i % 4;
    const line = Math.floor(i / 4);
    const shift = line === 3 ? 240 : 0;
    const x = 20 + column * 240 + shift + [10, -6, 14, 0][(i * 3) % 4];
    const y = 20 + line * 240 + [8, 0, 18, -4][(i * 5) % 4];
    const turn = [-7, 5, -3, 9, -10, 3][i % 6];
    const inverted = i % 3 !== 1;
    return [
      ...(inverted ? [{ ...block(x, y, 226, 226), turn }] : []),
      { text, x: x + 32, y: y + 32, w: 162, h: 162, turn, tone: inverted ? ("paper" as const) : undefined },
    ];
  }),
  // Columns carrying a roof.
  lxxvi: [block(0, 0, 1000, 70), row("LXXVI", 105, 790), block(0, 930, 1000, 70)],
  // Nine letters, three rooms by three.
  domestico: [row("DOM", 0, 315), row("EST", 342, 315), row("ICO", 685, 315)],
  // One floor has its lights on.
  rezident: Array.from({ length: 5 }, (_, i) =>
    i === 2 ? [block(0, 400, 1000, 200), { text: "REZIDENT", x: 24, y: 424, w: 952, h: 152, tone: "paper" as const }] : [row("REZIDENT", i * 204 + 12, 160)],
  ).flat(),
  // A breaking-news band.
  "fos-media": [row("FOS", 0, 690), block(0, 730, 1000, 270), { text: "MEDIA", x: 40, y: 770, w: 920, h: 190, tone: "paper" }],
  // A month.
  calendar: [row("CALENDAR", 0, 190), ...grid(Array.from({ length: 31 }, (_, i) => String(i + 1)), 7, 34, 240)],
  // Light and shade.
  chiara: [
    block(500, 0, 500, 1000),
    ...["CH", "IA", "RA"].flatMap((pair, i) =>
      [...pair].map((text, side) => ({ text, x: 40 + side * 500, y: 40 + i * 313, w: 420, h: 293, tone: side ? ("paper" as const) : undefined })),
    ),
  ],
};

function stacked(title: string): Item[] {
  const words = title.toUpperCase().split(" ");
  const h = (1000 - 30 * (words.length - 1)) / words.length;
  return words.map((word, i) => row(word, i * (h + 30), h));
}

export function Letters({ text, x, y, w, h, tone }: Box & { text: string; tone?: Tone }) {
  const { size, wdth, scale } = fit(text, w, h);
  return (
    <text
      transform={`translate(${x.toFixed(1)} ${(y + h).toFixed(1)}) scale(${scale.toFixed(3)} 1)`}
      className={tone === "paper" ? "paper" : undefined}
      style={{ fontSize: `${size.toFixed(1)}px`, fontStretch: `${wdth}%` }}
    >
      {text}
    </text>
  );
}

export function Plate({ slug, title }: { slug: string; title: string }) {
  const items = plates[slug] ?? stacked(title);
  return (
    <svg className="plate-art" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
      {items.map(({ text, turn, ...box }, i) => (
        <g key={i} transform={turn ? `rotate(${turn} ${box.x + box.w / 2} ${box.y + box.h / 2})` : undefined}>
          {text ? (
            // The nested svg clips the letters while they rise into place.
            <svg x={box.x} y={box.y} width={box.w} height={box.h} viewBox={`0 0 ${box.w} ${box.h}`} preserveAspectRatio="none">
              <g className="rise" style={{ "--h": `${box.h}px`, "--d": `${Math.round((i / items.length) * 320)}ms` } as CSSProperties}>
                <Letters text={text} x={0} y={0} w={box.w} h={box.h} tone={box.tone} />
              </g>
            </svg>
          ) : (
            <rect x={box.x} y={box.y} width={box.w} height={box.h} className={box.tone === "paper" ? "paper" : undefined} />
          )}
        </g>
      ))}
    </svg>
  );
}
