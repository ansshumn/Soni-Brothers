import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ShoppingBag, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

gsap.registerPlugin(ScrollTrigger);

interface MayshaSilverSectionProps {
  onProductClick: (product: any) => void;
  onShopClick: (category?: string, subcategory?: string) => void;
}

export default function MayshaSilverSection({ onProductClick, onShopClick }: MayshaSilverSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  
  const mayshaProducts = [
    { id: 'mys1', name: 'Maysha Premium Necklace', price: 35000, image: '/images/silver_necklace_1.jpg', category: 'Silver', subcategory: 'Maysha 92.5 Premium Silver' },
    { id: 'mys2', name: 'Maysha Royal Earrings', price: 18000, image: '/images/silver_earing_1.jpg', category: 'Silver', subcategory: 'Maysha 92.5 Premium Silver' },
    { id: 'mys3', name: 'Maysha Heritage Kada', price: 28000, image: '/images/silver_bangle_1.jpg', category: 'Silver', subcategory: 'Maysha 92.5 Premium Silver' },
    { id: 'mys4', name: 'Maysha Classic Ring', price: 12000, image: '/images/silver_ring_1.jpg', category: 'Silver', subcategory: 'Maysha 92.5 Premium Silver' },
    { id: 'mys5', name: 'Maysha Bridal Anklet', price: 42000, image: '/images/silver_anklet_1.jpg', category: 'Silver', subcategory: 'Maysha 92.5 Premium Silver' },
  ];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    gsap.fromTo(section.querySelectorAll('.maysha-card'),
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        }
      }
    );
  }, []);

  return (
    <section ref={sectionRef} className="py-24 bg-white overflow-hidden">
      <div className="container-premium">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
             <div className="h-[1px] w-8 bg-gold/50"></div>
             <span className="text-[10px] uppercase tracking-[0.4em] text-gold font-bold">PREMIUM EDITION</span>
             <div className="h-[1px] w-8 bg-gold/50"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-charcoal mb-4">
            Maysha <span className="text-gold italic">92.5 Silver</span>
          </h2>
          <p className="text-warm-gray max-w-2xl mx-auto italic font-serif text-lg">
            "Experience the pinnacle of silver craftsmanship with our hallmark 925 premium series."
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-8">
          {mayshaProducts.map((product) => {
            const insideWishlist = isInWishlist(product.id);
            return (
              <div 
                key={product.id} 
                className="maysha-card group cursor-pointer"
                onClick={() => onProductClick(product)}
              >
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-5 shadow-premium transition-all duration-500 group-hover:shadow-2xl">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    onError={(e) => { e.currentTarget.src = '/images/placeholder.jpg' }}
                  />
                  
                  {/* Subtle Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      insideWishlist ? removeFromWishlist(product.id) : addToWishlist(product);
                    }}
                    className={`absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center transition-all duration-300 transform translate-y-[-10px] opacity-0 group-hover:translate-y-0 group-hover:opacity-100 ${
                      insideWishlist ? 'text-red-500 opacity-100 translate-y-0' : 'text-warm-gray hover:text-red-500'
                    }`}
                  >
                    <Heart className="w-4 h-4" fill={insideWishlist ? "currentColor" : "none"} />
                  </button>

                  <button 
                    onClick={(e) => { e.stopPropagation(); addToCart(product); }}
                    className="absolute bottom-5 left-5 right-5 py-3 bg-white/95 text-charcoal rounded-xl text-[10px] font-black tracking-widest uppercase opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 shadow-xl flex items-center justify-center gap-2 hover:bg-gold hover:text-white"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" /> Add to Bag
                  </button>
                </div>
                <div className="text-center px-2">
                  <h3 className="font-serif text-base text-charcoal group-hover:text-gold transition-colors mb-1 truncate">{product.name}</h3>
                  <div className="flex items-center justify-center gap-2">
                     <span className="text-gold font-bold">₹{product.price.toLocaleString()}</span>
                     <span className="text-[10px] text-charcoal/30 font-bold uppercase tracking-tighter">925 Hallmark</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <button 
            onClick={() => onShopClick('Silver', 'Maysha 92.5 Premium Silver')}
            className="group inline-flex items-center gap-4 text-gold text-[11px] font-black tracking-[0.3em] uppercase border-b border-gold/30 pb-2 hover:border-gold transition-all"
          >
            Shop the Full Collection <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}
