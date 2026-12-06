export const SITE_CONFIG = {
  name: "AZ SOLUTIONS",
  tagline: "Keeping an eye on what matters most.",
  founder: {
    name: "Ashik A",
    title: "Founder & Director",
  },
  // Update this domain in one central place after purchase/deployment
  domain: "https://azsolutions.in",
  phone: {
    primary: "+91 91108 60081",
    primaryRaw: "9110860081",
    primaryTel: "tel:+919110860081",
    secondary: "+91 73535 67888",
    secondaryRaw: "7353567888",
    secondaryTel: "tel:+917353567888",
  },
  whatsapp: {
    numberWithCountryCode: "919110860081",
    displayNumber: "+91 91108 60081",
  },
  email: "azsolutiondesk@gmail.com",
  address: {
    line1: "137 Varu Complex, 1st Cross,",
    line2: "Kodigehalli, Bangalore – 560092,",
    line3: "Karnataka, India.",
    short: "137 Varu Complex, 1st Cross, Kodigehalli, Bangalore – 560092",
    city: "Bangalore",
    state: "Karnataka",
    postalCode: "560092",
    country: "IN",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=137+Varu+Complex+1st+Cross+Kodigehalli+Bangalore+560092",
  },
  businessHours: [
    { days: "Monday – Saturday", hours: "9:30 AM – 7:30 PM" },
    { days: "Sunday", hours: "By Appointment" },
  ],
} as const;
