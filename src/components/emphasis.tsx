/** Renders "plain *emphasised* plain", with the emphasis in the italic serif. */
export function Emphasis({ text, className = "" }: { text: string; className?: string }) {
  return text.split("*").map((part, index) =>
    index % 2 ? (
      // The serif runs small next to Outfit, so it is set slightly larger.
      <em key={index} className={`font-serif text-[1.09em] leading-none font-normal tracking-[-0.02em] ${className}`}>
        {part}
      </em>
    ) : (
      part
    ),
  );
}
