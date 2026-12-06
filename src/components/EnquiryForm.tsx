"use client";

import React, { useState } from "react";
import { MessageCircle, CheckCircle2, AlertCircle, ExternalLink } from "lucide-react";
import { buildWhatsAppEnquiryUrl, type WhatsAppEnquiryData } from "@/lib/whatsapp";

const PROPERTY_TYPES = [
  "Home",
  "Apartment",
  "Office",
  "Commercial Building",
  "Industrial Property",
  "Other",
];

const SERVICE_OPTIONS = [
  "CCTV Installation",
  "Security Systems",
  "Home Automation",
  "Access Control",
  "Alarm Security",
  "Fire Alarm",
  "Smart Door Lock",
  "Automatic Gate Motor",
  "Multiple Services",
  "Other",
];

interface EnquiryFormProps {
  defaultService?: string;
}

export function EnquiryForm({ defaultService = "CCTV Installation" }: EnquiryFormProps) {
  const [formData, setFormData] = useState<WhatsAppEnquiryData>({
    fullName: "",
    phone: "",
    location: "",
    propertyType: "Home",
    requiredService: SERVICE_OPTIONS.includes(defaultService)
      ? defaultService
      : "CCTV Installation",
    cameraCount: "",
    preferredDate: "",
    additionalRequirements: "",
  });

  const [errors, setErrors] = useState<Partial<Record<keyof WhatsAppEnquiryData, string>>>({});
  const [generatedUrl, setGeneratedUrl] = useState<string | null>(null);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof WhatsAppEnquiryData, string>> = {};

    if (!formData.fullName.trim()) {
      nextErrors.fullName = "Please enter your full name.";
    }
    const digits = formData.phone.replace(/\D/g, "");
    if (!digits || digits.length < 10) {
      nextErrors.phone = "Please enter a valid 10-digit phone number.";
    }
    if (!formData.location.trim()) {
      nextErrors.location = "Please enter your area or location.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    const url = buildWhatsAppEnquiryUrl(formData);
    setGeneratedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const inputBase =
    "w-full rounded-xl border border-[#071A3D]/15 bg-white px-4 py-3 text-sm text-[#071A3D] placeholder:text-slate-400 transition focus:border-[#172C79] focus:outline-none focus:ring-2 focus:ring-[#F7941D]/30";

  return (
    <div className="rounded-3xl border border-[#071A3D]/10 bg-white/95 p-6 shadow-xl shadow-[#071A3D]/5 backdrop-blur-md sm:p-8">
      <div className="mb-6">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F7941D]/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#071A3D]">
          <MessageCircle className="h-3.5 w-3.5 text-[#F7941D]" aria-hidden="true" />
          WhatsApp Consultation
        </span>
        <h3 className="mt-3 text-2xl font-extrabold text-[#071A3D]">
          Book a Free Site Assessment &amp; Quote
        </h3>
        <p className="mt-1.5 text-sm text-slate-600">
          Fill in your requirements below. Submitting will open WhatsApp with your enquiry details prefilled so you can send it directly to our team.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Full Name */}
          <div>
            <label htmlFor="fullName" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#071A3D]">
              Full Name <span className="text-red-600">*</span>
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              required
              placeholder="e.g., Rahul Sharma"
              value={formData.fullName}
              onChange={(e) => {
                setFormData({ ...formData, fullName: e.target.value });
                if (errors.fullName) setErrors({ ...errors, fullName: undefined });
              }}
              className={inputBase}
            />
            {errors.fullName && (
              <p className="mt-1 flex items-center gap-1 text-xs font-medium text-red-600">
                <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                {errors.fullName}
              </p>
            )}
          </div>

          {/* Phone Number */}
          <div>
            <label htmlFor="phone" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#071A3D]">
              Phone Number <span className="text-red-600">*</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              placeholder="+91 98XXX XXXXX"
              value={formData.phone}
              onChange={(e) => {
                setFormData({ ...formData, phone: e.target.value });
                if (errors.phone) setErrors({ ...errors, phone: undefined });
              }}
              className={inputBase}
            />
            {errors.phone && (
              <p className="mt-1 flex items-center gap-1 text-xs font-medium text-red-600">
                <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                {errors.phone}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Location / Area */}
          <div>
            <label htmlFor="location" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#071A3D]">
              Location / Area <span className="text-red-600">*</span>
            </label>
            <input
              id="location"
              name="location"
              type="text"
              required
              placeholder="e.g., Your area / locality"
              value={formData.location}
              onChange={(e) => {
                setFormData({ ...formData, location: e.target.value });
                if (errors.location) setErrors({ ...errors, location: undefined });
              }}
              className={inputBase}
            />
            {errors.location && (
              <p className="mt-1 flex items-center gap-1 text-xs font-medium text-red-600">
                <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                {errors.location}
              </p>
            )}
          </div>

          {/* Property Type */}
          <div>
            <label htmlFor="propertyType" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#071A3D]">
              Property Type <span className="text-red-600">*</span>
            </label>
            <select
              id="propertyType"
              name="propertyType"
              value={formData.propertyType}
              onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
              className={inputBase}
            >
              {PROPERTY_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {/* Required Service */}
          <div className="sm:col-span-1">
            <label htmlFor="requiredService" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#071A3D]">
              Required Service <span className="text-red-600">*</span>
            </label>
            <select
              id="requiredService"
              name="requiredService"
              value={formData.requiredService}
              onChange={(e) => setFormData({ ...formData, requiredService: e.target.value })}
              className={inputBase}
            >
              {SERVICE_OPTIONS.map((service) => (
                <option key={service} value={service}>
                  {service}
                </option>
              ))}
            </select>
          </div>

          {/* Number of Cameras (optional) */}
          <div>
            <label htmlFor="cameraCount" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#071A3D]">
              No. of Cameras <span className="text-slate-400 font-normal">(Optional)</span>
            </label>
            <input
              id="cameraCount"
              name="cameraCount"
              type="text"
              placeholder="e.g., 4 or 8"
              value={formData.cameraCount}
              onChange={(e) => setFormData({ ...formData, cameraCount: e.target.value })}
              className={inputBase}
            />
          </div>

          {/* Preferred Consultation Date (optional) */}
          <div>
            <label htmlFor="preferredDate" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#071A3D]">
              Preferred Date <span className="text-slate-400 font-normal">(Optional)</span>
            </label>
            <input
              id="preferredDate"
              name="preferredDate"
              type="date"
              value={formData.preferredDate}
              onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
              className={inputBase}
            />
          </div>
        </div>

        {/* Additional Requirements */}
        <div>
          <label htmlFor="additionalRequirements" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#071A3D]">
            Additional Requirements
          </label>
          <textarea
            id="additionalRequirements"
            name="additionalRequirements"
            rows={3}
            placeholder="Share any details about your property, entry points, or specific security requirements..."
            value={formData.additionalRequirements}
            onChange={(e) => setFormData({ ...formData, additionalRequirements: e.target.value })}
            className={inputBase}
          />
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#25D366] px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-green-600/20 transition hover:bg-[#20bd5a] active:scale-[0.99]"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          <span>Continue to WhatsApp Enquiry</span>
        </button>

        <p className="text-center text-xs text-slate-500">
          Note: Opening WhatsApp does not automatically confirm a booking. Please press <strong>Send</strong> inside WhatsApp to submit your enquiry.
        </p>
      </form>

      {generatedUrl && (
        <div
          role="status"
          className="mt-5 rounded-2xl border border-[#25D366]/35 bg-[#25D366]/10 p-4 text-sm text-[#071A3D]"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#16a34a]" aria-hidden="true" />
            <div className="space-y-1.5">
              <p className="font-bold">
                WhatsApp window prepared! Please press &ldquo;Send&rdquo; in WhatsApp to complete your enquiry.
              </p>
              <p className="text-xs text-slate-600">
                If WhatsApp did not open automatically, use the direct link below:
              </p>
              <a
                href={generatedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#172C79] underline hover:text-[#F7941D]"
              >
                <span>Open Prefilled WhatsApp Message</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
