import React from "react";
import Image from "next/image";
import { Phone, Mail, MapPin, Clock, User, ExternalLink } from "lucide-react";
import { SITE_CONFIG } from "@/lib/siteConfig";
import { EnquiryForm } from "./EnquiryForm";
import { DirectionalReveal } from "./MotionPrimitives";

interface ContactSectionProps {
  defaultService?: string;
}

export function ContactSection({ defaultService }: ContactSectionProps) {
  return (
    <section id="enquiry" className="relative overflow-x-clip py-14 sm:py-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src="/images/studio/indoor-dome.jpg"
          alt=""
          fill
          loading="lazy"
          sizes="100vw"
          className="object-cover object-center opacity-[0.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#F8FAFC]/85 via-[#F8FAFC]/75 to-[#F8FAFC]/90" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Left: Business Details */}
          <DirectionalReveal direction="left" className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#F7941D]">
                Get In Touch
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#071A3D] sm:text-4xl">
                Speak With Our Security Team
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Reach out for residential or commercial CCTV installation, access control, smart locks, fire alarms, or automation consultations.
              </p>
            </div>

            <div className="space-y-4 rounded-3xl border border-[#071A3D]/10 bg-white p-6 shadow-sm">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#071A3D]/5 text-[#172C79]">
                  <User className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#071A3D]">
                    {SITE_CONFIG.founder.name}
                  </p>
                  <p className="text-xs font-medium text-slate-500">
                    {SITE_CONFIG.founder.title} — {SITE_CONFIG.name}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#071A3D]/5 text-[#172C79]">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Phone / WhatsApp
                  </p>
                  <div className="flex flex-col gap-1 text-sm font-semibold text-[#071A3D]">
                    <a href={SITE_CONFIG.phone.primaryTel} className="hover:text-[#F7941D]">
                      {SITE_CONFIG.phone.primary} (Primary WhatsApp)
                    </a>
                    <a href={SITE_CONFIG.phone.secondaryTel} className="hover:text-[#F7941D]">
                      {SITE_CONFIG.phone.secondary} (Alternative)
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#071A3D]/5 text-[#172C79]">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Email
                  </p>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="text-sm font-semibold text-[#071A3D] hover:text-[#F7941D] break-all"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#071A3D]/5 text-[#172C79]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Office Address
                  </p>
                  <p className="text-sm leading-relaxed text-slate-700">
                    {SITE_CONFIG.address.line1}
                    <br />
                    {SITE_CONFIG.address.line2}
                    <br />
                    {SITE_CONFIG.address.line3}
                  </p>
                  <a
                    href={SITE_CONFIG.address.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-[#172C79] hover:text-[#F7941D]"
                  >
                    <span>Get Directions on Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-[#071A3D]/8 pt-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#071A3D]/5 text-[#172C79]">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="w-full">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Business Hours
                  </p>
                  <dl className="mt-1 space-y-1 text-sm">
                    {SITE_CONFIG.businessHours.map((item) => (
                      <div key={item.days} className="flex justify-between gap-4">
                        <dt className="text-slate-600">{item.days}</dt>
                        <dd className="font-semibold text-[#071A3D]">{item.hours}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </DirectionalReveal>

          {/* Right: WhatsApp Enquiry Form */}
          <DirectionalReveal direction="right" delay={0.1} className="lg:col-span-7">
            <EnquiryForm defaultService={defaultService} />
          </DirectionalReveal>
        </div>
      </div>
    </section>
  );
}
