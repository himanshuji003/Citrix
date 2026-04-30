import { Link } from "wouter";
import { Layout, DecorativeDivider } from "@/components/layout";
import { products } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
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

const STAGGER_CONTAINER = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08
    }
  }
};

const STAGGER_ITEM = {
  hidden: { opacity: 0, y: 20 },
  show: { 
    opacity: 1, 
    y: 0,
    transition: { type: "spring", stiffness: 300, damping: 24 }
  }
};

const ITALIC_WORDS = {
  hidden: { opacity: 0, y: 6 },
  show: (i: number) => ({
    opacity: 1, 
    y: 0,
    transition: { 
      delay: i * 0.12, 
      duration: 0.6,
      ease: "easeOut"
    }
  })
};

export default function Home() {
  const featuredProducts = products.slice(0, 4);
  const popularProducts = products.slice(4, 8);
  const newArrival = products.find(p => p.isNew) || products[0];

  return (
    <Layout>
      {/* Floating Background Motifs */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <motion.div 
          animate={{ y: [0, -20, 0] }} 
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-[5%] opacity-[0.05] text-primary"
        >
          <OrnamentalMandala variant="lotus" size={120} />
        </motion.div>
        <motion.div 
          animate={{ y: [0, 20, 0] }} 
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-2/3 right-[5%] opacity-[0.05] text-primary"
        >
          <OrnamentalMandala variant="mandala" size={180} />
        </motion.div>
      </div>

      {/* Hero Section */}
      <section className="relative w-full overflow-hidden bg-background pt-8 pb-16 md:pt-16 md:pb-32 z-10">
        <div className="container mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center gap-12 lg:gap-24">
          
          {/* Left Column (Text) */}
          <div className="w-full md:w-1/2 z-10 flex flex-col items-start pt-4 md:pt-0">
            <h1 className="font-serif text-[clamp(2rem,6vw,4.5rem)] leading-[1.1] tracking-tight text-foreground mb-8 break-words max-w-full">
              <span className="block">Find Your Perfect</span>
              <motion.span 
                custom={1} initial="hidden" animate="show" variants={ITALIC_WORDS}
                className="font-serif italic text-accent font-semibold inline-block text-shadow-ink-bleed"
              >
                Blend
              </motion.span>
              <span> of Our</span><br className="hidden md:block" />
              <motion.span 
                custom={2} initial="hidden" animate="show" variants={ITALIC_WORDS}
                className="font-serif italic text-accent font-semibold inline-block text-shadow-ink-bleed"
              >
                Traditional
              </motion.span>
              <span> and</span><br className="hidden md:block" />
              <span>Modern </span>
              <motion.span 
                custom={3} initial="hidden" animate="show" variants={ITALIC_WORDS}
                className="font-serif italic text-accent font-semibold inline-block text-shadow-ink-bleed"
              >
                Fashion
              </motion.span>
            </h1>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="w-full"
            >
              <p className="text-sm font-medium tracking-widest uppercase text-muted-foreground mb-4">What are you looking for?</p>
              
              <div className="flex flex-wrap gap-2 mb-8 items-start justify-start">
                {HERO_FILTERS.map((filter, idx) => (
                  <Link key={idx} href="/shop">
                    <span className="px-5 py-2.5 rounded-full bg-background border border-primary/30 text-sm text-foreground hover:bg-accent hover:text-accent-foreground hover:border-accent transition-all duration-300 cursor-pointer block">
                      {filter}
                    </span>
                  </Link>
                ))}
              </div>

              <Link href="/shop">
                <span className="inline-flex items-center gap-2 text-sm uppercase tracking-widest font-medium border-b border-foreground pb-1 hover:text-primary hover:border-primary transition-colors cursor-pointer group">
                  <span className="w-4 h-[1px] bg-foreground group-hover:bg-primary inline-block transition-colors"></span> Explore all
                </span>
              </Link>
            </motion.div>
          </div>

          {/* Right Column (Imagery) */}
          <div className="w-full md:w-1/2 relative flex justify-center items-center h-[500px] md:h-[700px] lg:h-[800px] max-h-[500px] md:max-h-none">
            
            {/* Gold Calligraphic Swirls (SVG) - Hidden on Mobile */}
            <motion.svg 
              animate={{ y: [-6, 6] }}
              transition={{ duration: 6, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
              className="absolute inset-0 w-full h-full pointer-events-none z-0 hidden md:block" 
              viewBox="0 0 500 800" 
              fill="none" 
            >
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
            </motion.svg>

            {/* Arch Frame & Masked Image */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative w-full max-w-[400px] aspect-[4/5] md:aspect-[1/1.4] z-10"
            >
              {/* The gold stroke arch frame */}
              <svg className="absolute inset-[-4%] w-[108%] h-[108%] pointer-events-none z-20" viewBox="0 0 100 140" preserveAspectRatio="none">
                <motion.path 
                  animate={{ strokeWidth: [1.5, 2.6, 1.5] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  d="M 10 140 L 10 40 C 10 40, 15 35, 25 35 C 35 35, 35 25, 50 20 C 65 25, 65 35, 75 35 C 85 35, 90 40, 90 40 L 90 140 Z" 
                  fill="none" 
                  stroke="var(--color-primary)" 
                />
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
                  animate={{ scale: [1, 1.06, 1] }}
                  transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                  src={heroImg} 
                  alt="Suitique Bridal" 
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Circular Badge */}
              <div className="absolute -bottom-4 md:-bottom-8 -left-4 md:-left-8 w-16 h-16 md:w-28 md:h-28 z-30 group cursor-pointer bg-background rounded-full p-1 border border-border shadow-lg">
                <div className="w-full h-full relative border border-dashed border-primary rounded-full flex items-center justify-center">
                  <motion.div animate={{ y: [-2, 2] }} transition={{ duration: 1, repeat: Infinity, repeatType: "mirror" }}>
                    <OrnamentalMandala variant="lotus" size={16} className="text-primary group-hover:scale-110 transition-transform" />
                  </motion.div>
                  <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full animate-spin-slow" style={{ animationDuration: '30s' }}>
                    <path id="curve" d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" fill="transparent" />
                    <text className="text-[10px] md:text-[11px] font-medium tracking-[0.2em] uppercase fill-foreground">
                      <textPath href="#curve" startOffset="0%">INDIAN CRAFT • SUITIQUE • LUXE COLLECTION •</textPath>
                    </text>
                  </svg>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 md:py-24 relative z-10">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-between items-end mb-12 border-b border-border pb-4 group"
          >
            <h2 className="font-serif text-3xl md:text-4xl text-foreground flex items-center gap-3">
              Featured Products
              <OrnamentalMandala variant="diamond" size={20} className="text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
            </h2>
            <Link href="/shop">
              <span className="text-sm tracking-widest uppercase hover:text-primary transition-colors cursor-pointer flex items-center gap-2">
                View All <ArrowRight size={16} />
              </span>
            </Link>
          </motion.div>
          
          <motion.div 
            variants={STAGGER_CONTAINER}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8"
          >
            {featuredProducts.map((product) => (
              <motion.div key={product.id} variants={STAGGER_ITEM}>
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <div className="flex justify-center my-12">
        <div className="w-1/2 max-w-sm h-[2px] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0IiBmaWxsPSJub25lIj48cGF0aCBkPSJNMCAyQzEwIDIgMTAgNCAyMCA0QzMwIDQgMzAgMiA0MCAyIiBzdHJva2U9IiNCODg5M0EiIHN0cm9rZS13aWR0aD0iMSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PC9zdmc+')] bg-repeat-x opacity-40"></div>
      </div>

      {/* Popular Categories */}
      <section className="py-16 md:py-24 bg-background relative overflow-hidden z-10">
        <div className="container mx-auto px-4 md:px-8 text-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-4 mb-12"
          >
            <div className="h-[1px] w-12 md:w-32 bg-primary/40"></div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 flex-shrink-0 text-accent">
                <OrnamentalMandala variant="lotus" size={32} />
              </div>
              <h2 className="font-serif text-3xl md:text-4xl text-maroon-ink">Popular Categories</h2>
            </div>
            <div className="h-[1px] w-12 md:w-32 bg-primary/40"></div>
          </motion.div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {CATEGORIES.map((cat, idx) => (
              <Link key={idx} href={cat.link}>
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  className="group relative cursor-pointer overflow-hidden rounded-2xl aspect-[4/5] max-h-[400px]"
                >
                  <div className="absolute inset-2 border border-white/20 rounded-xl z-20 pointer-events-none transition-colors group-hover:border-primary/50"></div>
                  
                  <img 
                    src={cat.img} 
                    alt={cat.name} 
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity group-hover:opacity-90" />
                  
                  <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 flex justify-center z-30">
                    <div className="bg-background/95 backdrop-blur py-2 px-6 rounded-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300 w-[90%] text-center shadow-lg group-hover:shadow-primary/20">
                      <span className="text-[10px] md:text-sm font-medium tracking-widest uppercase truncate block">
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
      <section className="py-16 md:py-24 z-10 relative">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex justify-between items-end mb-12 border-b border-border pb-4">
            <h2 className="font-serif text-3xl md:text-4xl text-foreground">Popular Products</h2>
            <Link href="/shop">
              <span className="text-sm tracking-widest uppercase hover:text-primary transition-colors cursor-pointer flex items-center gap-2">
                View All <ArrowRight size={16} />
              </span>
            </Link>
          </div>

          <motion.div 
            variants={STAGGER_CONTAINER}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8 mb-16"
          >
            {popularProducts.map((product) => (
              <motion.div key={product.id} variants={STAGGER_ITEM}>
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>

          {/* Feature Card Spanning Full Width */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="w-full bg-muted/40 border-2 border-accent/20 rounded-2xl overflow-hidden flex flex-col lg:flex-row relative group hover:border-accent/40 transition-colors duration-500"
          >
            {/* Lottie Sparkle */}
            <div className="absolute top-4 right-4 w-12 h-12 z-20 pointer-events-none text-accent drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">
              <OrnamentalMandala variant="sparkle" size={48} />
            </div>

            <div className="w-full lg:w-1/2 h-64 sm:h-96 lg:h-[400px]">
               <img src={newArrival.images[0]} alt={newArrival.name} className="w-full h-full object-cover object-top" />
            </div>
            
            <div className="w-full lg:w-1/2 p-8 md:p-12 flex flex-col justify-center items-start bg-background/50 backdrop-blur-sm">
              <span className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs tracking-widest uppercase mb-4 shadow-sm">New Arrival</span>
              <h3 className="font-serif text-2xl md:text-4xl leading-tight text-maroon-ink mb-6">
                {newArrival.name}
              </h3>
              <p className="text-muted-foreground mb-8 line-clamp-3">
                {newArrival.description}
              </p>
              <Link href={`/product/${newArrival.slug}`}>
                <button className="bg-primary text-primary-foreground px-8 py-3 rounded-full text-sm font-medium tracking-widest uppercase hover:bg-accent hover:text-accent-foreground transition-all duration-300 flex items-center gap-2 shadow-md">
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