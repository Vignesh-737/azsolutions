"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ShieldCheck, MessageCircle, Camera, Cpu } from "lucide-react";
import { SITE_CONFIG } from "@/lib/siteConfig";
import { buildQuickWhatsAppUrl } from "@/lib/whatsapp";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0B132B] via-[#111C3A] to-[#16213E] text-white">
      {/* Subtle Architectural Grid & Animated Ambient Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.07) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { scale: [1, 1.12, 1], opacity: [0.16, 0.25, 0.16] }
        }
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-32 right-0 h-[420px] w-[420px] rounded-full bg-[#2563EB]/25 blur-[120px]"
      />
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { scale: [1, 1.1, 1], opacity: [0.12, 0.22, 0.12] }
        }
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="pointer-events-none absolute -bottom-32 -left-20 h-[380px] w-[380px] rounded-full bg-[#0EA5E9]/20 blur-[110px]"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-24">
        {/* Left Content */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0.9, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 space-y-5 sm:space-y-6"
        >
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.1]">
            Smarter Security.
            <br />
            <span className="text-[#38BDF8]">Safer Spaces.</span>
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Intelligent surveillance, advanced security systems and smart automation solutions designed to protect what matters most.
          </p>

          {/* Tagline */}
          <p className="text-sm font-medium italic text-slate-400">
            &ldquo;{SITE_CONFIG.tagline}&rdquo;
          </p>

          {/* CTAs */}
          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
            <Link
              href="#enquiry"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-blue-600/25 transition hover:bg-[#1D4ED8] active:scale-[0.98]"
            >
              <span>Book a Free Consultation</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>

            <Link
              href="/services/"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/8 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/15"
            >
              <span>Explore Our Services</span>
            </Link>

            <a
              href={buildQuickWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-emerald-500/25"
            >
              <MessageCircle className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Layered Glass Highlights */}
          <div className="grid grid-cols-1 gap-3 pt-4 sm:grid-cols-3">
            <motion.div
              whileHover={prefersReducedMotion ? undefined : { y: -3 }}
              transition={{ duration: 0.2 }}
              className="glass-panel-dark rounded-2xl p-3.5"
            >
              <div className="flex items-center gap-2 text-[#38BDF8]">
                <Camera className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="text-xs font-bold uppercase tracking-wider">CCTV &amp; IP</span>
              </div>
              <p className="mt-1 text-xs text-slate-300">
                HD, IP, Dome, Bullet &amp; PTZ Surveillance
              </p>
            </motion.div>
            <motion.div
              whileHover={prefersReducedMotion ? undefined : { y: -3 }}
              transition={{ duration: 0.2 }}
              className="glass-panel-dark rounded-2xl p-3.5"
            >
              <div className="flex items-center gap-2 text-[#38BDF8]">
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="text-xs font-bold uppercase tracking-wider">Protection</span>
              </div>
              <p className="mt-1 text-xs text-slate-300">
                Access Control, Alarms &amp; Fire Safety
              </p>
            </motion.div>
            <motion.div
              whileHover={prefersReducedMotion ? undefined : { y: -3 }}
              transition={{ duration: 0.2 }}
              className="glass-panel-dark rounded-2xl p-3.5"
            >
              <div className="flex items-center gap-2 text-[#38BDF8]">
                <Cpu className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="text-xs font-bold uppercase tracking-wider">Automation</span>
              </div>
              <p className="mt-1 text-xs text-slate-300">
                Smart Locks, Home &amp; Gate Motors
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* Right Visual Showcase */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0.92, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-6"
        >
          {/* Animated Radar Ring Accent */}
          <motion.div
            aria-hidden="true"
            animate={
              prefersReducedMotion
                ? undefined
                : { scale: [0.96, 1.03, 0.96], opacity: [0.35, 0.6, 0.35] }
            }
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -inset-2 rounded-3xl border border-[#F7941D]/25"
          />

          <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-white/15 bg-[#071A3D]/60 p-1.5 sm:p-2 shadow-2xl">
            <Image
              src="/images/hero-cctv.svg"
              alt="AZ SOLUTIONS modern CCTV bullet and dome security cameras"
              width={800}
              height={560}
              priority
              className="h-auto w-full rounded-xl sm:rounded-2xl object-cover"
            />
            {/* Animated Optical Scan Line Visual Effect */}
            {!prefersReducedMotion && (
              <motion.div
                aria-hidden="true"
                animate={{ y: ["-10%", "110%"] }}
                transition={{ duration: 3.6, repeat: Infinity, ease: "linear" }}
                className="pointer-events-none absolute inset-x-2 top-0 h-12 bg-gradient-to-b from-transparent via-[#38BDF8]/25 to-transparent"
              >
                <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#F7941D]/80 to-transparent" />
              </motion.div>
            )}
          </div>

          {/* Floating Glass Card with Gentle Levitation */}
          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:left-6 glass-panel-dark rounded-2xl px-5 py-3.5 sm:max-w-xs"
          >
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#22C55E] animate-pulse" />
              <p className="text-xs font-bold uppercase tracking-wider text-[#F7941D]">
                Site Assessment &amp; Setup
              </p>
            </div>
            <p className="mt-0.5 text-sm font-semibold text-white">
              Residential &amp; Commercial Security Solutions
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
