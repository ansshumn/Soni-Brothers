import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Plus, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

gsap.registerPlugin(ScrollTrigger);

interface CollectionGridProps {
  onProductClick: (product: any) => void;
  onShopClick: () => void;
}

export default function CollectionGrid({ onProductClick, onShopClick }: CollectionGridProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      const fallbackProducts = [
        { id: 'f1', name: 'Royal Antique Kundan Choker', category: 'Gold', price: 125000, image: '/images/gold_necklace_1.jpg' },
        { id: 'f2', name: 'Diamond Solitaire Ring', category: 'Diamond', price: 85000, image: '/images/gold_ring_1.jpg' },
        { id: 'f3', name: 'Ornate Silver Jhumkas', category: 'Silver', price: 15000, image: '/images/silver_earing_1.jpg' },
        { id: 'f4', name: 'Emerald & Gold Bangle', category: 'GemStone', price: 65000, image: '/images/gold_bangle_1.jpg' },
        { id: 'f5', name: '18k Rose Gold Chain', category: 'Gold', price: 45000, image: '/images/gold_chain_1.jpg' },
        { id: 'f6', name: 'Ruby Statement Necklace', category: 'Diamond', price: 215000, image: '/images/gold_pendant_1.jpg' }
      ];

      try {
        const res = await fetch('http://localhost:5000/api/products?limit=6');
        const data = await res.json();
        if (res.ok && data.products?.length > 0) {
          const mapped = data.products.map((p: any) => ({
            ...p,
            id: p._id,
            image: p.images?.[0] || p.image || '/images/gold_necklace_1.jpg'
          }));
          setProducts(mapped.length < 3 ? [...mapped, ...fallbackProducts].slice(0, 6) : mapped);
        } else {
          setProducts(fallbackProducts);
        }
      } catch (err) {
        console.error(err);
        setProducts(fallbackProducts);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const cards = cardsRef.current;
    if (!section || !header || !cards) return;

    gsap.fromTo(header,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        scrollTrigger: {
          trigger: header,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        }
      }
    );

    const cardElements = cards.querySelectorAll('.product-card');
    cardElements.forEach((card, index) => {
      gsap.fromTo(card,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          delay: index * 0.15,
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          }
        }
      );
    });

  }, [loading]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-20 lg:py-32 bg-ivory overflow-hidden"
    >
      <div className="container-premium">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-12 lg:mb-16">
          <span className="micro-label mb-3 block">CURATED FOR YOU</span>
          <h2 className="section-heading text-charcoal mb-3">
            Shop the <span className="text-gold">Collection</span>
          </h2>
          <p className="text-warm-gray text-sm tracking-wide">
            Necklaces • Earrings • Rings • Bracelets
          </p>
        </div>

        {/* Product Cards */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12"
        >
          {loading ? (
            <div className="col-span-full flex flex-col items-center justify-center py-20 text-warm-gray">
              <div className="w-10 h-10 border-2 border-gold/20 border-t-gold rounded-full animate-spin mb-4" />
              <p className="font-serif italic">Loading masterpieces...</p>
            </div>
          ) : (
            products.map((product) => {
              const insideWishlist = isInWishlist(product.id);
              
              return (
              <div
                key={product.id}
                className="product-card group cursor-pointer"
                onClick={() => onProductClick(product)}
              >
                <div className="relative aspect-[4/5] rounded-xl overflow-hidden mb-5 bg-white shadow-premium group-hover:shadow-premium-hover transition-all duration-500">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    onError={(e) => { e.currentTarget.src = '/images/gold_necklace_1.jpg' }}
                  />
                  
                  {/* Wishlist Like Button - Top Right */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      insideWishlist ? removeFromWishlist(product.id) : addToWishlist(product);
                    }}
                    className={`absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm shadow-sm flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 ${
                      insideWishlist ? 'text-red-500' : 'text-warm-gray hover:text-red-500'
                    }`}
                  >
                    <Heart className="w-4 h-4" fill={insideWishlist ? "currentColor" : "none"} />
                  </button>

                  {/* Quick Add Button - Bottom Right */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart(product);
                    }}
                    className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-white text-gold shadow-premium flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-gold hover:text-white"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
                <div className="text-center px-2">
                  <p className="text-warm-gray text-xs mb-1.5 font-medium tracking-wider uppercase">
                    {product.category === '1Gram' ? '1 Gram Gold' :
                      product.category === 'GemStone' ? 'Gem Stone' :
                        product.category}
                  </p>
                  <h3 className="font-serif text-lg text-charcoal group-hover:text-gold transition-colors mb-2 leading-tight">
                    {product.name}
                  </h3>
                  <p className="text-gold font-medium">
                    ₹{(product.price || 0).toLocaleString()}
                  </p>
                </div>
              </div>
            )})
          )}
        </div>

        {/* View All Button */}
        <div className="mt-16 text-center">
          <button
            onClick={onShopClick}
            className="btn-outline inline-flex items-center gap-2 group px-8 py-3 rounded-full uppercase tracking-widest text-xs font-bold"
          >
            View All Products
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}
