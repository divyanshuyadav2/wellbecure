"use client";

import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { PackViewer } from "@/components/three";
import { CATEGORIES, enquiryHref, type Category, type Product } from "@/data/company";
import { ProductCard } from "./ProductCard";

type Filter = "All" | Category;

export function ProductGallery({
  products,
  filters = false,
  heading,
}: {
  products: Product[];
  filters?: boolean;
  /** Screen-reader heading for the list, when the page has no h2 above it. */
  heading?: string;
}) {
  const [filter, setFilter] = useState<Filter>("All");
  const [selected, setSelected] = useState<Product | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (selected && !d.open) d.showModal();
    if (!selected && d.open) d.close();
  }, [selected]);

  const shown = filter === "All" ? products : products.filter((p) => p.category === filter);

  return (
    <>
      {heading && <h2 className="sr-only">{heading}</h2>}
      {filters && (
        <LayoutGroup>
          <div role="group" aria-label="Filter by category" className="glass mx-auto mb-10 flex w-fit flex-wrap justify-center gap-1 rounded-full p-1.5">
            {(["All", ...CATEGORIES] as Filter[]).map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className="relative rounded-full px-4 py-2 text-sm font-semibold text-muted transition hover:text-ink aria-pressed:text-white sm:px-5"
              >
                {filter === f && (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-brand to-aqua"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {f}
                <span className="ml-1.5 text-xs opacity-70">
                  {f === "All" ? products.length : products.filter((p) => p.category === f).length}
                </span>
              </button>
            ))}
          </div>
        </LayoutGroup>
      )}

      <motion.ul layout className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((p, i) => (
            <motion.li
              key={p.slug}
              id={p.slug}
              layout
              className="scroll-mt-28 rounded-[1.75rem] target:ring-4 target:ring-sky-300"
              initial={{ opacity: 0, y: 50, rotateX: 25 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.1, ease: [0.21, 0.8, 0.25, 1] }}
              style={{ transformPerspective: 1200 }}
            >
              <ProductCard product={p} onView={setSelected} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <dialog
        ref={dialog}
        data-lenis-prevent
        onClose={() => setSelected(null)}
        onClick={(e) => e.target === e.currentTarget && setSelected(null)}
        aria-labelledby="viewer-title"
        className="m-auto w-[min(56rem,calc(100%-1.5rem))] max-h-[calc(100svh-2rem)] overflow-auto rounded-[2rem] bg-white p-0 text-ink shadow-2xl"
      >
        {selected && (
          <div className="grid md:grid-cols-[1.1fr_1fr]">
            <div className="relative h-80 bg-gradient-to-br from-sky-50 via-white to-teal-50 md:h-[30rem]">
              <PackViewer product={selected} className="absolute inset-0" />
              <p className="absolute bottom-3 left-0 right-0 text-center text-xs font-semibold text-muted">Drag to rotate</p>
            </div>
            <div className="flex flex-col p-6 sm:p-8">
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close"
                className="ml-auto grid size-10 place-items-center rounded-full bg-sky-50 text-ink transition hover:bg-sky-100"
              >
                <Icon name="close" className="size-5" />
              </button>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-aqua">{selected.category}</p>
              <h2 id="viewer-title" className="mt-2 font-display text-3xl font-bold">
                {selected.name}
              </h2>
              <p className="mt-2 font-semibold text-brand">{selected.salt}</p>
              <p className="mt-4 leading-relaxed text-muted">{selected.description}</p>
              <div className="mt-auto flex flex-wrap gap-2 pt-8">
                {selected.buyUrl && (
                  <a
                    href={selected.buyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand to-aqua px-5 py-3 font-semibold text-white"
                  >
                    Buy on 1mg <Icon name="external" className="size-4" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                )}
                <a href={enquiryHref(selected.name)} className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 font-semibold text-white">
                  <Icon name="mail" className="size-4" /> Enquire
                </a>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
