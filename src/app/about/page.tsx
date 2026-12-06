import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Compass, Wrench, Users, ArrowRight, MessageCircle } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/MotionPrimitives";
import { SITE_CONFIG } from "@/lib/siteConfig";
import { createPageMetadata } from "@/lib/seo";
import { buildQuickWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = createPageMetadata({
  title: "About Us — Security & Automation Experts",
  description:
    "Learn about AZ SOLUTIONS, led by Founder & Director Ashik A. We provide CCTV surveillance, security systems, home automation, access control, and smart locks.",
  path: "/about/",
});

const APPROACH_PILLARS = [
  {
    icon: Compass,
    title: "Site-First Assessment",
    description:
      "Every property has unique entry points, lighting conditions, and blind spots. We evaluate your space before recommending hardware.",
  },
  {
    icon: ShieldCheck,
    title: "Right-Fit Technology",
    description:
      "We help residential and commercial customers choose practical, reliable security and automation systems without unnecessary complexity.",
  },
  {
    icon: Wrench,
    title: "Clean, Organized Installation",
    description:
      "From concealed cabling and neat mounting to mobile app setup, our installation workflow prioritizes safety and aesthetics.",
  },
  {
    icon: Users,
    title: "Responsive Local Support",
    description:
      "Our team remains accessible for guidance, walkthroughs, and ongoing technical support.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About AZ SOLUTIONS"
        title="Keeping an Eye on What Matters Most."
        description="A security systems, CCTV surveillance, and smart automation provider serving residential and commercial properties."
      />

      {/* Company Overview */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F7941D]">
              Who We Are
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#071A3D] sm:text-4xl">
              Practical Security &amp; Smart Automation for Modern Spaces
            </h2>
            <p className="text-base leading-relaxed text-slate-600">
              <strong>{SITE_CONFIG.name}</strong> provides end-to-end CCTV surveillance, integrated security systems, home automation, access control, fire alarm systems, smart door locks, and automatic gate motors.
            </p>
            <p className="text-base leading-relaxed text-slate-600">
              Whether protecting an independent home, securing an apartment complex, or equipping a commercial office or warehouse, our focus is helping customers select dependable solutions tailored to their property layout and daily operational needs.
            </p>

            {/* Founder Card */}
            <div className="mt-6 rounded-2xl border border-[#071A3D]/10 bg-[#F5F7FC] p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#F7941D]">
                Leadership
              </p>
              <p className="mt-1 text-lg font-extrabold text-[#071A3D]">
                {SITE_CONFIG.founder.name}
              </p>
              <p className="text-sm font-medium text-slate-600">
                {SITE_CONFIG.founder.title}, {SITE_CONFIG.name}
              </p>
              <p className="mt-2 text-xs text-slate-500">
                {SITE_CONFIG.address.short}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-[#071A3D]/10 bg-[#071A3D] p-2 shadow-xl">
              <Image
                src="/images/smart-automation.svg"
                alt="AZ SOLUTIONS smart security and home automation technology"
                width={800}
                height={520}
                className="h-auto w-full rounded-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-16 sm:py-20 bg-[#F5F7FC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-[#F7941D]">
                Our Approach
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#071A3D] sm:text-4xl">
                How We Help You Secure Your Property
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {APPROACH_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={idx * 0.05}>
                  <div className="h-full rounded-2xl border border-[#071A3D]/8 bg-white p-6 shadow-sm">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#071A3D] text-[#F7941D]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-[#071A3D]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {pillar.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <a
              href={buildQuickWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#20bd5a]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
            <Link
              href="/services/"
              className="inline-flex items-center gap-2 rounded-xl bg-[#071A3D] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#172C79]"
            >
              <span>Explore Our Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
