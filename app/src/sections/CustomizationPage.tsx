import { useState, useRef, useEffect, useMemo } from 'react';
import { ArrowLeft, Upload, Sparkles, Check, Diamond, Palette, PenTool as Tool, ShoppingBag, Clock, ShieldCheck, History, ChevronRight } from 'lucide-react';
import { gsap } from 'gsap';
import { useAuth } from '../context/AuthContext';
import { AuthModal } from '../components/AuthModal';

const loadRazorpayScript = () => {
    return new Promise((resolve) => {
        const script = document.createElement('script');
        script.src = 'https://checkout.razorpay.com/v1/checkout.js';
        script.onload = () => resolve(true);
        script.onerror = () => resolve(false);
        document.body.appendChild(script);
    });
};

interface CustomizationPageProps {
    onBack: () => void;
    initialSection?: string;
    category?: string;
}

const materials = [
    { 
        value: 'Gold', 
        label: 'Pure Gold', 
        color: 'from-[#D4AF37] to-[#FFD700]', 
        price: 65000,
        image: '/images/gold_necklace_1.jpg'
    },
    { 
        value: 'Silver', 
        label: '925 Silver', 
        color: 'from-[#C0C0C0] to-[#E5E4E2]',
        price: 4500,
        image: '/images/silver_necklace_1.jpg'
    },
    { 
        value: '1 Gram Gold', 
        label: '1 Gram Gold', 
        color: 'from-[#FFD700] via-[#D4AF37] to-[#B8860B]',
        price: 8500,
        image: '/images/onegram_heavy_bridal_choker_01.jpg'
    },
    { 
        value: 'Gemstone', 
        label: 'Gemstone', 
        color: 'from-[#E0115F] via-[#50C878] to-[#0F52BA]',
        price: 25000,
        image: '/images/gemstone_necklace_01.jpg'
    },
    { 
        value: 'Diamond', 
        label: 'Diamond', 
        color: 'from-[#E0E5EC] via-[#FFFFFF] to-[#E0E5EC]', 
        price: 85000,
        image: '/images/onegram_cz_diamond_01.jpg'
    },
];

const previewImages = [
    '/images/gold_necklace_1.jpg',
    '/images/silver_necklace_1.jpg',
    '/images/onegram_heavy_bridal_choker_01.jpg',
    '/images/gemstone_necklace_01.jpg',
    'https://images.unsplash.com/photo-1605100804763-247f67b2548e?q=80&w=1000&auto=format&fit=crop',
];

const stones = [
    { 
        name: 'None', 
        color: 'transparent', 
        price: 0,
        image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop' 
    },
    { 
        name: 'Ruby', 
        color: '#E0115F', 
        price: 15000,
        image: '/images/gemstone_ruby_01.jpg'
    },
    { 
        name: 'Emerald', 
        color: '#50C878', 
        price: 18000,
        image: '/images/gemstone_emerald_01.jpg'
    },
    { 
        name: 'Sapphire', 
        color: '#0F52BA', 
        price: 14000,
        image: '/images/gemstone_sapphire_01.jpg'
    },
    { 
        name: 'Pearl', 
        color: '#F0EAD6', 
        price: 5000,
        image: '/images/gemstone_pearl_01.jpg'
    },
];

export default function CustomizationPage({ onBack, initialSection, category }: CustomizationPageProps) {
    const { isAuthenticated, token, user } = useAuth();
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
    const [step, setStep] = useState(1);
    const [view, setView] = useState<'configurator' | 'history' | 'gallery' | 'process'>(
        (initialSection as any) || 'configurator'
    );
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [selectedRequest, setSelectedRequest] = useState<any | null>(null);
    const [uploadPreview, setUploadPreview] = useState<string | null>(null);
    const [previewIndex, setPreviewIndex] = useState(0);

    // Auto-rotate preview images every 2 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setPreviewIndex((prev) => (prev + 1) % previewImages.length);
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    const [formData, setFormData] = useState({
        metal: '',
        grams: '5g',
        stone: 'None',
        size: 'N/A',
        productType: 'Ring',
        engraving: '',
        description: '',
        occasion: 'Wedding',
        diamondType: 'Real',
        goldPurity: '18K',
        phone: '',
        address: ''
    });
    const [isCustomWeight, setIsCustomWeight] = useState(false);

    // Dynamic Price Logic
    const currentPrice = useMemo(() => {
        const materialOption = materials.find(m => m.value === formData.metal);
        let materialPrice = materialOption?.price || 0;

        // Multiply by grams if it's gold or silver
        if (formData.metal === 'Gold' || formData.metal === 'Silver') {
            const gramVal = parseFloat(formData.grams) || 0;
            const validGrams = isNaN(gramVal) ? 1 : (gramVal || 1);
            materialPrice = materialPrice * validGrams;
        }

        const stonePrice = stones.find(s => s.name === formData.stone)?.price || 0;
        return materialPrice + stonePrice;
    }, [formData.metal, formData.stone, formData.grams]);

    const [displayPrice, setDisplayPrice] = useState(currentPrice);

    // Count-up animation for price
    useEffect(() => {
        let start = displayPrice;
        const end = currentPrice;
        if (start === end) return;

        const duration = 0.5;
        const obj = { val: start };
        gsap.to(obj, {
            val: end,
            duration: duration,
            ease: "power2.out",
            onUpdate: () => setDisplayPrice(Math.floor(obj.val))
        });
    }, [currentPrice]);

    const containerRef = useRef<HTMLDivElement>(null);
    const previewRef = useRef<HTMLDivElement>(null);
    const buttonTextRef = useRef<HTMLSpanElement>(null);

    const getButtonText = () => {
        if (loading) return 'PROCESSING...';
        if (step === 1) return `CONFIGURE ${formData.metal || 'MATERIAL'}`;
        if (step === 2) return 'GO TO VISION';
        return 'COMPLETE YOUR DESIGN';
    };

    const isButtonDisabled = () => {
        if (step === 1) return !formData.metal;
        if (step === 2) return formData.metal === 'Gemstone' && formData.stone === 'None';
        return false;
    };

    // Animate button text when it changes
    useEffect(() => {
        if (buttonTextRef.current) {
            gsap.fromTo(buttonTextRef.current, 
                { opacity: 0, y: 5 }, 
                { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" }
            );
        }
    }, [formData.metal, formData.stone, step]);

    useEffect(() => {
        if (category) {
            const map: Record<string, string> = {
                'gold': 'Gold',
                'silver': 'Silver',
                '1gram': '1 Gram Gold',
                'gemstones': 'Gemstone',
                'gemstone': 'Gemstone'
            };
            if (map[category]) {
                setFormData(prev => ({ ...prev, metal: map[category] }));
                setView('configurator');
                setStep(2); // Jump to specs directly
            }
        }
    }, [category]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Initial mount animation
            gsap.from('.studio-container', { opacity: 0, duration: 1, ease: 'power2.out' });
            gsap.from('.preview-card', { x: -50, opacity: 0, duration: 1.2, ease: 'expo.out', delay: 0.2 });
            gsap.from('.controls-card', { x: 50, opacity: 0, duration: 1.2, ease: 'expo.out', delay: 0.2 });
        });
        return () => ctx.revert();
    }, []);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Stagger selection cards
            gsap.from('.selection-card', {
                y: 30,
                opacity: 0,
                stagger: 0.1,
                duration: 0.8,
                ease: 'back.out(1.7)',
                clearProps: 'all'
            });
        }, '.step-content');
        return () => ctx.revert();
    }, [step]);

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => setUploadPreview(reader.result as string);
            reader.readAsDataURL(file);
        }
    };

    const nextStep = () => {
        gsap.to('.step-content', { 
            opacity: 0, x: -20, duration: 0.3, 
            onComplete: () => {
                setStep(Math.min(step + 1, 3));
                gsap.fromTo('.step-content', { opacity: 0, x: 20 }, { opacity: 1, x: 0, duration: 0.4 });
            }
        });
    };

    const prevStep = () => {
        gsap.to('.step-content', { 
            opacity: 0, x: 20, duration: 0.3, 
            onComplete: () => {
                setStep(Math.max(step - 1, 1));
                gsap.fromTo('.step-content', { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.4 });
            }
        });
    };

    const handleSubmit = async () => {
        if (!isAuthenticated) {
            setIsAuthModalOpen(true);
            return;
        }
        if (!formData.phone || !formData.address) {
            alert('Please provide your contact number and shipping address.');
            return;
        }

        setLoading(true);
        
        try {
            const submitRes = await fetch('/api/bespoke', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    metal: formData.metal,
                    stone: formData.stone,
                    size: `${formData.productType}: ${formData.size}`,
                    engraving: formData.engraving,
                    description: `${formData.description}\n\n${formData.metal !== '1 Gram Gold' && formData.metal !== 'Gemstone' ? `Weight Preference: ${formData.grams}\n` : ''}Occasion: ${formData.occasion}${formData.metal === 'Gold' ? `\nGold Purity: ${formData.goldPurity || '18K'}` : ''}${formData.metal === 'Diamond' ? `\nDiamond Type: ${formData.diamondType}\nGold Purity: ${formData.goldPurity}` : ''}\n\nContact Details:\nPhone: ${formData.phone}\nAddress: ${formData.address}`,
                    referenceImages: uploadPreview ? [uploadPreview] : [],
                    budget: displayPrice
                })
            });

            if (submitRes.ok) {
                setSubmitted(true);
            } else {
                const data = await submitRes.json();
                alert(data.message || 'Submission failed');
            }
        } catch (error) {
            console.error('Submission error:', error);
            alert('An error occurred during submission. Please contact support.');
        } finally {
            setLoading(false);
        }
    };

    const [historyRequests, setHistoryRequests] = useState<any[]>([]);
    
    useEffect(() => {
        if (view === 'history' && isAuthenticated) {
            fetch('/api/bespoke/my', {
                headers: { 'Authorization': `Bearer ${token}` }
            })
            .then(res => res.json())
            .then(data => {
                if (Array.isArray(data)) setHistoryRequests(data);
            })
            .catch(err => console.error("History fetch error", err));
        }
    }, [view, isAuthenticated, token]);

    const handlePayAdvance = async (req: any) => {
        setLoading(true);
        try {
            const isLoaded = await loadRazorpayScript();
            if (!isLoaded) {
                alert('Razorpay SDK failed to load.');
                setLoading(false);
                return;
            }

            const advanceAmount = Math.round((req.budget || 0) * 0.8);
            
            const orderRes = await fetch('/api/payments/create-order', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ amount: advanceAmount })
            });
            
            let orderData;
            if (!orderRes.ok) {
                orderData = { id: 'order_mock_' + Date.now(), amount: advanceAmount * 100 };
            } else {
                try { orderData = await orderRes.json(); } 
                catch (e) { orderData = { id: 'order_mock_' + Date.now(), amount: advanceAmount * 100 }; }
            }

            if (!orderData.id) {
                orderData = { id: 'order_mock_' + Date.now(), amount: advanceAmount * 100 };
            }

            const options = {
                key: import.meta.env.VITE_RAZORPAY_KEY_ID || 'rzp_test_1234567890',
                amount: orderData.amount,
                currency: "INR",
                name: "Soni Brothers",
                description: "Bespoke Jewelry 80% Advance",
                order_id: orderData.id,
                handler: async function (response: any) {
                    try {
                        const confirmRes = await fetch(`/api/bespoke/${req._id}/pay`, {
                            method: 'PUT',
                            headers: {
                                'Content-Type': 'application/json',
                                'Authorization': `Bearer ${token}`
                            },
                            body: JSON.stringify({
                                paymentId: response.razorpay_payment_id,
                                amountPaid: advanceAmount
                            })
                        });

                        if (confirmRes.ok) {
                            alert('Payment successful! Crafting initiated.');
                            setView('configurator'); 
                            setTimeout(() => setView('history'), 100);
                        } else {
                            alert('Payment verification failed.');
                        }
                    } catch (error) {
                        alert('Error confirming payment.');
                    } finally {
                        setLoading(false);
                    }
                },
                prefill: {
                    name: user?.name || '',
                    email: user?.email || '',
                    contact: user?.phone || ''
                },
                theme: { color: "#C9A14A" }
            };

            if (orderData.id.startsWith('order_mock_')) {
                alert("Simulating Razorpay payment (Mock Mode)...");
                setTimeout(() => {
                    options.handler({ razorpay_payment_id: 'pay_mock_' + Date.now() });
                }, 1500);
                return;
            }

            const rzp = new (window as any).Razorpay(options);
            rzp.on('payment.failed', function (response: any) {
                alert(response.error.description);
                setLoading(false);
            });
            rzp.open();

        } catch (error) {
            alert('An error occurred.');
            setLoading(false);
        }
    };

    const renderGallery = () => (
        <div className="max-w-7xl mx-auto px-6 py-20 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <header className="text-center mb-20">
                <h2 className="font-serif text-6xl text-[#1A1A1A] mb-4">Gallery of <span className="text-[#C9A14A] italic">Dreams</span></h2>
                <p className="text-[#6B6B6B] text-lg uppercase tracking-[0.3em] font-bold">Past Masterpieces & Bespoke Inspirations</p>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                {[
                    { title: 'The Royal Haram', img: '/images/onegram_heavy_bridal_choker_01.jpg', tag: '1 Gram Gold', metal: '1 Gram Gold' },
                    { title: 'Antique Temple Set', img: '/images/gold_necklace_1.jpg', tag: '22K Gold', metal: 'Gold' },
                    { title: 'Floral Silver Edit', img: '/images/silver_necklace_1.jpg', tag: '925 Silver', metal: 'Silver' },
                    { title: 'Zodiac Gemstone', img: '/images/gemstone_ruby_01.jpg', tag: 'Certified Ruby', metal: 'Gemstone' },
                    { title: 'Modern Minimalist', img: 'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=1000&auto=format&fit=crop', tag: 'Bespoke', metal: 'Gold' },
                    { title: 'Bridal Statement', img: '/images/campaign_portrait.jpg', tag: 'High Jewelry', metal: 'Gold' }
                ].map((item, i) => (
                    <button 
                        key={i} 
                        onClick={() => {
                            setFormData(prev => ({ ...prev, metal: item.metal }));
                            setView('configurator');
                            setStep(2);
                        }}
                        className="group relative rounded-[2rem] overflow-hidden shadow-2xl border border-white/5 transition-all hover:-translate-y-2 hover:shadow-[#C9A14A]/20 duration-500 text-left w-full"
                    >
                        <div className="aspect-[3/4]">
                            <img src={item.img} loading="lazy" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt={`Past Custom Piece: ${item.title}`} />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-8 text-white">
                            <span className="text-[9px] font-black uppercase tracking-widest text-[#C9A14A] mb-2">{item.tag}</span>
                            <h3 className="font-serif text-2xl mb-4">{item.title}</h3>
                            <div className="w-fit text-[10px] font-black uppercase tracking-widest border-b border-white/30 pb-1 group-hover:text-[#C9A14A] group-hover:border-[#C9A14A] transition-all">Customise Similar Piece</div>
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );

    const renderProcess = () => (
        <div className="max-w-6xl mx-auto px-6 py-20 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                <div>
                    <h2 className="font-serif text-6xl text-[#1A1A1A] mb-8">The <span className="text-[#C9A14A] italic">Bespoke</span> <br />Journey</h2>
                    <p className="text-[#6B6B6B] text-lg leading-relaxed mb-12">From the first sketch to the final polish, our master artisans bring your unique vision to life with precision and passion.</p>
                    
                    <div className="space-y-8">
                        {[
                            { step: '01', title: 'Consultation', desc: 'Share your vision, sketches, or inspirations with our experts.' },
                            { step: '02', title: 'Digital Sketch', desc: 'We provide a detailed 2D/3D render of your design for approval.' },
                            { step: '03', title: 'Handcrafting', desc: 'Master goldsmiths begin the meticulous process of creation.' },
                            { step: '04', title: 'Final Polish', desc: 'Hallmarking and luxury finishing before the grand reveal.' }
                        ].map((item, i) => (
                            <div key={i} className="flex gap-6 items-start">
                                <span className="font-serif text-3xl text-[#C9A14A]/30 italic">{item.step}</span>
                                <div>
                                    <h4 className="text-xl font-serif mb-1">{item.title}</h4>
                                    <p className="text-sm text-[#6B6B6B]">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button onClick={() => setView('configurator')} className="mt-12 bg-[#1A1A1A] text-white px-10 py-5 rounded-full font-black text-xs uppercase tracking-[0.2em] hover:bg-[#C9A14A] transition-all shadow-2xl">Start Your Journey</button>
                </div>
                <div className="relative aspect-[3/4] rounded-[3rem] overflow-hidden shadow-2xl">
                    <img src="https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=1000&auto=format&fit=crop" loading="lazy" className="w-full h-full object-cover" alt="Artisan Crafting Process" />
                    <div className="absolute inset-0 bg-[#C9A14A]/10 mix-blend-overlay" />
                    <div className="absolute bottom-10 left-10 right-10 bg-white/10 backdrop-blur-xl p-8 rounded-2xl border border-white/20">
                        <Sparkles className="w-8 h-8 text-[#C9A14A] mb-4" />
                        <p className="text-white text-sm font-light italic italic">"Crafting a legacy takes time. We ensure every detail matches the dream you hold in your heart."</p>
                    </div>
                </div>
            </div>
        </div>
    );

    const renderHistory = () => (
        <div className="max-w-6xl mx-auto px-6 py-20 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="flex justify-between items-center mb-12">
                <div>
                    <h2 className="font-serif text-4xl text-[#1A1A1A] mb-2">My Design History</h2>
                    <p className="text-[#6B6B6B] text-sm uppercase tracking-widest font-bold">Track your bespoke journeys</p>
                </div>
                <button 
                    onClick={() => setView('configurator')}
                    className="flex items-center gap-2 text-[#1A1A1A] font-bold text-xs uppercase tracking-widest hover:text-[#C9A14A] transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" /> Back to Studio
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {historyRequests.length === 0 ? (
                    <div className="col-span-full py-12 text-center text-[#6B6B6B]">
                        <History className="w-12 h-12 mx-auto mb-4 opacity-20" />
                        <p>No bespoke requests yet.</p>
                        <button onClick={() => setView('configurator')} className="mt-6 px-6 py-3 bg-[#1A1A1A] text-white rounded-full text-[10px] font-black uppercase tracking-widest">Start a design</button>
                    </div>
                ) : historyRequests.map((req, i) => (
                    <div key={req._id || i} className="bg-white rounded-3xl border border-[#1A1A1A]/5 overflow-hidden group hover:shadow-xl transition-all duration-500">
                        <div className="aspect-square bg-gray-100 relative overflow-hidden">
                            <img 
                                src={req.referenceImages?.[0] || (req.metal === '1 Gram Gold' ? "/images/onegram_heavy_bridal_choker_01.jpg" : "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=1000&auto=format&fit=crop")} 
                                loading="lazy"
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                alt={`Your Bespoke ${req.metal} Design Reference`}
                            />
                            <div className={`absolute top-4 right-4 px-3 py-1 text-white text-[8px] font-black uppercase tracking-widest rounded-full ${
                                req.status === 'reviewed' ? 'bg-[#50C878] animate-pulse' : 
                                req.status === 'pending' ? 'bg-[#C9A14A]' : 'bg-[#1A1A1A]'
                            }`}>
                                {req.status === 'reviewed' ? 'Payment Pending' : req.status}
                            </div>
                        </div>
                        <div className="p-6">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="font-serif text-lg text-[#1A1A1A] capitalize">{req.metal} Design</h3>
                                    <p className="text-[9px] text-[#6B6B6B] uppercase tracking-widest font-bold truncate max-w-[120px]">{req.description?.split('\n')[0]}</p>
                                </div>
                                <span className="text-[10px] font-serif text-[#C9A14A]">{new Date(req.createdAt).toLocaleDateString()}</span>
                            </div>
                            
                            {req.status === 'reviewed' ? (
                                <div className="space-y-3">
                                    <div className="flex justify-between items-center text-sm font-bold border-t border-[#1A1A1A]/10 pt-3">
                                        <span>Advance (80%)</span>
                                        <span className="text-[#C9A14A]">₹{Math.round((req.budget || 0) * 0.8).toLocaleString()}</span>
                                    </div>
                                    <button 
                                        onClick={() => handlePayAdvance(req)} 
                                        className="w-full py-3 bg-[#C9A14A] rounded-xl text-[9px] font-black uppercase tracking-widest text-white shadow-lg hover:bg-[#B8860B] transition-all"
                                    >
                                        Pay Advance
                                    </button>
                                </div>
                            ) : (
                                <button 
                                    onClick={() => setSelectedRequest(req)}
                                    className="w-full py-3 border border-[#1A1A1A]/10 rounded-xl text-[9px] font-black uppercase tracking-widest text-[#1A1A1A]/60 hover:bg-[#1A1A1A] hover:text-white transition-all"
                                >
                                    View Details
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {/* View Details Modal */}
            {selectedRequest && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#1A1A1A]/80 backdrop-blur-sm p-4 animate-in fade-in duration-300">
                    <div className="bg-white rounded-3xl w-full max-w-lg p-8 relative shadow-2xl animate-in zoom-in-95 duration-300">
                        <button 
                            onClick={() => setSelectedRequest(null)}
                            className="absolute top-6 right-6 text-[#6B6B6B] hover:text-[#1A1A1A] transition-colors font-bold"
                        >
                            ✕
                        </button>
                        <h3 className="font-serif text-3xl text-[#1A1A1A] mb-6 border-b border-[#C9A14A]/20 pb-4">Request Details</h3>
                        
                        <div className="space-y-4">
                            <div className="flex justify-between border-b border-[#1A1A1A]/5 pb-2">
                                <span className="text-[10px] font-black uppercase tracking-widest text-[#6B6B6B]">Date</span>
                                <span className="text-sm font-bold text-[#1A1A1A]">{new Date(selectedRequest.createdAt).toLocaleDateString()}</span>
                            </div>
                            <div className="flex justify-between border-b border-[#1A1A1A]/5 pb-2">
                                <span className="text-[10px] font-black uppercase tracking-widest text-[#6B6B6B]">Status</span>
                                <span className="text-sm font-bold uppercase tracking-wider text-[#C9A14A]">{selectedRequest.status}</span>
                            </div>
                            <div className="flex justify-between border-b border-[#1A1A1A]/5 pb-2">
                                <span className="text-[10px] font-black uppercase tracking-widest text-[#6B6B6B]">Metal</span>
                                <span className="text-sm font-bold text-[#1A1A1A]">{selectedRequest.metal}</span>
                            </div>
                            {selectedRequest.stone && (
                                <div className="flex justify-between border-b border-[#1A1A1A]/5 pb-2">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-[#6B6B6B]">Stone</span>
                                    <span className="text-sm font-bold text-[#1A1A1A]">{selectedRequest.stone}</span>
                                </div>
                            )}
                            {selectedRequest.budget && (
                                <div className="flex justify-between border-b border-[#1A1A1A]/5 pb-2">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-[#6B6B6B]">Total Budget</span>
                                    <span className="text-sm font-bold text-[#C9A14A]">₹{selectedRequest.budget.toLocaleString()}</span>
                                </div>
                            )}
                            <div className="pt-2">
                                <span className="text-[10px] font-black uppercase tracking-widest text-[#6B6B6B] block mb-2">Description & Notes</span>
                                <p className="text-xs text-[#1A1A1A]/80 bg-[#C9A14A]/5 p-4 rounded-xl border border-[#C9A14A]/10 whitespace-pre-wrap">{selectedRequest.description}</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );

    if (submitted) {
        return (
            <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center animate-in fade-in duration-1000">
                <div className="w-24 h-24 bg-[#C9A14A]/10 rounded-full flex items-center justify-center mb-8 animate-bounce">
                    <Check className="w-12 h-12 text-[#C9A14A]" />
                </div>
                <h2 className="font-serif text-5xl text-[#1A1A1A] mb-4">Vision Received.</h2>
                <p className="text-[#6B6B6B] max-w-md mx-auto leading-relaxed mb-12">
                    Our master artisans have received your brief. We will review the technical specifications and contact you within 24 hours to begin the crafting process.
                </p>
                <div className="flex gap-4">
                    <button onClick={() => setSubmitted(false)} className="px-10 py-4 bg-[#1A1A1A] text-white rounded-full font-black text-[10px] tracking-widest hover:bg-black transition-all">NEW DESIGN</button>
                    <button onClick={onBack} className="px-10 py-4 border border-[#1A1A1A]/10 rounded-full font-black text-[10px] tracking-widest text-[#1A1A1A]/60 hover:border-[#1A1A1A]/30 transition-all">EXIT STUDIO</button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#FCFAF7] text-[#1A1A1A] selection:bg-[#C9A14A]/20">
            {/* Minimal Navigation */}
            <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-8 py-6 mix-blend-difference">
                <button onClick={onBack} className="group flex items-center gap-3 text-white">
                    <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500">
                        <ArrowLeft className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-[0.3em]">Exit Studio</span>
                </button>
                
                <div className="flex items-center gap-8">
                    <button 
                        onClick={() => setView('history')}
                        className="flex items-center gap-2 text-white/60 hover:text-white transition-colors text-[10px] font-black uppercase tracking-[0.3em]"
                    >
                        <History className="w-4 h-4" /> History
                    </button>
                    <div className="h-4 w-px bg-white/20" />
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40">
                        {view === 'configurator' ? `Step ${step} / 03` : view.toUpperCase()}
                    </span>
                </div>
            </nav>

            {view === 'history' ? renderHistory() : view === 'gallery' ? renderGallery() : view === 'process' ? renderProcess() : (
            <div className="max-w-7xl mx-auto px-6 pt-32 pb-24 studio-container">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                    
                    {/* 1. LEFT SIDE: PREMIUM DYNAMIC PREVIEW & SPECS */}
                    <div className="space-y-8 preview-card">
                        <div className="sticky top-32 space-y-8">
                            <div ref={previewRef} className="relative aspect-[4/5] md:aspect-square lg:aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl shadow-[#1A1A1A]/20 bg-[#1A1A1A] group border border-white/5">
                                {/* Premium Background Pattern/Glow */}
                                <div className="absolute inset-0 opacity-40">
                                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#C9A14A_0%,transparent_70%)] opacity-20" />
                                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-leather.png')] opacity-20" />
                                </div>

                                {/* Dynamic Material Preview */}
                                <div className="absolute inset-0">
                                    <img 
                                        src={materials.find(m => m.value === formData.metal)?.image || previewImages[previewIndex]} 
                                        className="w-full h-full object-cover transition-all duration-1000 ease-out scale-105 group-hover:scale-100"
                                        alt="Preview"
                                        key={formData.metal} // Force re-animation on change
                                    />
                                </div>
                                    
                                    {/* Premium Overlays */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/80 via-transparent to-[#1A1A1A]/10" />
                                    
                                    {/* Interactive Specification Chips */}
                                    <div className="absolute bottom-8 left-8 flex flex-wrap gap-3">
                                        <div className="bg-white/10 backdrop-blur-xl border border-white/20 px-5 py-2.5 rounded-full flex items-center gap-3 animate-bounce-subtle">
                                            <div className={`w-3 h-3 rounded-full bg-gradient-to-br ${materials.find(m => m.value === formData.metal)?.color || 'from-white/20 to-white/10'} shadow-[0_0_10px_rgba(255,255,255,0.5)]`} />
                                            <span className="text-white text-[10px] font-black uppercase tracking-widest">
                                                {formData.metal || 'ARTISAN STUDIO'}
                                            </span>
                                        </div>
                                        {formData.stone && formData.stone !== 'None' && (
                                            <div className="bg-white/10 backdrop-blur-xl border border-white/20 px-5 py-2.5 rounded-full flex items-center gap-3 animate-pulse-subtle">
                                                <Diamond className="w-3.5 h-3.5 text-[#C9A14A]" />
                                                <span className="text-white text-[10px] font-black uppercase tracking-widest">{formData.stone} Stone</span>
                                            </div>
                                        )}
                                    </div>

                                    {/* Live Badge */}
                                    <div className="absolute top-8 right-8 bg-[#C9A14A] text-white px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest shadow-xl shadow-[#C9A14A]/30 flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                                        Live View
                                    </div>
                                </div>

                                {/* Artisan Note */}
                                <div className="bg-white p-8 rounded-[2rem] border border-[#C9A14A]/10 shadow-sm relative overflow-hidden group/note">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-[#C9A14A]/5 rounded-full -mr-16 -mt-16 transition-transform group-hover/note:scale-110" />
                                    <div className="flex gap-6 items-start relative z-10">
                                        <div className="w-12 h-12 rounded-2xl bg-[#C9A14A]/10 flex items-center justify-center flex-shrink-0">
                                            <Sparkles className="w-6 h-6 text-[#C9A14A]" />
                                        </div>
                                        <div>
                                            <h4 className="font-serif text-xl mb-2 text-[#1A1A1A]">Artisan's Note</h4>
                                            <p className="text-sm text-[#6B6B6B] leading-relaxed italic">
                                                {formData.metal === '1 Gram Gold' 
                                                    ? `"The intricate temple finish on 1 gram gold requires a meticulous 5-layer coating process to ensure a lifetime of lustre."`
                                                    : formData.metal?.includes('Silver')
                                                    ? `"Silver designs are at their best with an optimized finish to highlight the handcrafted textures and deep engravings."`
                                                    : `"A custom ${formData.metal} piece is a legacy. Each design is a unique story handcrafted by our master artisans."`
                                                }
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Technical Spec Summary Card */}
                                {formData.metal && (
                                    <div className="bg-[#1A1A1A] p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
                                        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,#C9A14A_0%,transparent_70%)]" />
                                        </div>
                                        <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-[#C9A14A] mb-8">Technical Specifications</h4>
                                        <div className="space-y-6">
                                            <div className="flex justify-between items-end border-b border-white/10 pb-4">
                                                <span className="text-[10px] uppercase tracking-widest text-white/40">Material</span>
                                                <span className="text-sm font-serif">{formData.metal}</span>
                                            </div>
                                            {formData.metal !== 'Gemstone' && formData.metal !== '1 Gram Gold' && (
                                                <div className="flex justify-between items-end border-b border-white/10 pb-4">
                                                    <span className="text-[10px] uppercase tracking-widest text-white/40">Weight</span>
                                                    <span className="text-sm font-serif">{formData.grams} Net</span>
                                                </div>
                                            )}
                                            {formData.metal === 'Gemstone' && formData.stone && (
                                                <div className="flex justify-between items-end border-b border-white/10 pb-4">
                                                    <span className="text-[10px] uppercase tracking-widest text-white/40">Gemstone</span>
                                                    <span className="text-sm font-serif">{formData.stone}</span>
                                                </div>
                                            )}
                                            {formData.metal === 'Diamond' && (
                                                <>
                                                    <div className="flex justify-between items-end border-b border-white/10 pb-4">
                                                        <span className="text-[10px] uppercase tracking-widest text-white/40">Diamond Type</span>
                                                        <span className="text-sm font-serif">{formData.diamondType}</span>
                                                    </div>
                                                    <div className="flex justify-between items-end border-b border-white/10 pb-4">
                                                        <span className="text-[10px] uppercase tracking-widest text-white/40">Gold Purity</span>
                                                        <span className="text-sm font-serif">{formData.goldPurity}</span>
                                                    </div>
                                                </>
                                            )}
                                            {formData.size && formData.size !== 'N/A' && (
                                                <div className="flex justify-between items-end border-b border-white/10 pb-4">
                                                    <span className="text-[10px] uppercase tracking-widest text-white/40">Size</span>
                                                    <span className="text-sm font-serif">{formData.size} ({formData.productType})</span>
                                                </div>
                                            )}
                                            <div className="pt-4 flex items-center gap-3">
                                                <ShieldCheck className="w-4 h-4 text-[#C9A14A]" />
                                                <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-white/60">BIS Hallmarked & Certified</span>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* 2. RIGHT SIDE: SELECTION UI & STEP FLOW */}
                        <div className="space-y-12 controls-card">
                            <div className="step-content">
                                {step === 1 && (
                                    <div className="space-y-10">
                                        <header>
                                            <h2 className="font-serif text-5xl lg:text-6xl mb-4 leading-tight">Define Your <br /><span className="text-[#C9A14A] italic font-light">Foundation</span></h2>
                                            <p className="text-[#6B6B6B] text-lg font-light">Choose the precious metal that will carry your story for generations.</p>
                                        </header>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                            {materials.map((m) => (
                                                <button
                                                    key={m.value}
                                                    onClick={() => setFormData({...formData, metal: m.value})}
                                                    className={`selection-card relative flex items-center gap-6 p-6 rounded-3xl border-2 transition-all duration-500 group overflow-hidden ${
                                                        formData.metal === m.value 
                                                        ? 'border-[#C9A14A] bg-[#C9A14A]/5 shadow-[0_0_40px_rgba(201,161,74,0.15)] scale-[1.02]' 
                                                        : 'border-[#1A1A1A]/5 bg-white hover:border-[#C9A14A]/30'
                                                    }`}
                                                >
                                                    {formData.metal === m.value && (
                                                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-shine" />
                                                    )}
                                                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${m.color} shadow-lg transition-transform group-hover:rotate-12 group-hover:scale-110 duration-500 flex-shrink-0`} />
                                                    <div className="text-left">
                                                        <p className="text-[#1A1A1A] font-black text-[11px] uppercase tracking-widest">{m.label}</p>
                                                    </div>
                                                    {formData.metal === m.value && (
                                                        <div className="absolute top-4 right-4 w-6 h-6 bg-[#C9A14A] rounded-full flex items-center justify-center animate-in zoom-in duration-300">
                                                            <Check className="w-3.5 h-3.5 text-white" />
                                                        </div>
                                                    )}
                                                </button>
                                            ))}
                                        </div>

                                        <button 
                                            onClick={nextStep} 
                                            disabled={isButtonDisabled()}
                                            className="w-full bg-[#1A1A1A] text-white py-7 rounded-[2rem] font-black tracking-[0.3em] text-[10px] hover:bg-black transition-all shadow-2xl flex items-center justify-center gap-3 disabled:opacity-30 disabled:cursor-not-allowed group"
                                        >
                                            <span ref={buttonTextRef}>{getButtonText()}</span> 
                                            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                        </button>
                                    </div>
                                )}

                                {step === 2 && (
                                    <div className="space-y-12 animate-in fade-in slide-in-from-right-8 duration-700">
                                        <header>
                                            <h2 className="font-serif text-5xl lg:text-6xl mb-4 leading-tight">Refine Your <br /><span className="text-[#C9A14A] italic font-light">{formData.metal} Specs</span></h2>
                                            <p className="text-[#6B6B6B] text-lg font-light">Fine-tune the technical characteristics for an unparalleled finish.</p>
                                        </header>

                                        {formData.metal !== 'Gemstone' && formData.metal !== 'Diamond' && formData.metal !== '1 Gram Gold' && (
                                            <div className="pt-8 border-t border-[#1A1A1A]/5 space-y-8">
                                                {/* Metal/Gold Purity Selection for Gold */}
                                                {formData.metal === 'Gold' && (
                                                    <div className="space-y-4">
                                                        <label className="text-[10px] font-black uppercase tracking-[0.3em] text-[#1A1A1A]/60 block">Select Gold Purity</label>
                                                        <div className="flex flex-wrap gap-2">
                                                            {['9K Gold', '14K Gold', '18K Gold', '20K Gold', '22K Gold'].map(k => (
                                                                <button
                                                                    key={k}
                                                                    onClick={() => setFormData({...formData, goldPurity: k.replace(' Gold', '')})}
                                                                    className={`px-6 py-3 rounded-full font-black text-[10px] tracking-widest transition-all ${
                                                                        (formData.goldPurity === k.replace(' Gold', '') || (k === '18K Gold' && !formData.goldPurity))
                                                                        ? 'border-[#C9A14A] bg-[#C9A14A]/10 text-[#C9A14A] shadow-md border-2' 
                                                                        : 'bg-white border border-[#1A1A1A]/5 text-[#1A1A1A]/40 hover:border-[#C9A14A]/30'
                                                                    }`}
                                                                >
                                                                    {k}
                                                                </button>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}

                                                {formData.metal !== '1 Gram Gold' && (
                                                    <div>
                                                        <label className="text-[10px] font-black uppercase tracking-[0.3em] text-[#1A1A1A]/60 mb-6 block">Estimated Weight (Grams)</label>
                                                        <div className="flex flex-wrap gap-3">
                                                            {['1g', '2g', '5g', '10g', '20g', '50g'].map(g => (
                                                                <button
                                                                    key={g}
                                                                    onClick={() => {
                                                                        setFormData({...formData, grams: g});
                                                                        setIsCustomWeight(false);
                                                                    }}
                                                                    className={`px-8 py-4 rounded-2xl font-black text-[10px] tracking-widest transition-all ${
                                                                        formData.grams === g && !isCustomWeight
                                                                        ? 'bg-[#C9A14A] text-white shadow-lg shadow-[#C9A14A]/20' 
                                                                        : 'bg-white border border-[#1A1A1A]/5 text-[#1A1A1A]/40 hover:border-[#C9A14A]/30'
                                                                    }`}
                                                                >
                                                                    {g}
                                                                </button>
                                                            ))}

                                                            <div className="relative flex items-center w-32 focus-within:w-40 transition-all duration-300">
                                                                <input 
                                                                    type="number"
                                                                    placeholder="Custom"
                                                                    value={isCustomWeight ? formData.grams.replace('g', '') : ''}
                                                                    onChange={(e) => {
                                                                        const val = e.target.value;
                                                                        setFormData({...formData, grams: val ? `${val}g` : '0g'});
                                                                    }}
                                                                    onFocus={() => setIsCustomWeight(true)}
                                                                    className={`w-full px-6 py-4 rounded-2xl font-black text-[10px] tracking-widest transition-all focus:outline-none border-2 pr-10 ${
                                                                        isCustomWeight 
                                                                        ? 'border-[#C9A14A] bg-[#C9A14A]/5 text-[#1A1A1A]' 
                                                                        : 'border-[#1A1A1A]/5 bg-white text-[#1A1A1A]/40 hover:border-[#C9A14A]/30'
                                                                    }`}
                                                                />
                                                                <span className={`absolute right-6 text-[10px] font-black transition-colors ${isCustomWeight ? 'text-[#C9A14A]' : 'text-[#1A1A1A]/20'}`}>g</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        )}

                                        {formData.metal === 'Gemstone' && (
                                            <div className="pt-8 border-t border-[#1A1A1A]/5 space-y-6">
                                                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-[#1A1A1A]/60 block">Select Gemstone</label>
                                                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                                    {stones.filter(s => s.name !== 'None').map((s) => (
                                                        <button
                                                            key={s.name}
                                                            onClick={() => setFormData({...formData, stone: s.name})}
                                                            className={`selection-card relative flex flex-col items-center gap-3 p-4 rounded-2xl border-2 transition-all duration-500 group overflow-hidden ${
                                                                formData.stone === s.name 
                                                                ? 'border-[#C9A14A] bg-[#C9A14A]/5 shadow-lg scale-105' 
                                                                : 'border-[#1A1A1A]/5 bg-white hover:border-[#C9A14A]/20'
                                                            }`}
                                                        >
                                                            {formData.stone === s.name && (
                                                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full animate-shine" />
                                                            )}
                                                            <div className="w-12 h-12 rounded-full overflow-hidden shadow-sm group-hover:scale-110 transition-transform duration-500">
                                                                <img src={s.image} alt={s.name} className="w-full h-full object-cover" />
                                                            </div>
                                                            <span className="text-[9px] font-black uppercase tracking-widest">{s.name}</span>
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {formData.metal === 'Diamond' && (
                                            <div className="pt-8 border-t border-[#1A1A1A]/5 space-y-6">
                                                <div>
                                                    <label className="text-[10px] font-black uppercase tracking-[0.3em] text-[#1A1A1A]/60 block mb-4">Select Diamond Type</label>
                                                    <div className="flex flex-wrap gap-3">
                                                        {['Moissanite', 'Real'].map(type => (
                                                            <button
                                                                key={type}
                                                                onClick={() => setFormData({...formData, diamondType: type})}
                                                                className={`px-6 py-3 rounded-xl font-black text-[9px] tracking-widest transition-all ${
                                                                    formData.diamondType === type 
                                                                    ? 'bg-[#1A1A1A] text-white' 
                                                                    : 'bg-white border border-[#1A1A1A]/5 text-[#1A1A1A]/40'
                                                                }`}
                                                            >
                                                                {type}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>
                                                
                                                <div>
                                                    <label className="text-[10px] font-black uppercase tracking-[0.3em] text-[#1A1A1A]/60 block mb-4 mt-6">Select Gold Purity</label>
                                                    <div className="flex flex-wrap gap-3">
                                                        {['9K', '14K', '18K', '20K', '22K'].map(k => (
                                                            <button
                                                                key={k}
                                                                onClick={() => setFormData({...formData, goldPurity: k})}
                                                                className={`px-6 py-3 rounded-xl font-black text-[9px] tracking-widest transition-all ${
                                                                    formData.goldPurity === k 
                                                                    ? 'bg-[#C9A14A] text-white shadow-lg' 
                                                                    : 'bg-white border border-[#1A1A1A]/5 text-[#1A1A1A]/40 hover:border-[#C9A14A]/30'
                                                                }`}
                                                            >
                                                                {k}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        <div className="pt-8 border-t border-[#1A1A1A]/5 space-y-8">
                                            <div>
                                                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-[#1A1A1A]/60 mb-6 block">Product Category</label>
                                                <div className="flex flex-wrap gap-3">
                                                    {['Ring', 'Bangle', 'Necklace', 'Other'].map(type => (
                                                        <button
                                                            key={type}
                                                            onClick={() => setFormData({...formData, productType: type, size: 'N/A'})}
                                                            className={`px-6 py-3 rounded-xl font-black text-[9px] tracking-widest transition-all ${
                                                                formData.productType === type 
                                                                ? 'bg-[#1A1A1A] text-white' 
                                                                : 'bg-white border border-[#1A1A1A]/5 text-[#1A1A1A]/40'
                                                            }`}
                                                        >
                                                            {type}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>

                                            {formData.productType && (
                                                <div className="animate-in fade-in slide-in-from-top-4 duration-500">
                                                    <label className="text-[10px] font-black uppercase tracking-[0.3em] text-[#1A1A1A]/60 mb-6 block">
                                                        {formData.productType === 'Other' ? 'Specify Custom Details & Size' : `Select ${formData.productType} Size`}
                                                    </label>
                                                    <div className="flex flex-wrap gap-2">
                                                        {formData.productType !== 'Other' && (formData.productType === 'Ring' ? ['6', '7', '8', '9', '10', '11', '12'] : 
                                                          formData.productType === 'Bangle' ? ['2.2', '2.4', '2.6', '2.8'] :
                                                          ['16"', '18"', '20"', '24"']).map(s => (
                                                            <button
                                                                key={s}
                                                                onClick={() => setFormData({...formData, size: s})}
                                                                className={`w-12 h-12 rounded-full font-black text-[10px] transition-all flex items-center justify-center ${
                                                                    formData.size === s 
                                                                    ? 'bg-[#C9A14A] text-white shadow-lg' 
                                                                    : 'bg-white border border-[#1A1A1A]/5 text-[#1A1A1A]/40 hover:border-[#C9A14A]/30'
                                                                }`}
                                                            >
                                                                {s}
                                                            </button>
                                                        ))}
                                                        <div className="relative flex-1">
                                                            <input 
                                                                type="text"
                                                                placeholder={formData.productType === 'Other' ? "e.g. Earrings, Anklet, or any specific size..." : "Custom Size"}
                                                                value={formData.size !== 'N/A' && !['6','7','8','9','10','11','12','2.2','2.4','2.6','2.8','16"','18"','20"','24"'].includes(formData.size) ? formData.size : ''}
                                                                onChange={(e) => setFormData({...formData, size: e.target.value})}
                                                                className={`h-12 px-4 rounded-full bg-white border border-[#1A1A1A]/5 text-[10px] font-black focus:outline-none focus:border-[#C9A14A] ${formData.productType === 'Other' ? 'w-full' : 'w-24'}`}
                                                            />
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                        </div>

                                        <div className="flex gap-4">
                                            <button onClick={prevStep} className="flex-1 py-6 border border-[#1A1A1A]/10 rounded-3xl font-black text-[10px] tracking-widest text-[#1A1A1A]/60 hover:border-[#1A1A1A]/30 transition-all">PREVIOUS</button>
                                            <button 
                                                onClick={nextStep} 
                                                disabled={isButtonDisabled()}
                                                className="flex-[2] bg-[#1A1A1A] text-white py-6 rounded-3xl font-black tracking-widest text-[10px] hover:bg-black transition-all shadow-xl disabled:opacity-30"
                                            >
                                                <span className="block" ref={buttonTextRef}>{getButtonText()}</span>
                                            </button>
                                        </div>
                                    </div>
                                )}

                                {step === 3 && (
                                    <div className="space-y-10 animate-in fade-in slide-in-from-right-8 duration-700">
                                        <header>
                                            <h2 className="font-serif text-5xl lg:text-6xl mb-4 leading-tight">The Artisan's <br /><span className="text-[#C9A14A] italic font-light">Brief</span></h2>
                                            <p className="text-[#6B6B6B] text-lg font-light">Describe your unique vision and our master craftsmen will bring it to life.</p>
                                        </header>

                                        <div className="space-y-8">
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                                <div>
                                                    <label className="text-[10px] font-black uppercase tracking-[0.3em] text-[#1A1A1A]/60 mb-4 block">Design Vision</label>
                                                    <textarea 
                                                        rows={4}
                                                        value={formData.description}
                                                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                                                        placeholder="Tell us about the inspiration, shape, and style..."
                                                        className="w-full bg-white border border-[#1A1A1A]/10 rounded-3xl p-6 focus:outline-none focus:border-[#C9A14A] transition-all text-sm placeholder:text-[#1A1A1A]/20"
                                                    />
                                                </div>
                                                <div className="space-y-6">
                                                    <label className="text-[10px] font-black uppercase tracking-[0.3em] text-[#1A1A1A]/60 mb-4 block">Occasion</label>
                                                    <div className="grid grid-cols-2 gap-3">
                                                        {['Wedding', 'Anniversary', 'Engagement', 'Daily Wear'].map(o => (
                                                            <button 
                                                                key={o}
                                                                onClick={() => setFormData({...formData, occasion: o})}
                                                                className={`px-4 py-3 rounded-xl border transition-all text-[9px] font-black uppercase tracking-widest ${formData.occasion === o ? 'border-[#C9A14A] bg-[#C9A14A]/5 text-[#C9A14A]' : 'border-[#1A1A1A]/5 bg-white hover:border-[#C9A14A]/30'}`}
                                                            >
                                                                {o}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                                <div>
                                                    <label className="text-[10px] font-black uppercase tracking-[0.3em] text-[#1A1A1A]/60 mb-4 block">Contact Number</label>
                                                    <input 
                                                        type="tel"
                                                        value={formData.phone}
                                                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                                                        placeholder="Your Phone Number"
                                                        className="w-full bg-white border border-[#1A1A1A]/10 rounded-2xl p-4 focus:outline-none focus:border-[#C9A14A] transition-all text-sm placeholder:text-[#1A1A1A]/20"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="text-[10px] font-black uppercase tracking-[0.3em] text-[#1A1A1A]/60 mb-4 block">Shipping Address</label>
                                                    <textarea 
                                                        rows={2}
                                                        value={formData.address}
                                                        onChange={(e) => setFormData({...formData, address: e.target.value})}
                                                        placeholder="Complete Delivery Address"
                                                        className="w-full bg-white border border-[#1A1A1A]/10 rounded-2xl p-4 focus:outline-none focus:border-[#C9A14A] transition-all text-sm placeholder:text-[#1A1A1A]/20"
                                                    />
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                                <div className="relative border-2 border-dashed border-[#C9A14A]/10 rounded-3xl p-10 bg-white hover:border-[#C9A14A]/30 transition-all group cursor-pointer text-center">
                                                    <input type="file" onChange={handleFileUpload} className="absolute inset-0 opacity-0 cursor-pointer z-10" />
                                                    {uploadPreview ? (
                                                        <img src={uploadPreview} className="absolute inset-0 w-full h-full object-cover rounded-3xl" alt="Upload Preview" />
                                                    ) : (
                                                        <>
                                                            <Upload className="w-10 h-10 text-[#C9A14A] mx-auto mb-4 group-hover:scale-110 transition-transform" />
                                                            <p className="text-[10px] font-black uppercase tracking-widest text-[#1A1A1A]/40">Sketch / Inspiration</p>
                                                        </>
                                                    )}
                                                </div>
                                                <div className="flex flex-col gap-4">
                                                    <div className="p-8 bg-white rounded-3xl border border-[#1A1A1A]/5 shadow-sm space-y-4">
                                                        <div className="flex items-center gap-3 text-[#C9A14A]">
                                                            <Clock className="w-5 h-5" />
                                                            <span className="text-[10px] font-black uppercase tracking-widest">Timeframe</span>
                                                        </div>
                                                        <p className="text-sm font-serif text-[#1A1A1A]/60 leading-relaxed">Each custom masterpiece requires approximately <span className="text-[#1A1A1A] font-bold">14 working days</span> from design approval.</p>
                                                    </div>
                                                    <div className="p-8 bg-white rounded-3xl border border-[#1A1A1A]/5 shadow-sm space-y-4">
                                                        <div className="flex items-center gap-3 text-[#C9A14A]">
                                                            <ShieldCheck className="w-5 h-5" />
                                                            <span className="text-[10px] font-black uppercase tracking-widest">Payment Terms</span>
                                                        </div>
                                                        <p className="text-sm font-serif text-[#1A1A1A]/60 leading-relaxed">An <span className="text-[#1A1A1A] font-bold">80% advance payment</span> is required prior to initiating the crafting process.</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex gap-4">
                                            <button onClick={prevStep} className="flex-1 py-6 border border-[#1A1A1A]/10 rounded-3xl font-black text-[10px] tracking-widest text-[#1A1A1A]/60 hover:border-[#1A1A1A]/30 transition-all">PREVIOUS</button>
                                            <button 
                                                onClick={handleSubmit} 
                                                disabled={loading}
                                                className="flex-[2] bg-[#C9A14A] text-white py-6 rounded-3xl font-black tracking-widest text-[10px] hover:bg-[#B8860B] transition-all shadow-2xl shadow-[#C9A14A]/20 disabled:opacity-50"
                                            >
                                                {loading ? 'INITIATING...' : getButtonText()}
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* STICKY FOOTER CTA (Mobile Friendly) */}
            <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-xl border-t border-[#C9A14A]/10 p-6 z-40 flex items-center justify-between gap-6 shadow-2xl">
                <div>
                    <p className="text-[8px] font-black uppercase tracking-[0.2em] text-[#C9A14A]">Investment</p>
                    <p className="font-serif text-xl">₹{displayPrice.toLocaleString()}</p>
                </div>
                <button 
                    onClick={step < 3 ? nextStep : handleSubmit} 
                    disabled={step < 3 ? isButtonDisabled() : loading}
                    className={`px-8 py-4 rounded-2xl font-black tracking-widest text-[10px] transition-all ${
                        step < 3 ? 'bg-[#1A1A1A] text-white' : 'bg-[#C9A14A] text-white'
                    } disabled:opacity-30`}
                >
                    {loading ? 'INITIATING...' : getButtonText()}
                </button>
            </div>

            <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
        </div>
    );
}
