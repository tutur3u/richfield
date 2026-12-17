type Tone = "accent" | "muted" | "ink-on-green" | "ink";

const toneClass: Record<Tone, string> = {
  accent: "text-accent-ink",
  muted: "text-ink-soft",
  "ink-on-green": "text-cream",
  ink: "text-ink",
};

export function Eyebrow({
  children,
  tone = "accent",
  as: Tag = "span",
  className = "",
}: {
  children: React.ReactNode;
  tone?: Tone;
  as?: "span" | "p" | "div";
  className?: string;
}) {
  return (
    <Tag
      className={`inline-block text-[11px] font-bold uppercase tracking-[0.12em] ${toneClass[tone]} ${className}`}
    >
      {children}
    </Tag>
  );
}
