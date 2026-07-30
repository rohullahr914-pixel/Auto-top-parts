import type { Category, Product, Settings } from "./types";

export const settings: Settings = {
  logoUrl: "/brand/top-auto-parts-logo-cropped.jpeg",
  whatsapp: "601170055040",
  email: "ali.rezai.2002@icloud.com",
  tiktok: "https://www.tiktok.com/@autotopparts",
  address: "Kuala Lumpur, Malaysia",
  mapsEmbed:
    "https://www.google.com/maps?q=Kuala%20Lumpur%20Malaysia&output=embed",
  companyIntro:
    "Auto Top Parts is a Malaysian automotive parts supplier focused on gearbox assemblies, drivetrain components, and reliable vehicle solutions for workshops, fleet operators, and discerning vehicle owners.",
};

export const categories: Category[] = [
  {
    id: 1,
    name: "Gearbox Systems",
    slug: "gearbox-systems",
    description: "Automatic, manual, CVT, and drivetrain assemblies.",
  },
  {
    id: 2,
    name: "Engine & Service Parts",
    slug: "engine-service-parts",
    description: "Critical replacement parts for reliable vehicle uptime.",
  },
  {
    id: 3,
    name: "Electrical Modules",
    slug: "electrical-modules",
    description: "Sensors, control units, and diagnostic-ready components.",
  },
  {
    id: 4,
    name: "Performance Components",
    slug: "performance-components",
    description: "Premium parts for enhanced response and durability.",
  },
];

export const products: Product[] = [
  {
    id: 1,
    slug: "reconditioned-6-speed-automatic-gearbox",
    name: "Reconditioned 6-Speed Automatic Gearbox",
    category: "Gearbox Systems",
    brand: "Toyota",
    type: "Gearbox",
    price: 4200,
    stock: 8,
    image:
      "https://images.unsplash.com/photo-1600661653561-629509216228?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=1200&q=80",
    ],
    featured: true,
    description:
      "Workshop-tested gearbox assembly prepared for smooth shifting, balanced power delivery, and dependable daily operation.",
    specs: ["6-speed automatic", "Pressure tested", "Malaysia-ready warranty"],
  },
  {
    id: 2,
    slug: "cvt-transmission-control-module",
    name: "CVT Transmission Control Module",
    category: "Electrical Modules",
    brand: "Honda",
    type: "Control Module",
    price: 1180,
    stock: 14,
    image:
      "https://images.unsplash.com/photo-1613214149922-f1809c99b414?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1609521263047-f8f205293f24?auto=format&fit=crop&w=1200&q=80",
    ],
    featured: true,
    description:
      "Precision replacement module for CVT systems, inspected for signal stability and installation readiness.",
    specs: ["CVT compatible", "Bench tested", "Fast workshop support"],
  },
  {
    id: 3,
    slug: "dual-clutch-mechatronic-unit",
    name: "Dual-Clutch Mechatronic Unit",
    category: "Gearbox Systems",
    brand: "Volkswagen",
    type: "Mechatronic",
    price: 2650,
    stock: 5,
    image:
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80",
    ],
    featured: true,
    description:
      "High-demand DSG mechatronic solution sourced for precise shift control and efficient replacement workflows.",
    specs: ["DSG platform", "Valve body inspected", "Core exchange available"],
  },
  {
    id: 4,
    slug: "premium-engine-mount-set",
    name: "Premium Engine Mount Set",
    category: "Engine & Service Parts",
    brand: "Proton",
    type: "Engine Part",
    price: 380,
    stock: 26,
    image:
      "https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1494905998402-395d579af36f?auto=format&fit=crop&w=1200&q=80",
    ],
    featured: false,
    description:
      "Durable mounting solution selected for reduced vibration and longer service life in Malaysian driving conditions.",
    specs: ["OEM-fit design", "Low vibration", "Workshop stock available"],
  },
  {
    id: 5,
    slug: "performance-clutch-kit",
    name: "Performance Clutch Kit",
    category: "Performance Components",
    brand: "Perodua",
    type: "Clutch",
    price: 760,
    stock: 11,
    image:
      "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
    ],
    featured: false,
    description:
      "Responsive clutch package for confident engagement, tuned feel, and reliable city-to-highway performance.",
    specs: ["Complete kit", "Balanced engagement", "Fast dispatch"],
  },
  {
    id: 6,
    slug: "4wd-transfer-case-assembly",
    name: "4WD Transfer Case Assembly",
    category: "Gearbox Systems",
    brand: "Mitsubishi",
    type: "Drivetrain",
    price: 3350,
    stock: 4,
    image:
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&w=1200&q=80",
    ],
    featured: true,
    description:
      "Heavy-duty drivetrain assembly selected for 4WD applications requiring confident torque transfer.",
    specs: ["4WD applications", "Torque inspected", "Limited stock"],
  },
];

export const brands = [
  "Toyota",
  "Honda",
  "Proton",
  "Perodua",
  "Nissan",
  "Mitsubishi",
  "BMW",
  "Mercedes-Benz",
  "Volkswagen",
];

export const productTypes = [
  "Gearbox",
  "Control Module",
  "Mechatronic",
  "Engine Part",
  "Clutch",
  "Drivetrain",
];

export function whatsappLink(message: string) {
  return `https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(message)}`;
}
