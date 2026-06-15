import { useEffect, useState, useRef } from 'react';
import { Diamond, Sparkles, X, Bell } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface NewArrivalsProps {
  onProductClick?: (product: any) => void;
  onShopClick?: (category?: string, subcategory?: string) => void;
}

export default function NewArrivals({ onProductClick, onShopClick }: NewArrivalsProps) {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showComingSoon, setShowComingSoon] = useState(false);
  const [selectedComingSoon, setSelectedComingSoon] = useState('');
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchNewArrivals = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/new-arrivals');
        const data = await res.json();
        if (res.ok && data.products?.length > 0) {
          let mapped = data.products.map((p: any) => ({
            ...p,
            id: p._id,
            image: p.images?.[0] || '/images/placeholder.jpg'
          }));
          
          // Pad with fallbacks if we have less than 2 products, to prevent duplicating the first one
          if (mapped.length === 1) {
            mapped.push({ id: 'fallback-2', name: 'Station Mangalsutra', category: 'Gold', subcategory: 'Mangalsutras', image: '/images/new_arrival_right.jpg', isNewArrival: true, price: 45000 });
          }

          setProducts(mapped);
        } else {
          // Fallback to exactly what's in the reference if empty/fail
          setProducts([
            { id: '1', name: 'Silver Idols', category: 'Silver', subcategory: 'Articles', image: '/images/new_arrival_left.jpg', isNewArrival: true, price: 15000 },
            { id: '2', name: 'Station Mangalsutra', category: 'Gold', subcategory: 'Mangalsutras', image: '/images/new_arrival_right.jpg', isNewArrival: true, price: 45000 }
          ]);
        }
      } catch (err) {
        console.error('Error fetching new arrivals:', err);
        setProducts([
          { id: '1', name: 'Silver Idols', category: 'Silver', subcategory: 'Articles', image: '/images/new_arrival_left.jpg', isNewArrival: true, price: 15000 },
          { id: '2', name: 'Station Mangalsutra', category: 'Gold', subcategory: 'Mangalsutras', image: '/images/new_arrival_right.jpg', isNewArrival: true, price: 45000 }
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchNewArrivals();
  }, []);

  useEffect(() => {
    if (loading) return;

    const section = sectionRef.current;
    if (!section) return;

    gsap.fromTo(titleRef.current, 
      { opacity: 0, y: 30 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 1, 
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 85%',
        }
      }
    );

    if (cardsRef.current) {
        gsap.fromTo(cardsRef.current.querySelectorAll('.arrival-card'), 
          { opacity: 0, y: 40, scale: 0.98 },
          { 
            opacity: 1, 
            y: 0, 
            scale: 1, 
            duration: 0.8, 
            stagger: 0.15,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 80%',
            }
          }
        );
    }
  }, [loading]);

  if (loading) {
    return (
      <section className="py-20 bg-ivory/50">
        <div className="container-premium">
           <div className="h-10 w-64 bg-gold/10 animate-pulse rounded-full mb-8" />
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
             <div className="aspect-[16/9] bg-gold/5 animate-pulse rounded-[1rem]" />
             <div className="aspect-[16/9] bg-gold/5 animate-pulse rounded-[1rem]" />
           </div>
        </div>
      </section>
    );
  }

  return (
    <section 
      ref={sectionRef} 
      id="new-arrivals-section"
      className="relative w-full overflow-hidden bg-white pb-20 pt-16 lg:pt-24 lg:pb-32"
    >
      {/* Top Taupe Banner Background */}
      <div className="absolute top-0 left-0 w-full h-[60%] lg:h-[70%] bg-gradient-to-r from-[#9A8E83] to-[#A89D92] z-0 overflow-hidden">
        {/* The generated image goes here! */}
        <div 
          className="absolute inset-0 w-full h-full bg-cover bg-center opacity-90"
          style={{ backgroundImage: "url('/images/new_arrival_bg.jpg')" }}
        />
        {/* Subtle texture/gradient overlay to blend the text nicely */}
        <div className="absolute inset-0 bg-black/10 mix-blend-overlay"></div>
      </div>

      <div className="container-premium relative z-10">
        {/* Exact Header Layout from Reference Image 3 */}
        <div 
          ref={titleRef} 
          className="mb-12 cursor-pointer group"
          onClick={() => onShopClick?.()}
        >
          <div className="flex flex-row items-center gap-4 mb-3">
            <h2 className="text-4xl lg:text-5xl font-serif text-white tracking-wide m-0 drop-shadow-sm group-hover:text-gold-light transition-colors">
               New Arrivals
            </h2>
            <div className="flex items-center gap-2 px-3 lg:px-4 py-1.5 lg:py-2 bg-white/25 backdrop-blur-md rounded-full shadow-sm mt-1 group-hover:bg-white/40 transition-colors">
               <Diamond className="w-3.5 h-3.5 text-white" />
               <span className="text-[9px] lg:text-[11px] font-bold text-white uppercase tracking-[0.2em] whitespace-nowrap">
                  CURATED SELECTION
               </span>
            </div>
          </div>
          <p className="text-white/95 text-base md:text-lg font-serif max-w-2xl leading-relaxed drop-shadow-md group-hover:text-white transition-colors">
            New Arrivals Dropping Daily, Monday through Friday.<br className="hidden sm:block" />
            <span className="underline decoration-white/50 underline-offset-4 group-hover:decoration-white transition-colors">Explore the Latest Launches Now!</span>
          </p>
        </div>

        {/* 2-Column Grid with Thick White Borders overlapping the banner edge */}
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          
          {/* Left Card: Category Highlight */}
          <div className="bg-white rounded-[1.25rem] lg:rounded-[1.5rem] p-2 lg:p-3 shadow-[0_15px_40px_-10px_rgba(0,0,0,0.15)] flex-shrink-0">
            <div 
              onClick={() => onProductClick?.(products[0])}
              className="arrival-card group relative w-full aspect-[1.8/1] rounded-[0.75rem] lg:rounded-[1rem] overflow-hidden cursor-pointer"
            >
              <img 
                src={products[0]?.image} 
                alt={products[0]?.name} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-[1.03]"
                onError={(e) => { e.currentTarget.src = '/images/placeholder.jpg'; }}
              />
              {/* Vignette Shadow for text readability (subtle) */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent pointer-events-none opacity-80" />
              
              {/* Product Info - Bottom Left */}
              <div className="absolute bottom-5 left-5 lg:bottom-8 lg:left-8 z-20">
                <p className="text-[9px] lg:text-[10px] text-white/80 uppercase tracking-widest mb-1">{products[0]?.category} · {products[0]?.subcategory}</p>
                <h3 className="text-xl lg:text-[28px] font-serif text-white tracking-wide drop-shadow-md m-0 leading-none">
                  {products[0]?.name}
                </h3>
              </div>

              {/* Float Shop Now Button on Hover */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300">
                <button className="bg-white/95 backdrop-blur-sm text-charcoal px-6 lg:px-8 py-2.5 lg:py-3 rounded-full text-[10px] lg:text-[11px] font-black uppercase tracking-[0.2em] shadow-xl hover:bg-gold hover:text-white transition-all transform active:scale-95 flex items-center gap-2">
                  <Sparkles className="w-3 h-3" /> Explore
                </button>
              </div>
            </div>
          </div>

          {/* Right Card: Featured Product */}
          <div className="bg-white rounded-[1.25rem] lg:rounded-[1.5rem] p-2 lg:p-3 shadow-[0_15px_40px_-10px_rgba(0,0,0,0.15)] flex-shrink-0">
            <div 
              onClick={() => onProductClick?.(products[1] || products[0])}
              className="arrival-card group relative w-full aspect-[1.8/1] rounded-[0.75rem] lg:rounded-[1rem] overflow-hidden cursor-pointer"
            >
              <img 
                src={products[1]?.image || products[0]?.image} 
                alt={products[1]?.name || products[0]?.name} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-[1.03]"
                onError={(e) => { e.currentTarget.src = '/images/placeholder.jpg'; }}
              />
              {/* Vignette Shadow */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent pointer-events-none opacity-80" />
              
              {/* Product Info - Bottom Left */}
              <div className="absolute bottom-5 left-5 lg:bottom-8 lg:left-8 z-20">
                <p className="text-[9px] lg:text-[10px] text-white/80 uppercase tracking-widest mb-1">{(products[1] || products[0])?.category} · {(products[1] || products[0])?.subcategory}</p>
                <h3 className="text-xl lg:text-[28px] font-serif text-white tracking-wide drop-shadow-md m-0 leading-none">
                  {products[1]?.name || products[0]?.name}
                </h3>
              </div>

              {/* Float Shop Now Button on Hover */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300">
                <button className="bg-white/95 backdrop-blur-sm text-charcoal px-6 lg:px-8 py-2.5 lg:py-3 rounded-full text-[10px] lg:text-[11px] font-black uppercase tracking-[0.2em] shadow-xl hover:bg-gold hover:text-white transition-all transform active:scale-95 flex items-center gap-2">
                  <Sparkles className="w-3 h-3" /> Explore
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}




