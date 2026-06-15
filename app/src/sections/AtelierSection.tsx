import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Diamond, X } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface AtelierSectionProps {
  onProcessClick?: () => void;
}

export default function AtelierSection({ onProcessClick }: AtelierSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [showToast, setShowToast] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);

  useEffect(() => {
    const fetchVideo = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/settings/craftsmanshipVideo');
        if (res.ok) {
          const data = await res.json();
          setVideoUrl(data.value);
        }
      } catch (err) {
        console.error('Failed to fetch craftsmanship video:', err);
      }
    };
    fetchVideo();
  }, []);

  const handleProcessClick = () => {
    if (videoUrl && onProcessClick) {
      onProcessClick();
    } else {
      setShowToast(true);
      setTimeout(() => setShowToast(false), 4000);
    }
  };

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content) return;

    gsap.fromTo(content.querySelectorAll('.animate-item'),
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        }
      }
    );

  }, []);

  return (
    <section 
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-gradient-to-br from-cream via-[#FDFBF9] to-[#F4F0E6] overflow-hidden"
    >
      {/* Huge Background Typography for Depth */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none z-0">
        <h2 className="text-[20vw] lg:text-[18vw] font-serif font-black text-gold/[0.03] tracking-tighter uppercase leading-none select-none">
          L'Atelier
        </h2>
      </div>

      <div className="container-premium relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Content - 5 columns */}
          <div ref={contentRef} className="col-span-1 lg:col-span-5 order-2 lg:order-1">
            <div className="animate-item flex items-center gap-4 mb-6 lg:mb-8">
               <div className="h-[1px] w-12 bg-gold/50"></div>
               <span className="text-[10px] lg:text-xs uppercase tracking-[0.3em] text-gold font-bold">The Craftsmanship</span>
            </div>
            
            <h2 className="animate-item text-5xl lg:text-7xl font-serif text-charcoal mb-6 leading-[1.1]">
              Hand-<span className="text-gold italic font-light">finished</span>
            </h2>
            
            <p className="animate-item text-charcoal/80 font-serif text-xl lg:text-2xl italic mb-6">
              "Where tradition meets flawless precision."
            </p>

            <p className="animate-item text-warm-gray text-base lg:text-lg mb-6 leading-relaxed font-light">
              Small batches. Clean lines. Lasting make. Our master artisans bring decades 
              of experience to every piece they create.
            </p>

            <p className="animate-item text-warm-gray text-base lg:text-lg leading-relaxed font-light mb-10 lg:mb-12">
              From the first sketch to the final polish, each step is executed with 
              precision and passion that defines true luxury.
            </p>

            <div className="animate-item">
              <button 
                onClick={handleProcessClick}
                className="group relative px-8 py-4 bg-transparent border border-gold text-charcoal overflow-hidden rounded-full text-[10px] lg:text-xs font-black tracking-[0.2em] transition-all hover:border-transparent hover:shadow-xl hover:shadow-gold/20"
              >
                <span className="relative z-10 flex items-center gap-3 transition-colors duration-500 group-hover:text-white">
                  DISCOVER OUR PROCESS
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gold translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-out z-0"></div>
              </button>
            </div>
          </div>

          {/* Image - 7 columns */}
          <div className="col-span-1 lg:col-span-7 order-1 lg:order-2">
            {/* Elegant Double Frame for Light Theme */}
            <div className="relative p-3 lg:p-5 border border-gold/10 rounded-[2rem] lg:rounded-[3rem] bg-white/40 shadow-premium backdrop-blur-sm">
              <div className="relative aspect-[4/3] lg:aspect-[16/11] rounded-[1.5rem] lg:rounded-[2.5rem] overflow-hidden group shadow-inner">
                
                {/* Light vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent z-10 pointer-events-none"></div>
                
                <img 
                  src="/images/atelier_workshop.jpg"
                  alt="Jewellery Workshop"
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-[20s] group-hover:scale-110 ease-linear"
                  onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1618337775537-88e8ab3c914b?q=80&w=2000&auto=format&fit=crop' }}
                />

                {/* Floating feature badge for Light Theme - Bottom Left */}
                <div className="absolute bottom-6 left-6 lg:bottom-10 lg:left-10 z-20 flex items-center gap-4 bg-white/90 backdrop-blur-md border border-gold/20 p-4 lg:p-5 rounded-2xl transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700 delay-100 shadow-[0_15px_35px_-5px_rgba(0,0,0,0.15)]">
                   <div className="w-12 h-12 rounded-full border border-gold/30 bg-gold/5 flex items-center justify-center flex-shrink-0">
                      <Diamond className="w-5 h-5 text-gold animate-[pulse_3s_ease-in-out_infinite]" />
                   </div>
                   <div>
                      <div className="text-charcoal text-xs lg:text-sm font-bold tracking-widest uppercase mb-1">Master Artisans</div>
                      <div className="text-gold text-[10px] lg:text-xs tracking-widest uppercase font-semibold block">100% Handcrafted</div>
                   </div>
                </div>
                
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Luxury "Process in Progress" Notification */}
      <div 
        className={`fixed bottom-10 left-1/2 -translate-x-1/2 z-[100] transition-all duration-700 ${
          showToast ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-20 opacity-0 scale-95 pointer-events-none'
        }`}
      >
        <div className="bg-charcoal/95 backdrop-blur-xl border border-gold/30 p-5 pr-12 rounded-2xl shadow-2xl flex items-center gap-5 min-w-[320px]">
          <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center border border-gold/20 flex-shrink-0">
             <Diamond className="w-6 h-6 text-gold animate-pulse" />
          </div>
          <div>
            <h4 className="text-white font-serif text-lg leading-none mb-2 tracking-wide italic">Documentation in Progress</h4>
            <p className="text-white/60 text-[10px] lg:text-[11px] font-bold uppercase tracking-widest whitespace-nowrap">
              Curating our master artisans' journey
            </p>
          </div>
          <button 
            onClick={() => setShowToast(false)}
            className="absolute top-4 right-4 text-white/30 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
          
          {/* Animated Gold Progress Bar */}
          <div className="absolute bottom-0 left-0 h-[2px] bg-gold w-0 transition-all duration-[4000ms] linear" style={{ width: showToast ? '100%' : '0%' }}></div>
        </div>
      </div>
    </section>
  );
}
