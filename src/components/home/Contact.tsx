import { Reveal, Tilt } from "@/components/animations";
import { Icon, type IconName } from "@/components/Icon";
import { SectionHeading } from "@/components/SectionHeading";
import { COMPANY } from "@/data/company";

const CARDS: { icon: IconName; title: string; lines: string[]; href: string; action: string; external?: boolean }[] = [
  { icon: "phone", title: "Call us", lines: [COMPANY.phone], href: COMPANY.phoneHref, action: "Call now" },
  { icon: "mail", title: "Email us", lines: [COMPANY.email], href: `mailto:${COMPANY.email}`, action: "Write to us" },
  { icon: "pin", title: "Visit us", lines: [...COMPANY.addressLines], href: COMPANY.mapsUrl, action: "Open in Google Maps", external: true },
];

export function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-24 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Contact"
          title={
            <>
              Let&apos;s work together for <span className="text-gradient">better health</span>
            </>
          }
          text="Doctors, chemists, distributors and patients: reach out for product information, availability or partnerships."
        />
        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {CARDS.map((c, i) => (
            <Reveal as="li" key={c.title} delay={i * 0.1} className="h-full">
                <Tilt className="h-full rounded-[1.75rem]">
                  <div className="glass absolute inset-0 rounded-[1.75rem]" aria-hidden="true" />
                  <a
                    href={c.href}
                    target={c.external ? "_blank" : undefined}
                    rel={c.external ? "noopener noreferrer" : undefined}
                    className="preserve-3d relative flex h-full flex-col rounded-[1.75rem] p-7"
                  >
                    <span className="pop-2 grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-brand to-aqua text-white shadow-lg shadow-sky-600/30">
                      <Icon name={c.icon} className="size-6" />
                    </span>
                    <h3 className="pop-1 mt-6 font-display text-xl font-bold text-ink">{c.title}</h3>
                    <p className="pop-1 mt-2 flex-1 break-words leading-relaxed text-muted">
                      {c.lines.map((l) => (
                        <span key={l} className="block">
                          {l}
                        </span>
                      ))}
                    </p>
                    <span className="pop-1 mt-5 inline-flex items-center gap-2 font-semibold text-brand">
                      {c.action} <Icon name="arrow" className="size-4" />
                      {c.external && <span className="sr-only">(opens in a new tab)</span>}
                    </span>
                  </a>
                </Tilt>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
