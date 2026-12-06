"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  ShieldCheck,
  MessageCircle,
  Camera,
  Cpu,
  Lock,
  Flame,
  DoorOpen,
  Activity,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/siteConfig";
import { buildQuickWhatsAppUrl } from "@/lib/whatsapp";

const HERO_SLIDES = [
  {
    src: "/images/studio/hero-cctv.jpg",
    alt: "AZ SOLUTIONS modern CCTV bullet and dome security cameras",
    tag: "24/7 HD Surveillance",
    caption: "IP, Dome, Bullet & PTZ Camera Networks",
    metric: "1080p – 4K",
  },
  {
    src: "/images/studio/indoor-dome.jpg",
    alt: "AZ SOLUTIONS indoor dome CCTV camera in modern lobby",
    tag: "Indoor & Office",
    caption: "Discreet Dome & Smart Lobby Monitoring",
    metric: "Wide Dynamic",
  },
  {
    src: "/images/studio/gate-motor.jpg",
    alt: "AZ SOLUTIONS automatic sliding gate motor at modern villa",
    tag: "Perimeter & Gates",
    caption: "Motorized Sliding & Swing Gate Systems",
    metric: "Remote + Safety",
  },
  {
    src: "/images/studio/nvr-rack.jpg",
    alt: "AZ SOLUTIONS 4K PoE NVR and enterprise network rack",
    tag: "Enterprise Hardware",
    caption: "PoE NVR, DVR & Multi-Zone Protection",
    metric: "24/7 Recording",
  },
];

const CAPABILITY_PILLS = [
  { icon: Camera, label: "CCTV & IP" },
  { icon: Lock, label: "Smart Locks" },
  { icon: ShieldCheck, label: "Access Control" },
  { icon: Flame, label: "Fire Alarms" },
  { icon: Cpu, label: "Automation" },
  { icon: DoorOpen, label: "Gate Motors" },
];

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const [slideIndex, setSlideIndex] = useState(0);
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const interval = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3800);
    return () => clearInterval(interval);
  }, [prefersReducedMotion]);

  const currentSlide = HERO_SLIDES[slideIndex];

  return (
    <section ref={heroRef} className="relative overflow-hidden bg-[#060C1F] text-white">
      {/* Full-Width Cinematic Background Image with Slow Zoom + Subtle Parallax */}
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { y: bgParallaxY }}
        className="pointer-events-none absolute -inset-y-16 inset-x-0"
      >
        <motion.div
          initial={prefersReducedMotion ? false : { scale: 1.02 }}
          animate={prefersReducedMotion ? undefined : { scale: [1.02, 1.09, 1.02] }}
          transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
          className="h-full w-full"
        >
          <Image
            src="/images/studio/hero-cctv.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-30"
          />
        </motion.div>
      </motion.div>

      {/* Dark Navy Gradient Overlay for Contrast + Architectural Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#060C1F]/95 via-[#0B132B]/88 to-[#111C3A]/85"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(37,99,235,0.28),_transparent_55%),radial-gradient(ellipse_at_bottom_left,_rgba(14,165,233,0.18),_transparent_55%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Slowly Rotating Orbital Radar Ring */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute -right-40 -top-40 h-[640px] w-[640px] rounded-full border border-dashed border-[#38BDF8]/15"
        />
      )}

      {/* Subtle Floating Security Nodes (Desktop) */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          animate={{ y: [0, -10, 0], opacity: [0.35, 0.7, 0.35] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute left-8 bottom-12 hidden h-3 w-3 rounded-full bg-[#38BDF8] shadow-[0_0_16px_#38BDF8] lg:block"
        />
      )}

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-10 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-22">
        {/* Left Column: Sequenced Entrance */}
        <div className="lg:col-span-6 space-y-5 sm:space-y-6">
          {/* 1. Badge */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#38BDF8] backdrop-blur-md sm:px-3.5 sm:text-xs sm:tracking-widest"
          >
            <Activity className="h-3.5 w-3.5 shrink-0 animate-pulse" aria-hidden="true" />
            <span>Intelligent Security &amp; Automation</span>
          </motion.div>

          {/* 2. Headline */}
          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.08]"
          >
            Smarter Security.
            <br />
            <span className="bg-gradient-to-r from-[#38BDF8] via-[#60A5FA] to-[#F59E0B] bg-clip-text text-transparent">
              Safer Spaces.
            </span>
          </motion.h1>

          {/* 3. Supporting Text + Tagline */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-3"
          >
            <p className="max-w-xl text-sm leading-relaxed text-slate-300 sm:text-lg">
              Intelligent surveillance, advanced security systems and smart automation solutions designed to protect what matters most.
            </p>
            <p className="text-xs font-medium italic text-slate-400 sm:text-sm">
              &ldquo;{SITE_CONFIG.tagline}&rdquo;
            </p>
          </motion.div>

          {/* 4. CTA Buttons */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <Link
              href="#enquiry"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0284C7] px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-blue-600/30 transition hover:-translate-y-0.5 hover:brightness-110 active:scale-[0.98] sm:w-auto"
            >
              <span>Book a Free Consultation</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>

            <Link
              href="/services/"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/8 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-white/15 sm:w-auto"
            >
              <span>Explore Our Services</span>
            </Link>

            <a
              href={buildQuickWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-emerald-500/25 sm:w-auto"
            >
              <MessageCircle className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </motion.div>

          {/* 5. 6-Pill Interactive Capability Matrix */}
          <div className="pt-2">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-2.5">
              {CAPABILITY_PILLS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.label}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.5 + idx * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.02 }}
                    className="flex min-w-0 items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-2.5 py-2.5 backdrop-blur-md transition hover:border-[#38BDF8]/40 hover:bg-white/10 sm:px-3"
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0 text-[#38BDF8] sm:h-4 sm:w-4" aria-hidden="true" />
                    <span className="text-[11px] font-semibold leading-tight text-slate-200 sm:text-xs">{item.label}</span>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Layered Command-Center Bento Showcase */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0.85, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-6"
        >
          {/* Ambient Glow Behind Frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 rounded-[32px] bg-gradient-to-tr from-[#2563EB]/30 via-[#38BDF8]/20 to-[#D97706]/20 blur-2xl"
          />

          <div className="relative rounded-2xl border border-white/15 bg-[#0B132B]/85 p-2 shadow-2xl backdrop-blur-xl sm:rounded-3xl sm:p-2.5">
            {/* Top HUD Bar */}
            <div className="mb-2 flex items-center justify-between gap-2 px-1.5 py-1 text-[10px] font-mono text-slate-300 sm:px-2 sm:text-[11px]">
              <div className="flex min-w-0 items-center gap-2">
                <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400 animate-pulse" />
                <span className="truncate font-semibold tracking-wider text-white">
                  AZ-CORE // {currentSlide.tag.toUpperCase()}
                </span>
              </div>
              <span className="shrink-0 rounded bg-white/10 px-2 py-0.5 text-[10px] font-bold text-[#38BDF8]">
                {currentSlide.metric}
              </span>
            </div>

            {/* Main Animated Viewport (all slides pre-mounted for zero-gap crossfade) */}
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#070E24] sm:rounded-2xl">
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === slideIndex;
                return (
                  <motion.div
                    key={slide.src}
                    initial={false}
                    animate={{
                      opacity: isActive ? 1 : 0,
                      scale: isActive ? 1 : 1.03,
                    }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 ${isActive ? "z-10" : "z-0 pointer-events-none"}`}
                  >
                    <Image
                      src={slide.src}
                      alt={slide.alt}
                      width={800}
                      height={520}
                      priority
                      className="h-full w-full object-cover"
                    />
                  </motion.div>
                );
              })}

              {/* HUD Corner Brackets */}
              <div aria-hidden="true" className="pointer-events-none absolute left-3 top-3 z-20 h-4 w-4 border-l-2 border-t-2 border-[#38BDF8]/70 sm:h-5 sm:w-5" />
              <div aria-hidden="true" className="pointer-events-none absolute right-3 top-3 z-20 h-4 w-4 border-r-2 border-t-2 border-[#38BDF8]/70 sm:h-5 sm:w-5" />
              <div aria-hidden="true" className="pointer-events-none absolute bottom-3 left-3 z-20 h-4 w-4 border-b-2 border-l-2 border-[#38BDF8]/70 sm:h-5 sm:w-5" />
              <div aria-hidden="true" className="pointer-events-none absolute bottom-3 right-3 z-20 h-4 w-4 border-b-2 border-r-2 border-[#38BDF8]/70 sm:h-5 sm:w-5" />

              {/* Animated Optical Scan Line */}
              {!prefersReducedMotion && (
                <motion.div
                  aria-hidden="true"
                  animate={{ y: ["-15%", "115%"] }}
                  transition={{ duration: 3.4, repeat: Infinity, ease: "linear" }}
                  className="pointer-events-none absolute inset-x-0 top-0 z-20 h-14 bg-gradient-to-b from-transparent via-[#38BDF8]/20 to-transparent"
                >
                  <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#38BDF8] to-transparent" />
                </motion.div>
              )}
            </div>

            {/* Bottom Caption & Interactive Slide Selector */}
            <div className="mt-2.5 flex flex-col gap-2 px-1.5 pb-1 sm:flex-row sm:items-center sm:justify-between sm:px-2">
              <p className="text-xs font-semibold text-slate-200 sm:text-sm">
                {currentSlide.caption}
              </p>
              <div className="flex items-center gap-1.5">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.src}
                    type="button"
                    aria-label={`Show ${slide.tag}`}
                    onClick={() => setSlideIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === slideIndex
                        ? "w-6 bg-[#38BDF8]"
                        : "w-2 bg-white/30 hover:bg-white/60"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Floating Glass Card cleanly positioned below frame (zero caption overlap) */}
          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
            className="mt-4 glass-panel-dark rounded-2xl px-4 py-3 flex items-center justify-between gap-4"
          >
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#38BDF8]">
                End-to-End Setup
              </p>
              <p className="mt-0.5 text-xs font-semibold text-white">
                Site Assessment, Clean Cabling &amp; Mobile App Support
              </p>
            </div>
            <span className="hidden shrink-0 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-1 text-[10px] font-bold text-emerald-300 sm:inline-block">
              Ready
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
