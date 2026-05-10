import { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react';

interface HeroSectionProps {
  onShopClick: (category?: string, subcategory?: string) => void;
}

export default function HeroSection({ onShopClick }: HeroSectionProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "THE GOLDEN LEGACY",
      subtitle: "An ode to timeless brilliance. Discover the unmatched radiance of artisanal 22K gold craftsmanship.",
      buttonText: "EXPLORE GOLD",
      image: "/images/sb_bridal_signature_wide.png",
      category: "1Gram",
      subcategory: undefined,
    },
    {
      title: "STERLING ESSENTIALS",
      subtitle: "Purity in every curve. Minimalist fine jewellery crafted in 925 sterling silver for your everyday elegance.",
      buttonText: "SHOP SILVER",
      image: "/images/gifting_silver_1.jpg",
      category: "Silver",
      subcategory: undefined,
    },
    {
      title: "ROYAL 1 GRAM HERITAGE",
      subtitle: "The grandeur of gold, the smartness of an heirloom. Experience luxury in every gram of our bridal collection.",
      buttonText: "THE BRIDAL EDIT",
      image: "/images/sb_luxury_gifting_wide.png",
      category: "1Gram",
      subcategory: "Heavy Bridal Chokers",
    },
    {
      title: "AURA OF THE EARTH",
      subtitle: "Vibrate with nature's colors. Hand-curated natural gemstones designed to reflect your unique persona.",
      buttonText: "CURATED GEMS",
      image: "/images/sb_premium_gemstones_wide.png",
      category: "GemStone",
      subcategory: undefined,
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 6000);
    return () => clearInterval(timer);
  }, [currentSlide]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative w-full overflow-hidden bg-charcoal pt-[110px] lg:pt-[120px]">
      {/* Container perfectly mapped for high-end photography */}
      <div className="relative w-full aspect-[4/5] sm:aspect-[1.6/1] md:aspect-[2/1] lg:aspect-[2.4/1] bg-[#0a0a0a]">

        {slides.map((slide, index) => {
          const isActive = currentSlide === index;
          return (
            <div
              key={index}
              className={`absolute inset-0 transition-all duration-[1200ms] ease-in-out ${isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 scale-105 pointer-events-none'
                }`}
            >
              {/* Background Image - Using object-contain on mobile/tablet to see 'Puri' image */}
              <div 
                onClick={() => onShopClick(slide.category, slide.subcategory)}
                className="absolute inset-0 bg-[#0a0a0a] overflow-hidden flex items-center justify-center cursor-pointer"
              >
                <img
                  src={slide.image}
                  alt={slide.title}
                  className={`w-full h-full transition-all duration-[1500ms] ${isActive ? 'scale-100' : 'scale-110'} ${index === 3 ? 'object-cover' : 'object-contain md:object-cover'
                    } object-center`}
                  onError={(e) => {
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1599643478524-fb66f7f6f19e?w=2000&q=80';
                  }}
                />
              </div>

              {/* Aesthetic Luxury Gradient Overlay (subtle, mostly on bottom/left for text readability) */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>

              {/* Text Layout */}
              <div className="absolute inset-0 flex items-center px-6 md:px-16 xl:px-32 z-20">
                <div className={`max-w-2xl transform transition-all duration-[1500ms] ease-out delay-300 ${isActive ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                  }`}>
                  <div className="w-12 h-[1px] bg-gold mb-6 md:mb-8"></div>

                  <span className="block text-[10px] md:text-xs tracking-[0.4em] font-bold uppercase mb-3 text-gold/90">
                    Soni Brothers Exclusive
                  </span>

                  <h2 className="font-serif text-4xl md:text-6xl xl:text-7xl text-white font-light tracking-wide leading-[1.1] mb-6 drop-shadow-xl">
                    {slide.title}
                  </h2>

                  <p className="text-white/80 text-sm md:text-lg font-light tracking-wide mb-10 max-w-xl leading-relaxed">
                    {slide.subtitle}
                  </p>

                  <button
                    onClick={() => onShopClick(slide.category, slide.subcategory)}
                    className="group flex items-center gap-4 px-8 py-3 bg-white/5 backdrop-blur-sm border border-white/20 text-white uppercase text-xs md:text-sm tracking-[0.2em] font-medium hover:bg-white hover:text-charcoal transition-all duration-500 rounded-none overflow-hidden"
                  >
                    <span>{slide.buttonText}</span>
                    <span className="w-8 h-[1px] bg-white group-hover:bg-charcoal transition-all duration-500 group-hover:w-12 relative flex items-center justify-end">
                      <ChevronRight className="w-3 h-3 absolute -right-1" />
                    </span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}

        {/* Navigation Arrows (Bottom-Right) */}
        <div className="absolute right-6 md:right-16 bottom-8 md:bottom-12 z-40 flex gap-3">
          <button
            onClick={prevSlide}
            className="p-3 md:p-4 rounded-full border border-white/10 bg-black/30 backdrop-blur-md text-white hover:bg-gold hover:border-gold transition-all duration-500 group"
          >
            <ArrowLeft className="w-4 h-4 md:w-5 md:h-5 group-hover:-translate-x-1 transition-transform" />
          </button>
          <button
            onClick={nextSlide}
            className="p-3 md:p-4 rounded-full border border-white/10 bg-black/30 backdrop-blur-md text-white hover:bg-gold hover:border-gold transition-all duration-500 group"
          >
            <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Slide Counter / Progress (Center-Bottom) */}
        <div className="absolute left-1/2 -translate-x-1/2 bottom-8 md:bottom-12 z-40 flex items-center gap-4 text-white font-serif tracking-widest text-[10px] md:text-xs bg-black/30 backdrop-blur-md px-6 py-3 rounded-full border border-white/10">
          <span className="text-gold">0{currentSlide + 1}</span>
          <div className="w-12 md:w-24 h-[1px] bg-white/20 relative">
            <div
              className="absolute left-0 top-0 h-full bg-gold transition-all duration-700 ease-out"
              style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
            />
          </div>
          <span className="text-white/60">0{slides.length}</span>
        </div>

      </div>
    </section>
  );
}
