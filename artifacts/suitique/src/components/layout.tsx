import { Link } from "wouter";
import { Search, User, ShoppingBag, Menu, X, Instagram, Facebook, Twitter } from "lucide-react";
import { useState, useEffect } from "react";
import { useCart } from "./CartContext";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetHeader, SheetDescription } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import logo from "@assets/image_1777571296043.png";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

const AnnouncementBar = () => {
  const messages = [
    "Complimentary shipping on orders above ₹5000",
    "The New Bridal Edit – Now Live",
    "Crafted with love in Lucknow & Banaras"
  ];
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % messages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-primary text-primary-foreground py-2 px-4 text-center text-xs tracking-widest uppercase font-medium overflow-hidden h-8 relative flex items-center justify-center">
      {messages.map((msg, idx) => (
        <div
          key={idx}
          className={`absolute transition-opacity duration-1000 ease-in-out ${
            idx === currentIndex ? "opacity-100" : "opacity-0"
          }`}
        >
          {msg}
        </div>
      ))}
    </div>
  );
};

const CartDrawer = () => {
  const { items, isCartOpen, setIsCartOpen, removeItem, updateQuantity, subtotal, itemCount } = useCart();

  return (
    <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
      <SheetContent className="w-full sm:max-w-lg flex flex-col p-0 border-l-border">
        <SheetHeader className="p-6 border-b border-border">
          <SheetTitle className="font-serif text-2xl font-normal text-foreground">Your Bag ({itemCount})</SheetTitle>
          <SheetDescription className="sr-only">Items in your cart</SheetDescription>
        </SheetHeader>

        <ScrollArea className="flex-1 p-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-6 py-12">
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center text-muted-foreground">
                <ShoppingBag size={24} strokeWidth={1} />
              </div>
              <div className="space-y-2">
                <h3 className="font-serif text-xl">Your bag is empty</h3>
                <p className="text-sm text-muted-foreground">Discover our latest arrivals and timeless classics.</p>
              </div>
              <Button onClick={() => setIsCartOpen(false)} asChild className="w-full mt-4 font-serif text-lg tracking-wide rounded-none h-12">
                <Link href="/shop">Start Shopping</Link>
              </Button>
            </div>
          ) : (
            <div className="space-y-8">
              {items.map((item) => (
                <div key={item.cartItemId} className="flex gap-4">
                  <div className="w-24 aspect-[3/4] bg-muted relative overflow-hidden">
                    <img src={item.images[0]} alt={item.name} className="object-cover w-full h-full" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-4">
                        <h4 className="font-serif text-lg leading-tight">{item.name}</h4>
                        <button onClick={() => removeItem(item.cartItemId)} className="text-muted-foreground hover:text-foreground transition-colors">
                          <X size={16} strokeWidth={1.5} />
                        </button>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">₹{item.price.toLocaleString("en-IN")}</p>
                      {item.selectedSize && (
                        <p className="text-xs text-muted-foreground mt-1 uppercase tracking-wider">Size: {item.selectedSize}</p>
                      )}
                    </div>
                    <div className="flex items-center border border-border w-max mt-4">
                      <button 
                        onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                        className="px-3 py-1 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        -
                      </button>
                      <span className="px-2 py-1 text-sm min-w-8 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                        className="px-3 py-1 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>

        {items.length > 0 && (
          <div className="p-6 border-t border-border bg-background/50 backdrop-blur-md">
            <div className="flex justify-between items-center mb-6">
              <span className="font-serif text-lg">Subtotal</span>
              <span className="font-serif text-xl">₹{subtotal.toLocaleString("en-IN")}</span>
            </div>
            <p className="text-xs text-muted-foreground mb-6">Shipping & taxes calculated at checkout</p>
            <Button className="w-full font-serif text-lg tracking-wide rounded-none h-14 bg-foreground text-background hover:bg-foreground/90 transition-colors">
              Checkout
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
};

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { setIsCartOpen, itemCount } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <AnnouncementBar />
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-500 ease-in-out border-b border-transparent bg-background/95 backdrop-blur-md ${
          scrolled ? "py-2 border-border shadow-sm" : "py-6"
        }`}
      >
        <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
          <div className="flex-1 md:hidden">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <button className="p-2 -ml-2 text-foreground">
                  <Menu size={24} strokeWidth={1.2} />
                </button>
              </SheetTrigger>
              <SheetContent side="left" className="w-full sm:max-w-sm p-0">
                <SheetHeader className="sr-only">
                  <SheetTitle>Menu</SheetTitle>
                  <SheetDescription>Navigation Menu</SheetDescription>
                </SheetHeader>
                <div className="flex flex-col h-full bg-background">
                  <div className="p-6 border-b border-border flex justify-between items-center">
                    <img src={logo} alt="Suitique" className="h-8 object-contain mix-blend-multiply" />
                  </div>
                  <nav className="flex-1 p-8 flex flex-col gap-8">
                    {["Shop", "Collections", "Bridal", "About"].map((item) => (
                      <Link key={item} href={item === "Shop" ? "/shop" : `/${item.toLowerCase()}`} onClick={() => setMobileMenuOpen(false)}>
                        <span className="font-serif text-4xl font-light hover:text-primary transition-colors cursor-pointer inline-block">
                          {item}
                        </span>
                      </Link>
                    ))}
                  </nav>
                  <div className="p-8 border-t border-border space-y-4">
                    <Link href="/account" className="text-sm tracking-widest uppercase flex items-center gap-3">
                      <User size={16} strokeWidth={1} /> Account
                    </Link>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>

          <nav className="hidden md:flex flex-1 gap-8 text-sm uppercase tracking-widest">
            <Link href="/shop"><span className="hover:text-primary transition-colors cursor-pointer py-2 border-b-2 border-transparent hover:border-primary">Shop</span></Link>
            <Link href="/shop?category=Bridal"><span className="hover:text-primary transition-colors cursor-pointer py-2 border-b-2 border-transparent hover:border-primary">Bridal</span></Link>
            <Link href="/about"><span className="hover:text-primary transition-colors cursor-pointer py-2 border-b-2 border-transparent hover:border-primary">About</span></Link>
          </nav>

          <Link href="/">
            <div className={`cursor-pointer transition-all duration-500 flex justify-center ${scrolled ? 'scale-90' : 'scale-100'}`}>
              <img src={logo} alt="SUITIQUE DESIGNS" className="h-10 md:h-14 lg:h-16 object-contain mix-blend-multiply dark:invert" />
            </div>
          </Link>

          <div className="flex-1 flex justify-end gap-4 md:gap-6 items-center">
            <button className="hidden md:block p-2 text-foreground hover:text-primary transition-colors">
              <Search size={20} strokeWidth={1.2} />
            </button>
            <button className="hidden md:block p-2 text-foreground hover:text-primary transition-colors">
              <User size={20} strokeWidth={1.2} />
            </button>
            <button 
              className="p-2 text-foreground hover:text-primary transition-colors relative"
              onClick={() => setIsCartOpen(true)}
            >
              <ShoppingBag size={20} strokeWidth={1.2} />
              {itemCount > 0 && (
                <span className="absolute top-0 right-0 w-4 h-4 rounded-full bg-primary text-primary-foreground text-[10px] flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>
      <CartDrawer />
    </>
  );
};

const DecorativeDivider = () => (
  <div className="flex items-center justify-center my-16 md:my-24 opacity-60">
    <div className="h-[1px] w-12 md:w-24 bg-primary/40"></div>
    <div className="mx-4 text-primary">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9L12 2Z" />
      </svg>
    </div>
    <div className="h-[1px] w-12 md:w-24 bg-primary/40"></div>
  </div>
);

const Footer = () => {
  return (
    <footer className="bg-foreground text-background pt-20 pb-10 border-t-4 border-primary">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1 flex flex-col items-center md:items-start">
            <img src={logo} alt="SUITIQUE" className="h-16 mb-6 invert brightness-0 object-contain" />
            <p className="text-sm text-background/70 text-center md:text-left leading-relaxed">
              Quietly dressing brides and connoisseurs for two generations. Crafted with love in Lucknow and Banaras.
            </p>
            <div className="flex gap-4 mt-6">
              <Instagram size={20} strokeWidth={1} className="hover:text-primary transition-colors cursor-pointer" />
              <Facebook size={20} strokeWidth={1} className="hover:text-primary transition-colors cursor-pointer" />
              <Twitter size={20} strokeWidth={1} className="hover:text-primary transition-colors cursor-pointer" />
            </div>
          </div>
          
          <div className="md:col-span-1">
            <h4 className="font-serif text-xl mb-6 text-primary">Explore</h4>
            <ul className="space-y-4 text-sm text-background/70">
              <li><Link href="/shop" className="hover:text-background transition-colors">All Products</Link></li>
              <li><Link href="/shop?category=Bridal" className="hover:text-background transition-colors">The Bridal Edit</Link></li>
              <li><Link href="/about" className="hover:text-background transition-colors">Our Heritage</Link></li>
              <li><Link href="/shop" className="hover:text-background transition-colors">New Arrivals</Link></li>
            </ul>
          </div>
          
          <div className="md:col-span-1">
            <h4 className="font-serif text-xl mb-6 text-primary">Customer Care</h4>
            <ul className="space-y-4 text-sm text-background/70">
              <li><a href="#" className="hover:text-background transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-background transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-background transition-colors">Size Guide</a></li>
              <li><a href="#" className="hover:text-background transition-colors">FAQ</a></li>
            </ul>
          </div>
          
          <div className="md:col-span-1">
            <h4 className="font-serif text-xl mb-6 text-primary">Join the Atelier</h4>
            <p className="text-sm text-background/70 mb-4">Subscribe to receive updates, access to exclusive deals, and more.</p>
            <div className="flex gap-0 border border-background/30 rounded-sm overflow-hidden focus-within:border-primary transition-colors">
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="bg-transparent px-4 py-3 text-sm flex-1 outline-none text-background placeholder:text-background/40"
              />
              <button className="bg-primary text-primary-foreground px-4 text-sm tracking-widest uppercase hover:bg-primary/90 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
        
        <Separator className="bg-background/10 my-8" />
        
        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-background/50">
          <p>&copy; {new Date().getFullYear()} SUITIQUE DESIGNS. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-background transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-background transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-background font-sans selection:bg-primary selection:text-primary-foreground">
      <Navbar />
      <main className="flex-1 flex flex-col relative w-full overflow-hidden">
        {children}
      </main>
      <Footer />
    </div>
  );
}

export { DecorativeDivider };
