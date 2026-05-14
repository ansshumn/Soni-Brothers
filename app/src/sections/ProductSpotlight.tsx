import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShoppingBag, Eye } from 'lucide-react';
import { useCart } from '../context/CartContext';

gsap.registerPlugin(ScrollTrigger);

interface ProductSpotlightProps {
  onProductClick: (product: any) => void;
}

export default function ProductSpotlight({ onProductClick }: ProductSpotlightProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const { addToCart } = useCart();
  const [product, setProduct] = useState<any>(null);

  useEffect(() => {
    const fetchSpotlight = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/products?spotlight=true&limit=1');
        const data = await res.json();
        if (res.ok && data.products?.length > 0) {
          const p = data.products[0];
          setProduct({
            ...p,
            id: p._id,
            image: p.images?.[0] || 'https://images.unsplash.com/photo-1599643478518-a78b59d89d3d?w=400&q=80'
          });
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchSpotlight();
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const card = cardRef.current;
    if (!section || !card) return;

    gsap.fromTo(card,
      { opacity: 0, y: 60, scale: 0.95 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        }
      }
    );

  }, []);

  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-20 lg:py-32 bg-beige overflow-hidden"
    >
      <div className="container-premium">
        {!product ? (
          <div className="max-w-5xl mx-auto aspect-[2/1] bg-gray-100 rounded-3xl animate-pulse" />
        ) : (
          <div ref={cardRef} className="max-w-5xl mx-auto">
            <div className="bg-white rounded-3xl overflow-hidden shadow-premium hover:shadow-premium-hover transition-shadow duration-500">
              <div className="grid grid-cols-1 md:grid-cols-2">
                {/* Product Image */}
                <div className="aspect-square md:aspect-auto">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Product Details */}
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <span className="micro-label mb-3">SPOTLIGHT</span>
                  <h3 className="font-serif text-2xl lg:text-3xl text-charcoal mb-2">
                    {product.name}
                  </h3>
                  <p className="text-gold text-2xl font-medium mb-4">
                    ₹{product.price.toLocaleString()}
                  </p>
                  <div className="space-y-2 mb-8">
                    <p className="text-warm-gray text-sm">
                      <span className="text-charcoal font-medium">Metal:</span> {product.metal}
                    </p>
                    <p className="text-warm-gray text-sm">
                      <span className="text-charcoal font-medium">Weight:</span> {product.weight}
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    {product.isNewArrival ? (
                      <button
                        disabled
                        className="px-8 py-3 bg-warm-gray/10 text-warm-gray rounded-full font-bold cursor-not-allowed border border-warm-gray/20"
                      >
                        COMING SOON
                      </button>
                    ) : (
                      <button
                        onClick={handleAddToCart}
                        className="px-8 py-3 bg-gold text-white rounded-full font-bold hover:bg-gold-dark transition-all flex items-center justify-center gap-2"
                      >
                        <ShoppingBag className="w-4 h-4" />
                        Add to Bag
                      </button>
                    )}
                    <button
                      onClick={() => onProductClick(product)}
                      className="px-8 py-3 border border-gold text-gold rounded-full font-bold hover:bg-gold hover:text-white transition-all flex items-center justify-center gap-2"
                    >
                      <Eye className="w-4 h-4" />
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
