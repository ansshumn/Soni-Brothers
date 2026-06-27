import { useState, useMemo, useEffect } from 'react';
import { Sparkles, Gift, Search, X } from 'lucide-react';
import GiftingGrid from './components/GiftingGrid';
// Fetch products from API based on filters

interface GiftingModuleProps {
    onShopClick?: () => void;
    onInquiryClick?: () => void;
}

export default function GiftingModule({ onShopClick, onInquiryClick }: GiftingModuleProps) {
    const [activeCategory, setActiveCategory] = useState<'her' | 'him' | 'kids' | null>(null);
    const [activePrice, setActivePrice] = useState<string | null>(null);
    const [activeOccasion, setActiveOccasion] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [showResults, setShowResults] = useState(false);

    const [customImages, setCustomImages] = useState({
        her: '/images/gifting_her.png',
        him: '/images/gifting_him.png',
        kids: '/images/gifting_kids.png',
        birthday: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=600&q=80',
        anniversary: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=600&q=80',
        wedding: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=80',
        festival: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=600&q=80'
    });

    useEffect(() => {
        const fetchImages = async () => {
            try {
                const [herRes, himRes, kidsRes, birthdayRes, anniversaryRes, weddingRes, festivalRes] = await Promise.all([
                    fetch('http://localhost:5000/api/settings/giftingImageHer'),
                    fetch('http://localhost:5000/api/settings/giftingImageHim'),
                    fetch('http://localhost:5000/api/settings/giftingImageKids'),
                    fetch('http://localhost:5000/api/settings/giftingImageBirthday'),
                    fetch('http://localhost:5000/api/settings/giftingImageAnniversary'),
                    fetch('http://localhost:5000/api/settings/giftingImageWedding'),
                    fetch('http://localhost:5000/api/settings/giftingImageFestival')
                ]);
                
                let newImages = { ...customImages };
                if (herRes.ok) { const d = await herRes.json(); if (d.value) newImages.her = `http://localhost:5000${d.value}`; }
                if (himRes.ok) { const d = await himRes.json(); if (d.value) newImages.him = `http://localhost:5000${d.value}`; }
                if (kidsRes.ok) { const d = await kidsRes.json(); if (d.value) newImages.kids = `http://localhost:5000${d.value}`; }
                if (birthdayRes.ok) { const d = await birthdayRes.json(); if (d.value) newImages.birthday = `http://localhost:5000${d.value}`; }
                if (anniversaryRes.ok) { const d = await anniversaryRes.json(); if (d.value) newImages.anniversary = `http://localhost:5000${d.value}`; }
                if (weddingRes.ok) { const d = await weddingRes.json(); if (d.value) newImages.wedding = `http://localhost:5000${d.value}`; }
                if (festivalRes.ok) { const d = await festivalRes.json(); if (d.value) newImages.festival = `http://localhost:5000${d.value}`; }
                
                setCustomImages(newImages);
            } catch (err) {
                console.error('Failed to fetch custom gifting images:', err);
            }
        };
        fetchImages();
    }, []);

    // Navigation and Filtering Logic
    useEffect(() => {
        if (activeCategory || activePrice || activeOccasion || searchQuery) {
            setShowResults(true);
        }
        setIsLoading(true);
        const timer = setTimeout(() => setIsLoading(false), 400);
        return () => clearTimeout(timer);
    }, [activeCategory, activePrice, activeOccasion, searchQuery]);

    const [apiProducts, setApiProducts] = useState([]);

// Fetch products whenever filters or search change
useEffect(() => {
    const fetchProducts = async () => {
        try {
            const params = new URLSearchParams();
            if (activeCategory) params.append('giftFor', activeCategory);
            if (activeOccasion) params.append('occasion', activeOccasion);
            if (searchQuery) params.append('search', searchQuery);
            // Price filter mapping to min/max
            if (activePrice === 'under1000') {
                params.append('priceMax', '1000');
            } else if (activePrice === '1000-5000') {
                params.append('priceMin', '1000');
                params.append('priceMax', '5000');
            } else if (activePrice === '5000+') {
                params.append('priceMin', '5000');
            }
            const res = await fetch(`http://localhost:5000/api/products?${params.toString()}`);
            const data = await res.json();
            setApiProducts(data.products || []);
        } catch (err) {
            console.error('Failed to fetch gifting products', err);
            setApiProducts([]);
        }
    };
    fetchProducts();
}, [activeCategory, activePrice, activeOccasion, searchQuery]);

const filteredProducts = useMemo(() => {
    return apiProducts;
}, [apiProducts]);

    const resetFilters = () => {
        setActiveCategory(null);
        setActivePrice(null);
        setActiveOccasion(null);
        setSearchQuery('');
        setShowResults(false);
    };

    return (
        <div className="w-full bg-white min-h-screen py-10">
            <div className="max-w-[1600px] mx-auto px-4 lg:px-10">

                <div className="flex flex-col lg:flex-row gap-16">
                    {/* 1. LEFT SIDEBAR: FILTERS */}
                    <aside className="w-full lg:w-64 flex-shrink-0">
                        <div className="sticky top-32 space-y-12">
                            <div className="border-b border-gold/10 pb-4">
                                <h3 className="font-serif text-3xl text-charcoal">Gifts For</h3>
                            </div>

                            {/* Price Section */}
                            <div className="space-y-6">
                                <button 
                                    onClick={() => { setActivePrice(activePrice ? null : 'under1000'); setShowResults(true); }}
                                    className={`w-full text-left font-serif text-2xl transition-colors ${activePrice ? 'text-gold' : 'text-charcoal/80 hover:text-gold'}`}
                                >
                                    Price
                                </button>
                                {activePrice && (
                                    <div className="flex flex-col gap-4 pl-2 animate-in slide-in-from-top-2 duration-300">
                                        {[
                                            { label: 'Under ₹1000', value: 'under1000' },
                                            { label: '₹1000 - ₹5000', value: '1000-5000' },
                                            { label: '₹5000+', value: '5000+' }
                                        ].map(p => (
                                            <button
                                                key={p.value}
                                                onClick={() => setActivePrice(p.value)}
                                                className={`text-left text-lg transition-all ${activePrice === p.value ? 'text-gold font-bold scale-105' : 'text-warm-gray/60 hover:text-charcoal'}`}
                                            >
                                                {p.label}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Occasion Section */}
                            <div className="space-y-6">
                                <button 
                                    onClick={() => { setActiveOccasion(activeOccasion ? null : 'birthday'); setShowResults(true); }}
                                    className={`w-full text-left font-serif text-2xl transition-colors ${activeOccasion ? 'text-gold' : 'text-charcoal/80 hover:text-gold'}`}
                                >
                                    Occasion
                                </button>
                                {activeOccasion && (
                                    <div className="flex flex-col gap-4 pl-2 animate-in slide-in-from-top-2 duration-300">
                                        {['Birthday', 'Anniversary', 'Wedding', 'Festival'].map(o => (
                                            <button
                                                key={o}
                                                onClick={() => setActiveOccasion(o.toLowerCase())}
                                                className={`text-left text-lg transition-all ${activeOccasion === o.toLowerCase() ? 'text-gold font-bold scale-105' : 'text-warm-gray/60 hover:text-charcoal'}`}
                                            >
                                                {o}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Corporate Gifting */}
                            <div>
                                <button 
                                    onClick={() => onInquiryClick?.()}
                                    className="w-full text-left font-serif text-2xl text-charcoal/80 hover:text-gold transition-all"
                                >
                                    Corporate Gifting
                                </button>
                            </div>

                            {/* Inquiry Card */}
                            <div className="pt-10">
                                <div className="bg-ivory/40 rounded-3xl p-8 border border-gold/5 flex flex-col items-center text-center space-y-4">
                                    <Sparkles className="w-8 h-8 text-gold/40" />
                                    <h5 className="font-sans text-[10px] uppercase tracking-[0.3em] font-black text-charcoal/60">Bespoke Solutions</h5>
                                    <button 
                                        onClick={() => onInquiryClick?.()}
                                        className="text-sm font-bold text-gold border-b-2 border-gold/30 pb-1 hover:border-gold transition-all tracking-widest uppercase"
                                    >
                                        Inquire Now
                                    </button>
                                </div>
                            </div>
                        </div>
                    </aside>

                    <main className="flex-1">
                        {!showResults ? (
                            <div className="space-y-16 animate-in fade-in zoom-in duration-700">
                                {/* Top Row: Categories & Special Gifts Card */}
                                <div className="flex flex-col xl:flex-row gap-12">
                                    {/* Category Circles */}
                                    <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-8">
                                        {[
                                            { id: 'her', label: 'Her', image: customImages.her },
                                            { id: 'him', label: 'Him', image: customImages.him },
                                            { id: 'kids', label: 'Kids', image: customImages.kids }
                                        ].map(cat => (
                                            <button
                                                key={cat.id}
                                                onClick={() => { setActiveCategory(cat.id as any); setShowResults(true); }}
                                                className="group flex flex-col items-center gap-6"
                                            >
                                                <div className="aspect-square w-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white group-hover:border-gold/30 transition-all duration-500">
                                                    <img src={cat.image} alt={cat.label} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                                </div>
                                                <span className="font-serif text-3xl text-charcoal group-hover:text-gold transition-colors">{cat.label}</span>
                                            </button>
                                        ))}
                                    </div>

                                    {/* Special Gifts Card */}
                                    <div className="w-full xl:w-[380px] flex-shrink-0">
                                        <div className="bg-ivory/40 rounded-[2.5rem] p-10 border border-gold/5 shadow-2xl flex flex-col items-center text-center space-y-8 h-full justify-center">
                                            <div className="w-20 h-20 rounded-full bg-white shadow-xl flex items-center justify-center text-gold">
                                                <Sparkles className="w-10 h-10" />
                                            </div>
                                            <div className="space-y-4">
                                                <h4 className="font-serif text-4xl text-gold">Special Gifts</h4>
                                                <p className="text-warm-gray text-lg italic">"Discover the perfect piece for your loved ones."</p>
                                            </div>
                                            <div className="w-24 h-[1px] bg-gold/20" />
                                            <button 
                                                onClick={() => setShowResults(true)}
                                                className="w-full py-5 border border-charcoal/20 rounded-full font-bold tracking-[0.2em] text-[10px] hover:bg-gold hover:text-white hover:border-gold transition-all"
                                            >
                                                VIEW COLLECTION
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* Bottom Row: Occasions Grid */}
                                <div className="space-y-8 pt-8 border-t border-gold/5">
                                    <div className="text-center">
                                        <h3 className="font-serif text-3xl text-charcoal">Shop by Occasion</h3>
                                        <p className="text-warm-gray text-sm italic mt-1">Fine jewellery curated for life's golden moments</p>
                                    </div>
                                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                                        {[
                                            { id: 'birthday', label: 'Birthday', image: customImages.birthday },
                                            { id: 'anniversary', label: 'Anniversary', image: customImages.anniversary },
                                            { id: 'wedding', label: 'Wedding', image: customImages.wedding },
                                            { id: 'festival', label: 'Festival', image: customImages.festival }
                                        ].map(occ => (
                                            <button
                                                key={occ.id}
                                                onClick={() => { setActiveOccasion(occ.id); setShowResults(true); }}
                                                className="group flex flex-col items-center gap-4"
                                            >
                                                <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-lg border-2 border-white group-hover:border-gold/30 transition-all duration-500">
                                                    <img src={occ.image} alt={occ.label} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                                </div>
                                                <span className="font-serif text-xl text-charcoal group-hover:text-gold transition-colors">{occ.label}</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ) : (
                            /* RESULTS VIEW (Second Image) */
                            <div className="space-y-12 animate-in fade-in slide-in-from-right-4 duration-700">
                                {/* Results Header & Search */}
                                <div className="flex flex-col md:flex-row items-center justify-between gap-8 border-b border-gold/5 pb-8">
                                    <div className="flex items-baseline gap-4">
                                        <h2 className="font-serif text-4xl text-charcoal">
                                            {activeCategory ? `Gifting For ${activeCategory === 'her' ? 'Her' : activeCategory === 'him' ? 'Him' : 'Kids'}` : 'Discover Best Gifts'}
                                        </h2>
                                        <span className="text-lg text-warm-gray font-normal italic">({filteredProducts.length} results)</span>
                                    </div>
                                    <div className="relative w-full md:w-96 group">
                                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-warm-gray group-focus-within:text-gold transition-colors" />
                                        <input
                                            type="text"
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                            placeholder="What are you looking for?"
                                            className="w-full bg-light-gray/10 border-0 py-4 pl-12 pr-6 text-lg rounded-full focus:ring-1 focus:ring-gold/30 transition-all"
                                        />
                                    </div>
                                </div>

                                {/* PRODUCT GRID */}
                                <GiftingGrid products={filteredProducts} isLoading={isLoading} />
                                
                                {/* Bottom Promo Banner */}
                                <div className="bg-ivory/50 rounded-3xl p-10 flex flex-col md:flex-row items-center justify-between border border-gold/5 shadow-xl mt-16 group hover:bg-gold/5 transition-colors">
                                    <div className="flex items-center gap-8 mb-8 md:mb-0">
                                        <div className="flex -space-x-6">
                                            {[
                                                '/images/gifting_for_her_01.jpg',
                                                '/images/gifting_for_him_01.jpg',
                                                '/images/gifting_for_kids_01.jpg'
                                            ].map((src, i) => (
                                                <div key={i} className="w-20 h-20 rounded-2xl border-4 border-white overflow-hidden shadow-lg transform group-hover:-translate-y-2 transition-transform" style={{ transitionDelay: `${i * 100}ms` }}>
                                                    <img src={src} alt="" className="w-full h-full object-cover" />
                                                </div>
                                            ))}
                                        </div>
                                        <div>
                                            <h5 className="font-serif text-2xl text-charcoal mb-2">Celebrate life's joys with Soni Brothers.</h5>
                                            <p className="text-warm-gray text-lg">Find the jewellery for all occasions and celebrations here.</p>
                                        </div>
                                    </div>
                                    <button 
                                        onClick={() => {
                                            setActiveCategory(null);
                                            setActivePrice(null);
                                            setActiveOccasion(null);
                                            setSearchQuery('');
                                            setShowResults(true);
                                        }}
                                        className="bg-gold text-white px-12 py-5 rounded-full font-bold text-lg hover:bg-gold-dark transition-all shadow-xl hover:scale-105"
                                    >
                                        VIEW ALL
                                    </button>
                                </div>
                            </div>
                        )}
                    </main>

                    {/* RESULTS VIEW - RIGHT SIDEBAR (Matching Second Image) */}
                    {showResults && (
                        <aside className="hidden xl:block w-80 flex-shrink-0 animate-in fade-in slide-in-from-right-8 duration-700">
                            <div className="sticky top-32 space-y-8">
                                <div className="bg-white rounded-[2.5rem] p-8 border border-gold/10 shadow-2xl space-y-8">
                                    <div className="flex flex-col items-center text-center space-y-6">
                                        <div className="w-16 h-16 rounded-full bg-gold/5 flex items-center justify-center text-gold">
                                            <Sparkles className="w-8 h-8" />
                                        </div>
                                        <div className="space-y-2">
                                            <h5 className="font-serif text-3xl text-gold">Special Moments</h5>
                                            <p className="text-sm text-warm-gray italic">"Every celebration deserves a handcrafted masterpiece."</p>
                                        </div>
                                        <div className="w-full space-y-4">
                                            <div className="flex items-center gap-3 text-xs text-warm-gray/80 text-left">
                                                <div className="w-2 h-2 rounded-full bg-gold" />
                                                Handcrafted with 22K Gold & Silver
                                            </div>
                                            <div className="flex items-center gap-3 text-xs text-warm-gray/80 text-left">
                                                <div className="w-2 h-2 rounded-full bg-gold" />
                                                Lifetime polish guarantee
                                            </div>
                                        </div>
                                        <button className="w-full py-5 bg-charcoal text-white rounded-2xl text-[10px] font-bold tracking-[0.2em] hover:bg-gold transition-all">EXPLORE BESPOKE</button>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 px-6 opacity-60">
                                    <Gift className="w-8 h-8 text-gold" />
                                    <div className="text-left">
                                        <p className="text-[10px] uppercase font-bold text-warm-gray tracking-tighter">Premium Packaging</p>
                                        <p className="text-xs text-charcoal">Free signature box with every order.</p>
                                    </div>
                                </div>
                            </div>
                        </aside>
                    )}
                </div>
            </div>
        </div>
    );
}
