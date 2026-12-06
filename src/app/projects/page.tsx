import React from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ProjectGallery } from "@/components/ProjectGallery";
import { DirectionalReveal } from "@/components/MotionPrimitives";
import { createPageMetadata } from "@/lib/seo";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export const metadata: Metadata = createPageMetadata({
  title: "Projects & Gallery — Security & Automation Configurations",
  description:
    "View residential CCTV, commercial surveillance, office security, access control, smart home automation, and gate automation configurations by AZ SOLUTIONS.",
  path: "/projects/",
});

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Projects & Gallery"
        title="Security & Automation Showcase"
        description="Filter by solution category to explore typical residential, commercial, access control, and automation setups."
      />

      <section className="overflow-x-clip py-12 sm:py-18 bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <DirectionalReveal direction="up">
            <div className="rounded-2xl border border-slate-200/80 bg-white px-5 py-4 text-sm text-slate-600">
              <strong className="text-[#0F172A]">Gallery Note:</strong> The configurations below use sample visual placeholders illustrating how our systems are deployed. Actual site photographs from AZ SOLUTIONS installations can be swapped in directly.
            </div>
          </DirectionalReveal>

          <DirectionalReveal direction="up" delay={0.08}>
            <ProjectGallery showFilters={true} />
          </DirectionalReveal>

          <DirectionalReveal direction="scale" delay={0.1}>
            <div className="rounded-3xl bg-[#0B132B] p-8 text-center text-white sm:p-10">
            <h2 className="text-2xl font-extrabold sm:text-3xl">
              Planning an Installation at Your Property?
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-slate-300 sm:text-base">
              Share your property type and requirements with us on WhatsApp to schedule a site assessment.
            </p>
            <div className="mt-6">
              <WhatsAppButton label="Discuss Your Project on WhatsApp" />
            </div>
          </div>
          </DirectionalReveal>
        </div>
      </section>
    </>
  );
}
