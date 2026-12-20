import type { Metadata } from "next";
import { Reveal } from "@/components/animations";
import { Icon } from "@/components/Icon";
import { ProductGallery } from "@/components/products/ProductGallery";
import { SectionHeading } from "@/components/SectionHeading";
import { COMPANY, PRODUCTS, enquiryHref } from "@/data/company";

export const metadata: Metadata = {
  title: "Our Products",
  description: `Explore the ${COMPANY.name} range: gastro care, clinical nutrition, vitamins and wellness products including Dopivit, Tocofre, Dotex, Reywell, Innowell, Zwell and Laxit-90.`,
  alternates: { canonical: "/products" },
};

const itemList = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: PRODUCTS.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Product",
      name: p.name,
      description: `${p.salt}. ${p.description}`,
      image: `${COMPANY.url}${p.image}`,
      brand: { "@type": "Brand", name: COMPANY.short },
    },
  })),
};

export default function ProductsPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-36 sm:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList) }} />
      <SectionHeading
        as="h1"
        eyebrow="Our range"
        title={
          <>
            Our <span className="text-gradient">Products</span>
          </>
        }
        text="Quality medicines and nutrition for digestive health, recovery and everyday wellness. Filter by category, and view any pack in 3D."
      />
      <div className="mt-12">
        <ProductGallery products={PRODUCTS} filters heading="All products" />
      </div>

      <Reveal className="glass mt-20 flex flex-col items-center gap-5 rounded-[2rem] p-8 text-center sm:flex-row sm:p-10 sm:text-left">
        <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand to-aqua text-white">
          <Icon name="stethoscope" className="size-8" />
        </span>
        <div className="flex-1">
          <h2 className="font-display text-2xl font-bold text-ink">For doctors, chemists and distributors</h2>
          <p className="mt-1 text-muted">Ask us for detailed product information, availability or partnership terms.</p>
        </div>
        <a href={enquiryHref("products")} className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 font-semibold text-white transition hover:bg-brand">
          <Icon name="mail" className="size-5" /> Send an enquiry
        </a>
      </Reveal>
    </div>
  );
}
