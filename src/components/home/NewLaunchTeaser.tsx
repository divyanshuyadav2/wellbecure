import Link from "next/link";
import { Reveal } from "@/components/animations";
import { Icon } from "@/components/Icon";
import { PackViewer } from "@/components/three";
import { NEW_LAUNCHES } from "@/data/company";

export function NewLaunchTeaser() {
  const hero = NEW_LAUNCHES[0];
  if (!hero) return null;
  return (
    <section className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-ink via-sky-900 to-teal-900 text-white shadow-2xl shadow-sky-900/30">
          <div aria-hidden="true" className="glow absolute -left-32 -top-32 size-[32rem] opacity-40" style={{ "--glow": "#38bdf8" } as React.CSSProperties} />
          <div aria-hidden="true" className="glow absolute -bottom-40 right-0 size-[36rem] opacity-35" style={{ "--glow": "#2dd4bf" } as React.CSSProperties} />
          <div className="relative grid items-center lg:grid-cols-2">
            <div className="p-8 sm:p-12 lg:p-16">
              <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.25em] text-sky-200 ring-1 ring-white/20">
                <Icon name="sparkle" className="size-4 text-accent" /> New launches
              </p>
              <h2 className="mt-6 font-display text-4xl font-bold leading-tight sm:text-5xl">
                Fresh from our pipeline
              </h2>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-sky-100/85">
                The latest additions to the Wellbecure range, created to meet the evolving needs of modern healthcare.
              </p>
              <ul className="mt-7 flex flex-wrap gap-2">
                {NEW_LAUNCHES.map((p) => (
                  <li key={p.slug} className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold ring-1 ring-white/20">
                    {p.name}
                  </li>
                ))}
              </ul>
              <Link
                href="/new-launches"
                className="mt-9 inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 font-semibold text-ink transition hover:-translate-y-0.5 hover:shadow-xl"
              >
                See all new launches <Icon name="arrow" className="size-5" />
              </Link>
            </div>
            <div className="relative h-80 sm:h-[30rem]">
              <PackViewer product={hero} className="absolute inset-0" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
