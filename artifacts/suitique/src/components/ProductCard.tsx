import { Link } from "wouter";
import { Product } from "@/data/products";
import { useCart } from "./CartContext";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { toast } = useToast();
  const [isHovered, setIsHovered] = useState(false);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigating to product page
    addItem(product, 1);
    toast({
      title: "Added to bag",
      description: `${product.name} has been added to your bag.`,
    });
  };

  return (
    <Link href={`/product/${product.slug}`}>
      <div 
        className="group cursor-pointer flex flex-col h-full"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="relative aspect-[4/5] bg-muted mb-4 overflow-hidden">
          {/* Badges */}
          <div className="absolute top-2 left-2 z-10 flex flex-col gap-1">
            {product.isNew && (
              <span className="bg-background text-foreground text-[10px] uppercase tracking-widest px-2 py-1">New</span>
            )}
            {product.isBridal && (
              <span className="bg-primary text-primary-foreground text-[10px] uppercase tracking-widest px-2 py-1">Bridal</span>
            )}
            {product.compareAtPrice && (
              <span className="bg-destructive text-destructive-foreground text-[10px] uppercase tracking-widest px-2 py-1">Sale</span>
            )}
          </div>
          
          <img 
            src={product.images[0]} 
            alt={product.name} 
            className={`w-full h-full object-cover transition-all duration-700 ease-out ${isHovered ? 'scale-105 opacity-80' : 'scale-100 opacity-100'}`}
          />
          
          {/* Quick add button on desktop hover */}
          <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out hidden md:block">
            <button 
              onClick={handleQuickAdd}
              className="w-full bg-background/95 backdrop-blur text-foreground py-3 text-sm font-medium tracking-widest uppercase hover:bg-foreground hover:text-background transition-colors shadow-sm"
            >
              Quick Add
            </button>
          </div>
        </div>
        
        <div className="flex flex-col flex-1 text-center">
          <h3 className="font-serif text-lg text-foreground mb-1 leading-tight group-hover:text-primary transition-colors">{product.name}</h3>
          <div className="flex items-center justify-center gap-2 mt-auto">
            <span className="text-foreground text-sm">₹{product.price.toLocaleString("en-IN")}</span>
            {product.compareAtPrice && (
              <span className="text-muted-foreground text-sm line-through">₹{product.compareAtPrice.toLocaleString("en-IN")}</span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}