import { useState } from "react";
import { Link } from "wouter";
import { products } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { Layout, DecorativeDivider } from "@/components/layout";
import { motion } from "framer-motion";

const CATEGORIES = ["All", "Bridal", "Sarees", "Lehengas", "Salwar Suits", "Anarkalis", "Indo-Western"];
const SORTS = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "newest", label: "Newest Arrivals" },
];

export default function Shop() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeSort, setActiveSort] = useState("featured");

  // Get query params if we want to be fancy, but we'll use simple state for now.
  const searchParams = new URLSearchParams(window.location.search);
  const urlCategory = searchParams.get("category");
  
  // Use URL category if set on initial mount
  useState(() => {
    if (urlCategory && CATEGORIES.includes(urlCategory)) {
      setActiveCategory(urlCategory);
    }
  });

  const filteredProducts = products.filter((p) => {
    if (activeCategory === "All") return true;
    if (activeCategory === "Bridal") return p.isBridal;
    return p.category === activeCategory;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (activeSort) {
      case "price-asc":
        return a.price - b.price;
      case "price-desc":
        return b.price - a.price;
      case "newest":
        return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      default:
        return 0; // featured
    }
  });

  return (
    <Layout>
      <div className="container mx-auto px-4 md:px-8 py-12 md:py-24">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="font-serif text-4xl md:text-5xl text-foreground mb-4">The Collection</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover our curated selection of heirloom-quality ethnic wear, hand-crafted in Lucknow and Banaras.
          </p>
        </motion.div>

        <div className="flex flex-col md:flex-row justify-between items-center md:items-end gap-6 mb-12">
          <div className="flex flex-wrap justify-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 text-sm tracking-widest uppercase transition-colors border ${
                  activeCategory === cat
                    ? "bg-foreground text-background border-foreground"
                    : "bg-transparent text-foreground border-border hover:border-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground tracking-widest uppercase">Sort by:</span>
            <select
              value={activeSort}
              onChange={(e) => setActiveSort(e.target.value)}
              className="bg-transparent border-b border-border py-2 text-sm font-medium outline-none cursor-pointer focus:border-foreground transition-colors"
            >
              {SORTS.map((sort) => (
                <option key={sort.value} value={sort.value}>
                  {sort.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {sortedProducts.length === 0 ? (
          <div className="text-center py-24">
            <p className="font-serif text-2xl text-muted-foreground">No products found in this category.</p>
            <button 
              onClick={() => setActiveCategory("All")}
              className="mt-6 border border-foreground px-6 py-3 tracking-widest uppercase text-sm hover:bg-foreground hover:text-background transition-colors"
            >
              View All
            </button>
          </div>
        ) : (
          <motion.div 
            layout
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8"
          >
            {sortedProducts.map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
      <DecorativeDivider />
    </Layout>
  );
}
