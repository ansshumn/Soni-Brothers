import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const categories = [
    {
        title: 'Wedding',
        image: '/images/category_wedding.jpg',
        layout: 'md:col-span-1 md:row-span-2 aspect-[4/5] md:aspect-auto',
        filter: { category: 'Wedding' }
    },
    {
        title: 'Gold',
        image: '/images/category_gold.jpg',
        layout: 'md:col-span-1 md:row-span-1 aspect-[4/3] md:aspect-auto',
        filter: { category: 'Gold' }
    },
    {
        title: 'Silver',
        image: '/images/category_silver.jpg',
        layout: 'md:col-span-1 md:row-span-1 aspect-[4/3] md:aspect-auto',
        filter: { category: 'Silver' }
    },
    {
        title: 'Dailywear',
        image: '/images/category_dailywear.jpg',
        layout: 'md:col-span-1 md:row-span-1 aspect-[4/3] md:aspect-auto',
        filter: { subcategory: 'Daily Wear' }
    },
    {
        title: '1 Gram Gold',
        image: '/images/category_1gram.jpg',
        layout: 'md:col-span-1 md:row-span-1 aspect-[4/3] md:aspect-auto',
        filter: { category: '1 Gram Gold' }
    }
];

interface CategoryGridProps {
    onShopClick?: (category?: string, subcategory?: string) => void;
}

export default function CategoryGrid({ onShopClick }: CategoryGridProps) {
    const sectionRef = useRef<HTMLElement>(null);
    const gridRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section || !gridRef.current) return;

        gsap.fromTo(gridRef.current.querySelectorAll('.category-card'),
            { opacity: 0, scale: 0.9, y: 30 },
            {
                opacity: 1,
                scale: 1,
                y: 0,
                duration: 1,
                stagger: 0.15,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: section,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse',
                }
            }
        );
    }, []);

    return (
        <section
            ref={sectionRef}
            className="w-full py-24 bg-[#fafafa]"
        >
            <div className="container-premium">
                {/* Section Header */}
                <div className="mb-16 text-center max-w-3xl mx-auto space-y-4">
                    <div className="flex items-center justify-center gap-3">
                        <span className="w-8 h-[1px] bg-gold/50"></span>
                        <span className="text-[10px] tracking-[0.6em] uppercase text-charcoal/40 font-black">CURATED SELECTIONS</span>
                        <span className="w-8 h-[1px] bg-gold/50"></span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-serif text-charcoal tracking-tight">Shop by <span className="text-gold italic">Category</span></h2>
                    <p className="text-warm-gray text-base md:text-lg">Discover our diverse collections, from traditional bridal sets to contemporary daily essentials.</p>
                </div>

                {/* Categories Grid */}
                <div
                    ref={gridRef}
                    className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 md:h-[800px]"
                >
                    {categories.map((cat, idx) => (
                        <div
                            key={idx}
                            onClick={() => onShopClick?.(cat.filter.category, cat.filter.subcategory)}
                            className={`category-card group relative overflow-hidden rounded-[2rem] cursor-pointer shadow-premium hover:shadow-2xl transition-all duration-500 ${cat.layout}`}
                        >
                            {/* Image with subtle zoom on hover */}
                            <div className="absolute inset-0 w-full h-full overflow-hidden">
                                <img
                                    src={cat.image}
                                    alt={cat.title}
                                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                />
                            </div>

                            {/* Sophisticated Gradient Overlay (matching reference style) */}
                            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 via-black/30 to-transparent transition-opacity duration-500 group-hover:from-black/90"></div>

                            {/* Title Overlay */}
                            <div className="absolute inset-x-0 bottom-10 flex flex-col items-center justify-center z-10 transition-transform duration-500 group-hover:-translate-y-2">
                                <span className="text-white text-2xl md:text-3xl font-serif tracking-widest text-shadow-lg">
                                    {cat.title}
                                </span>
                                <div className="mt-4 w-0 h-[1.5px] bg-gold/80 transition-all duration-500 group-hover:w-16"></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
