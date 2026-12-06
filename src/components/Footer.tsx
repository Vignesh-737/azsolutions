import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { AZLogo } from "./AZLogo";
import { SITE_CONFIG } from "@/lib/siteConfig";
import { buildQuickWhatsAppUrl } from "@/lib/whatsapp";
import { DirectionalReveal } from "./MotionPrimitives";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="overflow-x-clip bg-[#0B132B] text-white border-t border-white/10">
      <DirectionalReveal direction="up">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" aria-label="AZ SOLUTIONS Home" className="inline-block">
              <AZLogo variant="light" className="h-14 w-auto" />
            </Link>
            <p className="text-sm font-medium text-[#38BDF8]">
              &ldquo;{SITE_CONFIG.tagline}&rdquo;
            </p>
            <p className="text-sm leading-relaxed text-slate-300">
              CCTV surveillance, security systems, home automation, access control, fire alarm systems, smart door locks, and automatic gate motors.
            </p>
            <div className="pt-1">
              <a
                href={buildQuickWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#1D4ED8]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Consultation</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>
                <Link href="/" className="transition hover:text-[#F7941D]">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about/" className="transition hover:text-[#F7941D]">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services/" className="transition hover:text-[#F7941D]">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/products/" className="transition hover:text-[#F7941D]">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/projects/" className="transition hover:text-[#F7941D]">
                  Projects &amp; Gallery
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="transition hover:text-[#F7941D]">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Solutions
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>
                <Link href="/services/#cctv-surveillance" className="transition hover:text-[#F7941D]">
                  CCTV Surveillance
                </Link>
              </li>
              <li>
                <Link href="/services/#security-systems" className="transition hover:text-[#F7941D]">
                  Security Systems
                </Link>
              </li>
              <li>
                <Link href="/services/#home-automation" className="transition hover:text-[#F7941D]">
                  Home Automation
                </Link>
              </li>
              <li>
                <Link href="/services/#access-control" className="transition hover:text-[#F7941D]">
                  Access Control Systems
                </Link>
              </li>
              <li>
                <Link href="/services/#fire-alarm" className="transition hover:text-[#F7941D]">
                  Fire Alarm Systems
                </Link>
              </li>
              <li>
                <Link href="/services/#smart-door-locks" className="transition hover:text-[#F7941D]">
                  Smart Door Locks
                </Link>
              </li>
              <li>
                <Link href="/services/#automatic-gate-motors" className="transition hover:text-[#F7941D]">
                  Automatic Gate Motors
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#F7941D]" aria-hidden="true" />
                <div className="flex flex-col gap-1">
                  <a href={SITE_CONFIG.phone.primaryTel} className="hover:text-white">
                    {SITE_CONFIG.phone.primary}
                  </a>
                  <a href={SITE_CONFIG.phone.secondaryTel} className="hover:text-white">
                    {SITE_CONFIG.phone.secondary}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#F7941D]" aria-hidden="true" />
                <a href={`mailto:${SITE_CONFIG.email}`} className="break-all hover:text-white">
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F7941D]" aria-hidden="true" />
                <a
                  href={SITE_CONFIG.address.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="leading-relaxed hover:text-white"
                >
                  {SITE_CONFIG.address.line1}
                  <br />
                  {SITE_CONFIG.address.line2}
                  <br />
                  {SITE_CONFIG.address.line3}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row">
          <p>
            &copy; {currentYear} {SITE_CONFIG.name}. Led by {SITE_CONFIG.founder.name} ({SITE_CONFIG.founder.title}). All rights reserved.
          </p>
          <p>Serving Residential &amp; Commercial Clients.</p>
        </div>
      </div>
      </DirectionalReveal>
    </footer>
  );
}
