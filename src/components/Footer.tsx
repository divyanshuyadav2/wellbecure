import Image from "next/image";
import Link from "next/link";
import { COMPANY } from "@/data/company";
import { Icon } from "./Icon";

export function Footer() {
  return (
    <footer className="relative mt-10 overflow-hidden bg-ink text-sky-100">
      <div aria-hidden="true" className="glow absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 opacity-40" style={{ "--glow": "#0ea5e9" } as React.CSSProperties} />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1.2fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid size-14 place-items-center rounded-2xl bg-white">
              <Image src="/img/logo.png" alt="" width={46} height={38} className="h-9 w-auto" />
            </span>
            <span>
              <span className="block font-display text-xl font-bold text-white">{COMPANY.name}</span>
              <span className="text-sm text-sky-200/80">Established {COMPANY.founded} · Kandivali, Mumbai</span>
            </span>
          </div>
          <p className="mt-5 max-w-sm font-display text-2xl font-semibold text-white">
            “{COMPANY.tagline}.”
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-300">Explore</h2>
          <ul className="mt-4 grid gap-2.5">
            {[
              ["/", "Home"],
              ["/#about", "About us"],
              ["/products", "Products"],
              ["/new-launches", "New launches"],
              ["/#contact", "Contact"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="transition hover:text-white">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-300">Get in touch</h2>
          <ul className="mt-4 grid gap-3">
            <li>
              <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-3 transition hover:text-white">
                <Icon name="mail" className="size-5 text-sky-300" /> {COMPANY.email}
              </a>
            </li>
            <li>
              <a href={COMPANY.phoneHref} className="flex items-center gap-3 transition hover:text-white">
                <Icon name="phone" className="size-5 text-sky-300" /> {COMPANY.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Icon name="pin" className="size-5 shrink-0 text-sky-300" />
              <address className="not-italic">
                {COMPANY.addressLines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </address>
            </li>
            {COMPANY.facebook && (
              <li>
                <a href={COMPANY.facebook} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 transition hover:text-white">
                  <Icon name="facebook" className="size-5 text-sky-300" /> Facebook
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>
      <div className="relative border-t border-white/10 px-5 py-5 text-center text-sm text-sky-200/70">
        © {COMPANY.name}. All rights reserved.
      </div>
    </footer>
  );
}
