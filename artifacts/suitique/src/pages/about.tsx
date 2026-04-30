import { Layout, DecorativeDivider } from "@/components/layout";
import { Link } from "wouter";
import { motion } from "framer-motion";

import craft1 from "../assets/lifestyle/hero-1.jpg"; // Placeholder
import craft2 from "../assets/lifestyle/hero-1.jpg"; // Placeholder
import craft3 from "../assets/lifestyle/hero-1.jpg"; // Placeholder

export default function About() {
  return (
    <Layout>
      <div className="container mx-auto px-4 md:px-8 py-12 md:py-24 max-w-5xl relative z-10">
        <div className="absolute inset-0 bg-jali opacity-5 pointer-events-none -z-10" />
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 md:mb-24"
        >
          <span className="font-serif italic text-2xl text-accent mb-4 block">सूटिक डिज़ाइन्स</span>
          <h1 className="font-serif text-4xl md:text-6xl text-foreground mb-8">Our Heritage</h1>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            Rooted in the royal courts of Awadh and the timeless ghats of Banaras, SUITIQUE DESIGNS is more than an atelier — it is a preservation of craft.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="aspect-[4/5] bg-muted relative overflow-hidden rounded-md border border-border/50">
              <img src={craft1} alt="Craftsmanship" className="w-full h-full object-cover grayscale opacity-80 mix-blend-multiply" />
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h2 className="font-serif text-3xl md:text-4xl text-maroon-ink">The Master Artisans</h2>
            <p className="text-muted-foreground leading-relaxed">
              <span className="font-serif text-accent tracking-widest text-sm mr-2">विरासत —</span>
              We work directly with multi-generational families of Karigars. The hands that embroider our zardosi lehengas belong to artisans whose grandfathers embellished garments for royalty. Every stitch is a story; every motif is a piece of history.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              In an era of fast fashion and machine-made replicas, we choose the slow, deliberate path. A single chikankari kurta in our collection can take up to six months to complete, passing through the hands of specialized washers, block printers, and master embroiderers.
            </p>
          </motion.div>
        </div>

        <DecorativeDivider />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center mt-24 flex-col-reverse md:flex-row-reverse">
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="aspect-[4/5] bg-muted relative overflow-hidden rounded-md border border-border/50">
              <img src={craft2} alt="Studio" className="w-full h-full object-cover grayscale opacity-80 mix-blend-multiply" />
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h2 className="font-serif text-3xl md:text-4xl text-maroon-ink">A Conscious Canvas</h2>
            <p className="text-muted-foreground leading-relaxed">
              We believe true luxury is sustainable. Our fabrics are sourced ethically, prioritizing handloom weaves that support local economies over powerloom synthetics. We dye in small batches, minimize waste, and ensure our artisans are compensated fairly for their extraordinary skill.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              When you wear SUITIQUE, you are not just wearing a beautiful garment. You are sustaining a livelihood, supporting a dying art, and becoming a custodian of Indian heritage.
            </p>
          </motion.div>
        </div>

        <div className="mt-32 text-center">
          <h3 className="font-serif text-2xl md:text-3xl mb-8 text-foreground">Begin Your Journey</h3>
          <Link href="/shop">
            <span className="inline-block bg-accent text-accent-foreground px-10 py-4 font-serif text-lg tracking-widest uppercase hover:bg-maroon-ink transition-colors cursor-pointer rounded-full shadow-md hover:shadow-lg">
              Explore the Collections
            </span>
          </Link>
        </div>
      </div>
    </Layout>
  );
}