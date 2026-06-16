import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ShoppingBag, Heart, Sparkles, ShieldCheck, Award, Gem, Crown } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

gsap.registerPlugin(ScrollTrigger);

interface MayshaSilverSectionProps {
  onProductClick: (product: any) => void;
  onShopClick: (category?: string, subcategory?: string, priceRange?: [number, number], gender?: string, search?: string, newArrivals?: boolean, forceShop?: boolean) => void;
}

export default function MayshaSilverSection({ onProductClick, onShopClick }: MayshaSilverSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);
  const productsRef = useRef<HTMLDivElement>(null);
  const [activeProduct, setActiveProduct] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  const defaultMayshaProducts = [
    { id: 'mys1', name: 'Lunar Cascade Necklace', price: 35000, originalPrice: 42000, image: '/images/silver_necklace_1.jpg', category: 'Silver', subcategory: 'Maysha 92.5 Premium Silver', tag: 'BESTSELLER' },
    { id: 'mys2', name: 'Celestial Drop Earrings', price: 18000, originalPrice: 22000, image: '/images/silver_earing_1.jpg', category: 'Silver', subcategory: 'Maysha 92.5 Premium Silver', tag: 'NEW' },
    { id: 'mys3', name: 'Heritage Sovereign Kada', price: 28000, originalPrice: 34000, image: '/images/silver_bangle_1.jpg', category: 'Silver', subcategory: 'Maysha 92.5 Premium Silver', tag: 'EXCLUSIVE' },
    { id: 'mys4', name: 'Moonlit Signet Ring', price: 12000, originalPrice: 15000, image: '/images/silver_ring_1.jpg', category: 'Silver', subcategory: 'Maysha 92.5 Premium Silver', tag: 'TRENDING' },
    { id: 'mys5', name: 'Rhapsody Bridal Anklet', price: 42000, originalPrice: 50000, image: '/images/silver_anklet_1.jpg', category: 'Silver', subcategory: 'Maysha 92.5 Premium Silver', tag: 'BRIDAL' },
  ];

  const [mayshaProducts, setMayshaProducts] = useState<any[]>(defaultMayshaProducts);

  useEffect(() => {
    const fetchMayshaProducts = async () => {
      try {
        const response = await fetch('/api/products?limit=500');
        const data = await response.json();
        if (response.ok && data.products && data.products.length > 0) {
          const dbMaysha = data.products
            .filter((p: any) => p.subcategory === 'Maysha 92.5 Premium Silver')
            .map((p: any) => ({
              ...p,
              id: p._id || p.id,
              name: p.name,
              price: p.price,
              originalPrice: p.discountPrice || Math.round(p.price * 1.25),
              image: p.images?.[0] || p.image || '/images/placeholder.jpg',
              category: p.category,
              subcategory: p.subcategory,
              tag: p.tags?.[0]?.toUpperCase() || 'NEW'
            }));
          
          if (dbMaysha.length > 0) {
            const merged = [...dbMaysha, ...defaultMayshaProducts.filter(dp => !dbMaysha.find((mp: any) => mp.name.trim().toLowerCase() === dp.name.trim().toLowerCase()))];
            setMayshaProducts(merged);
          } else {
            setMayshaProducts(defaultMayshaProducts);
          }
        }
      } catch (err) {
        console.error('Failed to load Maysha products from DB:', err);
      }
    };
    fetchMayshaProducts();
  }, []);

  const brandPillars = [
    { icon: <ShieldCheck className="w-5 h-5" />, title: '925 Hallmarked', desc: 'BIS certified purity' },
    { icon: <Gem className="w-5 h-5" />, title: 'Anti-Tarnish', desc: 'Rhodium coated finish' },
    { icon: <Award className="w-5 h-5" />, title: 'Lifetime Polish', desc: 'Complimentary service' },
    { icon: <Crown className="w-5 h-5" />, title: 'Artisan Made', desc: 'Handcrafted in India' },
  ];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Hero brand reveal
      gsap.fromTo('.maysha-brand-wordmark',
        { opacity: 0, scale: 0.8, filter: 'blur(10px)' },
        {
          opacity: 1, scale: 1, filter: 'blur(0px)',
          duration: 1.5,
          ease: 'expo.out',
          scrollTrigger: { trigger: heroRef.current, start: 'top 80%' }
        }
      );

      gsap.fromTo('.maysha-tagline',
        { opacity: 0, y: 20 },
        {
          opacity: 1, y: 0,
          duration: 1, delay: 0.5,
          ease: 'power3.out',
          scrollTrigger: { trigger: heroRef.current, start: 'top 80%' }
        }
      );

      // Brand pillars stagger
      gsap.fromTo('.maysha-pillar',
        { opacity: 0, y: 30, scale: 0.9 },
        {
          opacity: 1, y: 0, scale: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: 'back.out(1.2)',
          scrollTrigger: { trigger: '.maysha-pillars', start: 'top 85%' }
        }
      );

      // Story section parallax
      gsap.fromTo('.maysha-story-text',
        { opacity: 0, x: -50 },
        {
          opacity: 1, x: 0,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: { trigger: storyRef.current, start: 'top 75%' }
        }
      );

      // Product cards stagger
      gsap.fromTo('.maysha-product',
        { opacity: 0, y: 60, rotateX: 8 },
        {
          opacity: 1, y: 0, rotateX: 0,
          duration: 0.9,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: { trigger: productsRef.current, start: 'top 80%' }
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const discount = (original: number, current: number) => Math.round(((original - current) / original) * 100);

  const currentProduct = mayshaProducts[activeProduct] || mayshaProducts[0] || defaultMayshaProducts[0];

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0D0A12 0%, #1A1520 30%, #15121C 70%, #0D0A12 100%)' }}
    >
      {/* ══════════ AMBIENT BACKGROUND ══════════ */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Aurora orbs */}
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, rgba(184,169,212,0.3) 0%, transparent 70%)', filter: 'blur(80px)', animation: 'maysha-float 12s ease-in-out infinite' }} />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full opacity-15"
          style={{ background: 'radial-gradient(circle, rgba(212,169,184,0.3) 0%, transparent 70%)', filter: 'blur(80px)', animation: 'maysha-float 15s ease-in-out infinite reverse' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, rgba(192,192,200,0.2) 0%, transparent 60%)', filter: 'blur(100px)' }} />

        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-[0.015]"
          style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
      </div>

      {/* ══════════ PART 1: BRAND HERO ══════════ */}
      <div ref={heroRef} className="relative z-10 pt-32 pb-20 text-center">
        {/* Parent brand tag */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="h-[1px] w-16 bg-gradient-to-r from-transparent to-white/20"></div>
          <span className="font-maysha-body text-[10px] uppercase tracking-[0.5em] text-white/40 font-light">
            A Soni Brothers Label
          </span>
          <div className="h-[1px] w-16 bg-gradient-to-l from-transparent to-white/20"></div>
        </div>

        {/* Maysha Wordmark */}
        <div className="maysha-brand-wordmark mb-8">
          <h2
            className="font-maysha-display text-7xl sm:text-8xl md:text-9xl lg:text-[160px] font-bold tracking-[0.08em] leading-none maysha-shimmer-text"
            style={{ lineHeight: '0.9' }}
          >
            MAYSHA
          </h2>
          <div className="mt-4 flex items-center justify-center gap-3">
            <div className="h-[1px] w-10 bg-gradient-to-r from-transparent" style={{ backgroundImage: 'linear-gradient(to right, transparent, var(--maysha-accent))' }}></div>
            <Sparkles className="w-3.5 h-3.5" style={{ color: 'var(--maysha-accent)' }} />
            <div className="h-[1px] w-10 bg-gradient-to-l from-transparent" style={{ backgroundImage: 'linear-gradient(to left, transparent, var(--maysha-accent))' }}></div>
          </div>
        </div>

        {/* Brand descriptor */}
        <div className="maysha-tagline space-y-5 max-w-2xl mx-auto px-4">
          <p className="font-maysha-body text-xs sm:text-sm uppercase tracking-[0.35em] font-light"
            style={{ color: 'var(--maysha-accent)' }}>
            Fine 925 Sterling Silver Jewellery
          </p>
          <p className="font-maysha-display text-lg sm:text-xl md:text-2xl italic font-light leading-relaxed text-white/60">
            "Where contemporary minimalism meets the enduring poetry of silver. <br className="hidden sm:block" />
            Each piece, a quiet revolution in elegance."
          </p>
        </div>

        {/* Brand Trust Pillars */}
        <div className="maysha-pillars flex flex-wrap justify-center gap-4 sm:gap-6 mt-16 px-4">
          {brandPillars.map((pillar, i) => (
            <div
              key={i}
              className="maysha-pillar maysha-card-glass rounded-2xl px-5 py-4 flex items-center gap-3 min-w-[180px]"
            >
              <div className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, rgba(184,169,212,0.15), rgba(212,169,184,0.1))', color: 'var(--maysha-accent)' }}>
                {pillar.icon}
              </div>
              <div className="text-left">
                <div className="font-maysha-body text-[11px] uppercase tracking-[0.15em] text-white/90 font-medium">{pillar.title}</div>
                <div className="font-maysha-body text-[10px] text-white/40 font-light">{pillar.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ══════════ PART 2: BRAND STORY ══════════ */}
      <div ref={storyRef} className="relative z-10 py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
            {/* Story Text */}
            <div className="maysha-story-text order-2 md:order-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-[1px]" style={{ background: 'var(--maysha-accent)' }}></div>
                <span className="font-maysha-body text-[9px] uppercase tracking-[0.4em] font-semibold" style={{ color: 'var(--maysha-accent)' }}>
                  The Story
                </span>
              </div>
              <h3 className="font-maysha-display text-3xl sm:text-4xl md:text-5xl text-white/95 mb-6 leading-tight">
                Born from <span className="italic" style={{ color: 'var(--maysha-accent)' }}>Heritage</span>,
                <br />Crafted for <span className="italic" style={{ color: 'var(--maysha-rose)' }}>Tomorrow</span>
              </h3>
              <p className="font-maysha-body text-sm text-white/50 leading-relaxed mb-6 font-light">
                Maysha is Soni Brothers' contemporary silver label — a bridge between three
                generations of silversmithing mastery and the desires of the modern woman.
                Every piece in the collection is hallmarked 925 sterling silver, finished with
                rhodium plating for an eternal luster that resists time itself.
              </p>
              <p className="font-maysha-body text-sm text-white/50 leading-relaxed font-light">
                From statement necklaces that command a room to delicate everyday rings that
                whisper sophistication — Maysha doesn't follow trends. It defines them.
              </p>

              <button
                onClick={() => {
                  setIsExpanded(true);
                  productsRef.current?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="mt-10 group flex items-center gap-3 font-maysha-body text-[11px] uppercase tracking-[0.3em] font-medium transition-all duration-500"
                style={{ color: 'var(--maysha-accent)' }}
              >
                <span className="relative">
                  Discover the Collection
                  <span className="absolute bottom-0 left-0 h-[1px] w-0 group-hover:w-full transition-all duration-500" style={{ background: 'var(--maysha-accent)' }}></span>
                </span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
              </button>
            </div>

            {/* Story Visual — Stacked image composition */}
            <div className="order-1 md:order-2 relative">
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden maysha-gradient-border" style={{ animation: 'maysha-glow-pulse 6s ease-in-out infinite' }}>
                <img
                  src="/images/silver_necklace_1.jpg"
                  alt="Maysha Silver Collection"
                  className="w-full h-full object-cover"
                  onError={(e) => { e.currentTarget.src = '/images/placeholder.jpg' }}
                />
                <div className="absolute inset-0"
                  style={{ background: 'linear-gradient(180deg, rgba(26,21,32,0.2) 0%, rgba(26,21,32,0.6) 60%, rgba(26,21,32,0.95) 100%)' }} />

                {/* Floating stats */}
                <div className="absolute bottom-8 left-8 right-8">
                  <div className="flex items-end justify-between">
                    <div>
                      <div className="font-maysha-display text-4xl text-white font-bold">50+</div>
                      <div className="font-maysha-body text-[10px] uppercase tracking-[0.2em] text-white/50 mt-1">Designs</div>
                    </div>
                    <div className="text-right">
                      <div className="font-maysha-display text-4xl text-white font-bold">92.5</div>
                      <div className="font-maysha-body text-[10px] uppercase tracking-[0.2em] text-white/50 mt-1">Silver Purity</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative accent */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-full opacity-30 blur-2xl" style={{ background: 'var(--maysha-accent)' }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* ══════════ PART 3: PRODUCT SHOWCASE ══════════ */}
      <div ref={productsRef} className="relative z-10 py-20 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-[1px] w-12 bg-gradient-to-r from-transparent" style={{ backgroundImage: 'linear-gradient(to right, transparent, var(--maysha-accent))' }}></div>
              <span className="font-maysha-body text-[9px] uppercase tracking-[0.4em] font-semibold" style={{ color: 'var(--maysha-rose)' }}>
                Curated Picks
              </span>
              <div className="h-[1px] w-12 bg-gradient-to-l from-transparent" style={{ backgroundImage: 'linear-gradient(to left, transparent, var(--maysha-accent))' }}></div>
            </div>
            <h3 className="font-maysha-display text-3xl sm:text-4xl md:text-5xl text-white/95 mb-3">
              The <span className="italic" style={{ color: 'var(--maysha-accent)' }}>Edit</span>
            </h3>
            <p className="font-maysha-body text-xs text-white/40 uppercase tracking-[0.3em] font-light">
              Handpicked from our finest collection
            </p>
          </div>

          {/* ── Featured Hero Product ── */}
          <div className="mb-12">
            <div
              className="maysha-product group relative rounded-3xl overflow-hidden cursor-pointer maysha-card-glass"
              onClick={() => onProductClick(currentProduct)}
            >
              <div className="grid md:grid-cols-2 gap-0">
                {/* Image side */}
                <div className="relative aspect-square md:aspect-auto overflow-hidden">
                  <img
                    src={currentProduct.image}
                    alt={currentProduct.name}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    onError={(e) => { e.currentTarget.src = '/images/placeholder.jpg' }}
                  />
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg, transparent 60%, rgba(26,21,32,0.8) 100%)' }} />

                  {/* Tag badge */}
                  <div className="absolute top-6 left-6 px-4 py-1.5 rounded-full text-[9px] font-maysha-body uppercase tracking-[0.25em] font-bold backdrop-blur-md"
                    style={{ background: 'linear-gradient(135deg, rgba(184,169,212,0.3), rgba(212,169,184,0.2))', color: 'var(--maysha-platinum)', border: '1px solid rgba(184,169,212,0.2)' }}>
                    {currentProduct.tag}
                  </div>

                  {/* Wishlist */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      isInWishlist(currentProduct.id) ? removeFromWishlist(currentProduct.id) : addToWishlist(currentProduct);
                    }}
                    className="absolute top-6 right-6 w-11 h-11 rounded-full backdrop-blur-md flex items-center justify-center transition-all duration-300"
                    style={{
                      background: 'rgba(255,255,255,0.08)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      color: isInWishlist(currentProduct.id) ? 'var(--maysha-rose)' : 'white'
                    }}
                  >
                    <Heart className="w-5 h-5" fill={isInWishlist(currentProduct.id) ? 'currentColor' : 'none'} />
                  </button>
                </div>

                {/* Details side */}
                <div className="flex flex-col justify-center p-8 sm:p-12 relative">
                  <div className="font-maysha-body text-[9px] uppercase tracking-[0.4em] mb-3 font-medium" style={{ color: 'var(--maysha-accent)' }}>
                    Featured Piece
                  </div>
                  <h4 className="font-maysha-display text-3xl sm:text-4xl text-white/95 mb-4 leading-tight">
                    {currentProduct.name}
                  </h4>
                  <div className="flex items-baseline gap-3 mb-6">
                    <span className="font-maysha-display text-3xl font-semibold" style={{ color: 'var(--maysha-accent)' }}>
                      ₹{currentProduct.price.toLocaleString()}
                    </span>
                    <span className="font-maysha-body text-sm text-white/30 line-through">
                      ₹{currentProduct.originalPrice.toLocaleString()}
                    </span>
                    <span className="font-maysha-body text-[10px] uppercase tracking-widest font-bold px-2.5 py-1 rounded-full"
                      style={{ background: 'rgba(184,169,212,0.12)', color: 'var(--maysha-accent)' }}>
                      {discount(currentProduct.originalPrice, currentProduct.price)}% off
                    </span>
                  </div>

                  <p className="font-maysha-body text-sm text-white/40 leading-relaxed mb-8 font-light">
                    Exquisitely crafted in 925 sterling silver with rhodium finish.
                    Each piece comes with a certificate of authenticity and premium packaging.
                  </p>

                  <div className="flex gap-3">
                    <button
                      onClick={(e) => { e.stopPropagation(); addToCart(currentProduct); }}
                      className="flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl font-maysha-body text-[11px] uppercase tracking-[0.2em] font-semibold transition-all duration-500"
                      style={{
                        background: 'linear-gradient(135deg, var(--maysha-accent), var(--maysha-rose))',
                        color: '#1A1520',
                        boxShadow: '0 8px 30px rgba(184,169,212,0.2)'
                      }}
                      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 12px 40px rgba(184,169,212,0.3)'; }}
                      onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 8px 30px rgba(184,169,212,0.2)'; }}
                    >
                      <ShoppingBag className="w-4 h-4" /> Add to Bag
                    </button>
                  </div>

                  {/* Product selector dots */}
                  <div className="flex items-center gap-2 mt-8">
                    {mayshaProducts.map((_, i) => (
                      <button
                        key={i}
                        onClick={(e) => { e.stopPropagation(); setActiveProduct(i); }}
                        className="w-2 h-2 rounded-full transition-all duration-300"
                        style={{
                          background: i === activeProduct ? 'var(--maysha-accent)' : 'rgba(255,255,255,0.15)',
                          width: i === activeProduct ? '24px' : '8px'
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* ── Horizontal Scroll Slider OR Grid Layout + Show All Toggle ── */}
          <div className="flex items-center justify-between mb-6 mt-12">
            <div className="flex items-center gap-3">
              {!isExpanded && (
                <>
                  <button
                    onClick={() => {
                      const el = document.getElementById('maysha-slider');
                      if (el) el.scrollBy({ left: -320, behavior: 'smooth' });
                    }}
                    className="w-10 h-10 rounded-full backdrop-blur-md flex items-center justify-center transition-all duration-300 hover:scale-110"
                    style={{ background: 'rgba(184,169,212,0.12)', border: '1px solid rgba(184,169,212,0.15)', color: 'var(--maysha-accent)' }}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
                  </button>
                  <button
                    onClick={() => {
                      const el = document.getElementById('maysha-slider');
                      if (el) el.scrollBy({ left: 320, behavior: 'smooth' });
                    }}
                    className="w-10 h-10 rounded-full backdrop-blur-md flex items-center justify-center transition-all duration-300 hover:scale-110"
                    style={{ background: 'rgba(184,169,212,0.12)', border: '1px solid rgba(184,169,212,0.15)', color: 'var(--maysha-accent)' }}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
                  </button>
                </>
              )}
            </div>
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="group flex items-center gap-2 px-6 py-2.5 rounded-full font-maysha-body text-[10px] uppercase tracking-[0.25em] font-semibold transition-all duration-500"
              style={{ background: 'rgba(184,169,212,0.1)', border: '1px solid rgba(184,169,212,0.2)', color: 'var(--maysha-accent)' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'linear-gradient(135deg, var(--maysha-accent), var(--maysha-rose))'; e.currentTarget.style.color = '#1A1520'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(184,169,212,0.1)'; e.currentTarget.style.color = 'var(--maysha-accent)'; }}
            >
              {isExpanded ? 'Show Less' : 'Show All'} 
              {isExpanded ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:rotate-90 transition-transform duration-300"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              ) : (
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              )}
            </button>
          </div>

          {isExpanded ? (
            /* ── Expanded Grid of all products ── */
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 animate-in fade-in duration-500">
              {mayshaProducts.filter((_, i) => i !== activeProduct).map((product) => {
                const inWishlist = isInWishlist(product.id);
                return (
                  <div
                    key={product.id}
                    className="maysha-product group cursor-pointer maysha-card-glass rounded-2xl overflow-hidden"
                    onClick={() => onProductClick(product)}
                  >
                    <div className="relative aspect-[3/4] overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        onError={(e) => { e.currentTarget.src = '/images/placeholder.jpg' }}
                      />
                      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 30%, rgba(26,21,32,0.95) 100%)' }} />

                      {/* Tag */}
                      <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[7px] font-maysha-body uppercase tracking-[0.2em] font-bold backdrop-blur-md"
                        style={{ background: 'rgba(184,169,212,0.2)', color: 'var(--maysha-platinum)', border: '1px solid rgba(184,169,212,0.15)' }}>
                        {product.tag}
                      </div>

                      {/* Wishlist */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          inWishlist ? removeFromWishlist(product.id) : addToWishlist(product);
                        }}
                        className={`absolute top-3 right-3 w-8 h-8 rounded-full backdrop-blur-md flex items-center justify-center transition-all duration-300
                          ${inWishlist ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0'}`}
                        style={{
                          background: 'rgba(255,255,255,0.08)',
                          border: '1px solid rgba(255,255,255,0.1)',
                          color: inWishlist ? 'var(--maysha-rose)' : 'white'
                        }}
                      >
                        <Heart className="w-3.5 h-3.5" fill={inWishlist ? 'currentColor' : 'none'} />
                      </button>

                      {/* Quick add button */}
                      <button
                        onClick={(e) => { e.stopPropagation(); addToCart(product); }}
                        className="absolute bottom-4 left-4 right-4 py-3 rounded-xl font-maysha-body text-[9px] uppercase tracking-[0.2em] font-semibold flex items-center justify-center gap-2 opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 backdrop-blur-md"
                        style={{
                          background: 'linear-gradient(135deg, rgba(184,169,212,0.9), rgba(212,169,184,0.9))',
                          color: '#1A1520'
                        }}
                      >
                        <ShoppingBag className="w-3 h-3" /> Add to Bag
                      </button>
                    </div>

                    {/* Card info */}
                    <div className="p-4 text-center">
                      <h4 className="font-maysha-display text-sm sm:text-base text-white/90 group-hover:text-white transition-colors mb-2 truncate">
                        {product.name}
                      </h4>
                      <div className="flex items-center justify-center gap-2">
                        <span className="font-maysha-body text-sm font-medium" style={{ color: 'var(--maysha-accent)' }}>
                          ₹{product.price.toLocaleString()}
                        </span>
                        <span className="font-maysha-body text-[10px] text-white/25 line-through">
                          ₹{product.originalPrice.toLocaleString()}
                        </span>
                      </div>
                      <div className="mt-2 flex items-center justify-center gap-1.5">
                        <span className="w-1 h-1 rounded-full" style={{ background: 'var(--maysha-accent)', opacity: 0.5 }}></span>
                        <span className="font-maysha-body text-[8px] uppercase tracking-[0.2em] text-white/30 font-medium">
                          925 Sterling Silver
                        </span>
                        <span className="w-1 h-1 rounded-full" style={{ background: 'var(--maysha-accent)', opacity: 0.5 }}></span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            /* ── Horizontal Scroll Slider ── */
            <div
              id="maysha-slider"
              className="flex gap-4 sm:gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {mayshaProducts.filter((_, i) => i !== activeProduct).map((product) => {
                const inWishlist = isInWishlist(product.id);
                return (
                  <div
                    key={product.id}
                    className="maysha-product group cursor-pointer maysha-card-glass rounded-2xl overflow-hidden flex-shrink-0 snap-start"
                    style={{ width: '280px' }}
                    onClick={() => onProductClick(product)}
                  >
                    <div className="relative aspect-[3/4] overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        onError={(e) => { e.currentTarget.src = '/images/placeholder.jpg' }}
                      />
                      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 30%, rgba(26,21,32,0.95) 100%)' }} />

                      {/* Tag */}
                      <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[7px] font-maysha-body uppercase tracking-[0.2em] font-bold backdrop-blur-md"
                        style={{ background: 'rgba(184,169,212,0.2)', color: 'var(--maysha-platinum)', border: '1px solid rgba(184,169,212,0.15)' }}>
                        {product.tag}
                      </div>

                      {/* Wishlist */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          inWishlist ? removeFromWishlist(product.id) : addToWishlist(product);
                        }}
                        className={`absolute top-3 right-3 w-8 h-8 rounded-full backdrop-blur-md flex items-center justify-center transition-all duration-300
                          ${inWishlist ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0'}`}
                        style={{
                          background: 'rgba(255,255,255,0.08)',
                          border: '1px solid rgba(255,255,255,0.1)',
                          color: inWishlist ? 'var(--maysha-rose)' : 'white'
                        }}
                      >
                        <Heart className="w-3.5 h-3.5" fill={inWishlist ? 'currentColor' : 'none'} />
                      </button>

                      {/* Quick add button */}
                      <button
                        onClick={(e) => { e.stopPropagation(); addToCart(product); }}
                        className="absolute bottom-4 left-4 right-4 py-3 rounded-xl font-maysha-body text-[9px] uppercase tracking-[0.2em] font-semibold flex items-center justify-center gap-2 opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 backdrop-blur-md"
                        style={{
                          background: 'linear-gradient(135deg, rgba(184,169,212,0.9), rgba(212,169,184,0.9))',
                          color: '#1A1520'
                        }}
                      >
                        <ShoppingBag className="w-3.5 h-3.5" /> Add to Bag
                      </button>
                    </div>

                    {/* Card info */}
                    <div className="p-4 text-center">
                      <h4 className="font-maysha-display text-sm sm:text-base text-white/90 group-hover:text-white transition-colors mb-2 truncate">
                        {product.name}
                      </h4>
                      <div className="flex items-center justify-center gap-2">
                        <span className="font-maysha-body text-sm font-medium" style={{ color: 'var(--maysha-accent)' }}>
                          ₹{product.price.toLocaleString()}
                        </span>
                        <span className="font-maysha-body text-[10px] text-white/25 line-through">
                          ₹{product.originalPrice.toLocaleString()}
                        </span>
                      </div>
                      <div className="mt-2 flex items-center justify-center gap-1.5">
                        <span className="w-1 h-1 rounded-full" style={{ background: 'var(--maysha-accent)', opacity: 0.5 }}></span>
                        <span className="font-maysha-body text-[8px] uppercase tracking-[0.2em] text-white/30 font-medium">
                          925 Sterling Silver
                        </span>
                        <span className="w-1 h-1 rounded-full" style={{ background: 'var(--maysha-accent)', opacity: 0.5 }}></span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* ══════════ PART 4: BRAND CTA ══════════ */}
        <div className="relative z-10 py-24 text-center px-4">
          <div className="max-w-3xl mx-auto">
            <div className="font-maysha-display text-3xl sm:text-4xl md:text-5xl text-white/90 mb-6 leading-tight">
              Step into the World of
              <span className="block mt-2 maysha-shimmer-text text-5xl sm:text-6xl md:text-7xl font-bold">Maysha</span>
            </div>
            <p className="font-maysha-body text-sm text-white/40 mb-10 max-w-lg mx-auto font-light leading-relaxed">
              Explore our complete collection of hallmarked 925 sterling silver jewellery.
              From everyday elegance to bridal grandeur.
            </p>
            <button
              onClick={() => {
                setIsExpanded(true);
                productsRef.current?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group inline-flex items-center gap-4 px-10 py-5 rounded-full font-maysha-body text-[11px] uppercase tracking-[0.3em] font-semibold transition-all duration-500 maysha-gradient-border"
              style={{
                background: 'rgba(184,169,212,0.08)',
                color: 'var(--maysha-accent)',
                boxShadow: '0 0 40px rgba(184,169,212,0.08)'
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'linear-gradient(135deg, var(--maysha-accent), var(--maysha-rose))'; e.currentTarget.style.color = '#1A1520'; e.currentTarget.style.transform = 'translateY(-3px)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(184,169,212,0.08)'; e.currentTarget.style.color = 'var(--maysha-accent)'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              Explore Full Collection <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
            </button>
          </div>
        </div>

        {/* Bottom brand mark */}
        <div className="mt-20 flex items-center justify-center gap-4 opacity-20">
          <div className="h-[1px] w-20 bg-gradient-to-r from-transparent to-white/30"></div>
          <span className="font-maysha-display text-xs tracking-[0.5em] text-white/50 uppercase">Maysha by Soni Brothers</span>
          <div className="h-[1px] w-20 bg-gradient-to-l from-transparent to-white/30"></div>
        </div>
      </div>
    </section>
  );
}
