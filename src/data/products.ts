export interface ProductCategory {
  id: string;
  name: string;
  categoryTag: string;
  description: string;
  idealFor: string;
  image: string;
  enquiryService: string;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: "indoor-cctv-cameras",
    name: "Indoor CCTV Cameras",
    categoryTag: "Surveillance",
    description:
      "Compact dome and turret cameras engineered for discreet interior monitoring across living rooms, lobbies, and retail aisles.",
    idealFor: "Homes, Offices, Retail Interiors",
    image: "/images/studio/indoor-dome.jpg",
    enquiryService: "CCTV Installation",
  },
  {
    id: "outdoor-cctv-cameras",
    name: "Outdoor CCTV Cameras",
    categoryTag: "Surveillance",
    description:
      "Weather-resistant bullet and outdoor dome cameras built to withstand rain, dust, and harsh sunlight with clear night vision.",
    idealFor: "Perimeters, Driveways, Warehouses",
    image: "/images/studio/hero-cctv.jpg",
    enquiryService: "CCTV Installation",
  },
  {
    id: "ip-surveillance-cameras",
    name: "IP Surveillance Cameras",
    categoryTag: "Network Video",
    description:
      "High-resolution network cameras delivering crisp digital video over PoE cabling with smart motion and perimeter alerts.",
    idealFor: "Modern Homes, Commercial Campuses",
    image: "/images/studio/hero-cctv.jpg",
    enquiryService: "CCTV Installation",
  },
  {
    id: "ptz-cameras",
    name: "PTZ Cameras",
    categoryTag: "Wide-Area",
    description:
      "Pan-Tilt-Zoom cameras offering wide-area directional coverage and optical zoom for large compounds and parking lots.",
    idealFor: "Parking Lots, Industrial Yards, Large Villas",
    image: "/images/real/ptz-camera.jpg",
    enquiryService: "CCTV Installation",
  },
  {
    id: "dvr-systems",
    name: "DVR Systems",
    categoryTag: "Recording",
    description:
      "Reliable Digital Video Recorders supporting multi-channel HD coaxial cameras with continuous or motion-triggered storage.",
    idealFor: "Cost-Effective Residential & Shop Setups",
    image: "/images/studio/nvr-rack.jpg",
    enquiryService: "CCTV Installation",
  },
  {
    id: "nvr-systems",
    name: "NVR Systems",
    categoryTag: "Recording",
    description:
      "Network Video Recorders with PoE ports for high-definition IP camera management, structured storage, and mobile playback.",
    idealFor: "Offices, Apartments, Multi-Zone Properties",
    image: "/images/studio/nvr-rack.jpg",
    enquiryService: "CCTV Installation",
  },
  {
    id: "video-door-phones",
    name: "Video Door Phones",
    categoryTag: "Intercom",
    description:
      "See, hear, and speak with visitors before granting entry via indoor display monitors or connected mobile apps.",
    idealFor: "Apartments, Villas, Office Receptions",
    image: "/images/real/video-door-phone.jpg",
    enquiryService: "Security Systems",
  },
  {
    id: "biometric-access-control",
    name: "Biometric Access Control",
    categoryTag: "Access Control",
    description:
      "Fingerprint, facial recognition, and RFID card terminals paired with electromagnetic locks for secure, logged entry.",
    idealFor: "Corporate Offices, Clinics, Server Rooms",
    image: "/images/real/biometric-access.jpg",
    enquiryService: "Access Control",
  },
  {
    id: "smart-door-locks",
    name: "Smart Door Locks",
    categoryTag: "Smart Entry",
    description:
      "Modern keyless locks offering fingerprint, PIN, RFID card, mobile app unlock, and emergency mechanical key access.",
    idealFor: "Main Doors, Apartments, Executive Cabins",
    image: "/images/real/smart-lock.jpg",
    enquiryService: "Smart Door Lock",
  },
  {
    id: "fire-alarm-devices",
    name: "Fire Alarm Devices",
    categoryTag: "Life Safety",
    description:
      "Smoke detectors, heat sensors, manual call points, hooters, and fire alarm control panels for early hazard alerts.",
    idealFor: "Commercial Buildings, Basements, Offices",
    image: "/images/studio/fire-motion.jpg",
    enquiryService: "Fire Alarm",
  },
  {
    id: "motion-sensors",
    name: "Motion Sensors",
    categoryTag: "Intrusion",
    description:
      "PIR motion detectors and door/window magnetic contacts that trigger instant alarms upon unauthorized movement.",
    idealFor: "Shops, Showrooms, Ground-Floor Windows",
    image: "/images/studio/fire-motion.jpg",
    enquiryService: "Alarm Security",
  },
  {
    id: "automatic-gate-motors",
    name: "Automatic Gate Motors",
    categoryTag: "Automation",
    description:
      "Heavy-duty sliding and swing gate operators with remote controls, safety beams, and manual release mechanisms.",
    idealFor: "Villas, Apartment Gates, Industrial Entry",
    image: "/images/studio/gate-motor.jpg",
    enquiryService: "Automatic Gate Motor",
  },
];
