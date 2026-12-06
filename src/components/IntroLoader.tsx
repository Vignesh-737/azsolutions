"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { AZLogo } from "./AZLogo";
import { SITE_CONFIG } from "@/lib/siteConfig";

const STORAGE_KEY = "az_solutions_splash_v2";

export function IntroLoader() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = Boolean(sessionStorage.getItem(STORAGE_KEY));
    } catch {
      // Ignore storage restrictions
    }
    if (seen) return;

    const frame = requestAnimationFrame(() => {
      setVisible(true);
    });

    const hideTimer = setTimeout(() => {
      setVisible(false);
      try {
        sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        // Ignore storage restrictions
      }
    }, 2200);

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(hideTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          id="brand-splash-screen"
          aria-live="polite"
          aria-label="Welcome to AZ SOLUTIONS"
          initial={{ opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: "-100%" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#0B132B] via-[#111C3A] to-[#16213E] px-6 text-center text-white"
        >
          {/* Architectural Grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-15"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />

          <div className="relative flex flex-col items-center">
            {!prefersReducedMotion && (
              <>
                <motion.div
                  aria-hidden="true"
                  initial={{ scale: 0.75, opacity: 0.5 }}
                  animate={{ scale: 1.45, opacity: 0 }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
                  className="pointer-events-none absolute -inset-10 rounded-full border border-[#38BDF8]/40"
                />
                <motion.div
                  aria-hidden="true"
                  initial={{ scale: 0.85, opacity: 0.35 }}
                  animate={{ scale: 1.75, opacity: 0 }}
                  transition={{ duration: 1.5, delay: 0.35, repeat: Infinity, ease: "easeOut" }}
                  className="pointer-events-none absolute -inset-10 rounded-full border border-[#D97706]/30"
                />
              </>
            )}

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.85, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <AZLogo variant="light" className="h-24 w-auto sm:h-28" />
            </motion.div>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, letterSpacing: "0.35em" }}
              animate={{ opacity: 1, letterSpacing: "0.2em" }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-5 text-xs font-bold uppercase text-slate-300"
            >
              Welcome to {SITE_CONFIG.name}
            </motion.p>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.38 }}
              className="mt-2 text-base font-medium text-[#38BDF8] sm:text-lg"
            >
              &ldquo;{SITE_CONFIG.tagline}&rdquo;
            </motion.p>

            {/* Progress Bar */}
            <div className="mt-7 h-1 w-56 overflow-hidden rounded-full bg-white/15">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.85, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full bg-gradient-to-r from-[#2563EB] via-[#38BDF8] to-[#D97706]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
