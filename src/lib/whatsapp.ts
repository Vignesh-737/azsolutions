import { SITE_CONFIG } from "./siteConfig";

export interface WhatsAppEnquiryData {
  fullName: string;
  phone: string;
  location: string;
  propertyType: string;
  requiredService: string;
  cameraCount?: string;
  preferredDate?: string;
  additionalRequirements?: string;
}

export function buildWhatsAppEnquiryMessage(data: WhatsAppEnquiryData): string {
  const lines = [
    "Hello AZ SOLUTIONS,",
    "",
    "I would like to enquire about your services.",
    "",
    `Name: ${data.fullName.trim()}`,
    `Phone: ${data.phone.trim()}`,
    `Location: ${data.location.trim()}`,
    `Property Type: ${data.propertyType}`,
    `Required Service: ${data.requiredService}`,
    `Number of Cameras: ${data.cameraCount?.trim() || "Not specified"}`,
    `Preferred Date: ${data.preferredDate?.trim() || "Flexible / As soon as possible"}`,
    "",
    "Additional Requirements:",
    data.additionalRequirements?.trim() || "Please share consultation details and quotation.",
    "",
    "Please contact me regarding a consultation and quotation.",
    "",
    "Thank you.",
  ];

  return lines.join("\n");
}

export function buildWhatsAppEnquiryUrl(data: WhatsAppEnquiryData): string {
  const message = buildWhatsAppEnquiryMessage(data);
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SITE_CONFIG.whatsapp.numberWithCountryCode}?text=${encoded}`;
}

export function buildQuickWhatsAppUrl(customMessage?: string): string {
  const message =
    customMessage ??
    "Hello AZ SOLUTIONS, I would like to book a consultation and enquire about your security & automation services.";
  return `https://wa.me/${SITE_CONFIG.whatsapp.numberWithCountryCode}?text=${encodeURIComponent(message)}`;
}
