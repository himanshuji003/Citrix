import { Link } from "wouter";
import { Product } from "@/data/products";
import { useCart } from "./CartContext";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { ShoppingBag } from "lucide-react";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { toast } = useToast();
  const [isHovered, setIsHovered] = useState(false);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigating to product page
    addItem(product, 1, "M"); 
    toast({
      title: "Added to bag",
      description: `${product.name} has been added to your bag.`,
    });
  };

  return (
    <Link href={`/product/${product.slug}`}>
      <div 
        className="group cursor-pointer flex flex-col h-full bg-transparent transition-all duration-500 hover:-translate-y-2 relative"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="relative aspect-[4/5] bg-muted mb-4 overflow-hidden rounded-xl border border-border/50 shadow-sm group-hover:shadow-md transition-shadow">
          {/* Badges */}
          <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
            {product.isNew && (
              <span className="bg-background/90 backdrop-blur-sm text-foreground text-[10px] uppercase tracking-widest px-3 py-1 rounded-full border border-border/50">New</span>
            )}
            {product.isBridal && (
              <span className="bg-secondary text-secondary-foreground text-[10px] uppercase tracking-widest px-3 py-1 rounded-full">Bridal</span>
            )}
            {product.compareAtPrice && (
              <span className="bg-destructive text-destructive-foreground text-[10px] uppercase tracking-widest px-3 py-1 rounded-full">Sale</span>
            )}
          </div>
          
          <img 
            src={product.images[0]} 
            alt={product.name} 
            className={`w-full h-full object-cover transition-all duration-700 ease-out ${isHovered ? 'scale-105' : 'scale-100'}`}
          />
        </div>
        
        <div className="flex flex-col flex-1 px-1 relative">
          <div className="pr-12">
            <h3 className="font-serif text-lg text-foreground mb-1 leading-tight line-clamp-2 group-hover:text-primary transition-colors">{product.name}</h3>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-foreground text-sm font-serif">₹{product.price.toLocaleString("en-IN")}</span>
              {product.compareAtPrice && (
                <span className="text-muted-foreground text-sm line-through font-serif opacity-70">₹{product.compareAtPrice.toLocaleString("en-IN")}</span>
              )}
            </div>
          </div>
          
          {/* Yellow pill add to cart button */}
          <button 
            onClick={handleQuickAdd}
            className="absolute bottom-0 right-0 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-sm hover:shadow-md active:scale-95"
            aria-label="Add to bag"
          >
             <ShoppingBag size={16} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </Link>
  );
}