import { CountUp, Reveal, Tilt } from "@/components/animations";
import { Icon, type IconName } from "@/components/Icon";
import { SectionHeading } from "@/components/SectionHeading";
import { NetworkScene } from "@/components/three";
import { ABOUT, CATEGORIES, COMPANY, MOTTO, PRODUCTS } from "@/data/company";

const STATS: { icon: IconName; value: React.ReactNode; label: string }[] = [
  { icon: "rocket", value: <CountUp from={2000} to={COMPANY.founded} />, label: "Established in Kandivali, Mumbai" },
  { icon: "pill", value: <CountUp to={PRODUCTS.length} />, label: "Products in our portfolio" },
  { icon: "flask", value: <CountUp to={CATEGORIES.length} />, label: "Therapy areas we serve" },
  { icon: "globe", value: "Pan India", label: "Presence across the country" },
];

export function About() {
  return (
    <section id="about" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow={`Since ${COMPANY.founded}`}
          title={
            <>
              Welcome to <span className="text-gradient">Wellbecure Pharmaceuticals</span>
            </>
          }
          text="A young, fast-moving pharma company from Mumbai, growing into a leading name in patient-first healthcare."
        />

        <div className="mt-16 grid items-stretch gap-8 lg:grid-cols-2">
          <Reveal className="glass rounded-[2rem] p-7 sm:p-10">
            <div className="grid gap-5 text-[17px] leading-relaxed text-muted">
              {ABOUT.map((p, i) => (
                <p key={i} className={i === 0 ? "text-xl font-semibold text-ink" : ""}>
                  {p}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.15} className="relative min-h-[22rem] overflow-hidden rounded-[2rem] bg-gradient-to-br from-white via-sky-50 to-teal-50 shadow-xl shadow-sky-900/10 ring-1 ring-white">
            <NetworkScene className="absolute inset-0" />
            <div className="pointer-events-none absolute left-5 top-5 rounded-full bg-white/85 px-4 py-2 text-sm font-semibold text-ink shadow-sm">
              <span className="mr-2 inline-block size-2.5 rounded-full bg-accent" aria-hidden="true" />
              Headquarters · Mumbai
            </div>
            <div className="pointer-events-none absolute bottom-5 left-5 right-5">
              <p className="font-display text-2xl font-bold text-ink">Pan India presence</p>
              <p className="text-sm text-muted">From one city to patients across the country.</p>
            </div>
          </Reveal>
        </div>

        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal as="li" key={s.label} delay={i * 0.1}>
                <Tilt className="h-full rounded-3xl" max={12}>
                  <div className="glass absolute inset-0 rounded-3xl" aria-hidden="true" />
                  <div className="preserve-3d relative p-6">
                    <span className="pop-2 grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-bright to-aqua-bright text-white shadow-lg shadow-sky-500/30">
                      <Icon name={s.icon} />
                    </span>
                    <p className="pop-1 mt-5 font-display text-4xl font-extrabold text-ink">{s.value}</p>
                    <p className="pop-1 mt-1 text-sm font-medium text-muted">{s.label}</p>
                  </div>
                </Tilt>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-16 text-center">
          <p className="mx-auto max-w-4xl font-display text-3xl font-bold leading-snug text-ink sm:text-4xl">
            “<span className="text-gradient">{MOTTO}</span>”
          </p>
        </Reveal>
      </div>
    </section>
  );
}
