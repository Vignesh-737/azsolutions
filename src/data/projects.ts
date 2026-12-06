export type ProjectCategory =
  | "All"
  | "Residential CCTV"
  | "Commercial Surveillance"
  | "Office Security"
  | "Access Control"
  | "Smart Home Automation"
  | "Gate Automation";

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  description: string;
  scope: string;
  image: string;
  isSamplePlaceholder: boolean;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "Residential CCTV",
  "Commercial Surveillance",
  "Office Security",
  "Access Control",
  "Smart Home Automation",
  "Gate Automation",
];

/**
 * DEVELOPER NOTE:
 * Replace sample placeholder entries below with actual AZ SOLUTIONS installation
 * photographs by placing images in `/public/images/projects/` and updating
 * the `image`, `title`, `description`, and `isSamplePlaceholder: false` fields.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: "sample-residential-villa-cctv",
    title: "Villa Perimeter & Driveway CCTV Setup",
    category: "Residential CCTV",
    description:
      "Sample configuration illustrating multi-angle outdoor bullet cameras and indoor dome coverage with smartphone remote viewing.",
    scope: "Outdoor Bullet + Indoor Dome + NVR",
    image: "/images/hero-cctv.svg",
    isSamplePlaceholder: true,
  },
  {
    id: "sample-commercial-surveillance",
    title: "Commercial Building & Retail Surveillance",
    category: "Commercial Surveillance",
    description:
      "Sample deployment layout for multi-floor retail and commercial spaces covering entry lobbies, billing counters, and parking.",
    scope: "IP Surveillance + Centralized NVR",
    image: "/images/products-showcase.svg",
    isSamplePlaceholder: true,
  },
  {
    id: "sample-office-security",
    title: "Corporate Office Security & Monitoring",
    category: "Office Security",
    description:
      "Sample workspace security setup integrating reception monitoring, corridor cameras, and after-hours motion alerts.",
    scope: "Indoor Dome Cameras + Intrusion Sensors",
    image: "/images/projects-installation.svg",
    isSamplePlaceholder: true,
  },
  {
    id: "sample-access-control",
    title: "Biometric & RFID Entry Access System",
    category: "Access Control",
    description:
      "Sample access control configuration for office doors and restricted zones using biometric terminals and electromagnetic locks.",
    scope: "Biometric Terminal + EM Lock + Exit Switch",
    image: "/images/projects-installation.svg",
    isSamplePlaceholder: true,
  },
  {
    id: "sample-smart-home-automation",
    title: "Smart Door Lock & Home Automation Suite",
    category: "Smart Home Automation",
    description:
      "Sample residential automation layout combining keyless smart locks, video door phones, and smart lighting control.",
    scope: "Smart Lock + Video Door Phone + Smart Panels",
    image: "/images/smart-automation.svg",
    isSamplePlaceholder: true,
  },
  {
    id: "sample-gate-automation",
    title: "Motorized Sliding Gate & Entry Security",
    category: "Gate Automation",
    description:
      "Sample driveway automation setup featuring a motorized sliding gate operator, safety photocell sensors, and entry camera.",
    scope: "Sliding Gate Motor + Remote + Safety Beam",
    image: "/images/projects-installation.svg",
    isSamplePlaceholder: true,
  },
];
