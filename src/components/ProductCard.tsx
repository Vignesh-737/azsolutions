import React from "react";
import Image from "next/image";
import { MessageCircle } from "lucide-react";
import type { ProductCategory } from "@/data/products";
import { buildQuickWhatsAppUrl } from "@/lib/whatsapp";

interface ProductCardProps {
  product: ProductCategory;
}

export function ProductCard({ product }: ProductCardProps) {
  const quoteHref = buildQuickWhatsAppUrl(
    `Hello AZ SOLUTIONS, I would like to request a quote for ${product.name} (${product.categoryTag}). Please share consultation details.`
  );

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB]/40 hover:shadow-xl hover:shadow-slate-900/5">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B132B]">
        <Image
          src={product.image}
          alt={product.name}
          width={640}
          height={400}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-[#0B132B]/85 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#38BDF8] backdrop-blur-md">
          {product.categoryTag}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h3 className="text-lg font-bold text-[#0F172A]">{product.name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            {product.description}
          </p>
          <p className="mt-3 text-xs font-semibold text-[#2563EB]">
            Ideal for: <span className="font-normal text-slate-600">{product.idealFor}</span>
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-slate-100">
          <a
            href={quoteHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B132B] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#2563EB]"
          >
            <MessageCircle className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
            <span>Request a Quote</span>
          </a>
        </div>
      </div>
    </article>
  );
}
