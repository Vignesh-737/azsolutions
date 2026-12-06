import React from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ProductCard } from "@/components/ProductCard";
import { PRODUCT_CATEGORIES } from "@/data/products";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Products — CCTV Cameras, DVR/NVR, Smart Locks & Gate Motors",
  description:
    "Browse security and automation product categories from AZ SOLUTIONS: Indoor & Outdoor CCTV, IP & PTZ Cameras, DVR/NVR, Video Door Phones, Biometric Access, Smart Locks, Fire Alarms, and Gate Motors.",
  path: "/products/",
});

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Product Categories"
        title="Surveillance, Access & Automation Hardware"
        description="Explore the product categories we supply and install. Select any category to request a tailored quotation on WhatsApp based on your property requirements."
      />

      <section className="py-14 sm:py-18 bg-[#F5F7FC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCT_CATEGORIES.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
