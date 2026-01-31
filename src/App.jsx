import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShoppingBag, 
  Menu, 
  X, 
  Star, 
  ArrowRight, 
  Droplets, 
  Leaf, 
  Wind, 
  Instagram, 
  Twitter, 
  Facebook,
  ChevronRight,
  Play
} from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-stone-800 rounded-full flex items-center justify-center">
            <Droplets className="text-white w-5 h-5" />
          </div>
          <span className={`text-2xl font-serif font-bold tracking-tighter ${isScrolled ? 'text-stone-900' : 'text-stone-900'}`}>AROMI</span>
        </div>

        <div className="hidden md:flex items-center gap-10 text-sm font-medium uppercase tracking-widest text-stone-600">
          <a href="#collections" className="hover:text-stone-900 transition-colors">Collections</a>
          <a href="#scents" className="hover:text-stone-900 transition-colors">The Scents</a>
          <a href="#about" className="hover:text-stone-900 transition-colors">Our Story</a>
          <a href="#journal" className="hover:text-stone-900 transition-colors">Journal</a>
        </div>

        <div className="flex items-center gap-6">
          <button className="text-stone-800 hover:scale-110 transition-transform">
            <ShoppingBag size={22} />
          </button>
          <button 
            className="md:hidden text-stone-800"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white border-t border-stone-100 p-8 flex flex-col gap-6 md:hidden shadow-xl"
          >
            <a href="#collections" className="text-xl font-serif" onClick={() => setMobileMenuOpen(false)}>Collections</a>
            <a href="#scents" className="text-xl font-serif" onClick={() => setMobileMenuOpen(false)}>The Scents</a>
            <a href="#about" className="text-xl font-serif" onClick={() => setMobileMenuOpen(false)}>Our Story</a>
            <button className="bg-stone-900 text-white py-4 rounded-full font-medium">Shop Now</button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center overflow-hidden bg-[#f9f7f2]">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1615485242231-00236639977f?auto=format&fit=crop&q=80&w=2000" 
          alt="Aromatherapy background" 
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#f9f7f2] via-[#f9f7f2]/80 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <span className="inline-block py-1 px-3 rounded-full bg-stone-200 text-stone-600 text-xs font-bold tracking-widest uppercase mb-6">
            New Collection: Ethereal Mist
          </span>
          <h1 className="text-6xl md:text-8xl font-serif text-stone-900 leading-[1.1] mb-8">
            Scents that <br />
            <span className="italic text-stone-500">define</span> your space.
          </h1>
          <p className="text-lg text-stone-600 mb-10 max-w-lg leading-relaxed">
            Handcrafted artisanal fragrances designed to transform your environment into a sanctuary of peace and inspiration.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-stone-900 text-white px-10 py-5 rounded-full font-medium hover:bg-stone-800 transition-all flex items-center justify-center gap-2 group">
              Explore Collection
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="bg-white border border-stone-200 text-stone-900 px-10 py-5 rounded-full font-medium hover:bg-stone-50 transition-all flex items-center justify-center gap-2">
              <Play size={16} fill="currentColor" />
              Watch Film
            </button>
          </div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="absolute right-[-10%] top-1/2 -translate-y-1/2 hidden lg:block w-1/2"
      >
        <img 
          src="https://images.unsplash.com/photo-1605613304394-84117ad0b6b2?auto=format&fit=crop&q=80&w=1000" 
          alt="Aromi Product" 
          className="rounded-2xl shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-700"
        />
      </motion.div>
    </section>
  );
};

const Features = () => {
  const features = [
    { icon: <Leaf className="w-6 h-6" />, title: "100% Organic", desc: "Sourced from sustainable farms across the globe." },
    { icon: <Wind className="w-6 h-6" />, title: "Long Lasting", desc: "Concentrated formulas that linger for up to 12 hours." },
    { icon: <Droplets className="w-6 h-6" />, title: "Pure Oils", desc: "No synthetic fillers or harmful chemicals used." }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12">
          {features.map((f, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="p-8 rounded-3xl bg-stone-50 border border-stone-100"
            >
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6 text-stone-800">
                {f.icon}
              </div>
              <h3 className="text-xl font-serif font-bold mb-3 text-stone-900">{f.title}</h3>
              <p className="text-stone-500 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProductCard = ({ image, name, price, category }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="group cursor-pointer"
  >
    <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-stone-100 mb-6">
      <img 
        src={image} 
        alt={name} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <button className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white text-stone-900 px-6 py-3 rounded-full font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-lg whitespace-nowrap">
        Quick Add +
      </button>
    </div>
    <div className="flex justify-between items-start">
      <div>
        <p className="text-xs uppercase tracking-widest text-stone-400 mb-1">{category}</p>
        <h3 className="text-lg font-serif font-bold text-stone-900">{name}</h3>
      </div>
      <p className="font-medium text-stone-900">${price}</p>
    </div>
  </motion.div>
);

const Collections = () => {
  const products = [
    { name: "Midnight Cedar", price: "84", category: "Eau de Parfum", image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=800" },
    { name: "Velvet Rose", price: "76", category: "Home Fragrance", image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=800" },
    { name: "Oceanic Mist", price: "92", category: "Eau de Parfum", image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&q=80&w=800" },
    { name: "Golden Amber", price: "110", category: "Limited Edition", image: "https://images.unsplash.com/photo-1557170334-a9632e77c6e4?auto=format&fit=crop&q=80&w=800" }
  ];

  return (
    <section id="collections" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl font-serif text-stone-900 mb-6">Curated Collections</h2>
            <p className="text-stone-500">Discover our signature scents, each telling a unique story of nature and emotion.</p>
          </div>
          <button className="flex items-center gap-2 text-stone-900 font-bold border-b-2 border-stone-900 pb-1 hover:gap-4 transition-all">
            View All Products <ChevronRight size={20} />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((p, i) => (
            <ProductCard key={i} {...p} />
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonial = () => {
  return (
    <section className="py-24 bg-stone-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="absolute -top-10 -left-10 text-stone-800 text-[200px] font-serif leading-none opacity-20 select-none">“</div>
            <h2 className="text-4xl md:text-5xl font-serif leading-tight mb-8 relative z-10">
              "Aromi has completely changed how I feel in my home. The scents are sophisticated, never overpowering, and truly calming."
            </h2>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-stone-700 overflow-hidden">
                <img src="https://i.pravatar.cc/150?u=sarah" alt="User" />
              </div>
              <div>
                <p className="font-bold">Sarah Jenkins</p>
                <p className="text-stone-400 text-sm italic">Interior Designer</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=600" className="rounded-2xl h-64 w-full object-cover" alt="Product" />
            <img src="https://images.unsplash.com/photo-1563170351-be82bc888bb4?auto=format&fit=crop&q=80&w=600" className="rounded-2xl h-64 w-full object-cover mt-12" alt="Product" />
          </div>
        </div>
      </div>
    </section>
  );
};

const Newsletter = () => {
  return (
    <section className="py-24 bg-[#f9f7f2]">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-serif text-stone-900 mb-6">Join the Aromi Circle</h2>
        <p className="text-stone-500 mb-10">Subscribe to receive updates, access to exclusive deals, and more.</p>
        <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
          <input 
            type="email" 
            placeholder="Your email address" 
            className="flex-1 px-6 py-4 rounded-full bg-white border border-stone-200 focus:outline-none focus:ring-2 focus:ring-stone-400 transition-all"
          />
          <button className="bg-stone-900 text-white px-8 py-4 rounded-full font-medium hover:bg-stone-800 transition-all">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-white pt-24 pb-12 border-t border-stone-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-stone-800 rounded-full flex items-center justify-center">
                <Droplets className="text-white w-4 h-4" />
              </div>
              <span className="text-xl font-serif font-bold tracking-tighter">AROMI</span>
            </div>
            <p className="text-stone-500 leading-relaxed mb-8">
              Crafting sensory experiences that elevate the everyday. Sustainable, ethical, and timeless.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-stone-200 flex items-center justify-center text-stone-600 hover:bg-stone-900 hover:text-white transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-stone-200 flex items-center justify-center text-stone-600 hover:bg-stone-900 hover:text-white transition-all">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-stone-200 flex items-center justify-center text-stone-600 hover:bg-stone-900 hover:text-white transition-all">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-stone-900 mb-6 uppercase tracking-widest text-xs">Shop</h4>
            <ul className="space-y-4 text-stone-500">
              <li><a href="#" className="hover:text-stone-900 transition-colors">All Fragrances</a></li>
              <li><a href="#" className="hover:text-stone-900 transition-colors">Home Scents</a></li>
              <li><a href="#" className="hover:text-stone-900 transition-colors">Gift Sets</a></li>
              <li><a href="#" className="hover:text-stone-900 transition-colors">New Arrivals</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-stone-900 mb-6 uppercase tracking-widest text-xs">Support</h4>
            <ul className="space-y-4 text-stone-500">
              <li><a href="#" className="hover:text-stone-900 transition-colors">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-stone-900 transition-colors">Returns & Exchanges</a></li>
              <li><a href="#" className="hover:text-stone-900 transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-stone-900 transition-colors">FAQs</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-stone-900 mb-6 uppercase tracking-widest text-xs">Visit Us</h4>
            <p className="text-stone-500 leading-relaxed">
              124 Fragrance Way<br />
              Scent District, NY 10012<br />
              <br />
              Mon - Fri: 10am - 7pm<br />
              Sat - Sun: 11am - 5pm
            </p>
          </div>
        </div>

        <div className="pt-8 border-t border-stone-100 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-stone-400">
          <p>© 2024 Aromi Fragrances. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-stone-900">Privacy Policy</a>
            <a href="#" className="hover:text-stone-900">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-stone-900 selection:bg-stone-200 selection:text-stone-900">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Collections />
        <Testimonial />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}