import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function SignatureNecklace() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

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
      className="relative w-full py-20 lg:py-32 bg-cream overflow-hidden"
    >
      <div className="container-premium">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-premium order-2 lg:order-1">
            <img 
              src="/images/signature_necklace.jpg"
              alt="Signature Necklace"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content */}
          <div ref={contentRef} className="order-1 lg:order-2">
            <span className="animate-item micro-label mb-4 block">STATEMENT PIECES</span>
            <h2 className="animate-item section-heading text-charcoal mb-6">
              The Piece That <span className="text-gold">Holds the Room</span>
            </h2>
            <p className="animate-item text-warm-gray text-base lg:text-lg mb-6 leading-relaxed">
              Bold silhouette. Quiet luxury. Make a statement without saying a word. 
              Our signature necklaces are designed to be the centerpiece of any ensemble.
            </p>
            <p className="animate-item text-warm-gray text-base mb-8 leading-relaxed">
              Crafted with the finest materials and attention to detail that sets 
              true luxury apart.
            </p>
            <button className="animate-item btn-primary flex items-center gap-2 group">
              Shop Statement Necklaces
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
