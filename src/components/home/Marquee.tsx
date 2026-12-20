import { Icon } from "@/components/Icon";
import { PRODUCTS } from "@/data/company";

/** Slow sliding ribbon of product names. */
export function Marquee() {
  const items = [...PRODUCTS.map((p) => p.name), "We feel, we heal"];
  const row = [...items, ...items];
  return (
    <div className="marquee-wrap relative -rotate-2 overflow-hidden border-y border-white/60 bg-gradient-to-r from-brand via-sky-600 to-aqua py-4 shadow-xl shadow-sky-700/20">
      <ul className="marquee flex w-max items-center gap-8 pr-8" aria-label="Our products">
        {row.map((name, i) => (
          <li
            key={i}
            aria-hidden={i >= items.length ? "true" : undefined}
            className="flex items-center gap-8 whitespace-nowrap font-display text-xl font-bold uppercase tracking-wide text-white sm:text-2xl"
          >
            {name}
            <Icon name="pill" className="size-5 text-sky-200" />
          </li>
        ))}
      </ul>
    </div>
  );
}
