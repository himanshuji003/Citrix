import { useState } from "react";
import { useRoute } from "wouter";
import { products } from "@/data/products";
import { useCart } from "@/components/CartContext";
import { Layout, DecorativeDivider } from "@/components/layout";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

export default function Product() {
  const [, params] = useRoute("/product/:slug");
  const slug = params?.slug;
  const product = products.find((p) => p.slug === slug);
  const { addItem } = useCart();
  const { toast } = useToast();

  const [selectedSize, setSelectedSize] = useState<string>("");
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  if (!product) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-32 text-center">
          <h1 className="font-serif text-3xl mb-4">Product Not Found</h1>
          <p className="text-muted-foreground mb-8">The product you are looking for does not exist or has been removed.</p>
        </div>
      </Layout>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast({
        title: "Please select a size",
        description: "You must select a size before adding to bag.",
        variant: "destructive",
      });
      return;
    }
    
    addItem(product, quantity, selectedSize);
    toast({
      title: "Added to bag",
      description: `${quantity}x ${product.name} (Size: ${selectedSize}) has been added to your bag.`,
    });
  };

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <Layout>
      <div className="container mx-auto px-4 md:px-8 py-12 md:py-24">
        <div className="flex flex-col md:flex-row gap-12 lg:gap-24">
          {/* Images */}
          <div className="w-full md:w-1/2 flex flex-col-reverse md:flex-row gap-4">
            <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-visible w-full md:w-24 shrink-0">
              {product.images.map((img, idx) => (
                <button 
                  key={idx} 
                  onClick={() => setActiveImage(idx)}
                  className={`aspect-[3/4] w-20 md:w-full shrink-0 border-2 transition-colors ${activeImage === idx ? 'border-primary' : 'border-transparent'}`}
                >
                  <img src={img} alt={`${product.name} ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="w-full aspect-[4/5] bg-muted relative"
            >
              <img src={product.images[activeImage]} alt={product.name} className="w-full h-full object-cover" />
            </motion.div>
          </div>

          {/* Details */}
          <div className="w-full md:w-1/2 flex flex-col pt-4 md:pt-10">
            <div className="mb-2">
              <span className="text-sm tracking-widest uppercase text-muted-foreground">{product.category}</span>
            </div>
            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">{product.name}</h1>
            
            <div className="flex items-center gap-4 mb-8">
              <span className="text-2xl text-foreground">₹{product.price.toLocaleString("en-IN")}</span>
              {product.compareAtPrice && (
                <span className="text-lg text-muted-foreground line-through">₹{product.compareAtPrice.toLocaleString("en-IN")}</span>
              )}
            </div>

            <p className="text-muted-foreground leading-relaxed mb-10">{product.description}</p>

            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm tracking-widest uppercase font-medium">Select Size</span>
                <button className="text-xs tracking-widest uppercase underline underline-offset-4 text-muted-foreground hover:text-foreground">Size Guide</button>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                {SIZES.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 text-sm tracking-widest border transition-colors ${
                      selectedSize === size
                        ? "border-foreground bg-foreground text-background"
                        : "border-border text-foreground hover:border-foreground"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-4 mb-12">
              <div className="flex items-center border border-border">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-3 text-muted-foreground hover:text-foreground transition-colors"
                >
                  -
                </button>
                <span className="px-4 py-3 text-sm min-w-12 text-center">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-3 text-muted-foreground hover:text-foreground transition-colors"
                >
                  +
                </button>
              </div>
              <Button 
                onClick={handleAddToCart}
                className="flex-1 h-auto font-serif text-lg tracking-widest uppercase rounded-none bg-foreground text-background hover:bg-foreground/90 transition-colors"
              >
                Add to Bag
              </Button>
            </div>

            <div className="border-t border-border pt-8 mt-auto space-y-4">
              <h4 className="font-serif text-xl text-foreground mb-4">Details</h4>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground pl-4 marker:text-primary">
                {product.details.map((detail, idx) => (
                  <li key={idx} className="leading-relaxed">{detail}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <div className="mt-32">
            <DecorativeDivider />
            <h2 className="font-serif text-3xl md:text-4xl text-center mb-12 text-foreground">You May Also Like</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
