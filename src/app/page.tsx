import React from "react";
import Link from "next/link";
import Image from "next/image";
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
} from "lucide-react";
import { Hero } from "@/components/Hero";
import { BrandMarquee } from "@/components/BrandMarquee";
import { ServiceCard } from "@/components/ServiceCard";
import { ProjectGallery } from "@/components/ProjectGallery";
import { ContactSection } from "@/components/ContactSection";
import {
  DirectionalReveal,
  IconEntrance,
  ScrollParallax,
  type RevealDirection,
} from "@/components/MotionPrimitives";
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
  { name: "IP Cameras", image: "/images/studio/hero-cctv.jpg" },
  { name: "Dome Cameras", image: "/images/studio/indoor-dome.jpg" },
  { name: "Bullet Cameras", image: "/images/studio/hero-cctv.jpg" },
  { name: "PTZ Cameras", image: "/images/real/ptz-camera.jpg" },
  { name: "DVR and NVR Systems", image: "/images/studio/nvr-rack.jpg" },
  { name: "Video Door Phones", image: "/images/real/video-door-phone.jpg" },
  { name: "Smart Locks", image: "/images/real/smart-lock.jpg" },
  { name: "Access Control Devices", image: "/images/real/biometric-access.jpg" },
  { name: "Alarm Systems", image: "/images/studio/fire-motion.jpg" },
  { name: "Fire Detection Systems", image: "/images/studio/fire-motion.jpg" },
  { name: "Automatic Gate Motors", image: "/images/studio/gate-motor.jpg" },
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

function getGridDirection(idx: number, cols = 4): RevealDirection {
  const pos = idx % cols;
  if (pos === 0) return "left";
  if (pos === cols - 1) return "right";
  return "up";
}

export default function HomePage() {
  return (
    <>
      {/* B. Hero Section */}
      <Hero />

      {/* Infinite Brand Logo Marquee */}
      <BrandMarquee />

      {/* C. Services Overview */}
      <section className="relative overflow-x-clip bg-[#F8FAFC] py-14 sm:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <Image
            src="/images/studio/indoor-dome.jpg"
            alt=""
            fill
            loading="lazy"
            sizes="100vw"
            className="object-cover object-center opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#F8FAFC]/70 via-[#F8FAFC]/55 to-[#F8FAFC]/75" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <DirectionalReveal direction="up">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-[#2563EB]">
                Our Core Services
              </span>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
                Complete Security &amp; Smart Automation
              </h2>
              <p className="mt-3 text-sm text-slate-600 sm:text-base">
                From HD CCTV surveillance to smart door locks and motorized gates, we deliver end-to-end installation and support.
              </p>
            </div>
          </DirectionalReveal>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {SERVICES.map((service, idx) => (
              <DirectionalReveal
                key={service.id}
                direction={getGridDirection(idx, 4)}
                delay={(idx % 4) * 0.08}
                className="h-full"
              >
                <ServiceCard service={service} />
              </DirectionalReveal>
            ))}
          </div>

          <DirectionalReveal direction="up" delay={0.15}>
            <div className="mt-10 text-center">
              <Link
                href="/services/"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0B132B] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#2563EB]"
              >
                <span>View Detailed Service Specifications</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </DirectionalReveal>
        </div>
      </section>

      {/* D. Why Choose AZ SOLUTIONS */}
      <section className="relative overflow-x-clip bg-[#0B132B] py-14 text-white sm:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <Image
            src="/images/studio/nvr-rack.jpg"
            alt=""
            fill
            loading="lazy"
            sizes="100vw"
            className="object-cover object-center opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#0B132B]/70 via-[#0B132B]/55 to-[#16213E]/65" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 h-80 w-80 rounded-full bg-[#2563EB]/20 blur-[100px]"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <DirectionalReveal direction="left">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-[#38BDF8]">
                Why Choose AZ SOLUTIONS
              </span>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                Built on Trust, Precision &amp; Practical Protection
              </h2>
              <p className="mt-3 text-sm text-slate-300 sm:text-base">
                We focus on recommending the right hardware, executing clean installations, and standing behind our work with dependable local support.
              </p>
            </div>
          </DirectionalReveal>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <DirectionalReveal
                  key={item.title}
                  direction={getGridDirection(idx, 3)}
                  delay={(idx % 3) * 0.08}
                  className="h-full"
                >
                  <div className="glass-panel-dark h-full rounded-2xl p-6 transition hover:border-[#38BDF8]/40">
                    <IconEntrance delay={0.1 + (idx % 3) * 0.06}>
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#38BDF8]/15 text-[#38BDF8]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                    </IconEntrance>
                    <h3 className="mt-4 text-lg font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {item.description}
                    </p>
                  </div>
                </DirectionalReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* E. Product Categories */}
      <section className="relative overflow-x-clip bg-white py-14 sm:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <Image
            src="/images/studio/fire-motion.jpg"
            alt=""
            fill
            loading="lazy"
            sizes="100vw"
            className="object-cover object-center opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-white/55 to-white/75" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <DirectionalReveal direction="left" className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-[#2563EB]">
                Hardware &amp; Systems
              </span>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
                Product Categories We Supply &amp; Install
              </h2>
              <p className="mt-3 text-sm text-slate-700 sm:text-base">
                Explore our range of surveillance cameras, recording units, smart locks, and safety devices. Request a customized quote based on your site requirements.
              </p>
            </DirectionalReveal>
            <DirectionalReveal direction="right">
              <Link
                href="/products/"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/90 px-5 py-3 text-sm font-bold text-[#0F172A] shadow-sm backdrop-blur-sm transition hover:border-[#2563EB] hover:bg-white"
              >
                <span>Browse All Products</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </DirectionalReveal>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-3.5 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
            {HOME_PRODUCT_CATEGORIES.map((category, idx) => (
              <DirectionalReveal
                key={category.name}
                direction={idx % 2 === 0 ? "scale" : getGridDirection(idx, 4)}
                delay={(idx % 4) * 0.06}
              >
                <Link
                  href="/products/"
                  className="group flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white/92 p-3 shadow-sm backdrop-blur-md transition hover:border-[#2563EB]/50 hover:bg-white hover:shadow-md"
                >
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-[#0B132B]">
                    <Image
                      src={category.image}
                      alt={category.name}
                      width={96}
                      height={96}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                  <span className="text-sm font-bold text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                    {category.name}
                  </span>
                </Link>
              </DirectionalReveal>
            ))}
          </div>
        </div>
      </section>

      {/* F. How It Works */}
      <section className="relative overflow-x-clip bg-[#F8FAFC] py-14 sm:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <Image
            src="/images/studio/gate-motor.jpg"
            alt=""
            fill
            loading="lazy"
            sizes="100vw"
            className="object-cover object-center opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#F8FAFC]/70 via-[#F8FAFC]/55 to-[#F8FAFC]/75" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <DirectionalReveal direction="up">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-[#2563EB]">
                Simple Process
              </span>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
                How It Works
              </h2>
              <p className="mt-3 text-sm text-slate-600 sm:text-base">
                From your first enquiry to final handover, our four-step process keeps security installation straightforward and transparent.
              </p>
            </div>
          </DirectionalReveal>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {HOW_IT_WORKS_STEPS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <DirectionalReveal
                  key={item.step}
                  direction={getGridDirection(idx, 4)}
                  delay={idx * 0.08}
                  className="h-full"
                >
                  <div className="relative h-full rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:shadow-md">
                    <span className="text-xs font-extrabold tracking-widest text-[#2563EB]">
                      STEP {item.step}
                    </span>
                    <IconEntrance delay={0.1 + idx * 0.06}>
                      <div className="mt-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B132B]/6 text-[#0B132B]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                    </IconEntrance>
                    <h3 className="mt-4 text-lg font-bold text-[#0F172A]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </DirectionalReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* G. Projects / Gallery Preview */}
      <section className="relative overflow-x-clip bg-white py-14 sm:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <Image
            src="/images/real/smart-lock.jpg"
            alt=""
            fill
            loading="lazy"
            sizes="100vw"
            className="object-cover object-center opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/75 via-white/60 to-white/80" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <DirectionalReveal direction="left" className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-[#2563EB]">
                Solutions Showcase
              </span>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
                Installation Configurations &amp; Gallery
              </h2>
              <p className="mt-3 text-sm text-slate-600 sm:text-base">
                Explore sample residential, commercial, access control, and automation configurations. Genuine site photos are updated regularly as projects are documented.
              </p>
            </DirectionalReveal>
            <DirectionalReveal direction="right">
              <Link
                href="/projects/"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] px-5 py-3 text-sm font-bold text-[#0F172A] transition hover:border-[#2563EB] hover:bg-white"
              >
                <span>Open Full Gallery</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </DirectionalReveal>
          </div>

          <ScrollParallax offsetY={14}>
            <ProjectGallery limit={3} showFilters={false} />
          </ScrollParallax>
        </div>
      </section>

      {/* H. Contact CTA Banner */}
      <section className="relative overflow-x-clip bg-gradient-to-r from-[#0B132B] via-[#111C3A] to-[#16213E] py-14 text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <Image
            src="/images/studio/hero-cctv.jpg"
            alt=""
            fill
            loading="lazy"
            sizes="100vw"
            className="object-cover object-center opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B132B]/75 via-[#111C3A]/65 to-[#16213E]/75" />
        </div>
        <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 text-center sm:px-6 lg:flex-row lg:px-8 lg:text-left">
          <DirectionalReveal direction="left">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-4xl">
                Let&apos;s Make Your Space Safer.
              </h2>
              <p className="mt-2 max-w-xl text-sm text-slate-300 sm:text-base">
                Schedule a consultation with AZ SOLUTIONS for CCTV surveillance, smart locks, access control, or home automation.
              </p>
            </div>
          </DirectionalReveal>
          <DirectionalReveal direction="right">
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
          </DirectionalReveal>
        </div>
      </section>

      {/* Embedded WhatsApp Enquiry Form Section */}
      <ContactSection />
    </>
  );
}
