"use client";

import Image from "next/image";
import { Tilt } from "@/components/animations";
import { Icon } from "@/components/Icon";
import { enquiryHref, type Product } from "@/data/company";

export function ProductCard({ product, onView }: { product: Product; onView: (p: Product) => void }) {
  return (
    <Tilt className="h-full rounded-[1.75rem]" max={8}>
      {/* Glass layer sits behind the content so the content keeps its 3D depth. */}
      <div className="glass absolute inset-0 rounded-[1.75rem]" aria-hidden="true" />
      <article className="preserve-3d relative flex h-full flex-col p-4">
        <div className="preserve-3d relative h-60 rounded-2xl bg-white">
          <div
            aria-hidden="true"
            className="glow absolute inset-0 opacity-30 transition-opacity duration-500 group-hover/tilt:opacity-60"
            style={{ "--glow": product.accent } as React.CSSProperties}
          />
          <div className="pop-2 absolute inset-0 overflow-hidden rounded-2xl">
            <Image
              src={product.image}
              alt={`${product.name} pack`}
              fill
              sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 90vw"
              className="object-contain p-4 transition-transform duration-500 group-hover/tilt:scale-105"
            />
          </div>
          <div className="pop-2 absolute left-3 top-3 flex gap-1.5">
            <span className="rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-brand shadow-sm">{product.category}</span>
            {product.isNew && (
              <span className="rounded-full bg-accent-strong px-2.5 py-1 text-[11px] font-bold text-white shadow-sm">New</span>
            )}
          </div>
        </div>

        <div className="pop-1 flex flex-1 flex-col px-2 pb-1 pt-5">
          <h3 className="font-display text-2xl font-bold text-ink">{product.name}</h3>
          <p className="mt-1 text-sm font-semibold text-brand">{product.salt}</p>
          <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted">{product.description}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onView(product)}
              className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white px-4 py-2.5 text-sm font-semibold text-brand transition hover:border-brand hover:bg-sky-50"
            >
              <Icon name="cube" className="size-4" /> View in 3D
            </button>
            {product.buyUrl ? (
              <a
                href={product.buyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand to-aqua px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-sky-600/20 transition hover:-translate-y-0.5"
              >
                Buy on 1mg <Icon name="external" className="size-4" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            ) : (
              <a
                href={enquiryHref(product.name)}
                className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand"
              >
                <Icon name="mail" className="size-4" /> Enquire
              </a>
            )}
          </div>
        </div>
      </article>
    </Tilt>
  );
}
