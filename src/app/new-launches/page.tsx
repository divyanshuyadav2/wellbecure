import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/animations";
import { Icon } from "@/components/Icon";
import { SectionHeading } from "@/components/SectionHeading";
import { PackViewer } from "@/components/three";
import { COMPANY, NEW_LAUNCHES, enquiryHref } from "@/data/company";

export const metadata: Metadata = {
  title: "New Launches",
  description: `The latest launches from ${COMPANY.name}: ${NEW_LAUNCHES.map((p) => p.name).join(", ")}.`,
  alternates: { canonical: "/new-launches" },
};

export default function NewLaunchesPage() {
  return (
    <div className="pb-24 pt-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          as="h1"
          eyebrow="Just launched"
          title={
            <>
              New <span className="text-gradient">Launches</span>
            </>
          }
          text="The newest additions to the Wellbecure portfolio, each developed to meet a real need in modern healthcare. Drag any pack to turn it around."
        />
      </div>

      <div className="mx-auto mt-16 grid max-w-7xl gap-12 px-5 sm:px-8">
        {NEW_LAUNCHES.map((p, i) => (
          <Reveal key={p.slug} initial={i === 0 ? false : undefined}>
            <article id={p.slug} className="glass grid scroll-mt-28 items-center overflow-hidden rounded-[2.5rem] lg:grid-cols-2">
              <div className={`relative h-80 bg-gradient-to-br from-white via-sky-50 to-teal-50 sm:h-[28rem] ${i % 2 ? "lg:order-2" : ""}`}>
                <div aria-hidden="true" className="glow absolute inset-[12%] opacity-35" style={{ "--glow": p.accent } as React.CSSProperties} />
                <PackViewer product={p} className="absolute inset-0" />
                <span className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-accent-strong px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg">
                  <Icon name="sparkle" className="size-4" /> New
                </span>
              </div>
              <div className="p-8 sm:p-12">
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-aqua">{p.category}</p>
                <h2 className="mt-3 font-display text-4xl font-bold text-ink sm:text-5xl">{p.name}</h2>
                <p className="mt-3 text-lg font-semibold text-brand">{p.salt}</p>
                <p className="mt-5 text-lg leading-relaxed text-muted">{p.description}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  {p.buyUrl && (
                    <a
                      href={p.buyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand to-aqua px-6 py-3.5 font-semibold text-white shadow-lg shadow-sky-600/25 transition hover:-translate-y-0.5"
                    >
                      Buy on 1mg <Icon name="external" className="size-4" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  )}
                  <a href={enquiryHref(p.name)} className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand">
                    <Icon name="mail" className="size-5" /> Enquire about {p.name}
                  </a>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <div className="mx-auto mt-20 max-w-7xl px-5 text-center sm:px-8">
        <Reveal>
          <p className="font-display text-2xl font-bold text-ink">Looking for the full range?</p>
          <Link
            href="/products"
            className="group mt-5 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-4 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand"
          >
            View all products <Icon name="arrow" className="size-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </div>
  );
}
