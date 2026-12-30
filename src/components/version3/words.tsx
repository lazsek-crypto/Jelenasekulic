/** Each word can take its own line on narrow screens. */
export function Words({ text }: { text: string }) {
  return text.split(" ").map((word, i) => (
    <span key={i}>
      {i > 0 && " "}
      {word}
    </span>
  ));
}
