import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles, ChevronRight, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const pricePoints = [
  {
    label: 'Under ₹2,999',
    subtext: 'DAILY ELEGANCE',
    priceRange: [0, 2999] as [number, number],
    bg: 'from-[#064e3b] to-[#1a1a1a]',
    icon: <Sparkles className="w-16 h-16 absolute -right-4 -bottom-4 text-white/5 rotate-12" />
  },
  {
    label: 'Under ₹4,999',
    subtext: 'HERITAGE PIECES',
    priceRange: [0, 4999] as [number, number],
    bg: 'from-[#C4A484] to-[#B8860B]',
    icon: <Sparkles className="w-16 h-16 absolute -right-4 -bottom-4 text-white/10 rotate-12" />
  },
  {
    label: 'Above ₹9,999',
    subtext: 'COUTURE SELECTION',
    priceRange: [9999, 10000000] as [number, number],
    bg: 'from-[#2e1065] to-[#1a1a1a]',
    icon: <Sparkles className="w-16 h-16 absolute -right-4 -bottom-4 text-white/5 rotate-12" />
  }
];

interface StatementSectionProps {
  onShopClick?: (category?: string, subcategory?: string, priceRange?: [number, number], gender?: string) => void;
}

export default function StatementSection({ onShopClick }: StatementSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !cardsRef.current) return;

    gsap.fromTo(cardsRef.current.querySelectorAll('.animate-card'),
      { opacity: 0, y: 30, scale: 0.95 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        }
      }
    );
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-24 bg-[#faf9f6] overflow-hidden"
    >
      <div className="container-premium relative z-10">
        {/* Header Section */}
        <div className="text-center mb-16 space-y-4">
          <div className="flex items-center justify-center gap-3">
            <span className="w-10 h-[1px] bg-gold/50"></span>
            <span className="text-[11px] tracking-[0.5em] uppercase text-charcoal/40 font-black">CURATED COLLECTIONS</span>
            <span className="w-10 h-[1px] bg-gold/50"></span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-charcoal tracking-tight">Find a Gift for <span className="text-gold italic">Every Soul</span></h2>
        </div>

        {/* 1. Price Point Grid (Premium Minimalist) */}
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {pricePoints.map((price, idx) => (
            <button
              key={idx}
              onClick={() => onShopClick?.(undefined, undefined, price.priceRange)}
              className="animate-card group relative h-[220px] rounded-[1.5rem] overflow-hidden shadow-xl transition-all duration-500 hover:-translate-y-3"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${price.bg} group-hover:scale-110 transition-transform duration-1000 opacity-95`}></div>
              {price.icon}
              <div className="absolute inset-0 border border-white/10 rounded-[1.5rem] m-3"></div>

              <div className="relative h-full flex flex-col items-center justify-center p-8 text-center text-white">
                <span className="text-white/40 text-[10px] tracking-[0.4em] uppercase mb-4 font-black">{price.subtext}</span>
                <span className="text-white text-3xl lg:text-4xl font-serif tracking-[0.05em] mb-6">{price.label}</span>
                <div className="flex items-center gap-2 text-gold text-[11px] font-black uppercase tracking-[0.2em] bg-white/10 px-6 py-2.5 rounded-full border border-gold/30 backdrop-blur-sm group-hover:bg-gold group-hover:text-charcoal transition-all">
                  Shop All <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* 2. Recipient Grid (Frosted Glass Boutique Edition) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* For Her */}
          <div 
            onClick={() => onShopClick?.(undefined, undefined, undefined, 'Women')}
            className="animate-card group relative h-[500px] lg:h-[550px] rounded-[2.5rem] overflow-hidden shadow-2xl bg-white border border-charcoal/5 cursor-pointer"
          >
            <div className="absolute inset-0">
              <img
                src="/images/sb_for_her_luxury_gold.jpg"
                alt="Gold Collection"
                className="w-full h-full object-cover object-top transition-all duration-1000 group-hover:scale-105"
              />
            </div>

            {/* Soft Frosted Glass Box for High Contrast */}
            <div className="absolute inset-x-6 bottom-6 md:inset-x-8 md:bottom-8 bg-white/70 backdrop-blur-[20px] p-10 rounded-[2rem] border border-white/50 shadow-xl">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-[1px] bg-gold rounded-full"></div>
                <span className="text-gold text-[11px] font-black tracking-[0.5em] uppercase">FOR HER</span>
              </div>
              <h3 className="text-4xl lg:text-5xl font-serif mb-8 leading-tight tracking-wide text-charcoal">
                Illuminate <br />
                <span className="text-gold italic">Her Radiance</span>
              </h3>
              <button className="w-full flex items-center justify-center gap-4 bg-charcoal text-white px-10 py-5 rounded-full text-[11px] font-black uppercase tracking-[0.2em] hover:bg-gold transition-all shadow-lg group/btn">
                Embrace Her Grace <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-2 transition-transform" />
              </button>
            </div>
          </div>

          {/* For Him */}
          <div 
            onClick={() => onShopClick?.(undefined, undefined, undefined, 'Men')}
            className="animate-card group relative h-[500px] lg:h-[550px] rounded-[2.5rem] overflow-hidden shadow-2xl bg-white border border-charcoal/5 cursor-pointer"
          >
            <div className="absolute inset-0">
              <img
                src="/images/sb_for_him_premium_silver.jpg"
                alt="Silver Collection"
                className="w-full h-full object-cover object-top transition-all duration-1000 group-hover:scale-105"
              />
            </div>

            {/* Soft Frosted Glass Box for High Contrast */}
            <div className="absolute inset-x-6 bottom-6 md:inset-x-8 md:bottom-8 bg-white/70 backdrop-blur-[20px] p-10 rounded-[2rem] border border-white/50 shadow-xl">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-[1px] bg-charcoal/20 rounded-full"></div>
                <span className="text-charcoal/40 text-[11px] font-black tracking-[0.5em] uppercase">FOR HIM</span>
              </div>
              <h3 className="text-4xl lg:text-5xl font-serif mb-8 leading-tight tracking-wide text-charcoal">
                Define <br />
                <span className="italic font-medium text-charcoal/60">His Legacy</span>
              </h3>
              <button className="w-full flex items-center justify-center gap-4 bg-charcoal text-white px-10 py-5 rounded-full text-[11px] font-black uppercase tracking-[0.2em] hover:bg-charcoal/80 transition-all shadow-lg group/btn">
                Discover His Style <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-2 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
