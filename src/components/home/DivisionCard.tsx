"use client";

import Link from "next/link";
import { useState } from "react";
import { Reveal } from "@/components/animations";
import { Icon } from "@/components/Icon";
import { StomachScene } from "@/components/three";
import type { Division } from "@/data/company";

/** One division with its 3D model. Reused for every entry in DIVISIONS. */
export function DivisionCard({ division, flip = false }: { division: Division; flip?: boolean }) {
  const [hovered, setHovered] = useState(false);
  return (
    <Reveal>
      <article
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        className={`glass group grid overflow-hidden rounded-[2rem] transition-shadow duration-500 hover:shadow-2xl hover:shadow-rose-300/30 lg:grid-cols-2 ${flip ? "lg:[direction:rtl]" : ""}`}
      >
        <div className="relative h-80 bg-gradient-to-br from-rose-50 via-white to-sky-50 sm:h-[26rem] [direction:ltr]">
          <div
            aria-hidden="true"
            className="glow absolute inset-[12%] opacity-50 transition-all duration-700 group-hover:inset-[4%] group-hover:opacity-75"
            style={{ "--glow": "#fda4af" } as React.CSSProperties}
          />
          <StomachScene hovered={hovered} className="absolute inset-0" />
        </div>
        <div className="flex flex-col justify-center p-8 sm:p-12 [direction:ltr]">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-aqua">Division</p>
          <h3 className="mt-3 font-display text-4xl font-bold text-ink">{division.name}</h3>
          <p className="mt-5 text-lg leading-relaxed text-muted">{division.text}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {division.points.map((p) => (
              <li key={p} className="rounded-full bg-white px-3.5 py-1.5 text-sm font-semibold text-brand ring-1 ring-sky-100">
                {p}
              </li>
            ))}
          </ul>
          <Link
            href={division.href}
            className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-gradient-to-r from-rose-500 to-accent px-7 py-3.5 font-semibold text-white shadow-lg shadow-rose-500/25 transition hover:-translate-y-0.5"
          >
            View products <Icon name="arrow" className="size-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </article>
    </Reveal>
  );
}
