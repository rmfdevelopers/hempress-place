'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { 
  ChefHat, 
  Home, 
  Gift, 
  TrendingUp, 
  GraduationCap, 
  Clock, 
  Menu, 
  X, 
  Mail, 
  Phone, 
  MapPin, 
  Instagram, 
  ArrowRight, 
  CheckCheck, 
  Loader2,
  ImageOff,
  ShoppingBag,
  ExternalLink,
  Users
} from 'lucide-react';

// DESIGN DECISIONS:
// Layout Energy: editorial
// Depth Treatment: layered
// Divider Style: D-RULE
// Typography Personality: refined

// DATA STRUCTURES
const brand = {
  name: "Hempress Place",
  tagline: "The Home of Quality Essentials",
  description: "Lagos' premier destination for high-end kitchen utensils, luxury home tools, and bespoke souvenir collections for every celebration.",
  industry: "Household Essentials & Wholesale",
  region: "nigeria",
  currency: "₦"
};

const IMAGES = {
  hero: "https://picsum.photos/seed/Household Essentials & Wholesale0/1600/900",
  products: [
    "https://picsum.photos/seed/Household Essentials & Wholesale2/800/1000",
    "https://picsum.photos/seed/Household Essentials & Wholesale3/800/1000",
    "https://picsum.photos/seed/Household Essentials & Wholesale4/800/1000",
    "https://picsum.photos/seed/Household Essentials & Wholesale5/800/1000"
  ]
};

const products = [
  { name: "Luxury Utensil Collection", description: "Ergonomic gold-accented gadgets for the modern culinary expert.", price: "₦45,500" },
  { name: "Premium Souvenir Suite", description: "Exquisite gift sets curated for unforgettable celebrations.", price: "₦18,000" },
  { name: "Smart Kitchen Processor", description: "High-performance multi-functional tool for daily meal preparation.", price: "₦62,000" },
  { name: "Household Essential Kit", description: "A curated bundle of daily tools for a seamless home experience.", price: "₦25,000" }
];

const features = [
  { title: "Kitchen Gallery", description: "Explore our curated selection of high-quality utensils and modern gadgets designed for elegance.", icon: ChefHat },
  { title: "Home Essentials", description: "Your daily destination for durable tools and organized living essentials.", icon: Home },
  { title: "Souvenir Suite", description: "Elevating your events with sophisticated party gifts that leave a lasting impression.", icon: Gift },
  { title: "Wholesale Hub", description: "Join our vibrant Telegram community for exclusive deals and wholesale pricing.", icon: TrendingUp }
];

const academyStats = [
  { number: "100%", label: "Free Course", icon: GraduationCap },
  { number: "24/7", label: "Wholesale Support", icon: Clock }
];

// UTILITY COMPONENTS
function SafeImage({ src, alt, fill, width, height, className, priority, fallbackClassName }: {
  src: string; alt: string; fill?: boolean; width?: number; height?: number;
  className?: string; priority?: boolean; fallbackClassName?: string;
}) {
  const [error, setError] = useState(false);
  if (error) {
    return (
      <div className={`flex items-center justify-center bg-gray-100 ${fallbackClassName ?? className ?? ''}`}>
        <ImageOff size={28} className="text-gray-300" />
      </div>
    );
  }
  return (
    <Image src={src} alt={alt} fill={fill}
      width={!fill ? (width ?? 800) : undefined}
      height={!fill ? (height ?? 600) : undefined}
      className={className} priority={priority}
      onError={() => setError(true)} />
  );
}

const useScrollReveal = (threshold = 0.15) => {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, isVisible };
};

// SECTIONS
const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { name: "Gallery", href: "#kitchen-gallery" },
    { name: "Academy", href: "#academy" },
    { name: "Wholesale", href: "https://t.me/empresswholesales" },
    { name: "Visit", href: "#contact" }
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#home" className="group">
          <p className={`font-heading text-xl font-black tracking-tighter transition-colors ${scrolled ? 'text-dark' : 'text-white'}`}>
            HEMPRESS <span className="text-accent group-hover:text-secondary transition-colors">PLACE</span>
          </p>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <a key={link.name} href={link.href} className={`text-sm font-bold uppercase tracking-widest transition-colors ${scrolled ? 'text-dark/70 hover:text-accent' : 'text-white/80 hover:text-secondary'}`}>
              {link.name}
            </a>
          ))}
          <a href="#contact" className="bg-accent text-white px-6 py-2.5 rounded-full font-bold text-sm hover:bg-secondary hover:text-dark transition-all">
            Get Started
          </a>
        </div>

        <button onClick={() => setMobileMenu(true)} className={`md:hidden ${scrolled ? 'text-dark' : 'text-white'}`}>
          <Menu size={24} />
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-dark z-[60] transition-transform duration-500 ${mobileMenu ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-6 flex flex-col h-full">
          <div className="flex justify-between items-center mb-12">
            <p className="font-heading text-xl font-black text-white">HEMPRESS <span className="text-accent">PLACE</span></p>
            <button onClick={() => setMobileMenu(false)} className="text-white"><X size={32} /></button>
          </div>
          <div className="flex flex-col gap-6">
            {navLinks.map(link => (
              <a key={link.name} href={link.href} onClick={() => setMobileMenu(false)} className="text-3xl font-heading text-white font-bold hover:text-accent transition-colors">
                {link.name}
              </a>
            ))}
          </div>
          <div className="mt-auto pt-8 border-t border-white/10">
            <p className="text-white/40 text-sm mb-4">Lagos, Nigeria</p>
            <div className="flex gap-4">
              <a href="https://instagram.com/hempress_placee" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white"><Instagram size={20} /></a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

const Hero = () => {
  const { ref, isVisible } = useScrollReveal();
  return (
    <section id="home" ref={ref} className="min-h-screen relative flex items-end pb-24 px-6 md:px-16 overflow-hidden bg-dark">
      <SafeImage src={IMAGES.hero} alt={brand.name} fill className="object-cover opacity-60" priority />
      <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-dark/60 to-transparent" />
      
      <div className={`relative z-10 max-w-4xl transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
        <h1 className="font-heading text-6xl md:text-[6.5rem] font-black text-white leading-[0.9] tracking-tight">
          The Home of <span className="text-secondary italic">Quality</span> Essentials
        </h1>
        <p className="text-white/70 mt-8 text-xl max-w-2xl leading-relaxed">
          Exquisite kitchenware, luxury home tools, and bespoke souvenirs. Experience vibrant quality at Fajol Plaza, Lagos.
        </p>
        <div className="flex flex-wrap gap-5 mt-10">
          <a href="#kitchen-gallery" className="bg-secondary text-dark px-10 py-5 font-black text-lg hover:brightness-110 transition-all rounded-sm shadow-xl flex items-center gap-3">
            Explore Collection <ShoppingBag size={20} />
          </a>
          <a href="#academy" className="text-white border-b-2 border-accent pb-1 hover:text-accent transition-all font-bold self-center">
            Learn Commerce →
          </a>
        </div>
      </div>
    </section>
  );
};

const SectionDivider = () => (
  <div className="py-16 flex items-center gap-8 px-8 max-w-7xl mx-auto overflow-hidden">
    <div className="flex-1 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
    <span className="text-accent font-mono text-[10px] tracking-[0.5em] uppercase whitespace-nowrap opacity-60">
      Sharp Delivery, Nationwide
    </span>
    <div className="flex-1 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
  </div>
);

const KitchenGallery = () => {
  const { ref, isVisible } = useScrollReveal();
  return (
    <section id="kitchen-gallery" ref={ref} className="py-28 px-6 bg-primary overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className={`max-w-2xl transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
            <p className="text-accent font-bold uppercase tracking-widest text-xs mb-4">Collection One</p>
            <h2 className="font-heading text-5xl md:text-6xl font-black text-dark leading-none">The Kitchen Gallery</h2>
            <p className="text-dark/50 mt-6 text-lg">High-quality utensils and modern gadgets designed for culinary excellence.</p>
          </div>
          <a href="#contact" className="text-dark font-black border-b-2 border-secondary pb-1 h-fit mb-2 hover:border-accent transition-colors">Request Catalog</a>
        </div>

        <div className="space-y-32">
          {products.slice(0, 2).map((p, i) => (
            <div key={i} className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12 md:gap-20`}>
              <div className={`w-full md:w-1/2 relative transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`} style={{ transitionDelay: `${i * 200}ms` }}>
                <div className="aspect-[4/5] relative rounded-lg overflow-hidden shadow-[30px_30px_0px_rgba(255,215,0,0.1)] group">
                  <SafeImage src={IMAGES.products[i]} alt={p.name} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
              </div>
              <div className={`w-full md:w-1/2 ${i % 2 === 0 ? 'text-left' : 'md:text-left'}`}>
                <span className="font-mono text-accent text-sm font-bold tracking-widest uppercase mb-4 block">0{i + 1} — Highlight</span>
                <h3 className="font-heading text-4xl md:text-5xl font-black text-dark leading-tight">{p.name}</h3>
                <p className="text-dark/50 mt-5 text-lg leading-relaxed">{p.description}</p>
                <div className="mt-8">
                  <p className="text-4xl font-heading font-black text-accent">{p.price}</p>
                  <a href="#contact" className="mt-6 inline-flex items-center gap-3 bg-dark text-white px-8 py-4 rounded-full font-bold hover:bg-accent transition-colors group">
                    Order Now <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const HomeEssentials = () => {
  const { ref, isVisible } = useScrollReveal();
  return (
    <section id="home-essentials" ref={ref} className="py-28 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className={`font-heading text-5xl font-black text-dark mb-14 text-center transition-all duration-700 ${isVisible ? 'opacity-100' : 'opacity-0 translate-y-10'}`}>
          Daily Essentials
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className={`md:col-span-2 bg-secondary/10 rounded-2xl p-10 border border-secondary/20 hover:border-secondary/50 transition-all duration-500 flex flex-col justify-between group min-h-[350px] ${isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}>
            <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center group-hover:rotate-12 transition-transform duration-300">
              <Home size={32} className="text-dark" />
            </div>
            <div>
              <h3 className="font-heading text-4xl font-black text-dark">Household Essentials</h3>
              <p className="text-dark/60 mt-4 text-lg max-w-lg">Your daily destination for durable tools and organized living. We stock everything needed to make a house a home.</p>
              <div className="mt-8 flex gap-3 flex-wrap">
                {['Durable', 'Elegant', 'Essential'].map(tag => (
                  <span key={tag} className="px-4 py-1.5 bg-white rounded-full text-xs font-bold uppercase tracking-widest border border-dark/5 shadow-sm">{tag}</span>
                ))}
              </div>
            </div>
          </div>
          <div className={`bg-accent/10 rounded-2xl p-10 border border-accent/20 hover:border-accent/50 transition-all duration-500 flex flex-col justify-between group min-h-[350px] delay-200 ${isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}>
            <div className="w-14 h-14 rounded-xl bg-accent flex items-center justify-center text-white">
              <Users size={28} />
            </div>
            <div>
              <h3 className="font-heading text-2xl font-black text-dark">Family Hub</h3>
              <p className="text-dark/60 mt-2">Tools curated for Nigerian homes.</p>
              <a href="#contact" className="mt-6 inline-block text-dark font-black underline underline-offset-4 decoration-accent">Shop Now</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const SouvenirSuite = () => {
  const { ref, isVisible } = useScrollReveal();
  return (
    <section id="souvenir-suite" ref={ref} className="py-28 px-6 bg-primary">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-20">
          <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <h2 className="font-heading text-5xl md:text-6xl font-black text-dark max-w-xl">The Souvenir Suite</h2>
            <p className="text-dark/40 mt-4 text-xl">Elegant party gifts that leave a lasting impression.</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className={`md:col-span-7 group relative rounded-3xl overflow-hidden shadow-2xl transition-all duration-1000 ${isVisible ? 'max-w-full opacity-100' : 'max-w-0 opacity-0'}`}>
            <div className="relative h-[500px]">
              <SafeImage src={IMAGES.products[2]} alt="Souvenirs" fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent" />
              <div className="absolute bottom-0 p-10">
                <h3 className="font-heading text-4xl font-black text-white">Bespoke Gifting</h3>
                <p className="text-white/70 mt-2 max-w-sm">Curated bundles for weddings, birthdays, and anniversaries.</p>
                <div className="mt-6 flex items-center gap-6">
                  <span className="text-secondary font-black text-3xl">₦18,000+</span>
                  <a href="#contact" className="bg-accent text-white px-6 py-3 rounded-full font-bold">Inquire</a>
                </div>
              </div>
            </div>
          </div>
          <div className="md:col-span-5 grid grid-rows-2 gap-6">
            {[3, 0].map((idx, i) => (
              <div key={i} className={`group relative rounded-3xl overflow-hidden shadow-lg transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
                <div className="relative h-[238px]">
                  <SafeImage src={IMAGES.products[idx]} alt="Gift Items" fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-dark/20 group-hover:bg-dark/40 transition-colors" />
                  <div className="absolute inset-0 p-6 flex flex-col justify-end">
                    <p className="text-white font-heading text-xl font-bold">{products[idx].name}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const WholesaleHub = () => {
  const { ref, isVisible } = useScrollReveal();
  return (
    <section id="wholesale-hub" ref={ref} className="py-28 bg-dark px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-heading text-5xl font-black text-white mb-16 transition-all duration-700">Wholesale Hub</h2>
        <div className="space-y-4">
          <div className={`sticky top-24 transition-all duration-700 ${isVisible ? 'opacity-100 skew-y-0' : 'opacity-0 skew-y-2 translate-y-8'}`}>
            <div className="bg-zinc-900 rounded-3xl p-10 border border-white/10 shadow-2xl flex flex-col md:flex-row items-center gap-8 group">
              <div className="w-24 h-24 rounded-full bg-secondary flex items-center justify-center shrink-0 shadow-[0_0_30px_rgba(255,215,0,0.3)]">
                <TrendingUp size={44} className="text-dark" />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="font-heading text-3xl font-black text-white">Join Our Telegram</h3>
                <p className="text-white/50 mt-3 text-lg leading-relaxed">Access the Royal Purple network for exclusive wholesale opportunities and bulk pricing.</p>
                <a href="https://t.me/empresswholesales" className="mt-8 inline-flex items-center gap-3 bg-secondary text-dark px-10 py-4 rounded-full font-black hover:bg-accent hover:text-white transition-all">
                  Join Network <ExternalLink size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Academy = () => {
  const { ref, isVisible } = useScrollReveal();
  return (
    <section id="academy" ref={ref} className="py-28 px-6 bg-primary border-y border-dark/5">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'}`}>
          <p className="text-secondary font-mono text-sm tracking-[0.4em] uppercase mb-4">Empowerment</p>
          <h2 className="font-heading text-5xl font-black text-dark mb-8">Hempress Academy</h2>
          <p className="text-dark/60 text-xl leading-relaxed mb-10">
            Step into the world of commerce with our Free Dropshipping Course. We provide the tools; you provide the vision. Learn how to scale your lifestyle business today.
          </p>
          <div className="flex gap-10 border-t border-dark/10 pt-10">
            {academyStats.map((s, i) => (
              <div key={i} className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: `${i * 150}ms` }}>
                <p className="font-heading text-4xl font-black text-dark">{s.number}</p>
                <p className="text-accent text-sm uppercase tracking-widest mt-1 font-bold">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className={`relative aspect-square rounded-full overflow-hidden border-[15px] border-secondary/10 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`}>
          <SafeImage src={IMAGES.products[3]} alt="Academy" fill className="object-cover" />
          <div className="absolute inset-0 flex items-center justify-center bg-dark/20 backdrop-blur-[2px]">
             <div className="bg-white/90 p-8 rounded-2xl shadow-2xl text-center">
                <GraduationCap size={48} className="mx-auto text-accent mb-4" />
                <p className="font-bold text-dark text-lg uppercase tracking-wider">Free Enrollment</p>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const { ref, isVisible } = useScrollReveal();
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 1500);
  };

  return (
    <section id="contact" ref={ref} className="relative overflow-hidden py-32 bg-dark">
      <div className="absolute inset-0 bg-accent/10" />
      <div className="absolute inset-0 bg-white [clip-path:polygon(0_0,60%_0,45%_100%,0_100%)] opacity-100" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'}`}>
          <h2 className="font-heading text-6xl md:text-7xl font-black text-dark leading-none mb-8">Visit Us at Fajol Plaza</h2>
          <div className="space-y-6 mt-12 text-dark">
            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all">
                <MapPin size={20} />
              </div>
              <p className="font-bold text-lg">Fajol Shopping Plaza, Lagos</p>
            </div>
            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-dark transition-all">
                <Instagram size={20} />
              </div>
              <p className="font-bold text-lg">@hempress_placee</p>
            </div>
          </div>
        </div>

        <div className={`w-full max-w-md ml-auto transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`}>
          {sent ? (
            <div className="flex flex-col items-center justify-center p-12 text-center animate-scaleIn bg-white rounded-3xl shadow-2xl">
              <div className="w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center mb-6 border border-accent/40">
                <CheckCheck size={32} className="text-accent" />
              </div>
              <h3 className="font-heading text-3xl font-black text-dark mb-3">Order Received</h3>
              <p className="text-dark/60">Thank you. Our concierge will review your inquiry and reach out via Instagram/Phone.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 bg-white p-8 sm:p-10 rounded-3xl shadow-2xl">
              <h3 className="font-heading text-2xl font-bold text-dark mb-8">Direct Inquiry</h3>
              <div className="space-y-4">
                {['name', 'email', 'phone'].map(field => (
                  <input
                    key={field}
                    type={field === 'email' ? 'email' : 'text'}
                    placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                    value={(form as any)[field]}
                    onChange={e => setForm(prev => ({ ...prev, [field]: e.target.value }))}
                    required={field !== 'email'}
                    className="w-full bg-gray-50 border border-gray-100 rounded-xl px-5 py-4 text-dark placeholder-gray-400 text-sm outline-none transition-all focus:bg-white focus:border-accent focus:ring-1 focus:ring-accent"
                  />
                ))}
                <textarea rows={4} placeholder="What essentials are you looking for?"
                  value={form.message}
                  onChange={e => setForm(prev => ({ ...prev, message: e.target.value }))}
                  required
                  className="w-full bg-gray-50 border border-gray-100 rounded-xl px-5 py-4 text-dark placeholder-gray-400 text-sm outline-none resize-none transition-all focus:bg-white focus:border-accent focus:ring-1 focus:ring-accent"
                />
              </div>
              <button type="submit" disabled={loading}
                className="w-full mt-8 bg-dark text-white py-4 rounded-xl font-black text-base hover:bg-accent transition-all duration-300 disabled:opacity-60 flex justify-center items-center gap-3">
                {loading ? <Loader2 className="animate-spin" size={20} /> : <>Send Message <ArrowRight size={18} /></>}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-primary pt-20 pb-10 px-6 border-t border-dark/5">
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
        <div className="md:col-span-2">
          <p className="font-heading text-3xl font-black text-dark mb-6">HEMPRESS <span className="text-accent">PLACE</span></p>
          <p className="text-dark/50 text-lg max-w-sm leading-relaxed mb-8">
            Lagos premier destination for high-end kitchen utensils, luxury home tools, and bespoke souvenir collections for every celebration.
          </p>
          <div className="flex gap-4">
            <a href="https://instagram.com/hempress_placee" className="w-12 h-12 rounded-full border border-dark/10 flex items-center justify-center text-dark hover:bg-accent hover:text-white transition-all">
              <Instagram size={20} />
            </a>
          </div>
        </div>
        <div>
          <p className="font-bold text-dark uppercase tracking-widest text-sm mb-6">Quick Links</p>
          <ul className="space-y-4 text-dark/60 font-medium">
            <li><a href="#kitchen-gallery" className="hover:text-accent transition-colors">Kitchen Gallery</a></li>
            <li><a href="#home-essentials" className="hover:text-accent transition-colors">Home Essentials</a></li>
            <li><a href="#souvenir-suite" className="hover:text-accent transition-colors">Souvenir Suite</a></li>
            <li><a href="#academy" className="hover:text-accent transition-colors">Academy</a></li>
          </ul>
        </div>
        <div>
          <p className="font-bold text-dark uppercase tracking-widest text-sm mb-6">Contact Us</p>
          <ul className="space-y-4 text-dark/60 font-medium">
            <li className="flex items-center gap-2"><MapPin size={16} className="text-accent" /> Fajol Plaza, Lagos</li>
            <li className="flex items-center gap-2"><Phone size={16} className="text-accent" /> +234-XXX-XXX-XXXX</li>
            <li><a href="https://t.me/empresswholesales" className="bg-secondary/10 text-dark px-4 py-2 rounded-lg text-sm block text-center font-bold">Join Telegram</a></li>
          </ul>
        </div>
      </div>
      <div className="pt-10 border-t border-dark/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-dark/40 text-sm">© {new Date().getFullYear()} Hempress Place. All rights reserved.</p>
        <p className="text-dark/40 text-xs font-mono uppercase tracking-[0.2em]">Quality is our signature.</p>
      </div>
    </div>
  </footer>
);

export default function Page() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <SectionDivider />
      <KitchenGallery />
      <HomeEssentials />
      <SouvenirSuite />
      <WholesaleHub />
      <Academy />
      <Contact />
      <Footer />
    </main>
  );
}