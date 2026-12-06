"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, MessageCircle, Phone } from "lucide-react";
import { AZLogo } from "./AZLogo";
import { SITE_CONFIG } from "@/lib/siteConfig";
import { buildQuickWhatsAppUrl } from "@/lib/whatsapp";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About" },
  { href: "/services/", label: "Services" },
  { href: "/products/", label: "Products" },
  { href: "/projects/", label: "Projects" },
  { href: "/contact/", label: "Contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/" || pathname === "";
    return pathname.startsWith(href.replace(/\/$/, ""));
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white glass-nav">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F7941D]"
          aria-label="AZ SOLUTIONS Home"
        >
          <AZLogo variant="dark" className="h-11 w-auto sm:h-12" />
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-[#071A3D]/8 text-[#172C79]"
                    : "text-[#071A3D]/80 hover:bg-[#071A3D]/5 hover:text-[#071A3D]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <a
            href={buildQuickWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] transition hover:border-emerald-500 hover:bg-emerald-50"
          >
            <MessageCircle className="h-4 w-4 text-emerald-600" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
          <Link
            href="/contact/#enquiry"
            className="inline-flex items-center justify-center rounded-xl bg-[#0B132B] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#2563EB] active:scale-[0.98]"
          >
            Get a Quote
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex cursor-pointer touch-manipulation items-center justify-center rounded-xl border border-[#071A3D]/20 bg-white p-2.5 text-[#071A3D] shadow-sm transition hover:bg-[#F5F7FC] active:scale-95 lg:hidden"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[#071A3D]/10 bg-white shadow-2xl lg:hidden"
        >
          <nav aria-label="Mobile Navigation" className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
                    active
                      ? "bg-[#071A3D] text-white"
                      : "text-[#071A3D] hover:bg-[#F5F7FC]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="mt-3 grid grid-cols-2 gap-2.5 border-t border-[#071A3D]/10 pt-4">
              <a
                href={SITE_CONFIG.phone.primaryTel}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#071A3D]/15 bg-[#F5F7FC] px-3 py-3 text-sm font-semibold text-[#071A3D]"
              >
                <Phone className="h-4 w-4 text-[#F7941D]" aria-hidden="true" />
                <span>Call Now</span>
              </a>
              <Link
                href="/contact/#enquiry"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center rounded-xl bg-[#F7941D] px-3 py-3 text-sm font-bold text-[#071A3D]"
              >
                Get a Quote
              </Link>
            </div>
            <a
              href={buildQuickWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-sm font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Book Consultation on WhatsApp</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
