import React from "react";
import Link from "next/link";
import {
  Camera,
  ShieldCheck,
  Home,
  KeyRound,
  BellRing,
  Flame,
  Lock,
  DoorOpen,
  ArrowRight,
  MessageCircle,
} from "lucide-react";
import type { ServiceItem } from "@/data/services";
import { buildQuickWhatsAppUrl } from "@/lib/whatsapp";

const ICON_MAP = {
  Camera,
  ShieldCheck,
  Home,
  KeyRound,
  BellRing,
  Flame,
  Lock,
  DoorOpen,
} as const;

interface ServiceCardProps {
  service: ServiceItem;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const Icon = ICON_MAP[service.iconName];
  const whatsappHref = buildQuickWhatsAppUrl(
    `Hello AZ SOLUTIONS, I would like to enquire about ${service.title}. Please share consultation details.`
  );

  return (
    <article className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB]/40 hover:shadow-xl hover:shadow-slate-900/5">
      <div>
        <div className="mb-5 flex items-center justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#0B132B] to-[#16213E] text-[#38BDF8] shadow-md transition-transform duration-300 group-hover:scale-105">
            <Icon className="h-6 w-6" aria-hidden="true" />
          </div>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Enquire about ${service.title} on WhatsApp`}
            title={`Enquire about ${service.title} on WhatsApp`}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-[#0F172A] transition hover:border-emerald-500 hover:bg-emerald-50"
          >
            <MessageCircle className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
            <span>Enquire</span>
          </a>
        </div>

        <h3 className="text-lg font-bold text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
          {service.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {service.shortDescription}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
        <Link
          href={`/services/#${service.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0B132B] transition-colors group-hover:text-[#2563EB]"
        >
          <span>Learn More</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}
