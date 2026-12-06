"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0B132B] via-[#111C3A] to-[#16213E] py-12 text-white sm:py-18">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src="/images/studio/hero-cctv.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-[0.18]"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0B132B]/90 via-[#111C3A]/85 to-[#16213E]/88" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-[#2563EB]/25 blur-[100px]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.span
          initial={prefersReducedMotion ? false : { opacity: 0.85, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#38BDF8]"
        >
          {eyebrow}
        </motion.span>
        <motion.h1
          initial={prefersReducedMotion ? false : { opacity: 0.85, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0.85, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-lg"
        >
          {description}
        </motion.p>
      </div>
    </section>
  );
}
