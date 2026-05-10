import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function EditorialFeature() {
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
          {/* Content */}
          <div ref={contentRef}>
            <span className="animate-item micro-label mb-4 block">THE COLLECTION</span>
            <h2 className="animate-item section-heading text-charcoal mb-6">
              For Everyday <span className="text-gold">Ceremony</span>
            </h2>
            <p className="animate-item text-warm-gray text-base lg:text-lg mb-6 leading-relaxed">
              Pieces that move with you—from morning light to after-hours. 
              Each design tells a story of tradition reimagined for the modern soul.
            </p>
            <p className="animate-item text-warm-gray text-base mb-8 leading-relaxed">
              Crafted with precision, worn with pride. Our jewelry adapts to your lifestyle, 
              adding elegance to every moment.
            </p>
            <button className="animate-item btn-primary flex items-center gap-2 group">
              Shop the Edit
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Image */}
          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-premium">
            <img 
              src="/images/feature_earring_detail.jpg"
              alt="Earring Detail"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
