import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, MessageCircle, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { DirectionalReveal } from "@/components/MotionPrimitives";
import { SERVICES } from "@/data/services";
import { createPageMetadata } from "@/lib/seo";
import { buildQuickWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = createPageMetadata({
  title: "Services — CCTV, Security Systems & Automation",
  description:
    "Explore AZ SOLUTIONS services: CCTV surveillance, security systems, home automation, access control, alarm security, fire alarms, smart door locks, and automatic gate motors.",
  path: "/services/",
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Services"
        title="Comprehensive Security & Automation Services"
        description="Tailored consultation, supply, professional installation, and ongoing technical support for homes, apartments, offices, and commercial properties."
      />

      {/* Quick Anchor Nav */}
      <div className="border-b border-[#071A3D]/10 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap gap-2 px-4 py-4 sm:px-6 lg:px-8">
          {SERVICES.map((service) => (
            <a
              key={service.id}
              href={`#${service.slug}`}
              className="rounded-full border border-[#071A3D]/12 bg-[#F5F7FC] px-3.5 py-1.5 text-xs font-bold text-[#071A3D] transition hover:border-[#F7941D] hover:bg-white"
            >
              {service.title}
            </a>
          ))}
        </div>
      </div>

      {/* Detailed Service Sections */}
      <section className="overflow-x-clip py-12 sm:py-16 bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:space-y-12 sm:px-6 lg:px-8">
          {SERVICES.map((service, index) => {
            const isReversed = index % 2 === 1;
            const whatsappHref = buildQuickWhatsAppUrl(
              `Hello AZ SOLUTIONS, I would like to enquire about ${service.title}. Please share consultation details.`
            );

            return (
              <DirectionalReveal
                key={service.id}
                direction={isReversed ? "right" : "left"}
                delay={0.04}
              >
              <article
                id={service.slug}
                className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Visual */}
                  <div
                    className={`relative bg-[#071A3D] lg:col-span-5 ${
                      isReversed ? "lg:order-2" : ""
                    }`}
                  >
                    <Image
                      src={service.image}
                      alt={service.title}
                      width={800}
                      height={520}
                      loading="lazy"
                      className="h-full min-h-[260px] w-full object-cover"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-widest text-[#F7941D]">
                        Service 0{index + 1}
                      </span>
                      <h2 className="mt-2 text-2xl font-extrabold text-[#071A3D] sm:text-3xl">
                        {service.title}
                      </h2>
                      <p className="mt-3 text-base leading-relaxed text-slate-600">
                        {service.fullDescription}
                      </p>

                      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                        <div>
                          <h3 className="text-xs font-bold uppercase tracking-wider text-[#172C79]">
                            Key Applications
                          </h3>
                          <ul className="mt-2.5 space-y-2">
                            {service.applications.map((app) => (
                              <li
                                key={app}
                                className="flex items-start gap-2 text-sm text-slate-600"
                              >
                                <CheckCircle2
                                  className="mt-0.5 h-4 w-4 shrink-0 text-[#F7941D]"
                                  aria-hidden="true"
                                />
                                <span>{app}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h3 className="text-xs font-bold uppercase tracking-wider text-[#172C79]">
                            Key Benefits
                          </h3>
                          <ul className="mt-2.5 space-y-2">
                            {service.benefits.map((benefit) => (
                              <li
                                key={benefit}
                                className="flex items-start gap-2 text-sm text-slate-600"
                              >
                                <CheckCircle2
                                  className="mt-0.5 h-4 w-4 shrink-0 text-[#172C79]"
                                  aria-hidden="true"
                                />
                                <span>{benefit}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#071A3D]/8 pt-6">
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#20bd5a]"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Enquire on WhatsApp</span>
                      </a>
                      <Link
                        href="/contact/#enquiry"
                        className="inline-flex items-center gap-2 rounded-xl border border-[#071A3D]/15 bg-[#F5F7FC] px-5 py-3 text-sm font-bold text-[#071A3D] transition hover:border-[#F7941D] hover:bg-white"
                      >
                        <span>Book Site Assessment</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
              </DirectionalReveal>
            );
          })}
        </div>
      </section>
    </>
  );
}
