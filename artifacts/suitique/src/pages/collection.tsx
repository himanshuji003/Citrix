import { useRoute, Link } from "wouter";
import { products } from "@/data/products";
import { Layout, DecorativeDivider } from "@/components/layout";
import { ProductCard } from "@/components/ProductCard";
import { motion } from "framer-motion";

// Using the stock images we have
import festiveImg from "../assets/lifestyle/collection-festive.jpg";
import everydayImg from "../assets/lifestyle/collection-everyday.jpg";
import sangeetImg from "../assets/lifestyle/collection-sangeet.jpg";
import bridalImg from "../assets/lifestyle/hero-1.jpg";

export default function Collection() {
  const [, params] = useRoute("/collections/:slug");
  const slug = params?.slug;

  const collectionInfo = {
    "festive": {
      title: "The Festive Edit",
      description: "Vibrant hues and rich fabrics for joyous celebrations and pujas.",
      img: festiveImg,
      filter: (p: any) => p.category === "Sarees" || p.category === "Salwar Suits"
    },
    "everyday": {
      title: "Everyday Luxe",
      description: "Breathable cottons and understated elegance for the everyday.",
      img: everydayImg,
      filter: (p: any) => p.category === "Anarkalis" || p.category === "Salwar Suits"
    },
    "sangeet": {
      title: "The Sangeet",
      description: "Mirror work, volume, and movement for a night of dancing.",
      img: sangeetImg,
      filter: (p: any) => p.category === "Lehengas" || p.category === "Indo-Western"
    },
    "bridal": {
      title: "Bridal Couture",
      description: "Heirloom zardosi and velvets for your most memorable day.",
      img: bridalImg,
      filter: (p: any) => p.isBridal
    }
  };

  const info = collectionInfo[(slug as keyof typeof collectionInfo)] || collectionInfo["festive"];

  const collectionProducts = products.filter(info.filter);

  return (
    <Layout>
      <div className="relative h-[60vh] w-full overflow-hidden bg-muted mb-12 md:mb-24">
        <div className="absolute inset-0">
          <img 
            src={info.img} 
            alt={info.title} 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/40 mix-blend-multiply" />
        </div>
        
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4 text-white z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-serif text-5xl md:text-7xl mb-4 tracking-wide">{info.title}</h1>
            <p className="text-lg md:text-xl font-light max-w-2xl mx-auto text-white/90">
              {info.description}
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-8 pb-24">
        <div className="flex justify-between items-end mb-12">
          <span className="text-sm tracking-widest uppercase text-muted-foreground">{collectionProducts.length} items</span>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground tracking-widest uppercase">Sort by:</span>
            <select className="bg-transparent border-b border-border py-2 text-sm font-medium outline-none cursor-pointer focus:border-foreground transition-colors">
              <option>Featured</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
          {collectionProducts.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>

        {collectionProducts.length === 0 && (
          <div className="text-center py-24">
            <p className="font-serif text-2xl text-muted-foreground">No products available in this collection.</p>
            <Link href="/shop">
              <button className="mt-6 border border-foreground px-6 py-3 tracking-widest uppercase text-sm hover:bg-foreground hover:text-background transition-colors">
                Shop All
              </button>
            </Link>
          </div>
        )}
        
        <DecorativeDivider />
      </div>
    </Layout>
  );
}
