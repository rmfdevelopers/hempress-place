'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import {
  ChefHat,
  ShoppingBag,
  Package,
  ShieldCheck,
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
  Star,
  PlayCircle,
  Truck
} from 'lucide-react';

// DESIGN DECISIONS:
// Layout Energy: bold
// Depth Treatment: layered
// Divider Style: D-RULE
// Typography Personality: editorial

const IMAGES = {
  hero: "https://images.unsplash.com/photo-1770903276820-9db2b2bf8bec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
  products: [
    "https://images.unsplash.com/photo-1594394489652-3de0b77c8650?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    "https://images.unsplash.com/photo-1770903276820-9db2b2bf8bec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    "https://images.unsplash.com/photo-1765120828282-63dc950b6f90?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    "/images/flatware.png",
    "/images/vases.png",
    "/images/decanter.png"
  ]
};

const brand = {
  name: "Hempress Place",
  tagline: "Quality Essentials for Modern Living",
  description: "Lagos' premier boutique for curated household excellence. From high-gloss metallic kitchenware to artisanal essentials, we provide the foundation for a sophisticated home through both retail and wholesale channels.",
  industry: "Boutique Essentials",
  region: "Nigeria",
  currency: "₦"
};

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Wholesale", href: "https://t.me/empresswholesales" },
  { name: "Academy", href: "https://youtu.be/kARQSyxRGwc" },
  { name: "Flagship Store", href: "#contact" }
];

const products = [
  { name: "Professional Chef's Knife Set", price: "₦145,000", description: "High-gloss metallic finish with ergonomic grips, designed for precision." },
  { name: "Artisan Copper Cookware", price: "₦210,000", description: "Traditional craftsmanship meets modern induction compatibility." },
  { name: "Marble Surface Serving Board", price: "₦45,500", description: "Premium stone-cut boards for the contemporary kitchen aesthetic." },
  { name: "Luxe Stainless Steel Flatware", price: "₦88,000", description: "A 24-piece set featuring a mirror-finish polish for gala-ready dining." },
  { name: "Gold-Leaf Ceramic Vases", price: "₦120,500", description: "Minimalist luxury ceramic vases with intricate gold-leaf detailing." },
  { name: "Hand-Blown Crystal Decanter", price: "₦95,000", description: "Sophisticated crystal decanter with sculptural curves for fine vintages." }
];

const testimonials = [
  { name: "Chioma Adeleke", text: "The quality of the stainless steel set I bought is unmatched in Lagos. It truly transformed my kitchen.", role: "Home Chef" },
  { name: "Tunde Bakare", text: "Hempress Place is my go-to for wholesale sourcing. Reliable, professional, and always premium.", role: "Retailer" },
  { name: "Amina Yusuf", text: "Beautiful aesthetic and even better customer service. A true modern boutique experience.", role: "Interior Designer" }
];

const features = [
  { title: "Curated Excellence", description: "We handpick every item in our catalog to ensure it meets our rigorous standards for modern living.", icon: Star },
  { title: "Wholesale Logistics", description: "Reliable supply chains for retail partners across Nigeria from our Lagos hub.", icon: Truck },
  { title: "Quality Guarantee", description: "Every metallic utensil is tested for durability, heat resistance, and gloss retention.", icon: ShieldCheck }
];

const processSteps = [
  { number: "01", title: "Subscribe", description: "Join our YouTube channel for weekly insights into premium living." },
  { number: "02", title: "Learn", description: "Follow our step-by-step guides on utensil care and home organization." },
  { number: "03", title: "Expertise", description: "Earn your certification in household management excellence." }
];

function SafeImage({ src, alt, fill, width, height, className, priority, fallbackClassName }: {
  src: string; alt: string; fill?: boolean; width?: number; height?: number;
  className?: string; priority?: boolean; fallbackClassName?: string;
}) {
  const [error, setError] = useState(false);
  if (error) {
    return (
      <div className={`flex items-center justify-center bg-gradient-to-br from-[var(--primary)]/60 to-[var(--accent)]/10 ${fallbackClassName ?? className ?? ''}`}>
        <ImageOff size={28} className="text-white/20" />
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

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-primary/95 backdrop-blur-xl py-4 shadow-2xl' : 'bg-transparent py-8'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a href="#home" className="group">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-accent flex items-center justify-center rounded-lg rotate-3 group-hover:rotate-0 transition-transform">
                <span className="text-white font-black text-xl">H</span>
              </div>
              <span className="font-heading text-2xl font-black tracking-tight text-white uppercase">Hempress</span>
            </div>
          </a>

          <div className="hidden md:flex gap-10">
            {navLinks.map(link => (
              <a key={link.name} href={link.href} className="text-white/60 hover:text-white font-medium tracking-wide text-sm transition-colors uppercase">
                {link.name}
              </a>
            ))}
          </div>

          <a href="#contact" className="hidden md:block bg-accent hover:bg-accent/80 text-white px-8 py-3 rounded-full font-bold text-sm tracking-widest uppercase transition-all">
            Visit Store
          </a>

          <button className="md:hidden text-white" onClick={() => setMobileMenu(true)}>
            <Menu size={28} />
          </button>
        </div>
      </nav>

      {/* Mobile Sidebar */}
      <div className={`fixed inset-0 bg-primary/98 backdrop-blur-2xl z-[100] transition-transform duration-500 transform ${mobileMenu ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-8 flex justify-between items-center border-b border-white/10">
          <span className="font-heading text-2xl font-black text-white uppercase tracking-tighter">Hempress</span>
          <button onClick={() => setMobileMenu(false)} className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white">
            <X size={24} />
          </button>
        </div>
        <div className="flex flex-col p-12 gap-10">
          <p className="text-accent font-black text-xs tracking-[0.4em] uppercase">Navigation</p>
          {navLinks.map(link => (
            <a key={link.name} href={link.href} onClick={() => setMobileMenu(false)} className="text-5xl font-heading font-black text-white hover:text-accent transition-colors tracking-tighter">
              {link.name}
            </a>
          ))}
          <a href="#contact" onClick={() => setMobileMenu(false)} className="bg-accent text-white text-center py-6 rounded-sm font-black text-lg mt-12 tracking-widest uppercase hover:brightness-110 transition-all">
            Visit Store
          </a>

          <div className="mt-auto pt-20 border-t border-white/5">
            <p className="text-white/20 text-[10px] uppercase tracking-[0.5em] mb-4 font-bold">Social Connect</p>
            <div className="flex gap-6">
              <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/40">
                <Instagram size={20} />
              </div>
              <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/40">
                <Mail size={20} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default function HomePage() {
  const heroReveal = useScrollReveal();
  const productsReveal = useScrollReveal();
  const galleryReveal = useScrollReveal();
  const testimonialsReveal = useScrollReveal();
  const featuresReveal = useScrollReveal();
  const processReveal = useScrollReveal();
  const contactReveal = useScrollReveal();

  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 1500);
  };

  return (
    <main className="bg-primary text-white">
      <Header />

      {/* HERO SECTION (HR-C) - Variant V1 */}
      <section id="home" ref={heroReveal.ref} className="min-h-screen grid md:grid-cols-[1fr_1fr] items-stretch bg-primary overflow-hidden">
        <div className={`flex flex-col justify-center px-8 md:px-20 py-32 transition-all duration-1000 ${heroReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <h1 className="font-heading text-6xl md:text-[5.5rem] font-black text-white leading-[0.95] tracking-tighter">
            Elevate Your <br /> <span className="text-accent">Home</span> Excellence
          </h1>
          <p className="text-white/45 mt-10 text-xl max-w-lg leading-relaxed font-light">
            The Hempress Legacy: Discover ultra-premium kitchenware and curated household essentials designed for the modern connoisseur.
          </p>
          <div className="flex gap-6 mt-14 flex-wrap">
            <a href="#products" className="bg-accent text-white px-10 py-5 font-black uppercase tracking-widest hover:brightness-110 hover:scale-[1.02] transition-all rounded-sm shadow-2xl">
              Shop the Collection
            </a>
          </div>
          <div className="mt-20 flex gap-12 border-t border-white/10 pt-10">
            <div>
              <p className="font-heading text-4xl font-black text-white">100%</p>
              <p className="text-white/40 text-xs uppercase tracking-widest mt-2">Authenticity</p>
            </div>
            <div>
              <p className="font-heading text-4xl font-black text-white">48h</p>
              <p className="text-white/40 text-xs uppercase tracking-widest mt-2">Lagos Delivery</p>
            </div>
          </div>
        </div>
        <div className={`relative min-h-[50vh] md:min-h-full transition-all duration-1000 delay-300 ${heroReveal.isVisible ? 'opacity-100' : 'opacity-0'}`}>
          <SafeImage src={IMAGES.hero} alt={brand.name} fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/10 to-transparent" />
          <div className="absolute inset-0 bg-black/20" />
        </div>
      </section>

      {/* D-RULE DIVIDER */}
      <div className="py-16 flex items-center gap-8 px-8 max-w-6xl mx-auto">
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
        <span className="text-accent font-mono text-xs tracking-[0.4em] uppercase whitespace-nowrap opacity-70">
          Crafting Legacies
        </span>
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
      </div>

      {/* GALLERY SECTION (MASONRY) - Variant V6 */}
      <section ref={galleryReveal.ref} className="py-28 px-6 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <h2 className="font-heading text-6xl font-black text-primary leading-none">The Curated <br /> Collection</h2>
            <p className="text-primary/60 max-w-xs text-right font-medium">A visual journey through our kitchen & household essentials, curated for the elite home.</p>
          </div>
          <div className={`columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6 transition-all duration-1000 ease-out overflow-hidden ${galleryReveal.isVisible ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'}`}>
            {IMAGES.products.map((src, i) => (
              <div key={i} className="break-inside-avoid group relative rounded-2xl overflow-hidden shadow-xl">
                <SafeImage src={src} alt={`Gallery ${i + 1}`} width={600} height={800}
                  className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-1000" />
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/40 transition-all duration-500 flex items-center justify-center">
                  <span className="text-white opacity-0 group-hover:opacity-100 font-black tracking-widest text-sm translate-y-4 group-hover:translate-y-0 transition-all uppercase">View Detail</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS SECTION (GRID-3) - Variant V2 */}
      <section id="products" ref={productsReveal.ref} className="py-28 px-6 bg-primary">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="font-heading text-5xl md:text-7xl font-black text-white mb-6">Curated Collection</h2>
            <div className="w-24 h-1 bg-accent mx-auto" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {products.map((p, i) => (
              <div key={i}
                style={{ transitionDelay: `${i * 150}ms` }}
                className={`group flex flex-col transition-all duration-700 ease-out ${productsReveal.isVisible ? 'scale-100 opacity-100' : 'scale-90 opacity-0'}`}>
                <div className="relative aspect-[4/5] rounded-sm overflow-hidden mb-8 shadow-2xl bg-white/5">
                  <SafeImage src={IMAGES.products[i] ?? IMAGES.hero} alt={p.name} fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <span className="bg-accent text-white px-4 py-2 font-black text-lg inline-block shadow-lg">{p.price}</span>
                  </div>
                </div>
                <h3 className="font-heading text-2xl font-bold text-white mb-3 group-hover:text-accent transition-colors">{p.name}</h3>
                <p className="text-white/40 text-sm leading-relaxed mb-6 flex-grow">{p.description}</p>
                <a href="#contact" className="border border-white/20 hover:border-accent hover:bg-accent text-white px-6 py-3 text-center text-xs font-black tracking-[0.2em] uppercase transition-all">
                  Inquire Now
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION (SPOTLIGHT) - Variant V7 */}
      <section ref={testimonialsReveal.ref} className="py-28 px-6 bg-primary border-y border-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-heading text-5xl font-black text-white mb-16 uppercase tracking-tighter">Kind Words</h2>
          <div className="space-y-6">
            {testimonials.map((t, i) => (
              <div key={i}
                style={{ transitionDelay: `${i * 120}ms` }}
                className={`sticky top-32 py-12 px-10 rounded-3xl border border-white/10 bg-primary/40 backdrop-blur-3xl transition-all duration-700 ${testimonialsReveal.isVisible ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-6 blur-sm'}`}>
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center">
                  <span className="text-accent text-2xl font-black leading-none">&ldquo;</span>
                </div>
                <p className="text-white/70 text-2xl leading-relaxed italic font-light">&ldquo;{t.text}&rdquo;</p>
                <div className="mt-10 flex items-center justify-center gap-5">
                  <div className="w-14 h-14 rounded-full bg-accent flex items-center justify-center text-white font-black text-xl">
                    {t.name.charAt(0)}
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-white text-lg">{t.name}</p>
                    <p className="text-accent text-xs font-mono tracking-widest uppercase">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES SECTION (BENTO GRID) - Variant V4 */}
      <section id="wholesale" ref={featuresReveal.ref} className="py-28 px-6 bg-primary">
        <div className="max-w-6xl mx-auto">
          <div className="mb-20">
            <h2 className="font-heading text-5xl font-black text-white mb-4 uppercase tracking-tighter">Wholesale Hub</h2>
            <p className="text-white/40 text-xl max-w-xl font-light">Direct supply chains for retail partners across Nigeria. Professional logistics for the modern home.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className={`md:col-span-2 bg-white/5 rounded-3xl p-12 flex flex-col justify-between group min-h-[500px] border border-white/10 transition-all duration-700 ${featuresReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="w-16 h-16 rounded-2xl bg-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                <Truck className="text-accent" size={32} />
              </div>
              <div>
                <h3 className="font-heading text-4xl md:text-5xl font-black text-white mb-6 leading-tight">Lagos Logistical <br /> Mastery</h3>
                <p className="text-white/50 text-lg leading-relaxed max-w-md mb-8">Reliable supply chains for retail partners across Nigeria from our Lagos hub. We ensure your shelves stay stocked with excellence.</p>
                <a href="https://t.me/empresswholesales" className="inline-flex items-center gap-3 text-accent font-bold hover:gap-5 transition-all">
                  Join Wholesale Telegram <ArrowRight size={20} />
                </a>
              </div>
            </div>
            <div className="flex flex-col gap-6">
              {features.map((f, i) => i !== 1 && (
                <div key={i}
                  style={{ transitionDelay: `${i * 150}ms` }}
                  className={`bg-white/5 rounded-3xl p-8 border border-white/10 flex flex-col justify-between flex-1 transition-all duration-700 ${featuresReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                  <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center mb-6">
                    {f.title.includes('Excellence') ? <Star className="text-accent" size={24} /> : <ShieldCheck className="text-accent" size={24} />}
                  </div>
                  <div>
                    <h3 className="font-heading text-2xl font-black text-white mb-3 leading-tight uppercase tracking-tighter">{f.title}</h3>
                    <p className="text-white/40 text-sm leading-relaxed font-light">{f.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS SECTION (ACADEMY) - Variant V9 */}
      <section ref={processReveal.ref} className="py-28 px-6 bg-primary relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_30%,#064E3B10_0%,transparent_50%)]" />
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="text-center mb-20">
            <h2 className="font-heading text-5xl font-black text-white mb-6">Hempress Academy</h2>
            <p className="text-white/40 text-lg">Master the art of modern household management.</p>
          </div>
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-accent via-accent/20 to-transparent hidden md:block" />
            <div className="space-y-16">
              {processSteps.map((step, i) => (
                <div key={i}
                  style={{ transitionDelay: `${i * 200}ms` }}
                  className={`flex gap-10 items-start group transition-all duration-1000 ${processReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                  <div className="w-12 h-12 rounded-full bg-accent/20 border border-accent/40 flex items-center justify-center shrink-0 relative z-10 group-hover:bg-accent group-hover:scale-110 transition-all duration-300">
                    <span className="text-accent group-hover:text-white font-bold text-sm">{step.number}</span>
                  </div>
                  <div>
                    <h3 className="font-heading text-2xl font-bold text-white mb-2 group-hover:text-accent transition-colors">{step.title}</h3>
                    <p className="text-white/40 max-w-md leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-20 text-center">
            <a href="https://youtu.be/kARQSyxRGwc" className="inline-block bg-white text-primary px-12 py-5 rounded-full font-black uppercase tracking-widest hover:bg-accent hover:text-white transition-all shadow-xl">
              Enter the Academy
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION - Variant V10 */}
      <section id="contact" ref={contactReveal.ref} className="relative py-32 bg-primary">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center relative z-10">
          <div className={`transition-all duration-1000 ${contactReveal.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
            <h2 className="font-heading text-6xl md:text-7xl font-black text-white leading-tight mb-8">
              Connect With <br /> The House
            </h2>
            <p className="text-white/40 text-xl max-w-md mb-12 font-light">Whether for retail or wholesale partnerships, our team is ready to assist your journey into excellence.</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 border-t border-white/10 pt-12">
              <div>
                <p className="text-accent font-bold uppercase tracking-widest text-xs mb-4">Flagship Store</p>
                <div className="flex items-start gap-3 text-white/70">
                  <MapPin size={18} className="shrink-0 mt-1" />
                  <span className="text-sm">Fajol Plaza, Lagos, Nigeria</span>
                </div>
              </div>
              <div>
                <p className="text-accent font-bold uppercase tracking-widest text-xs mb-4">Digital Concierge</p>
                <div className="flex items-start gap-3 text-white/70">
                  <Instagram size={18} className="shrink-0 mt-1" />
                  <span className="text-sm">@hempress_placee</span>
                </div>
              </div>
            </div>
          </div>

          <div className={`transition-all duration-1000 delay-300 ${contactReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
            <div className="bg-white/5 border border-white/10 backdrop-blur-sm p-8 md:p-12 rounded-2xl">
              {sent ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-6">
                    <CheckCheck size={32} className="text-accent" />
                  </div>
                  <h3 className="font-heading text-3xl font-black text-white mb-2">Message Sent</h3>
                  <p className="text-white/40">We will get back to you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 gap-6">
                    {(['name', 'email', 'phone'] as const).map(field => (
                      <div key={field}>
                        <label className="block text-white/40 text-[10px] uppercase tracking-[0.2em] mb-2 font-bold">{field}</label>
                        <input
                          type={field === 'email' ? 'email' : 'text'}
                          value={form[field]}
                          onChange={e => setForm(prev => ({ ...prev, [field]: e.target.value }))}
                          required={field !== 'phone'}
                          className="w-full bg-transparent border-b border-white/10 py-3 text-white outline-none focus:border-accent transition-colors"
                        />
                      </div>
                    ))}
                    <div>
                      <label className="block text-white/40 text-[10px] uppercase tracking-[0.2em] mb-2 font-bold">Message</label>
                      <textarea
                        rows={3}
                        value={form.message}
                        onChange={e => setForm(prev => ({ ...prev, message: e.target.value }))}
                        required
                        className="w-full bg-transparent border-b border-white/10 py-3 text-white outline-none focus:border-accent transition-colors resize-none"
                      />
                    </div>
                  </div>
                  <button type="submit" disabled={loading}
                    className="w-full bg-accent text-white py-4 font-black uppercase tracking-widest text-sm hover:brightness-110 transition-all flex justify-center items-center gap-3">
                    {loading ? <Loader2 className="animate-spin" size={20} /> : "Send Message"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-primary pt-24 pb-12 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-accent flex items-center justify-center rounded-lg">
                <span className="text-white font-black text-xl">H</span>
              </div>
              <span className="font-heading text-3xl font-black text-white uppercase tracking-tighter">Hempress Place</span>
            </div>
            <p className="text-white/40 max-w-sm leading-relaxed text-lg italic">
              &ldquo;Curating the foundation of a sophisticated home for the elite connoisseur.&rdquo;
            </p>
          </div>
          <div>
            <h4 className="font-bold text-white uppercase tracking-widest text-sm mb-8">Navigation</h4>
            <ul className="space-y-4">
              {navLinks.map(link => (
                <li key={link.name}>
                  <a href={link.href} className="text-white/40 hover:text-accent transition-colors text-sm uppercase font-medium">{link.name}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white uppercase tracking-widest text-sm mb-8">Social Connect</h4>
            <div className="flex gap-4">
              <a href="https://instagram.com/hempress_placee" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-accent hover:bg-accent transition-all">
                <Instagram size={20} />
              </a>
              <a href="mailto:contact@hempressplace.com" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-accent hover:bg-accent transition-all">
                <Mail size={20} />
              </a>
            </div>
            <p className="mt-8 text-white/30 text-xs font-mono uppercase tracking-widest">
              Lagos Flagship Store
            </p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/20 text-xs tracking-widest uppercase">
            © {new Date().getFullYear()} Hempress Place. All Rights Reserved.
          </p>
          <div className="flex gap-8">
            <span className="text-white/20 text-[10px] tracking-[0.4em] uppercase">Premium Retail</span>
            <span className="text-white/20 text-[10px] tracking-[0.4em] uppercase">Wholesale Logistics</span>
          </div>
        </div>
      </footer>
    </main>
  );
}