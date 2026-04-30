import { Link } from "wouter";
import { Layout, DecorativeDivider } from "@/components/layout";
import { products } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { motion } from "framer-motion";
import { ArrowRight, ArrowDownRight } from "lucide-react";
import { OrnamentalMandala } from "@/components/OrnamentalMandala";

import heroImg from "../assets/products/product-1.png";
import catSaree from "../assets/products/product-2.png";
import catLehenga from "../assets/products/product-7.png";
import catSalwar from "../assets/products/product-5.png";
import catAnarkali from "../assets/products/product-3.png";
import catIndo from "../assets/products/product-4.png";
import catBridal from "../assets/products/product-9.png";
import catKurta from "../assets/products/product-6.png";
import catDupatta from "../assets/products/product-8.png";

const HERO_FILTERS = [
  "Bridal Wear", "Festive Outfits", "Sangeet Collection", "Pooja Outfit", "Daily Wear", "Family Function"
];

const CATEGORIES = [
  { name: "SAREES", img: catSaree, link: "/shop?category=Sarees" },
  { name: "LEHENGA CHOLI", img: catLehenga, link: "/shop?category=Lehengas" },
  { name: "SALWAR SUIT", img: catSalwar, link: "/shop?category=Salwar Suits" },
  { name: "ANARKALI", img: catAnarkali, link: "/shop?category=Anarkalis" },
  { name: "KURTAS", img: catKurta, link: "/shop?category=Salwar Suits" },
  { name: "INDO-WESTERN", img: catIndo, link: "/shop?category=Indo-Western" },
  { name: "BRIDAL LEHENGA", img: catBridal, link: "/shop?category=Bridal" },
  { name: "DUPATTAS", img: catDupatta, link: "/shop?category=Sarees" },
];

export default function Home() {
  const featuredProducts = products.slice(0, 4);
  const popularProducts = products.slice(4, 8);
  const newArrival = products.find(p => p.isNew) || products[0];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative w-full overflow-hidden bg-background pt-8 pb-20 md:pt-16 md:pb-32">
        {/* Background faint mandala */}
        <div className="absolute top-0 left-0 w-64 h-64 opacity-5 pointer-events-none -translate-x-1/2 -translate-y-1/2">
          <svg viewBox="0 0 100 100" className="w-full h-full fill-foreground animate-spin-slow" style={{ animationDuration: '40s' }}>
            <path d="M50 0C50 25 75 50 100 50C75 50 50 75 50 100C50 75 25 50 0 50C25 50 50 25 50 0Z" />
            <circle cx="50" cy="50" r="20" fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
        </div>

        <div className="container mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center gap-12 lg:gap-24">
          
          {/* Left Column (Text) */}
          <div className="w-full md:w-1/2 z-10 flex flex-col items-start pt-8 md:pt-0">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.1] tracking-tight text-foreground mb-8"
            >
              Find Your Perfect <br/>
              <span className="font-serif italic text-secondary font-semibold">Blend</span> of Our <br/>
              <span className="font-serif italic text-secondary font-semibold">Traditional</span> and <br/>
              Modern <span className="font-serif italic text-secondary font-semibold">Fashion</span>
            </motion.h1>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="w-full"
            >
              <p className="text-sm font-medium tracking-widest uppercase text-muted-foreground mb-4">What are you looking for?</p>
              
              <div className="flex flex-wrap gap-3 mb-8">
                {HERO_FILTERS.map((filter, idx) => (
                  <Link key={idx} href="/shop">
                    <span className="px-5 py-2.5 rounded-full border border-primary/40 text-sm text-foreground hover:bg-primary/10 hover:border-primary transition-all duration-300 cursor-pointer block">
                      {filter}
                    </span>
                  </Link>
                ))}
              </div>

              <Link href="/shop">
                <span className="inline-flex items-center gap-2 text-sm uppercase tracking-widest font-medium border-b border-foreground pb-1 hover:text-primary hover:border-primary transition-colors cursor-pointer">
                  <span className="w-4 h-[1px] bg-foreground inline-block"></span> Explore all
                </span>
              </Link>
            </motion.div>
          </div>

          {/* Right Column (Imagery) */}
          <div className="w-full md:w-1/2 relative flex justify-center items-center h-[500px] md:h-[700px] lg:h-[800px]">
            
            {/* Gold Calligraphic Swirls (SVG) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" viewBox="0 0 500 800" fill="none" xmlns="http://www.w3.org/2000/svg">
              <motion.path 
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, ease: "easeInOut" }}
                d="M 50 100 C 150 -50, 400 150, 450 300 C 500 450, 350 700, 250 750 C 100 800, -50 500, 100 400" 
                stroke="var(--color-primary)" 
                strokeWidth="1.5" 
                strokeLinecap="round" 
                strokeOpacity="0.6"
              />
              <motion.path 
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2.5, ease: "easeInOut", delay: 0.2 }}
                d="M 400 50 C 550 200, 300 400, 200 600 C 100 800, 400 900, 450 700" 
                stroke="var(--color-primary)" 
                strokeWidth="1" 
                strokeLinecap="round" 
                strokeOpacity="0.4"
              />
            </svg>

            {/* Arch Frame & Masked Image */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative w-[85%] max-w-[400px] aspect-[1/1.4] z-10"
            >
              {/* The gold stroke arch frame */}
              <svg className="absolute inset-[-4%] w-[108%] h-[108%] pointer-events-none z-20" viewBox="0 0 100 140" preserveAspectRatio="none">
                <path d="M 10 140 L 10 40 C 10 40, 15 35, 25 35 C 35 35, 35 25, 50 20 C 65 25, 65 35, 75 35 C 85 35, 90 40, 90 40 L 90 140 Z" 
                      fill="none" 
                      stroke="var(--color-primary)" 
                      strokeWidth="1.5" />
                <path d="M 14 140 L 14 42 C 14 42, 18 38, 26 38 C 34 38, 36 30, 50 26 C 64 30, 66 38, 74 38 C 82 38, 86 42, 86 42 L 86 140 Z" 
                      fill="none" 
                      stroke="var(--color-primary)" 
                      strokeWidth="0.5" 
                      strokeOpacity="0.5" />
              </svg>

              {/* Clip path definition */}
              <svg width="0" height="0" className="absolute">
                <defs>
                  <clipPath id="arch-mask" clipPathUnits="objectBoundingBox">
                    <path d="M 0.1 1 L 0.1 0.28 C 0.1 0.28, 0.15 0.25, 0.25 0.25 C 0.35 0.25, 0.35 0.18, 0.5 0.14 C 0.65 0.18, 0.65 0.25, 0.75 0.25 C 0.85 0.25, 0.9 0.28, 0.9 1 Z" />
                  </clipPath>
                </defs>
              </svg>

              {/* Masked Image Container */}
              <div 
                className="w-full h-full relative overflow-hidden bg-muted"
                style={{ clipPath: "url(#arch-mask)" }}
              >
                <motion.img 
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  src={heroImg} 
                  alt="Suitique Bridal" 
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Circular Badge */}
              <div className="absolute -bottom-8 -left-8 w-28 h-28 z-30 group cursor-pointer bg-background rounded-full p-1 border border-border shadow-lg">
                <div className="w-full h-full relative border border-dashed border-primary rounded-full flex items-center justify-center">
                  <ArrowDownRight className="text-primary group-hover:rotate-45 transition-transform" />
                  <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full animate-spin-slow" style={{ animationDuration: '15s' }}>
                    <path id="curve" d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" fill="transparent" />
                    <text className="text-[11px] font-medium tracking-[0.2em] uppercase fill-foreground">
                      <textPath href="#curve" startOffset="0%">INDIAN CULTURE • SUITIQUE •</textPath>
                    </text>
                  </svg>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 md:py-24 relative">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex justify-between items-end mb-12 border-b border-border pb-4">
            <h2 className="font-serif text-3xl md:text-4xl text-foreground">Featured Products</h2>
            <Link href="/shop">
              <span className="text-sm tracking-widest uppercase hover:text-primary transition-colors cursor-pointer flex items-center gap-2">
                View All <ArrowRight size={16} />
              </span>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {featuredProducts.map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <DecorativeDivider />

      {/* Popular Categories */}
      <section className="py-16 md:py-24 bg-background relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-8 text-center relative z-10">
          <div className="flex items-center justify-center gap-4 mb-12">
            <div className="h-[1px] w-12 md:w-32 bg-primary/40"></div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 flex-shrink-0 text-primary/80">
                <OrnamentalMandala variant="mandala" size={32} />
              </div>
              <h2 className="font-serif text-3xl md:text-4xl text-foreground">Popular Categories</h2>
            </div>
            <div className="h-[1px] w-12 md:w-32 bg-primary/40"></div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {CATEGORIES.map((cat, idx) => (
              <Link key={idx} href={cat.link}>
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  className="group relative cursor-pointer overflow-hidden rounded-2xl aspect-[4/5]"
                >
                  {/* Subtle inset border */}
                  <div className="absolute inset-2 border border-white/20 rounded-xl z-20 pointer-events-none transition-colors group-hover:border-primary/50"></div>
                  
                  <img 
                    src={cat.img} 
                    alt={cat.name} 
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity group-hover:opacity-90" />
                  
                  <div className="absolute bottom-0 left-0 right-0 p-6 flex justify-center z-30">
                    <div className="bg-background/95 backdrop-blur py-2 px-6 rounded-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300 w-[90%] text-center">
                      <span className="text-xs md:text-sm font-medium tracking-widest uppercase truncate block">
                        {cat.name}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <DecorativeDivider />

      {/* Popular Products & New Arrival */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex justify-between items-end mb-12 border-b border-border pb-4">
            <h2 className="font-serif text-3xl md:text-4xl text-foreground">Popular Products</h2>
            <Link href="/shop">
              <span className="text-sm tracking-widest uppercase hover:text-primary transition-colors cursor-pointer flex items-center gap-2">
                View All <ArrowRight size={16} />
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8 mb-16">
            <div className="md:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {popularProducts.map((product, idx) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Feature Card Spanning Full Width */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="w-full bg-muted/40 border border-primary/20 rounded-2xl overflow-hidden flex flex-col md:flex-row relative"
          >
            {/* Lottie Sparkle */}
            <div className="absolute top-4 right-4 w-12 h-12 z-20 pointer-events-none text-primary">
              <OrnamentalMandala variant="sparkle" size={48} />
            </div>

            <div className="w-full md:w-1/2 flex p-4 gap-2 h-64 md:h-[400px]">
              <div className="w-2/3 h-full rounded-xl overflow-hidden">
                <img src={newArrival.images[0]} alt="Main" className="w-full h-full object-cover" />
              </div>
              <div className="w-1/3 flex flex-col gap-2 h-full">
                <div className="h-1/2 rounded-xl overflow-hidden">
                  <img src={heroImg} alt="Detail" className="w-full h-full object-cover" />
                </div>
                <div className="h-1/2 rounded-xl overflow-hidden">
                  <img src={catLehenga} alt="Detail" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
            
            <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center items-start bg-background/50">
              <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs tracking-widest uppercase mb-4">New Arrival</span>
              <h3 className="font-serif text-2xl md:text-4xl leading-tight text-foreground mb-6">
                {newArrival.name}
              </h3>
              <p className="text-muted-foreground mb-8 line-clamp-3">
                {newArrival.description}
              </p>
              <Link href={`/product/${newArrival.slug}`}>
                <button className="bg-primary text-primary-foreground px-8 py-3 rounded-full text-sm font-medium tracking-widest uppercase hover:scale-105 transition-transform flex items-center gap-2 shadow-md">
                  Shop Now <ArrowRight size={16} />
                </button>
              </Link>
            </div>
          </motion.div>

        </div>
      </section>
    </Layout>
  );
}