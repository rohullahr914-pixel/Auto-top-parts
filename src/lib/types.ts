export type Locale = "en" | "ms";

export type Category = {
  id: number;
  name: string;
  slug: string;
  description: string;
};

export type Product = {
  id: number;
  slug: string;
  name: string;
  category: string;
  brand: string;
  type: string;
  price: number;
  stock: number;
  image: string;
  gallery: string[];
  featured: boolean;
  description: string;
  specs: string[];
};

export type Settings = {
  logoUrl: string;
  whatsapp: string;
  email: string;
  tiktok: string;
  address: string;
  mapsEmbed: string;
  companyIntro: string;
};
