"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

export type RevealDirection = "up" | "left" | "right" | "scale";

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

interface DirectionalRevealProps extends RevealProps {
  direction?: RevealDirection;
  distance?: number;
}

/**
 * Scroll-triggered directional reveal animation that keeps initial opacity >= 0.85
 * so content never stays invisible on mobile, fast scrolling, or JS edge cases.
 */
export function DirectionalReveal({
  children,
  direction = "up",
  delay = 0,
  distance = 26,
  className = "",
}: DirectionalRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const initialOffset =
    direction === "left"
      ? { x: -distance, y: 0, scale: 1 }
      : direction === "right"
        ? { x: distance, y: 0, scale: 1 }
        : direction === "scale"
          ? { x: 0, y: 14, scale: 0.95 }
          : { x: 0, y: distance, scale: 0.985 };

  return (
    <motion.div
      initial={{ opacity: 0.85, ...initialOffset }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Fade-up entrance wrapper (preserves existing Reveal API).
 */
export function Reveal({ children, delay = 0, className = "" }: RevealProps) {
  return (
    <DirectionalReveal direction="up" delay={delay} className={className}>
      {children}
    </DirectionalReveal>
  );
}

/**
 * Subtle icon scale & rotation entrance for feature cards.
 */
export function IconEntrance({
  children,
  delay = 0,
  className = "",
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ scale: 0.82, rotate: -6, opacity: 0.85 }}
      whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Smooth scroll-linked parallax container that gently translates and scales
 * content as it travels through the viewport.
 */
export function ScrollParallax({
  children,
  className = "",
  offsetY = 20,
}: {
  children: React.ReactNode;
  className?: string;
  offsetY?: number;
}) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [offsetY, -offsetY]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.975, 1, 0.985]);

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y, scale }}>{children}</motion.div>
    </div>
  );
}

/**
 * Thin top scroll-progress indicator driven smoothly by page scroll.
 */
export function ScrollProgressBar() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });

  if (prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[#2563EB] via-[#38BDF8] to-[#D97706]"
    />
  );
}
