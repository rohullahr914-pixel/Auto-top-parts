import type { Locale } from "./types";

export const dictionary: Record<Locale, Record<string, string>> = {
  en: {
    home: "Home",
    products: "Products",
    contact: "Contact",
    admin: "Admin",
    heroKicker: "Malaysian Gearbox & Vehicle Parts Specialist",
    heroTitle: "Precision parts for vehicles that cannot afford downtime.",
    heroCopy:
      "Auto Top Parts supplies premium gearbox systems, drivetrain components, and trusted automotive parts with fast WhatsApp support across Malaysia.",
    explore: "Explore Products",
    whatsapp: "WhatsApp Inquiry",
  },
  ms: {
    home: "Laman Utama",
    products: "Produk",
    contact: "Hubungi",
    admin: "Admin",
    heroKicker: "Pakar Gearbox & Alat Ganti Kenderaan Malaysia",
    heroTitle: "Alat ganti tepat untuk kenderaan yang perlu sentiasa bergerak.",
    heroCopy:
      "Auto Top Parts membekalkan sistem gearbox premium, komponen drivetrain, dan alat ganti automotif dipercayai dengan sokongan WhatsApp pantas di Malaysia.",
    explore: "Lihat Produk",
    whatsapp: "Pertanyaan WhatsApp",
  },
};

export function getLocale(searchParams?: { lang?: string }): Locale {
  return searchParams?.lang === "ms" ? "ms" : "en";
}
