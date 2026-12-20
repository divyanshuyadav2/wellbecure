"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { Reveal } from "@/components/animations";
import { SectionHeading } from "@/components/SectionHeading";
import { COMPANY, JOURNEY } from "@/data/company";

/** Timeline whose line fills in as you scroll through it. */
export function Journey() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Our journey"
          title={
            <>
              From Kandivali in {COMPANY.founded} <span className="text-gradient">to all of India</span>
            </>
          }
          text="A few years in, and already trusted by healthcare professionals across the country."
        />

        <ol ref={ref} className="relative mt-16 grid gap-10 pl-10 md:grid-cols-4 md:gap-6 md:pl-0 md:pt-12">
          {/* track + animated fill: vertical on phones, horizontal on larger screens */}
          <span aria-hidden="true" className="absolute bottom-2 left-[15px] top-2 w-[3px] rounded-full bg-sky-100 md:bottom-auto md:left-2 md:right-2 md:top-[17px] md:h-[3px] md:w-auto" />
          <motion.span
            aria-hidden="true"
            style={{ scaleY: progress }}
            className="absolute bottom-2 left-[15px] top-2 w-[3px] origin-top rounded-full bg-gradient-to-b from-brand-bright to-aqua-bright md:hidden"
          />
          <motion.span
            aria-hidden="true"
            style={{ scaleX: progress }}
            className="absolute left-2 right-2 top-[17px] hidden h-[3px] origin-left rounded-full bg-gradient-to-r from-brand-bright to-aqua-bright md:block"
          />

          {JOURNEY.map((j, i) => (
            <Reveal as="li" key={j.title} delay={i * 0.12} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-10 top-0 grid size-[34px] place-items-center rounded-full bg-white shadow-md ring-4 ring-sky-100 md:-top-12 md:left-0"
                >
                  <span className="size-3 rounded-full bg-gradient-to-br from-brand-bright to-aqua" />
                </span>
                <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-aqua">{j.step}</p>
                <h3 className="mt-2 font-display text-xl font-bold text-ink">{j.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{j.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
