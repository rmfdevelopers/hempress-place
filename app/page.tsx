'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { 
  Package, 
  GraduationCap, 
  MapPin, 
  Truck, 
  Heart, 
  Users, 
  Instagram, 
  Facebook, 
  Youtube, 
  Send, 
  Phone, 
  Mail, 
  Menu, 
  X, 
  ArrowRight, 
  Loader2, 
  CheckCheck, 
  ImageOff 
} from 'lucide-react';

// DESIGN DECISIONS:
// Layout Energy: bold
// Depth Treatment: layered
// Divider Style: D-STAT
// Typography Personality: editorial

const brand = {
  name: "Hempress Place",
  tagline: "The Home of Quality Essentials",
  description: "Lagos' premier destination for vibrant luxury in household essentials, offering curated retail collections and industry-leading wholesale opportunities.",
  industry: "services",
  region: "nigeria",
  currency: "₦",
  vibe: "premium"
};

const colors = {
  primary: "#FFFFFF",
  secondary: "#4B0082",
  accent: "#FFD700",
  lagoon: "#00CED1"
};

const contact = {
  whatsapp: "",
  instagram: "hempress_placee",
  email: "",
  address: "Fajol Shopping Plaza, Lagos",
  telegram: "t.me/empresswholesales",
  facebook: "Hempress Place",
  youtube: "youtu.be/kARQSyxRGwc"
};

const IMAGES = {
  hero: "https://picsum.photos/seed/services1/1200/800",
  products: [
    "https://picsum.photos/seed/services2/800/600",
    "https://picsum.photos/seed/services3/800/600",
    "https://picsum.photos/seed/services4/800/600",
    "https://picsum.photos/seed/services5/800/600"
  ]
};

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

function SafeImage({ src, alt, fill, width, height, className, priority, fallbackClassName }: {
  src: string; alt: string; fill?: boolean; width?: number; height?: number;
  className?: string; priority?: boolean; fallbackClassName?: string;
}) {
  const [error, setError] = useState(false);
  if (error) {
    return (
      <div className={`flex items-center justify-center bg-secondary/10 ${fallbackClassName ?? className ?? ''}`}>
        <ImageOff size={28} className="text-secondary/20" />
      </div>
    );
  }
  return (
    <Image 
      src={src} 
      alt={alt} 
      fill={fill}
      width={!fill ? (width ?? 800) : undefined}
      height={!fill ? (height ?? 600) : undefined}
      className={className} 
      priority={priority}
      onError={() => setError(true)} 
    />
  );
}

export default function Page() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 1500);
  };

  const navLinks = [
    { name: "Home", href: "#hero" },
    { name: "Wholesale", href: "#contact" },
    { name: "Academy", href: "#process" },
    { name: "Contact", href: "#contact" }
  ];

  const features = [
    { title: "Wholesale Mastery", description: "Unlock high-margin opportunities with our premium household supply chains.", icon: Package },
    { title: "Dropshipping Academy", description: "A comprehensive course designed to help you build a home-based empire from scratch.", icon: GraduationCap },
    { title: "Fajol Plaza Hub", description: "Visit our physical sanctuary for a tactile experience of vibrant luxury.", icon: MapPin },
    { title: "Fast Nationwide Delivery", description: "Reliable logistics ensuring your essentials reach you anywhere in Nigeria.", icon: Truck }
  ];

  const products = [
    { name: "Royal Velvet Comforter Set", description: "Plush, high-thread-count bedding in deep jewel tones for the ultimate sleep experience.", price: "₦65,000" },
    { name: "Gold-Plated Cutlery Collection", description: "24-piece luxury dining set featuring a mirror-finish 24K gold coating.", price: "₦42,500" },
    { name: "Essential Kitchen Master-Set", description: "Professional grade non-stick cookware designed for the modern Lagos home.", price: "₦110,000" },
    { name: "Aroma-Mist Diffuser", description: "Sleek ultrasonic diffuser to maintain a vibrant fragrance across your living space.", price: "₦18,500" }
  ];

  const process = [
    { number: "01", title: "Enroll in the Course", description: "Gain lifetime access to our secret suppliers and high-conversion strategies." },
    { number: "02", title: "Select Your Niche", description: "Choose from our catalog of vetted household essentials and décor." },
    { number: "03", title: "Launch & Scale", description: "Use our Royal Purple marketing blueprint to secure your first sale." }
  ];

  const testimonials = [
    { name: "Adeola Balogun", text: "The quality of the bedding I bought from Hempress Place is unmatched. It truly changed the vibe of my bedroom.", role: "Homeowner" },
    { name: "Chiamaka Nnaji", text: "The dropshipping course is a game changer. Within 2 weeks, I had my first batch of wholesale orders ready.", role: "Entrepreneur" },
    { name: "Tunde Yusuf", text: "Visiting them at Fajol Plaza was a great experience. The staff knows their products inside out.", role: "Regular Client" }
  ];

  // Section Reveal Hooks
  const heroReveal = useScrollReveal();
  const featuresReveal = useScrollReveal();
  const productsReveal = useScrollReveal();
  const aboutReveal = useScrollReveal();
  const processReveal = useScrollReveal();
  const testimonialsReveal = useScrollReveal();
  const contactReveal = useScrollReveal();

  return (
    <main className="relative bg-primary text-secondary">
      {/* Header */}
      <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-primary shadow-xl py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-secondary flex items-center justify-center rounded-lg">
              <span className="text-accent font-heading font-black text-xl">H</span>
            </div>
            <span className={`font-heading font-black text-xl tracking-tighter ${scrolled ? 'text-secondary' : 'text-primary'}`}>HEMPRESS</span>
          </div>

          <nav className="hidden md:flex gap-8 items-center">
            {navLinks.map(link => (
              <a 
                key={link.name} 
                href={link.href} 
                className={`text-sm font-bold uppercase tracking-widest hover:text-lagoon transition-colors ${scrolled ? 'text-secondary' : 'text-primary'}`}
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#contact" 
              className="bg-accent text-secondary px-6 py-2.5 rounded-full font-black text-sm hover:scale-105 transition-transform"
            >
              Get Started
            </a>
          </nav>

          <button className="md:hidden text-accent" onClick={() => setMobileMenu(true)}>
            <Menu size={32} />
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 z-[60] bg-secondary transition-all duration-500 ${mobileMenu ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-8 flex justify-between items-center border-b border-white/10">
          <span className="font-heading text-white font-black text-2xl">Hempress</span>
          <button onClick={() => setMobileMenu(false)} className="text-white"><X size={32} /></button>
        </div>
        <div className="flex flex-col p-10 gap-8">
          {navLinks.map(link => (
            <a key={link.name} href={link.href} onClick={() => setMobileMenu(false)} className="text-white font-heading text-4xl font-bold hover:text-accent transition-colors">
              {link.name}
            </a>
          ))}
        </div>
      </div>

      {/* Hero (HR-C) */}
      <section id="hero" ref={heroReveal.ref} className="min-h-screen grid md:grid-cols-[1.2fr_0.8fr] items-stretch bg-secondary overflow-hidden">
        <div className={`flex flex-col justify-center px-8 md:px-20 py-32 transition-all duration-1000 ${heroReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <p className="text-accent font-heading text-xs tracking-[0.4em] uppercase mb-6 opacity-80">Retail • Wholesale • Academy</p>
          <h1 className="font-heading text-5xl md:text-[5.5rem] font-black text-white leading-[1] tracking-tighter">
            The Home of <br/> <span className="text-accent italic">Quality</span> Essentials
          </h1>
          <p className="text-white/60 mt-8 text-xl max-w-xl leading-relaxed">
            Curating vibrant luxury for your living space and empowering your entrepreneurial journey through wholesale excellence.
          </p>
          <div className="flex gap-6 mt-12 flex-wrap">
            <a href="#products" className="bg-accent text-secondary px-10 py-5 font-black text-lg hover:brightness-110 hover:scale-[1.02] transition-all rounded-sm shadow-2xl">
              Shop the Collection
            </a>
            <a href="#process" className="border-2 border-accent text-accent px-10 py-5 font-black text-lg hover:bg-accent hover:text-secondary transition-all rounded-sm">
              Join Academy
            </a>
          </div>
          <div className="mt-20 flex gap-12 border-t border-white/10 pt-10">
            <div>
              <p className="font-heading text-4xl font-black text-white">5,000+</p>
              <p className="text-accent text-xs uppercase tracking-[0.3em] font-bold mt-2">Happy Homes</p>
            </div>
            <div>
              <p className="font-heading text-4xl font-black text-white">200+</p>
              <p className="text-accent text-xs uppercase tracking-[0.3em] font-bold mt-2">Wholesale Partners</p>
            </div>
          </div>
        </div>
        <div className="relative min-h-[50vh] md:min-h-full">
          <SafeImage src={IMAGES.hero} alt="Luxury Essentials" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/20 to-transparent" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-lagoon/20 rounded-full blur-[80px] animate-pulse" />
        </div>
      </section>

      {/* Features (F-BENTO) */}
      <section ref={featuresReveal.ref} className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className={`mb-16 transition-all duration-700 ${featuresReveal.isVisible ? 'opacity-100' : 'opacity-0 translate-y-8'}`}>
            <h2 className="font-heading text-5xl md:text-6xl font-black text-secondary leading-none">Why Hempress Place?</h2>
            <p className="text-secondary/50 mt-4 text-xl max-w-2xl font-medium">Bridging the gap between everyday needs and extraordinary living.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <div 
                key={i} 
                style={{ transitionDelay: `${i * 150}ms` }}
                className={`group p-10 rounded-3xl border-2 border-secondary/5 hover:border-accent hover:bg-secondary transition-all duration-500 flex flex-col justify-between min-h-[340px]
                  ${featuresReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
                  ${i === 0 || i === 3 ? 'md:col-span-2' : 'md:col-span-2 lg:col-span-1'}`}
              >
                <div className="w-16 h-16 rounded-2xl bg-secondary group-hover:bg-accent flex items-center justify-center transition-colors duration-500">
                  <f.icon className="text-accent group-hover:text-secondary transition-colors" size={32} />
                </div>
                <div>
                  <h3 className="font-heading text-3xl font-black text-secondary group-hover:text-white leading-tight">{f.title}</h3>
                  <p className="text-secondary/60 group-hover:text-white/60 mt-4 text-lg">{f.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Divider (D-STAT) */}
      <div className="bg-lagoon py-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-secondary/20 text-center">
          {[
            { number: '24h', label: 'Processing Time' },
            { number: '100%', label: 'Authentic Quality' },
            { number: 'Fast', label: 'Nationwide Delivery' }
          ].map((s, i) => (
            <div key={i} className="px-8 py-6">
              <p className="text-5xl font-black text-secondary tracking-tighter">{s.number}</p>
              <p className="text-secondary/60 text-sm mt-2 font-bold uppercase tracking-widest">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Products (P-STAGGER) */}
      <section ref={productsReveal.ref} className="py-32 px-6 bg-primary overflow-hidden">
        <div className="max-w-6xl mx-auto space-y-32">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="font-heading text-6xl font-black text-secondary">Curated Collections</h2>
            <p className="text-secondary/40 mt-4 text-lg">Handpicked essentials for the discerning household.</p>
          </div>
          {products.map((p, i) => (
            <div key={i} className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-16 md:gap-24
              transition-all duration-1000 ${productsReveal.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
              style={{ transitionDelay: `${i * 200}ms` }}>
              <div className="w-full md:w-1/2 relative group">
                <div className="aspect-square relative rounded-2xl overflow-hidden shadow-[0_40px_80px_-20px_rgba(0,0,0,0.15)] z-10">
                  <SafeImage src={IMAGES.products[i]} alt={p.name} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className={`absolute -inset-6 ${i % 2 === 0 ? 'bg-secondary/5' : 'bg-lagoon/10'} rounded-3xl -z-0`} />
                <div className="absolute bottom-6 right-6 z-20 bg-accent text-secondary px-6 py-4 rounded-xl font-black text-2xl shadow-xl">
                  {p.price}
                </div>
              </div>
              <div className={`w-full md:w-1/2 ${i % 2 === 0 ? 'text-left' : 'md:text-right'}`}>
                <span className="font-heading text-lagoon text-sm font-black tracking-[0.3em] uppercase mb-4 block">Collection 0{i+1}</span>
                <h3 className="font-heading text-4xl md:text-5xl font-black text-secondary leading-tight">{p.name}</h3>
                <p className="text-secondary/60 mt-6 text-xl leading-relaxed">{p.description}</p>
                <div className={`mt-10 flex ${i % 2 === 0 ? 'justify-start' : 'md:justify-end'}`}>
                  <a href="#contact" className="group flex items-center gap-4 bg-secondary text-white px-8 py-4 rounded-full font-bold hover:bg-accent hover:text-secondary transition-all">
                    Inquire Now <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About (Split) */}
      <section ref={aboutReveal.ref} className="py-32 px-6 bg-secondary relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-[100px]" />
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
          <div className={`transition-all duration-1000 ${aboutReveal.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'}`}>
            <h2 className="font-heading text-5xl md:text-7xl font-black text-white leading-none">The Hempress Standard</h2>
            <p className="text-accent text-xl mt-8 font-heading italic">"Quality is not a luxury, it is an essential right."</p>
            <p className="text-white/60 mt-8 text-xl leading-relaxed">
              Located in the heart of Fajol Shopping Plaza, Lagos, Hempress Place is more than a retail store. We are a community of quality-seekers and business-builders.
            </p>
            <p className="text-white/60 mt-6 text-xl leading-relaxed">
              Whether you are furnishing your first home or launching your first dropshipping business, we provide the foundation of excellence you deserve.
            </p>
            <div className="mt-12 flex items-center gap-8 border-l-4 border-accent pl-8">
              <div>
                <p className="text-white/40 text-xs uppercase tracking-widest font-bold">Location</p>
                <p className="text-white text-lg font-bold">Fajol Plaza, Lagos</p>
              </div>
              <div className="w-px h-12 bg-white/10" />
              <div>
                <p className="text-white/40 text-xs uppercase tracking-widest font-bold">Founded</p>
                <p className="text-white text-lg font-bold">Excellence Guaranteed</p>
              </div>
            </div>
          </div>
          <div className={`relative aspect-square transition-all duration-1000 delay-300 ${aboutReveal.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`}>
            <div className="absolute inset-0 border-2 border-accent/20 rounded-[2rem] rotate-6 scale-95" />
            <div className="absolute inset-0 bg-accent/10 rounded-[2rem] -rotate-3" />
            <div className="relative h-full w-full rounded-[2rem] overflow-hidden shadow-2xl">
              <SafeImage src="https://picsum.photos/seed/about/800/800" alt="Hempress Store" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Process (Academy) */}
      <section ref={processReveal.ref} id="process" className="py-32 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="font-heading text-6xl font-black text-secondary leading-none">The Dropshipping Path</h2>
            <p className="text-lagoon text-lg font-bold mt-4 tracking-widest uppercase">Start your journey with our specialized course</p>
          </div>
          <div className="relative">
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-1 bg-secondary/10 -translate-x-1/2" />
            <div className="space-y-24">
              {process.map((step, i) => (
                <div key={i} className={`flex flex-col md:flex-row items-center gap-8 md:gap-16 group
                  transition-all duration-700 ${processReveal.isVisible ? 'opacity-100 skew-y-0' : 'opacity-0 skew-y-2 translate-y-12'}`}
                  style={{ transitionDelay: `${i * 150}ms` }}>
                  <div className={`flex-1 md:text-right order-2 md:order-1 ${i % 2 === 0 ? '' : 'md:order-3 md:text-left'}`}>
                    <h3 className="font-heading text-3xl font-black text-secondary group-hover:text-lagoon transition-colors">{step.title}</h3>
                    <p className="text-secondary/50 mt-4 text-lg font-medium leading-relaxed">{step.description}</p>
                  </div>
                  <div className="w-16 h-16 rounded-full bg-secondary text-accent border-4 border-white shadow-xl flex items-center justify-center shrink-0 relative z-10 group-hover:scale-110 transition-transform order-1 md:order-2">
                    <span className="font-heading font-black text-xl">{step.number}</span>
                  </div>
                  <div className="flex-1 hidden md:block order-3 md:order-3" />
                </div>
              ))}
            </div>
          </div>
          <div className="mt-24 text-center">
            <a href="#contact" className="inline-block bg-accent text-secondary px-12 py-6 rounded-sm font-black text-xl shadow-2xl hover:bg-secondary hover:text-accent transition-all animate-float">
              Apply to Academy
            </a>
          </div>
        </div>
      </section>

      {/* Testimonials (T-MASONRY) */}
      <section ref={testimonialsReveal.ref} className="py-32 px-6 bg-secondary overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-heading text-5xl md:text-7xl font-black text-white text-center mb-24 leading-none">Client Voices</h2>
          <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
            {testimonials.map((t, i) => (
              <div 
                key={i} 
                style={{ transitionDelay: `${i * 120}ms` }}
                className={`break-inside-avoid bg-white/5 p-10 rounded-[2.5rem] border border-white/10 relative overflow-hidden group hover:border-accent/40 transition-all duration-500
                  ${testimonialsReveal.isVisible ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-12 blur-sm'}`}
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="flex gap-1 mb-8">
                  {[1,2,3,4,5].map(n => <div key={n} className="w-3 h-3 rounded-full bg-accent/30" />)}
                </div>
                <p className="text-white/80 text-xl leading-relaxed italic relative z-10">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center justify-between border-t border-white/10 pt-8 mt-10 relative z-10">
                  <div>
                    <p className="font-heading font-black text-white text-lg">{t.name}</p>
                    <p className="text-accent text-xs font-bold uppercase tracking-widest mt-1">{t.role}</p>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center text-accent font-black text-xl">
                    {t.name.charAt(0)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact (C3) */}
      <section id="contact" ref={contactReveal.ref} className="py-32 px-6 bg-primary">
        <div className="max-w-4xl mx-auto text-center">
          <div className={`transition-all duration-1000 ${contactReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
            <p className="text-lagoon font-heading text-xs tracking-[0.5em] uppercase mb-6 font-black">Get in Touch</p>
            <h2 className="font-heading text-6xl md:text-8xl font-black text-secondary mb-8 leading-none">Join the Empire</h2>
            <p className="text-secondary/50 mb-20 text-2xl font-medium leading-relaxed max-w-2xl mx-auto">
              Curating vibrant luxury for your living space and empowering your entrepreneurial journey.
            </p>
          </div>

          <div className="text-left">
            {sent ? (
              <div className="flex flex-col items-center justify-center p-20 text-center animate-scaleIn bg-secondary rounded-[3rem] shadow-2xl relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,215,0,0.1),transparent)]" />
                <div className="w-24 h-24 rounded-full bg-accent/20 flex items-center justify-center mb-8 border-2 border-accent/40 relative z-10 shadow-2xl">
                  <CheckCheck size={40} className="text-accent" />
                </div>
                <h3 className="font-heading text-4xl font-black text-white mb-4 relative z-10">Message Received</h3>
                <p className="text-white/60 max-w-sm text-xl relative z-10 leading-relaxed">Our team will review your inquiry and respond via WhatsApp or Email shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 bg-secondary p-8 md:p-16 rounded-[3rem] shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-80 h-80 bg-accent/5 blur-[100px] rounded-full pointer-events-none" />
                <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6">
                  {(['name', 'email', 'phone'] as const).map(field => (
                    <div key={field} className={field === 'phone' ? 'md:col-span-1' : ''}>
                      <label className="block text-accent/60 text-xs font-black uppercase tracking-widest mb-3 ml-2">{field}</label>
                      <input
                        type={field === 'email' ? 'email' : 'text'}
                        value={form[field]}
                        onChange={e => setForm(prev => ({ ...prev, [field]: e.target.value }))}
                        required={field !== 'phone'}
                        className="w-full bg-white/5 border-2 border-white/10 rounded-2xl px-6 py-5 text-white placeholder-white/20 outline-none transition-all duration-300 focus:bg-white/10 focus:border-accent font-medium"
                      />
                    </div>
                  ))}
                  <div className="md:col-span-2">
                    <label className="block text-accent/60 text-xs font-black uppercase tracking-widest mb-3 ml-2">Message</label>
                    <textarea 
                      rows={5}
                      value={form.message}
                      onChange={e => setForm(prev => ({ ...prev, message: e.target.value }))}
                      required
                      className="w-full bg-white/5 border-2 border-white/10 rounded-2xl px-6 py-5 text-white placeholder-white/20 outline-none resize-none transition-all duration-300 focus:bg-white/10 focus:border-accent font-medium"
                    />
                  </div>
                </div>
                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full mt-10 bg-accent text-secondary py-6 rounded-2xl font-black text-xl hover:brightness-110 shadow-2xl transition-all duration-300 disabled:opacity-60 flex justify-center items-center gap-4 group"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <Loader2 className="animate-spin" size={24} /> Processing...
                    </span>
                  ) : (
                    <>
                      Send Message <Send size={24} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer (F2) */}
      <footer className="bg-secondary text-white pt-24 pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 bg-accent flex items-center justify-center rounded-xl">
                  <span className="text-secondary font-heading font-black text-2xl">H</span>
                </div>
                <span className="font-heading font-black text-3xl tracking-tighter">HEMPRESS PLACE</span>
              </div>
              <p className="text-white/40 text-xl leading-relaxed max-w-md">
                Lagos' premier destination for vibrant luxury in household essentials and business growth. Sharp delivery across the nation.
              </p>
              <div className="flex gap-4 mt-8">
                {contact.instagram && <a href={`https://instagram.com/${contact.instagram}`} className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-accent hover:text-secondary transition-all"><Instagram size={20} /></a>}
                {contact.facebook && <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-accent hover:text-secondary transition-all"><Facebook size={20} /></a>}
                {contact.youtube && <a href={`https://${contact.youtube}`} className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-accent hover:text-secondary transition-all"><Youtube size={20} /></a>}
              </div>
            </div>
            
            <div>
              <h4 className="font-heading font-black text-xl mb-8 text-accent">Quick Links</h4>
              <ul className="space-y-4">
                {navLinks.map(link => (
                  <li key={link.name}><a href={link.href} className="text-white/50 hover:text-white transition-colors font-medium">{link.name}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-heading font-black text-xl mb-8 text-accent">Visit Us</h4>
              <p className="text-white/50 font-medium leading-relaxed">
                {contact.address}<br/>
                Lagos, Nigeria
              </p>
              <div className="mt-8 space-y-4">
                {contact.whatsapp && (
                  <a href={`https://wa.me/${contact.whatsapp}`} className="flex items-center gap-3 text-white/50 hover:text-accent transition-colors">
                    <Phone size={18} /> <span>WhatsApp Support</span>
                  </a>
                )}
                {contact.telegram && (
                  <a href={`https://${contact.telegram}`} className="flex items-center gap-3 text-white/50 hover:text-accent transition-colors">
                    <Send size={18} /> <span>Wholesale Telegram</span>
                  </a>
                )}
              </div>
            </div>
          </div>
          
          <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-white/30 text-sm font-bold uppercase tracking-widest">
              © {new Date().getFullYear()} Hempress Place • All Rights Reserved
            </p>
            <div className="flex gap-8 text-white/20 text-[10px] font-black uppercase tracking-[0.3em]">
              <span>Privacy Policy</span>
              <span>Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}