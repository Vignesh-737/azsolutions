import React from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ContactSection } from "@/components/ContactSection";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Contact Us — Book a Free Consultation in Bangalore",
  description:
    "Contact AZ SOLUTIONS (Ashik A) at 137 Varu Complex, Kodigehalli, Bangalore – 560092. Call +91 91108 60081 / +91 73535 67888 or submit a WhatsApp enquiry.",
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact Us"
        title="Let's Make Your Space Safer."
        description="Call us directly, visit our Kodigehalli office in Bangalore, or send your requirements via our WhatsApp consultation form."
      />
      <ContactSection />
    </>
  );
}
