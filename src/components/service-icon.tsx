/** Four small drawings made only from the parts of the ć: an arc and an accent. */
const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 13 };
const accent = { fill: "none", stroke: "var(--accent)", strokeWidth: 13, strokeLinecap: "round" as const };

const drawings = [
  <g key="identity" transform="translate(-22 0)">
    <path d="M78 52A28 28 0 1 0 78 88" {...stroke} />
    <path d="M56 26L68 11" {...accent} />
  </g>,
  <g key="interface">
    <rect x="7" y="22" width="106" height="66" rx="33" {...stroke} />
    <path d="M74 62L86 47" {...accent} />
  </g>,
  <g key="direction">
    <path d="M8 40A32 32 0 0 1 40 8M80 8A32 32 0 0 1 112 40M112 70A32 32 0 0 1 80 102M40 102A32 32 0 0 1 8 70" {...stroke} />
    <path d="M54 62L66 47" {...accent} />
  </g>,
  <g key="systems">
    {[0, 1, 2].flatMap((x) =>
      [0, 1, 2].map((y) => (
        <path key={`${x}${y}`} d={`M${14 + x * 40} ${26 + y * 36}L${26 + x * 40} ${11 + y * 36}`} {...(x + y === 2 ? accent : { ...accent, stroke: "currentColor" })} />
      )),
    )}
  </g>,
];

export function ServiceIcon({ index }: { index: number }) {
  return (
    <svg viewBox="0 0 120 110" className="h-24 w-auto shrink-0 lg:h-32" aria-hidden="true">
      {drawings[index]}
    </svg>
  );
}
