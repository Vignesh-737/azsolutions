import React from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Wrench,
  Sliders,
  Award,
  Headphones,
  Building2,
  PhoneCall,
  ClipboardCheck,
  FileText,
  ArrowRight,
  MessageCircle,
  Camera,
} from "lucide-react";
import { Hero } from "@/components/Hero";
import { ServiceCard } from "@/components/ServiceCard";
import { ProjectGallery } from "@/components/ProjectGallery";
import { ContactSection } from "@/components/ContactSection";
import { Reveal } from "@/components/MotionPrimitives";
import { SERVICES } from "@/data/services";
import { buildQuickWhatsAppUrl } from "@/lib/whatsapp";

const WHY_CHOOSE_ITEMS = [
  {
    icon: Wrench,
    title: "Professional Installation",
    description:
      "Clean, organized cabling, secure mounting, and proper angle calibration for dependable daily operation.",
  },
  {
    icon: Sliders,
    title: "Customized Security Solutions",
    description:
      "Every home, office, and commercial site is assessed individually to recommend only what your layout truly needs.",
  },
  {
    icon: Award,
    title: "Quality Products",
    description:
      "Carefully selected surveillance cameras, recorders, smart locks, and automation hardware built for longevity.",
  },
  {
    icon: Headphones,
    title: "Reliable Technical Support",
    description:
      "Responsive assistance for setup walkthroughs, mobile app configuration, and ongoing maintenance.",
  },
  {
    icon: Building2,
    title: "Residential & Commercial",
    description:
      "Scalable security and automation solutions tailored for apartments, villas, offices, retail shops, and warehouses.",
  },
];

const HOME_PRODUCT_CATEGORIES = [
  "IP Cameras",
  "Dome Cameras",
  "Bullet Cameras",
  "PTZ Cameras",
  "DVR and NVR Systems",
  "Video Door Phones",
  "Smart Locks",
  "Access Control Devices",
  "Alarm Systems",
  "Fire Detection Systems",
  "Automatic Gate Motors",
];

const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    icon: PhoneCall,
    title: "Contact Us",
    description:
      "Reach out via WhatsApp, phone, or our enquiry form to share your property type and security goals.",
  },
  {
    step: "02",
    icon: ClipboardCheck,
    title: "Site Assessment",
    description:
      "We evaluate entry points, blind spots, lighting conditions, and cabling routes at your property.",
  },
  {
    step: "03",
    icon: FileText,
    title: "Customized Solution",
    description:
      "Receive a clear, tailored recommendation and transparent quotation suited to your exact requirements.",
  },
  {
    step: "04",
    icon: CheckCircle2,
    title: "Installation & Support",
    description:
      "Our team completes neat installation, tests every device, configures mobile access, and provides ongoing support.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* B. Hero Section */}
      <Hero />

      {/* C. Services Overview */}
      <section className="py-16 sm:py-20 bg-[#F5F7FC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-[#F7941D]">
                Our Core Services
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#071A3D] sm:text-4xl">
                Complete Security &amp; Smart Automation
              </h2>
              <p className="mt-3 text-base text-slate-600">
                From HD CCTV surveillance to smart door locks and motorized gates, we deliver end-to-end installation and support.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service, idx) => (
              <Reveal key={service.id} delay={idx * 0.04}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/services/"
              className="inline-flex items-center gap-2 rounded-xl bg-[#071A3D] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#172C79]"
            >
              <span>View Detailed Service Specifications</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* D. Why Choose AZ SOLUTIONS */}
      <section className="relative overflow-hidden bg-[#0B132B] py-16 sm:py-20 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 h-80 w-80 rounded-full bg-[#2563EB]/20 blur-[100px]"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-[#38BDF8]">
                Why Choose AZ SOLUTIONS
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Built on Trust, Precision &amp; Practical Protection
              </h2>
              <p className="mt-3 text-base text-slate-300">
                We focus on recommending the right hardware, executing clean installations, and standing behind our work with dependable local support.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 0.05}>
                  <div className="glass-panel-dark h-full rounded-2xl p-6 transition hover:border-[#F7941D]/40">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F7941D]/15 text-[#F7941D]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* E. Product Categories */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-widest text-[#F7941D]">
                  Hardware &amp; Systems
                </span>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#071A3D] sm:text-4xl">
                  Product Categories We Supply &amp; Install
                </h2>
                <p className="mt-3 text-base text-slate-600">
                  Explore our range of surveillance cameras, recording units, smart locks, and safety devices. Request a customized quote based on your site requirements.
                </p>
              </div>
              <Link
                href="/products/"
                className="inline-flex items-center gap-2 rounded-xl border border-[#071A3D]/15 bg-[#F5F7FC] px-5 py-3 text-sm font-bold text-[#071A3D] transition hover:border-[#F7941D] hover:bg-white"
              >
                <span>Browse All Products</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-4">
            {HOME_PRODUCT_CATEGORIES.map((category) => (
              <Link
                key={category}
                href="/products/"
                className="group flex items-center gap-3 rounded-2xl border border-[#071A3D]/10 bg-[#F5F7FC]/70 p-4 transition hover:border-[#F7941D] hover:bg-white hover:shadow-md"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#071A3D] text-[#F7941D] transition group-hover:bg-[#F7941D] group-hover:text-[#071A3D]">
                  <Camera className="h-4 w-4" aria-hidden="true" />
                </div>
                <span className="text-sm font-bold text-[#071A3D]">{category}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* F. How It Works */}
      <section className="py-16 sm:py-20 bg-[#F5F7FC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-[#F7941D]">
                Simple Process
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#071A3D] sm:text-4xl">
                How It Works
              </h2>
              <p className="mt-3 text-base text-slate-600">
                From your first enquiry to final handover, our four-step process keeps security installation straightforward and transparent.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS_STEPS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.step} delay={idx * 0.06}>
                  <div className="relative h-full rounded-2xl border border-[#071A3D]/8 bg-white p-6 shadow-sm">
                    <span className="text-xs font-extrabold tracking-widest text-[#F7941D]">
                      STEP {item.step}
                    </span>
                    <div className="mt-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#071A3D]/6 text-[#172C79]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-[#071A3D]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* G. Projects / Gallery Preview */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end mb-10">
              <div className="max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-widest text-[#F7941D]">
                  Solutions Showcase
                </span>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#071A3D] sm:text-4xl">
                  Installation Configurations &amp; Gallery
                </h2>
                <p className="mt-3 text-base text-slate-600">
                  Explore sample residential, commercial, access control, and automation configurations. Genuine site photos are updated regularly as projects are documented.
                </p>
              </div>
              <Link
                href="/projects/"
                className="inline-flex items-center gap-2 rounded-xl border border-[#071A3D]/15 bg-[#F5F7FC] px-5 py-3 text-sm font-bold text-[#071A3D] transition hover:border-[#F7941D] hover:bg-white"
              >
                <span>Open Full Gallery</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <ProjectGallery limit={3} showFilters={false} />
        </div>
      </section>

      {/* H. Contact CTA Banner */}
      <section className="bg-gradient-to-r from-[#0B132B] via-[#111C3A] to-[#16213E] py-14 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 text-center sm:px-6 lg:flex-row lg:px-8 lg:text-left">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Let&apos;s Make Your Space Safer.
            </h2>
            <p className="mt-2 max-w-xl text-base text-slate-300">
              Schedule a consultation with AZ SOLUTIONS for CCTV surveillance, smart locks, access control, or home automation.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={buildQuickWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-emerald-500"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              <span>WhatsApp Consultation</span>
            </a>
            <Link
              href="/contact/"
              className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-[#1D4ED8]"
            >
              <span>Contact Details</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Embedded WhatsApp Enquiry Form Section */}
      <ContactSection />
    </>
  );
}
