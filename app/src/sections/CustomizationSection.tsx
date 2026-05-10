import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Sparkles, Diamond, PenTool as Tool, Palette } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface CustomizationSectionProps {
  onCustomizationClick?: (category?: string) => void;
}

export default function CustomizationSection({ onCustomizationClick }: CustomizationSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const items = section.querySelectorAll('.animate-item');
    gsap.fromTo(items,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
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

    // Floating animation for the image cards
    const cards = section.querySelectorAll('.floating-card');
    cards.forEach((card, i) => {
      gsap.to(card, {
        y: i % 2 === 0 ? -15 : 15,
        duration: 2 + i,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    });

  }, []);

  return (
    <section 
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-[#F9F6F0] overflow-hidden"
    >
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-[0.03]">
        <div className="absolute top-20 left-20 w-64 h-64 border border-gold rounded-full" />
        <div className="absolute bottom-20 right-20 w-96 h-96 border border-gold rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-[15vw] font-serif font-black text-gold uppercase tracking-tighter opacity-10">
          Personalize
        </div>
      </div>

      <div className="container-premium relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left Side: Interactive Visuals */}
          <div ref={cardsRef} className="order-2 lg:order-1 grid grid-cols-2 gap-4 lg:gap-6">
            <div className="animate-item floating-card space-y-4 lg:space-y-6">
              <div 
                onClick={() => onCustomizationClick?.('gold')}
                className="aspect-[4/5] rounded-3xl overflow-hidden shadow-premium group relative cursor-pointer"
              >
                <img 
                  src="/images/gold_necklace_1.jpg" 
                  alt="Gold Customization" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=1000&auto=format&fit=crop' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent" />
                <div className="absolute bottom-4 left-4 lg:bottom-6 lg:left-6">
                  <span className="text-white font-serif text-lg lg:text-xl block">Customize Gold</span>
                  <span className="text-gold/80 text-[10px] uppercase tracking-widest font-bold">22K & 18K Hallmarked</span>
                </div>
              </div>
              <div 
                onClick={() => onCustomizationClick?.('silver')}
                className="aspect-square rounded-3xl overflow-hidden shadow-premium group relative cursor-pointer"
              >
                <img 
                  src="/images/silver_necklace_1.jpg" 
                  alt="Silver Customization" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1598560912022-777e3870603a?q=80&w=1000&auto=format&fit=crop' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent" />
                <div className="absolute bottom-4 left-4 lg:bottom-6 lg:left-6">
                   <span className="text-white font-serif text-lg lg:text-xl block">Customize Silver</span>
                   <span className="text-gold/80 text-[10px] uppercase tracking-widest font-bold">925 Sterling Silver</span>
                </div>
              </div>
            </div>
            <div className="animate-item floating-card pt-8 lg:pt-12 space-y-4 lg:space-y-6">
              <div 
                onClick={() => onCustomizationClick?.('1gram')}
                className="aspect-square rounded-3xl overflow-hidden shadow-premium group relative cursor-pointer"
              >
                <img 
                  src="/images/onegram_heavy_bridal_choker_01.jpg" 
                  alt="1 Gram Gold Customization" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1000&auto=format&fit=crop' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent" />
                <div className="absolute bottom-4 left-4 lg:bottom-6 lg:left-6">
                   <span className="text-white font-serif text-lg lg:text-xl block">Customize 1 Gram</span>
                   <span className="text-gold/80 text-[10px] uppercase tracking-widest font-bold">Premium Traditional</span>
                </div>
              </div>
              <div 
                onClick={() => onCustomizationClick?.('gemstones')}
                className="aspect-[4/5] rounded-3xl overflow-hidden shadow-premium group relative cursor-pointer"
              >
                <img 
                  src="/images/gemstone_ruby_01.jpg" 
                  alt="Gemstone Customization" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?q=80&w=1000&auto=format&fit=crop' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent" />
                <div className="absolute bottom-4 left-4 lg:bottom-6 lg:left-6">
                   <span className="text-white font-serif text-lg lg:text-xl block">Customize Gems</span>
                   <span className="text-gold/80 text-[10px] uppercase tracking-widest font-bold">Natural Certified</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Content */}
          <div ref={contentRef} className="order-1 lg:order-2">
            <div className="animate-item flex items-center gap-4 mb-8">
               <Sparkles className="w-6 h-6 text-gold animate-pulse" />
               <span className="text-[10px] lg:text-xs uppercase tracking-[0.4em] text-gold font-black">Experience the Extraordinary</span>
            </div>
            
            <h2 className="animate-item text-5xl lg:text-7xl font-serif text-charcoal mb-8 leading-[1.1]">
              Customize Your <br />
              <span className="text-gold italic font-light">Jewellery</span>
            </h2>
            
            <p className="animate-item text-charcoal/80 font-serif text-xl lg:text-2xl italic mb-8 leading-relaxed">
              "Every piece of jewellery tells a story. Let us help you write yours."
            </p>

            <div className="animate-item space-y-8 mb-12">
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-2xl bg-white border border-gold/20 flex items-center justify-center flex-shrink-0 shadow-sm">
                  <Palette className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <h4 className="text-charcoal font-bold text-sm tracking-wide mb-1 uppercase">Bespoke Design</h4>
                  <p className="text-warm-gray text-sm leading-relaxed">Choose from 22K Gold, 18K Gold, or Platinum and pair with ethically sourced gemstones.</p>
                </div>
              </div>
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-2xl bg-white border border-gold/20 flex items-center justify-center flex-shrink-0 shadow-sm">
                  <Diamond className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <h4 className="text-charcoal font-bold text-sm tracking-wide mb-1 uppercase">Master Craftsmanship</h4>
                  <p className="text-warm-gray text-sm leading-relaxed">Our artisans spend over 100 hours on every custom order to ensure perfection.</p>
                </div>
              </div>
            </div>

            <div className="animate-item flex flex-col sm:flex-row gap-6 items-center">
              <button 
                onClick={() => onCustomizationClick?.('gold')}
                className="w-full sm:w-auto px-12 py-5 bg-charcoal text-white rounded-full text-xs font-black tracking-[0.2em] transition-all hover:bg-gold hover:shadow-2xl hover:shadow-gold/30 flex items-center justify-center gap-4 group"
              >
                START CUSTOMIZING
                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
