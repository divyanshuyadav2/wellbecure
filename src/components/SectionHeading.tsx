import type { ReactNode } from "react";
import { Reveal } from "./animations";

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "center",
  as: Tag = "h2",
}: {
  eyebrow: string;
  title: ReactNode;
  text?: ReactNode;
  align?: "center" | "left";
  as?: "h1" | "h2";
}) {
  const center = align === "center";
  // A page's main heading is on screen at load, so it is not faded in.
  const Wrap = Tag === "h1" ? "div" : Reveal;
  return (
    <Wrap className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-aqua ${center ? "justify-center" : ""}`}>
        <span className="h-px w-8 bg-aqua/60" aria-hidden="true" />
        {eyebrow}
        {center && <span className="h-px w-8 bg-aqua/60" aria-hidden="true" />}
      </p>
      <Tag className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">{title}</Tag>
      {text && <p className="mt-5 text-lg leading-relaxed text-muted">{text}</p>}
    </Wrap>
  );
}
