import { Reveal, Tilt } from "@/components/animations";
import { Icon } from "@/components/Icon";
import { SectionHeading } from "@/components/SectionHeading";
import { PILLARS } from "@/data/company";

export function Pillars() {
  return (
    <section className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Why Wellbecure"
          title={
            <>
              Leading pharma, <span className="text-gradient">built on care</span>
            </>
          }
          text="What sets us apart is simple: we hold ourselves to the highest standards, and we never lose sight of the patient."
        />
        <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map((p, i) => (
            <Reveal as="li" key={p.title} delay={(i % 3) * 0.1} className="h-full">
                <Tilt className="h-full rounded-[1.75rem]">
                  <div className="glass absolute inset-0 rounded-[1.75rem]" aria-hidden="true" />
                  <div className="preserve-3d relative p-7">
                    <span className="pop-2 grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-sky-100 to-teal-100 text-brand ring-1 ring-white">
                      <Icon name={p.icon} className="size-7" />
                    </span>
                    <h3 className="pop-1 mt-6 font-display text-xl font-bold text-ink">{p.title}</h3>
                    <p className="pop-1 mt-2 leading-relaxed text-muted">{p.text}</p>
                  </div>
                </Tilt>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
