"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { buildQuickWhatsAppUrl } from "@/lib/whatsapp";

interface WhatsAppButtonProps {
  label?: string;
  message?: string;
  variant?: "primary" | "outline" | "dark";
  className?: string;
}

export function WhatsAppButton({
  label = "Book on WhatsApp",
  message,
  variant = "primary",
  className = "",
}: WhatsAppButtonProps) {
  const href = buildQuickWhatsAppUrl(message);

  const styles =
    variant === "primary"
      ? "bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold shadow-lg shadow-blue-600/20"
      : variant === "dark"
        ? "bg-[#0B132B] hover:bg-[#16213E] text-white font-semibold shadow-lg shadow-[#0B132B]/20"
        : "border border-white/25 bg-white/10 hover:bg-white/20 text-white font-medium backdrop-blur-md";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm transition-all duration-200 active:scale-[0.98] ${styles} ${className}`}
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}

export function FloatingWhatsAppButton() {
  const href = buildQuickWhatsAppUrl(
    "Hello AZ SOLUTIONS, I would like to enquire about CCTV, security systems, or automation services."
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with AZ SOLUTIONS on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-white shadow-xl shadow-black/25 transition-transform duration-200 hover:scale-105 hover:bg-[#20bd5a] focus:outline-none focus:ring-2 focus:ring-[#F7941D] focus:ring-offset-2"
    >
      <MessageCircle className="h-5 w-5 fill-current" aria-hidden="true" />
      <span className="hidden text-sm font-semibold sm:inline">WhatsApp Us</span>
    </a>
  );
}
