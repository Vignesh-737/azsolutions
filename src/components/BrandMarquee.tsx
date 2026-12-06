import React from "react";
import Image from "next/image";
import { BRANDS_ROW_1, BRANDS_ROW_2, type BrandItem } from "@/data/brands";
import { DirectionalReveal } from "./MotionPrimitives";

function MarqueeTrack({
  brands,
  direction,
}: {
  brands: BrandItem[];
  direction: "ltr" | "rtl";
}) {
  const items = [...brands, ...brands];

  return (
    <div className="marquee-wrapper relative flex overflow-hidden touch-pan-y select-none">
      {/* Soft Edge Fade Masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#F8FAFC] to-transparent sm:w-24"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#F8FAFC] to-transparent sm:w-24"
      />

      <div
        className={`flex w-max items-center gap-3 py-2 sm:gap-6 ${
          direction === "ltr" ? "animate-marquee-ltr" : "animate-marquee-rtl"
        }`}
      >
        {items.map((brand, index) => (
          <div
            key={`${brand.id}-${index}`}
            title={`${brand.name} — ${brand.category}`}
            className="group flex h-16 w-32 shrink-0 items-center justify-center rounded-xl border border-slate-200/80 bg-white/90 px-4 py-2.5 shadow-sm backdrop-blur-sm transition-all duration-300 hover:border-[#2563EB]/40 hover:shadow-md sm:h-22 sm:w-44 sm:rounded-2xl sm:px-5 sm:py-3"
          >
            <Image
              src={brand.logo}
              alt={`${brand.name} — ${brand.category}`}
              width={132}
              height={42}
              className="max-h-8 w-auto max-w-[104px] object-contain grayscale opacity-65 transition-all duration-300 group-hover:scale-105 group-hover:grayscale-0 group-hover:opacity-100 sm:max-h-10 sm:max-w-[128px]"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function BrandMarquee() {
  return (
    <section
      aria-labelledby="brands-heading"
      className="overflow-x-clip border-y border-slate-200/70 bg-[#F8FAFC] py-12 sm:py-18"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <DirectionalReveal direction="up">
          <div className="mx-auto max-w-2xl text-center">
            <h2
              id="brands-heading"
              className="text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl"
            >
              Brands &amp; Technologies
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Explore popular brands in security, surveillance and smart automation.
            </p>
          </div>
        </DirectionalReveal>

        <div className="mt-8 space-y-3 sm:mt-10 sm:space-y-4">
          <MarqueeTrack brands={BRANDS_ROW_1} direction="ltr" />
          <MarqueeTrack brands={BRANDS_ROW_2} direction="rtl" />
        </div>
      </div>
    </section>
  );
}
