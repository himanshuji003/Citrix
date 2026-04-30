export type Category = "Sarees" | "Lehengas" | "Salwar Suits" | "Anarkalis" | "Bridal" | "Indo-Western";

export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  compareAtPrice?: number;
  category: Category;
  images: string[];
  description: string;
  details: string[];
  isNew?: boolean;
  isBridal?: boolean;
}

import p1 from "../assets/products/product-1.png";
import p2 from "../assets/products/product-2.png";
import p3 from "../assets/products/product-3.png";
import p4 from "../assets/products/product-4.png";
import p5 from "../assets/products/product-5.png";
import p6 from "../assets/products/product-6.png";
import p7 from "../assets/products/product-7.png";
import p8 from "../assets/products/product-8.png";
import p9 from "../assets/products/product-9.png";
import p10 from "../assets/products/product-10.png";

export const products: Product[] = [
  {
    id: "p-1",
    slug: "deep-maroon-velvet-bridal-lehenga",
    name: "Deep Maroon Velvet Bridal Lehenga",
    price: 125000,
    category: "Bridal",
    images: [p1],
    description: "A breathtaking deep maroon velvet lehenga, heavily embroidered with intricate gold zari work. Perfect for the modern bride seeking traditional warmth.",
    details: ["Pure velvet fabric", "Hand-embroidered zari and zardosi", "Includes matching unstitched blouse and net dupatta"],
    isBridal: true,
  },
  {
    id: "p-2",
    slug: "ivory-banarasi-silk-saree",
    name: "Ivory Banarasi Silk Saree",
    price: 24500,
    compareAtPrice: 28000,
    category: "Sarees",
    images: [p2],
    description: "An elegant ivory Banarasi silk saree featuring subtle gold motifs woven throughout the drape. A timeless heirloom piece.",
    details: ["Pure Banarasi silk", "Handwoven motifs", "Includes unstitched blouse piece"],
    isNew: true,
  },
  {
    id: "p-3",
    slug: "emerald-green-georgette-anarkali",
    name: "Emerald Green Georgette Anarkali",
    price: 18900,
    category: "Anarkalis",
    images: [p3],
    description: "A flowing emerald green anarkali suit in pure georgette, delicately embellished with minimal sequin work for a sophisticated evening look.",
    details: ["Pure georgette fabric", "Minimal sequin embellishments", "Includes matching churidar and dupatta"],
  },
  {
    id: "p-4",
    slug: "pastel-peach-indo-western-gown",
    name: "Pastel Peach Indo-Western Gown",
    price: 32000,
    category: "Indo-Western",
    images: [p4],
    description: "A modern pastel peach draped gown blending Indian craftsmanship with western silhouettes, featuring delicate pearl embellishments.",
    details: ["Draped georgette silhouette", "Pearl and bead handwork", "Attached drape dupatta"],
    isNew: true,
  },
  {
    id: "p-5",
    slug: "midnight-blue-silk-salwar-kameez",
    name: "Midnight Blue Silk Salwar Kameez",
    price: 15500,
    category: "Salwar Suits",
    images: [p5],
    description: "A rich midnight blue silk salwar kameez set, elevated by a contrasting rust-colored embroidered dupatta.",
    details: ["Pure raw silk", "Contrast embroidered organza dupatta", "Straight cut trousers"],
  },
  {
    id: "p-6",
    slug: "dusty-rose-chikankari-kurta-set",
    name: "Dusty Rose Chikankari Kurta Set",
    price: 14200,
    category: "Salwar Suits",
    images: [p6],
    description: "A delicate dusty rose kurta set showcasing authentic Lucknowi chikankari embroidery, paired with a matching flowing palazzo.",
    details: ["Pure cotton georgette", "Hand-embroidered authentic chikankari", "Includes matching palazzo"],
  },
  {
    id: "p-7",
    slug: "classic-red-zardosi-lehenga",
    name: "Classic Red Zardosi Lehenga",
    price: 145000,
    category: "Bridal",
    images: [p7],
    description: "The quintessential Indian bridal lehenga in classic vermillion red, featuring masterfully crafted zardosi work spanning the entire skirt.",
    details: ["Raw silk fabric", "Heavy zardosi and dabka handwork", "Double dupatta included"],
    isBridal: true,
  },
  {
    id: "p-8",
    slug: "mustard-yellow-chanderi-saree",
    name: "Mustard Yellow Chanderi Saree",
    price: 12800,
    category: "Sarees",
    images: [p8],
    description: "A bright and festive mustard yellow Chanderi saree finished with a delicate silver border. Ideal for haldi and daytime pujas.",
    details: ["Handloom Chanderi silk-cotton", "Silver zari border", "Lightweight and breathable"],
  },
  {
    id: "p-9",
    slug: "champagne-gold-tissue-lehenga",
    name: "Champagne Gold Tissue Lehenga",
    price: 68000,
    category: "Lehengas",
    images: [p9],
    description: "A breathtaking champagne gold tissue silk lehenga that shimmers elegantly in the light. A perfect choice for a grand sangeet.",
    details: ["Metallic tissue silk", "Subtle crystal highlights", "Lightweight volume"],
    isNew: true,
  },
  {
    id: "p-10",
    slug: "teal-velvet-cape-set",
    name: "Teal Velvet Cape Set",
    price: 28500,
    compareAtPrice: 32000,
    category: "Indo-Western",
    images: [p10],
    description: "A striking teal velvet cape set worn over an intricately embroidered bustier and flowing sharara pants. Modern luxury defined.",
    details: ["Silk velvet cape", "Hand-embroidered raw silk bustier", "Georgette sharara pants"],
  },
];
