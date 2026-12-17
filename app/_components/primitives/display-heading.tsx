type Level = 1 | 2 | 3;

const sizeClass: Record<Level, string> = {
  1: "text-[clamp(36px,5vw,64px)] leading-[1.2] tracking-[-0.01em]",
  2: "text-[clamp(30px,3.8vw,52px)] leading-[1.2] tracking-[-0.01em]",
  3: "text-[clamp(22px,2.4vw,34px)] leading-[1.2] tracking-[-0.01em]",
};

function parseItalics(text: string): Array<{ text: string; italic: boolean }> {
  const out: Array<{ text: string; italic: boolean }> = [];
  let i = 0;
  while (i < text.length) {
    const open = text.indexOf("*", i);
    if (open === -1) {
      out.push({ text: text.slice(i), italic: false });
      break;
    }
    if (open > i) out.push({ text: text.slice(i, open), italic: false });
    const close = text.indexOf("*", open + 1);
    if (close === -1) {
      out.push({ text: text.slice(open), italic: false });
      break;
    }
    out.push({ text: text.slice(open + 1, close), italic: true });
    i = close + 1;
  }
  return out;
}

type Props = {
  level: Level;
  children: string;
  id?: string;
  tone?: "ink" | "white" | "accent";
  className?: string;
  italicTone?: "accent" | "ink" | "white";
};

const toneClass = { ink: "text-ink", white: "text-paper", accent: "text-accent-ink" };

export function DisplayHeading({
  level,
  children,
  id,
  tone = "ink",
  italicTone = "accent",
  className = "",
}: Props) {
  const Tag = (`h${level}` as unknown) as keyof React.JSX.IntrinsicElements;
  const segments = parseItalics(children);
  return (
    <Tag
      id={id}
      className={`font-display ${sizeClass[level]} ${toneClass[tone]} ${className}`}
    >
      {segments.map((s, idx) =>
        s.italic ? (
          <em key={idx} className={`${toneClass[italicTone]}`}>
            {s.text}
          </em>
        ) : (
          <span key={idx}>{s.text}</span>
        ),
      )}
    </Tag>
  );
}
