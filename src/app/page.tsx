import Link from "next/link";
import { About } from "@/components/home/About";
import { Contact } from "@/components/home/Contact";
import { DivisionCard } from "@/components/home/DivisionCard";
import { Hero } from "@/components/home/Hero";
import { Journey } from "@/components/home/Journey";
import { Marquee } from "@/components/home/Marquee";
import { NewLaunchTeaser } from "@/components/home/NewLaunchTeaser";
import { Pillars } from "@/components/home/Pillars";
import { VisionMission } from "@/components/home/VisionMission";
import { Icon } from "@/components/Icon";
import { ProductGallery } from "@/components/products/ProductGallery";
import { SectionHeading } from "@/components/SectionHeading";
import { DIVISIONS, FEATURED } from "@/data/company";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <About />
      <Journey />
      <Pillars />
      <VisionMission />

      <section id="divisions" className="relative scroll-mt-24 py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Divisions"
            title={
              <>
                Specialised care, <span className="text-gradient">focused expertise</span>
              </>
            }
          />
          <div className="mt-14 grid gap-10">
            {DIVISIONS.map((d, i) => (
              <DivisionCard key={d.name} division={d} flip={i % 2 === 1} />
            ))}
          </div>
        </div>
      </section>

      <section id="best-products" className="relative scroll-mt-24 py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Best products"
            title={
              <>
                Our <span className="text-gradient">most-loved</span> products
              </>
            }
            text="Popular picks from the Wellbecure range, also available to order online. Tap “View in 3D” to turn any pack around."
          />
          <div className="mt-14">
            <ProductGallery products={FEATURED} />
          </div>
          <div className="mt-12 text-center">
            <Link
              href="/products"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-7 py-4 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand"
            >
              View all products <Icon name="arrow" className="size-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      <NewLaunchTeaser />
      <Contact />
    </>
  );
}
