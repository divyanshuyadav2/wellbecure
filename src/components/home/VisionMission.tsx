import { FlipIn, Tilt } from "@/components/animations";
import { Icon, type IconName } from "@/components/Icon";
import { SectionHeading } from "@/components/SectionHeading";
import { MISSION, VISION } from "@/data/company";

const CARDS: { n: string; title: string; text: string; icon: IconName; tone: string; glow: string }[] = [
  { n: "01", title: "Vision", text: VISION, icon: "eye", tone: "from-brand-bright to-blue-600", glow: "#7dd3fc" },
  { n: "02", title: "Mission", text: MISSION, icon: "target", tone: "from-aqua-bright to-emerald-500", glow: "#5eead4" },
];

export function VisionMission() {
  return (
    <section id="vision" className="relative scroll-mt-24 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="What drives us"
          title={
            <>
              Vision &amp; <span className="text-gradient">Mission</span>
            </>
          }
        />
        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {CARDS.map((c, i) => (
            <FlipIn key={c.title} delay={i * 0.15}>
              <Tilt className="h-full rounded-[2rem]" max={9}>
                <div className="glass absolute inset-0 overflow-hidden rounded-[2rem]" aria-hidden="true">
                  <div className="glow absolute -right-24 -top-24 size-80 opacity-40" style={{ "--glow": c.glow } as React.CSSProperties} />
                </div>
                <div className="preserve-3d relative p-8 sm:p-10">
                  <div className="preserve-3d relative h-28">
                    {/* layered 3D badge */}
                    <span aria-hidden="true" className={`absolute left-0 top-0 size-24 rounded-[1.6rem] bg-gradient-to-br ${c.tone} opacity-25`} style={{ transform: "translateZ(10px) rotate(-8deg)" }} />
                    <span aria-hidden="true" className={`absolute left-0 top-0 size-24 rounded-[1.6rem] bg-gradient-to-br ${c.tone} opacity-45`} style={{ transform: "translateZ(30px) rotate(-3deg)" }} />
                    <span className={`absolute left-0 top-0 grid size-24 place-items-center rounded-[1.6rem] bg-gradient-to-br ${c.tone} text-white shadow-xl`} style={{ transform: "translateZ(60px)" }}>
                      <Icon name={c.icon} className="size-11" strokeWidth={1.6} />
                    </span>
                    <span aria-hidden="true" className="pop-1 absolute right-0 top-0 font-display text-6xl font-extrabold text-sky-100">
                      {c.n}
                    </span>
                  </div>
                  <h3 className="pop-1 mt-6 font-display text-3xl font-bold text-ink">{c.title}</h3>
                  <span aria-hidden="true" className={`pop-1 mt-4 block h-1 w-16 rounded-full bg-gradient-to-r ${c.tone}`} />
                  <p className="pop-1 mt-5 text-lg leading-relaxed text-muted">{c.text}</p>
                </div>
              </Tilt>
            </FlipIn>
          ))}
        </div>
      </div>
    </section>
  );
}
