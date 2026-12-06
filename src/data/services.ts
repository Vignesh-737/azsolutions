export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  iconName:
    | "Camera"
    | "ShieldCheck"
    | "Home"
    | "KeyRound"
    | "BellRing"
    | "Flame"
    | "Lock"
    | "DoorOpen";
  image: string;
  applications: string[];
  benefits: string[];
  enquiryValue: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "cctv-surveillance",
    slug: "cctv-surveillance",
    title: "CCTV Surveillance",
    shortDescription:
      "High-definition indoor and outdoor camera systems with remote mobile viewing and reliable recording.",
    fullDescription:
      "We design and install tailored CCTV surveillance networks for homes, apartments, offices, warehouses, and retail spaces. From blind-spot assessment to clean cabling and mobile app configuration, every system is built for clear day-and-night monitoring.",
    iconName: "Camera",
    image: "/images/hero-cctv.svg",
    applications: [
      "Independent homes, villas, and apartment complexes",
      "Retail showrooms, offices, and commercial buildings",
      "Warehouses, factories, and parking perimeters",
    ],
    benefits: [
      "Clear day and low-light visibility with strategically positioned cameras",
      "Remote live view and playback access via smartphone or desktop",
      "Neat, concealed cabling and weather-resistant outdoor mounting",
    ],
    enquiryValue: "CCTV Installation",
  },
  {
    id: "security-systems",
    slug: "security-systems",
    title: "Security Systems",
    shortDescription:
      "Integrated multi-layered protection combining surveillance, intrusion detection, and entry monitoring.",
    fullDescription:
      "Our comprehensive security systems bring together cameras, sensors, intercoms, and central monitoring controls into a cohesive setup customized for your property layout and daily operational needs.",
    iconName: "ShieldCheck",
    image: "/images/products-showcase.svg",
    applications: [
      "Gated communities and multi-tenant commercial complexes",
      "Corporate offices and sensitive storage rooms",
      "Residential properties seeking unified perimeter protection",
    ],
    benefits: [
      "Unified security architecture tailored to entry and perimeter zones",
      "Reduced blind spots with coordinated camera and sensor coverage",
      "Dedicated local technical support and maintenance guidance",
    ],
    enquiryValue: "Security Systems",
  },
  {
    id: "home-automation",
    slug: "home-automation",
    title: "Home Automation",
    shortDescription:
      "Smart lighting, appliance control, and connected security scenes managed from your phone or wall panel.",
    fullDescription:
      "Upgrade your living or workspace with intuitive automation solutions. Control lighting, curtains, climate, and security scenes effortlessly through smartphone apps, scheduled routines, or sleek smart switches.",
    iconName: "Home",
    image: "/images/smart-automation.svg",
    applications: [
      "Modern apartments and luxury villas",
      "Smart conference rooms and executive offices",
      "Retrofit upgrades for existing residential interiors",
    ],
    benefits: [
      "Convenient mobile and scene-based control of lighting and appliances",
      "Automated schedules for enhanced energy efficiency and peace of mind",
      "Seamless integration with smart locks and video door phones",
    ],
    enquiryValue: "Home Automation",
  },
  {
    id: "access-control",
    slug: "access-control",
    title: "Access Control Systems",
    shortDescription:
      "Biometric, RFID card, and PIN-based entry management for offices, apartments, and restricted zones.",
    fullDescription:
      "Regulate who enters your premises with dependable biometric, RFID, and keypad access control systems. Ideal for tracking staff attendance, securing server rooms, and managing resident or visitor entry.",
    iconName: "KeyRound",
    image: "/images/projects-installation.svg",
    applications: [
      "Corporate offices, IT workspaces, and co-working hubs",
      "Apartment main lobbies and lift access control",
      "Server rooms, clinics, and restricted commercial zones",
    ],
    benefits: [
      "Controlled entry using fingerprint, facial recognition, card, or PIN",
      "Detailed entry logs and attendance integration for workplaces",
      "Fail-safe and fail-secure electric lock options for safety compliance",
    ],
    enquiryValue: "Access Control",
  },
  {
    id: "alarm-security",
    slug: "alarm-security",
    title: "Alarm Security Systems",
    shortDescription:
      "Motion detectors, door/window sensors, and instant siren alerts to deter unauthorized entry.",
    fullDescription:
      "Protect your property when unattended with responsive intrusion alarm systems. Equipped with motion sensors, magnetic door contacts, and loud deterrent sirens, our alarm setups alert you immediately when perimeter breaches occur.",
    iconName: "BellRing",
    image: "/images/products-showcase.svg",
    applications: [
      "Retail stores, jewellery counters, and commercial offices after hours",
      "Independent homes and vacation properties",
      "Godowns, storage facilities, and ground-floor windows",
    ],
    benefits: [
      "Instant audible siren deterrence and mobile alert capabilities",
      "Wired and wireless sensor options for clean installation",
      "Customizable arming modes for home, away, and perimeter zones",
    ],
    enquiryValue: "Alarm Security",
  },
  {
    id: "fire-alarm",
    slug: "fire-alarm",
    title: "Fire Alarm Systems",
    shortDescription:
      "Early smoke, heat, and fire detection systems with manual call points and audible hooters.",
    fullDescription:
      "Safeguard occupants and property with dependable fire detection and alarm systems. We supply and install smoke detectors, heat sensors, manual call points, and control panels suited for residential buildings and commercial spaces.",
    iconName: "Flame",
    image: "/images/projects-installation.svg",
    applications: [
      "Commercial buildings, offices, and retail establishments",
      "Apartment basements, corridors, and utility rooms",
      "Warehouses, kitchens, and industrial workspaces",
    ],
    benefits: [
      "Early-stage smoke and heat detection for rapid response",
      "Clear zone-wise indication on central fire alarm panels",
      "Organized wiring and thorough post-installation testing",
    ],
    enquiryValue: "Fire Alarm",
  },
  {
    id: "smart-door-locks",
    slug: "smart-door-locks",
    title: "Smart Door Locks",
    shortDescription:
      "Keyless digital locks featuring fingerprint, PIN, RFID card, mobile app, and mechanical key backup.",
    fullDescription:
      "Replace traditional keys with sleek, durable smart door locks. Enjoy effortless keyless entry for family members, temporary passcodes for guests, and real-time lock status monitoring right from your phone.",
    iconName: "Lock",
    image: "/images/smart-automation.svg",
    applications: [
      "Main entrance doors of apartments and independent homes",
      "Private office cabins and Airbnb / rental properties",
      "Wooden, metal, and toughened glass doors (model dependent)",
    ],
    benefits: [
      "Multiple unlock methods: fingerprint, PIN, RFID card, app, and key",
      "Auto-locking mechanism and tamper alert notifications",
      "Clean, precision mortise or rim installation by trained technicians",
    ],
    enquiryValue: "Smart Door Lock",
  },
  {
    id: "automatic-gate-motors",
    slug: "automatic-gate-motors",
    title: "Automatic Gate Motors",
    shortDescription:
      "Motorized sliding and swing gate automation with remote controls, safety sensors, and manual override.",
    fullDescription:
      "Add convenience and perimeter security to your driveway or commercial entrance with smooth, heavy-duty automatic gate motors. Operate sliding or swing gates remotely without stepping out of your vehicle.",
    iconName: "DoorOpen",
    image: "/images/projects-installation.svg",
    applications: [
      "Independent villas and residential driveways",
      "Gated apartment complexes and housing societies",
      "Industrial compounds, factories, and commercial campuses",
    ],
    benefits: [
      "Effortless remote-control and smartphone-triggered gate operation",
      "Infrared safety photocell sensors to prevent accidental closure",
      "Manual key release for uninterrupted access during power outages",
    ],
    enquiryValue: "Automatic Gate Motor",
  },
];
