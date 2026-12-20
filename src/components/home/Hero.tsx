"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { SplitText } from "@/components/animations";
import { Icon } from "@/components/Icon";
import { COMPANY, INTRO, PRODUCTS } from "@/data/company";

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.21, 0.8, 0.25, 1] as const },
});

export function Hero() {
  return (
    <section className="relative flex min-h-svh items-center overflow-hidden">
      {/* Soft wash so text stays readable over the 3D scene on small screens. */}
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-paper/85 via-paper/75 to-paper/10 lg:bg-gradient-to-r lg:from-paper/80 lg:via-paper/20 lg:to-transparent" />

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-28 pt-32 sm:px-8">
        <div className="max-w-2xl">
          <motion.p {...rise(0.05)} className="glass inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-brand">
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-aqua-bright opacity-70" />
              <span className="relative inline-flex size-2.5 rounded-full bg-aqua" />
            </span>
            Established {COMPANY.founded} · Mumbai, India
          </motion.p>

          <h1 className="mt-7 font-display text-[clamp(3.3rem,11vw,7.6rem)] font-extrabold uppercase leading-[0.92] tracking-tight">
            <SplitText text="We feel," className="block text-ink" delay={0.15} />
            <SplitText text="we heal." className="block" letterClassName="text-gradient" delay={0.5} />
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
            {INTRO}
          </p>

          <motion.div {...rise(1.05)} className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/products"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand to-aqua px-7 py-4 font-semibold text-white shadow-xl shadow-sky-600/25 transition hover:-translate-y-0.5 hover:shadow-2xl"
            >
              Explore our products
              <Icon name="arrow" className="size-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/new-launches" className="glass inline-flex items-center gap-2 rounded-full px-7 py-4 font-semibold text-ink transition hover:-translate-y-0.5">
              <Icon name="sparkle" className="size-5 text-accent" /> New launches
            </Link>
          </motion.div>

          <motion.dl {...rise(1.2)} className="mt-12 flex flex-wrap gap-x-10 gap-y-4">
            {[
              [String(COMPANY.founded), "Established"],
              [`${PRODUCTS.length}`, "Products"],
              ["Pan India", "Presence"],
            ].map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse">
                <dt className="text-sm font-medium text-muted">{label}</dt>
                <dd className="font-display text-3xl font-bold text-ink">{value}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </div>

      {/* Floating info chips beside the helix (desktop only). */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
        <motion.div {...rise(1.4)} className="absolute right-[6%] top-[24%]">
          <div className="float-y glass flex items-center gap-3 rounded-2xl px-4 py-3">
            <span className="grid size-10 place-items-center rounded-xl bg-rose-100 text-rose-600"><Icon name="heart" className="size-5" /></span>
            <span className="text-sm font-semibold text-ink">Gastroenterology<br /><span className="font-medium text-muted">Dedicated division</span></span>
          </div>
        </motion.div>
        <motion.div {...rise(1.6)} className="absolute bottom-[20%] right-[30%]">
          <div className="float-y glass flex items-center gap-3 rounded-2xl px-4 py-3" style={{ animationDelay: "-2.5s" }}>
            <span className="grid size-10 place-items-center rounded-xl bg-teal-100 text-aqua"><Icon name="shield" className="size-5" /></span>
            <span className="text-sm font-semibold text-ink">Quality first<br /><span className="font-medium text-muted">Patient-centric care</span></span>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        {...rise(1.8)}
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-muted sm:flex"
      >
        Scroll
        <span className="flex h-10 w-6 justify-center rounded-full border-2 border-muted/40 pt-2">
          <motion.span
            className="block size-1.5 rounded-full bg-brand"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />
        </span>
      </motion.a>
    </section>
  );
}
