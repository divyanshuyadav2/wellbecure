"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { COMPANY } from "@/data/company";
import { Icon } from "./Icon";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/new-launches", label: "New Launches" },
  { href: "/#contact", label: "Contact" },
];

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => (href.includes("#") ? false : href === pathname);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <nav
        aria-label="Main"
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-3 py-2 transition-all duration-500 sm:px-5 ${
          scrolled ? "glass-blur" : "glass-blur !bg-white/55 !shadow-none"
        }`}
      >
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Image src="/img/logo.png" alt="" width={46} height={38} priority className="h-9 w-auto" />
          <span className="leading-tight">
            <span className="block font-display text-lg font-bold tracking-tight text-ink">{COMPANY.short}</span>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">Pharmaceuticals</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={isActive(l.href) ? "page" : undefined}
                className="relative rounded-full px-4 py-2 text-sm font-semibold text-muted transition hover:text-ink aria-[current=page]:text-brand"
              >
                {isActive(l.href) && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-sky-100" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
                )}
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <a
          href={COMPANY.phoneHref}
          className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-brand to-aqua px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-sky-600/25 transition hover:-translate-y-0.5 hover:shadow-xl lg:inline-flex"
        >
          <Icon name="phone" className="size-4" /> {COMPANY.phone}
        </a>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="glass grid size-11 place-items-center rounded-xl text-ink lg:hidden"
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="glass-blur mx-auto mt-2 max-w-7xl rounded-2xl p-3 lg:hidden"
          >
            <ul className="grid gap-1">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive(l.href) ? "page" : undefined}
                    className="block rounded-xl px-4 py-3 font-semibold text-ink hover:bg-sky-50 aria-[current=page]:bg-sky-100 aria-[current=page]:text-brand"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <a href={COMPANY.phoneHref} className="mt-1 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand to-aqua px-4 py-3 font-semibold text-white">
                  <Icon name="phone" className="size-4" /> Call {COMPANY.phone}
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
