export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  type: "ebook" | "service";
  features?: string[];
  format?: string;
  subtitle?: string;
};

export const ebook: Product = {
  id: "4c-hair-bible",
  name: "The 4C Hair Bible",
  description:
    "Everything you need to know about 4C hair care — from daily routines and product selection to protective styling and growth tips. Written by Rae Cartiae from years of experience as a natural hair specialist.",
  price: 29.99,
  image: "/images/placeholder-ebook.svg",
  type: "ebook",
  format: "Digital Download — PDF",
  subtitle: "Complete care guide",
  features: [
    "Daily care routines",
    "Product recommendations",
    "Protective styling guide",
    "Growth & retention tips",
  ],
};

export const services: Product[] = [
  {
    id: "consultation",
    name: "1-on-1 Consultation",
    description:
      "Personalized hair care assessment and custom routine plan. Virtual or in-person sessions available.",
    price: 75.0,
    image: "/images/placeholder-service.svg",
    type: "service",
    subtitle: "Personalized session",
  },
  {
    id: "styling-session",
    name: "Hair Styling Session",
    description:
      "In-person styling session for protective styles, wash days, and special occasions.",
    price: 120.0,
    image: "/images/placeholder-service.svg",
    type: "service",
    subtitle: "In-person styling",
  },
  {
    id: "custom-plan",
    name: "Custom Hair Care Plan",
    description:
      "A personalized regimen and product recommendation plan built specifically for your hair type and goals.",
    price: 50.0,
    image: "/images/placeholder-service.svg",
    type: "service",
    subtitle: "Tailored regimen",
  },
];

export const featuredProducts: Product[] = [ebook, services[0], services[1]];
