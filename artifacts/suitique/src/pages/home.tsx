import { Link } from "wouter";
import { Layout, DecorativeDivider } from "@/components/layout";
import { products } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { motion } from "framer-motion";

import heroImg from "../assets/lifestyle/hero-1.jpg";
import festiveImg from "../assets/lifestyle/collection-festive.jpg";
import everydayImg from "../assets/lifestyle/collection-everyday.jpg";
import sangeetImg from "../assets/lifestyle/collection-sangeet.jpg";

export default function Home() {
  const newArrivals = products.filter(p => p.isNew).slice(0, 4);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] w-full overflow-hidden bg-muted">
        <motion.div 
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <img 
            src={heroImg} 
            alt="Indian bride in ornate lehenga" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/30 mix-blend-multiply" />
        </motion.div>
        
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4 text-white z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="max-w-3xl"
          >
            <span className="font-serif italic text-2xl md:text-3xl text-white/90 mb-4 block">सूटिक डिज़ाइन्स</span>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl mb-6 tracking-wide leading-tight">
              The Bridal Edit
            </h1>
            <p className="text-lg md:text-xl font-light tracking-widest uppercase mb-10 max-w-xl mx-auto text-white/80">
              Heirloom quality craft for your most memorable moments
            </p>
            <Link href="/shop?category=Bridal">
              <span className="inline-block bg-white text-black px-10 py-4 font-serif text-xl tracking-widest uppercase hover:bg-white/90 transition-colors cursor-pointer">
                Shop the Collection
              </span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="py-20 md:py-32 container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-5xl text-foreground mb-4">Curated Edits</h2>
          <DecorativeDivider />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "Festive Edit", img: festiveImg, link: "/collections/festive" },
            { title: "Everyday Luxe", img: everydayImg, link: "/collections/everyday" },
            { title: "The Sangeet", img: sangeetImg, link: "/collections/sangeet" }
          ].map((collection, idx) => (
            <Link key={idx} href={collection.link}>
              <motion.div 
                whileHover={{ y: -10 }}
                className="group cursor-pointer block relative aspect-[3/4] overflow-hidden"
              >
                <img 
                  src={collection.img} 
                  alt={collection.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-8 text-center translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="font-serif text-3xl text-white mb-2">{collection.title}</h3>
                  <span className="text-white/80 text-sm tracking-widest uppercase uppercase underline underline-offset-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    Discover
                  </span>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="font-serif text-3xl md:text-5xl text-foreground">New Arrivals</h2>
            </div>
            <Link href="/shop">
              <span className="text-sm tracking-widest uppercase underline underline-offset-4 hover:text-primary transition-colors cursor-pointer hidden md:block">
                View All
              </span>
            </Link>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="mt-8 text-center md:hidden">
            <Link href="/shop">
              <span className="text-sm tracking-widest uppercase underline underline-offset-4 hover:text-primary transition-colors cursor-pointer">
                View All
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Brand Story Banner */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row items-center gap-12 md:gap-20">
            <div className="w-full md:w-1/2 aspect-[4/5] bg-muted relative overflow-hidden">
               <img src={heroImg} alt="Craftsmanship" className="w-full h-full object-cover object-center grayscale hover:grayscale-0 transition-all duration-1000" />
            </div>
            <div className="w-full md:w-1/2 max-w-lg text-center md:text-left">
              <h2 className="font-serif text-3xl md:text-5xl text-foreground mb-8">Crafted With Time</h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                For two generations, our atelier has been quietly weaving stories into silk. Each piece is a labor of love, taking hundreds of hours of <span className="text-foreground border-b border-primary">hand-embroidery in Lucknow and Banaras</span>. We do not chase seasons; we create heirlooms meant to be passed down.
              </p>
              <Link href="/about">
                <span className="inline-block border border-foreground px-8 py-3 text-sm tracking-widest uppercase hover:bg-foreground hover:text-background transition-colors cursor-pointer">
                  Our Heritage
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Strip */}
      <section className="bg-primary/10 py-24 text-center">
        <div className="container mx-auto px-4">
          <DecorativeDivider />
          <p className="font-serif text-2xl md:text-4xl max-w-4xl mx-auto leading-tight text-foreground">
            "Suitique doesn't just make clothes. They craft memories. Wearing their lehenga on my wedding day felt like being wrapped in pure heritage."
          </p>
          <p className="mt-8 tracking-widest uppercase text-sm font-medium text-primary">— Ananya S., Bride</p>
        </div>
      </section>
    </Layout>
  );
}