import { Link } from "wouter";
import { Search, User, ShoppingBag, Menu, X, Instagram, Facebook, Twitter, Heart } from "lucide-react";
import { useState, useEffect } from "react";
import { useCart } from "./CartContext";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetHeader, SheetDescription } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import logo from "@assets/image_1777571296043.png";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { OrnamentalMandala } from "@/components/OrnamentalMandala";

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
    <div className="bg-secondary text-secondary-foreground py-2 px-4 text-center text-[10px] tracking-widest uppercase font-medium overflow-hidden h-8 relative flex items-center justify-center">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent w-full h-full pointer-events-none animate-shimmer" />
      <div className="relative w-full h-full perspective-[1000px] flex items-center justify-center">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`absolute flex items-center justify-center gap-2 w-full transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] ${
              idx === currentIndex 
                ? "opacity-100 rotate-x-0 translate-y-0" 
                : idx < currentIndex 
                  ? "opacity-0 -rotate-x-90 -translate-y-4"
                  : "opacity-0 rotate-x-90 translate-y-4"
            }`}
          >
            <OrnamentalMandala variant="lotus" size={10} className="text-primary hidden sm:block" />
            <span>{msg}</span>
            <OrnamentalMandala variant="lotus" size={10} className="text-primary hidden sm:block" />
          </div>
        ))}
      </div>
    </div>
  );
};

const CartDrawer = () => {
  const { items, isCartOpen, setIsCartOpen, removeItem, updateQuantity, subtotal, itemCount } = useCart();

  return (
    <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
      <SheetContent className="w-full sm:max-w-lg flex flex-col p-0 border-l-border bg-background">
        <SheetHeader className="p-6 border-b border-border bg-background">
          <SheetTitle className="font-serif text-2xl font-normal text-foreground">Your Bag ({itemCount})</SheetTitle>
          <SheetDescription className="sr-only">Items in your cart</SheetDescription>
        </SheetHeader>

        <ScrollArea className="flex-1 p-6 bg-background">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-6 py-12">
              <div className="w-32 h-32 flex items-center justify-center text-primary/70">
                <OrnamentalMandala variant="lotus" size={128} />
              </div>
              <div className="space-y-2">
                <h3 className="font-serif text-xl text-foreground">Your bag is empty</h3>
                <p className="text-sm text-muted-foreground">Discover our latest arrivals and timeless classics.</p>
              </div>
              <Button onClick={() => setIsCartOpen(false)} asChild className="w-full mt-4 font-serif text-lg tracking-wide rounded-full h-12 bg-primary text-primary-foreground hover:bg-primary/90">
                <Link href="/shop">Start Shopping</Link>
              </Button>
            </div>
          ) : (
            <div className="space-y-8">
              {items.map((item) => (
                <div key={item.cartItemId} className="flex gap-4">
                  <div className="w-24 aspect-[3/4] bg-muted relative overflow-hidden rounded-md">
                    <img src={item.images[0]} alt={item.name} className="object-cover w-full h-full" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-4">
                        <h4 className="font-serif text-lg leading-tight text-foreground">{item.name}</h4>
                        <button onClick={() => removeItem(item.cartItemId)} className="text-muted-foreground hover:text-foreground transition-colors">
                          <X size={16} strokeWidth={1.5} />
                        </button>
                      </div>
                      <p className="text-sm text-foreground mt-1 font-serif">₹{item.price.toLocaleString("en-IN")}</p>
                      {item.selectedSize && (
                        <p className="text-xs text-muted-foreground mt-1 uppercase tracking-wider">Size: {item.selectedSize}</p>
                      )}
                    </div>
                    <div className="flex items-center border border-border w-max mt-4 rounded-full overflow-hidden">
                      <button 
                        onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                        className="px-3 py-1 text-muted-foreground hover:text-foreground transition-colors hover:bg-muted"
                      >
                        -
                      </button>
                      <span className="px-2 py-1 text-sm min-w-8 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                        className="px-3 py-1 text-muted-foreground hover:text-foreground transition-colors hover:bg-muted"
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
          <div className="p-6 border-t border-border bg-background">
            <div className="flex justify-between items-center mb-6 text-foreground">
              <span className="font-serif text-lg">Subtotal</span>
              <span className="font-serif text-xl font-medium">₹{subtotal.toLocaleString("en-IN")}</span>
            </div>
            <p className="text-xs text-muted-foreground mb-6">Shipping & taxes calculated at checkout</p>
            <Button className="w-full font-serif text-lg tracking-wide rounded-full h-14 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors shadow-md hover:shadow-lg">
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
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <AnnouncementBar />
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ease-in-out bg-background ${
          scrolled ? "py-2 border-b border-border/50 shadow-sm" : "py-4 border-b border-transparent"
        }`}
      >
        <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
          <div className="flex items-center gap-4 w-1/4">
            <Link href="/">
              <div className="flex flex-col items-center cursor-pointer group">
                <img src={logo} alt="SUITIQUE" className={`object-contain transition-all duration-300 mix-blend-multiply ${scrolled ? 'h-[36px]' : 'h-[44px]'}`} />
                <span className="text-[8px] tracking-[0.2em] text-foreground mt-1 opacity-80 group-hover:opacity-100 transition-opacity uppercase">Wear Your Heritage</span>
              </div>
            </Link>
          </div>

          <nav className="hidden md:flex justify-center items-center gap-8 w-2/4">
            <Link href="/shop?category=Bridal"><span className="text-sm text-foreground hover:text-primary transition-colors cursor-pointer pb-1 border-b-[1px] border-transparent hover:border-primary font-medium">Bridal</span></Link>
            <Link href="/collections/festive"><span className="text-sm text-foreground hover:text-primary transition-colors cursor-pointer pb-1 border-b-[1px] border-transparent hover:border-primary font-medium">Festive</span></Link>
            
            <div className="relative group">
              <span className="text-sm text-foreground hover:text-primary transition-colors cursor-pointer pb-1 border-b-[1px] border-transparent hover:border-primary font-medium flex items-center gap-1">
                Occasion <span className="text-[10px]">▼</span>
              </span>
              <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-300 z-50">
                <div className="bg-background border border-border shadow-lg rounded-md py-4 min-w-[200px] flex flex-col">
                  {["Wedding", "Sangeet", "Mehendi", "Pooja", "Reception"].map((item) => (
                    <Link key={item} href={`/collections/${item.toLowerCase()}`}>
                      <span className="px-6 py-2 text-sm text-foreground hover:text-primary hover:bg-muted/50 cursor-pointer block transition-colors">
                        {item}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link href="/collections/everyday"><span className="text-sm text-foreground hover:text-primary transition-colors cursor-pointer pb-1 border-b-[1px] border-transparent hover:border-primary font-medium">Everyday</span></Link>
            <Link href="/shop"><span className="text-sm text-foreground hover:text-primary transition-colors cursor-pointer pb-1 border-b-[1px] border-transparent hover:border-primary font-medium">Accessories</span></Link>
            
            <Link href="/about">
              <span className="text-sm text-foreground hover:text-primary transition-colors cursor-pointer pb-1 border-b-[1px] border-transparent hover:border-primary font-medium flex items-center gap-2">
                Virtual Try-On
                <span className="bg-primary text-primary-foreground text-[8px] px-1.5 py-0.5 rounded-full tracking-wider font-bold">NEW</span>
              </span>
            </Link>
          </nav>

          <div className="flex justify-end gap-5 items-center w-1/4">
            <button className="hidden md:block text-foreground hover:text-primary transition-colors">
              <Heart size={20} strokeWidth={1.5} />
            </button>
            <button className="hidden md:block text-foreground hover:text-primary transition-colors">
              <User size={20} strokeWidth={1.5} />
            </button>
            <button 
              className="text-foreground hover:text-primary transition-colors relative"
              onClick={() => setIsCartOpen(true)}
            >
              <ShoppingBag size={20} strokeWidth={1.5} />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-secondary text-secondary-foreground text-[10px] flex items-center justify-center font-bold">
                  {itemCount}
                </span>
              )}
            </button>

            <div className="md:hidden">
              <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <SheetTrigger asChild>
                  <button className="text-foreground hover:text-primary transition-colors pl-2">
                    <Menu size={24} strokeWidth={1.5} />
                  </button>
                </SheetTrigger>
                <SheetContent side="right" className="w-full sm:max-w-sm p-0 bg-background">
                  <SheetHeader className="sr-only">
                    <SheetTitle>Menu</SheetTitle>
                    <SheetDescription>Navigation Menu</SheetDescription>
                  </SheetHeader>
                  <div className="flex flex-col h-full bg-background">
                    <div className="p-6 border-b border-border flex justify-between items-center">
                      <img src={logo} alt="Suitique" className="h-8 object-contain mix-blend-multiply" />
                    </div>
                    <nav className="flex-1 p-8 flex flex-col gap-6 overflow-y-auto">
                      {[
                        { label: "Bridal", link: "/shop?category=Bridal" },
                        { label: "Festive", link: "/collections/festive" },
                        { label: "Occasion", link: "/shop" },
                        { label: "Everyday", link: "/collections/everyday" },
                        { label: "Accessories", link: "/shop" },
                        { label: "Virtual Try-On", link: "/about", badge: "NEW" }
                      ].map((item) => (
                        <Link key={item.label} href={item.link} onClick={() => setMobileMenuOpen(false)}>
                          <span className="font-serif text-3xl font-normal text-foreground hover:text-primary transition-colors cursor-pointer flex items-center gap-3">
                            {item.label}
                            {item.badge && (
                              <span className="bg-primary text-primary-foreground text-[10px] font-sans px-2 py-1 rounded-full tracking-wider font-bold -translate-y-2">{item.badge}</span>
                            )}
                          </span>
                        </Link>
                      ))}
                    </nav>
                    <div className="p-8 border-t border-border flex justify-between">
                      <Link href="/account" className="text-sm tracking-widest uppercase flex items-center gap-2 text-foreground hover:text-primary">
                        <User size={18} strokeWidth={1.5} /> Account
                      </Link>
                      <button className="text-sm tracking-widest uppercase flex items-center gap-2 text-foreground hover:text-primary">
                        <Heart size={18} strokeWidth={1.5} /> Wishlist
                      </button>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>
      <CartDrawer />
    </>
  );
};

const DecorativeDivider = () => (
  <div className="flex items-center justify-center w-full relative h-12 my-12 opacity-80 overflow-hidden">
    <div className="absolute left-0 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-primary"></div>
    <div className="absolute right-0 w-1/2 h-[1px] bg-gradient-to-l from-transparent via-primary/30 to-primary"></div>
    <div className="z-10 text-primary">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
        <path d="M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9L12 2Z" />
      </svg>
    </div>
    
    {/* Swirling gold lines spanning the width */}
    <svg className="absolute inset-0 w-full h-full opacity-30 pointer-events-none" preserveAspectRatio="none">
      <path 
        d="M-100 24 Q 200 48, 500 24 T 1200 24" 
        fill="none" 
        stroke="var(--color-primary)" 
        strokeWidth="0.5"
      />
      <path 
        d="M-100 24 Q 300 0, 700 24 T 1400 24" 
        fill="none" 
        stroke="var(--color-primary)" 
        strokeWidth="0.5"
      />
    </svg>
  </div>
);

const Footer = () => {
  return (
    <>
      <section className="bg-background pt-20 pb-10 border-t border-border/50 bg-jali relative">
        <div className="absolute inset-0 bg-background/95 pointer-events-none" />
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 mb-16">
            <div className="flex flex-col">
              <h3 className="font-serif text-3xl text-foreground mb-4">Subscribe to our newsletter</h3>
              <p className="text-muted-foreground mb-8">Get updates on new arrivals, exclusive offers, and our latest editorial campaigns.</p>
              <div className="flex flex-col sm:flex-row gap-2 max-w-md">
                <input 
                  type="email" 
                  placeholder="Enter your email address" 
                  className="bg-transparent border border-border px-4 py-3 text-sm flex-1 outline-none text-foreground placeholder:text-muted-foreground rounded-full focus:border-accent transition-colors"
                />
                <button className="bg-maroon-ink text-background px-6 py-3 rounded-full text-sm tracking-widest uppercase hover:bg-accent transition-colors shadow-sm mt-2 sm:mt-0">
                  Subscribe
                </button>
              </div>
            </div>
            <div>
              <h3 className="font-serif text-3xl text-foreground mb-6">Follow us on Instagram</h3>
              <div className="grid grid-cols-4 gap-2">
                {[1,2,3,4].map(i => (
                  <div key={i} className="aspect-square bg-muted rounded-md overflow-hidden relative group cursor-pointer border border-border/50">
                    <img src={`/src/assets/lifestyle/hero-1.jpg`} alt="Instagram post" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-accent/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                      <Instagram size={20} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-secondary text-secondary-foreground pt-16 pb-10 border-t border-secondary-border relative overflow-hidden">
        <div className="absolute inset-0 bg-jali opacity-10 pointer-events-none" />
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 mb-16">
            <div className="md:col-span-4 flex flex-col items-center md:items-start">
              <img src={logo} alt="SUITIQUE" className="h-12 mb-4 brightness-0 invert opacity-90" />
              <p className="text-sm tracking-[0.1em] uppercase text-secondary-foreground/70 mb-6 font-medium">Wear Your Heritage</p>
              <p className="text-sm text-secondary-foreground/80 text-center md:text-left leading-relaxed max-w-xs">
                Quietly dressing brides and connoisseurs for two generations. Crafted with love in Lucknow and Banaras.
              </p>
            </div>
            
            <div className="md:col-span-2">
              <h4 className="font-serif text-lg mb-6 text-white">Shop</h4>
              <ul className="space-y-3 text-sm text-secondary-foreground/80">
                <li><Link href="/shop" className="hover:text-white transition-colors">All Products</Link></li>
                <li><Link href="/shop?category=Bridal" className="hover:text-white transition-colors">Bridal Collection</Link></li>
                <li><Link href="/collections/festive" className="hover:text-white transition-colors">Festive Edit</Link></li>
                <li><Link href="/shop" className="hover:text-white transition-colors">New Arrivals</Link></li>
              </ul>
            </div>
            
            <div className="md:col-span-3">
              <h4 className="font-serif text-lg mb-6 text-white">Customer Care</h4>
              <ul className="space-y-3 text-sm text-secondary-foreground/80">
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Shipping & Returns</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Size Guide</a></li>
                <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <h4 className="font-serif text-lg mb-6 text-white">Connect</h4>
              <ul className="space-y-3 text-sm text-secondary-foreground/80">
                <li><Link href="/about" className="hover:text-white transition-colors">Our Heritage</Link></li>
                <li><a href="#" className="hover:text-white transition-colors">Store Locator</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Press & Media</a></li>
              </ul>
              <div className="flex gap-4 mt-6">
                <a href="#" className="w-8 h-8 rounded-full bg-transparent border border-secondary-foreground/20 flex items-center justify-center text-white hover:bg-white hover:text-accent transition-all">
                  <Instagram size={14} />
                </a>
                <a href="#" className="w-8 h-8 rounded-full bg-transparent border border-secondary-foreground/20 flex items-center justify-center text-white hover:bg-white hover:text-accent transition-all">
                  <Facebook size={14} />
                </a>
                <a href="#" className="w-8 h-8 rounded-full bg-transparent border border-secondary-foreground/20 flex items-center justify-center text-white hover:bg-white hover:text-accent transition-all">
                  <Twitter size={14} />
                </a>
              </div>
            </div>
          </div>
          
          <Separator className="bg-secondary-foreground/10 my-8" />
          
          <div className="flex flex-col md:flex-row justify-between items-center text-xs text-secondary-foreground/60">
            <p>&copy; {new Date().getFullYear()} SUITIQUE DESIGNS. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-background font-sans selection:bg-primary/20 selection:text-primary">
      <Navbar />
      <main className="flex-1 flex flex-col relative w-full overflow-hidden">
        {children}
      </main>
      <Footer />
    </div>
  );
}

export { DecorativeDivider };
