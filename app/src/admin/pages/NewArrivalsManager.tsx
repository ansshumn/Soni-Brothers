import React, { useState, useEffect, useRef } from 'react';
import { Search, Star, ToggleLeft, ToggleRight, Loader2, CheckCircle, XCircle, Sparkles, RefreshCw, Plus, Trash2, X, Upload } from 'lucide-react';

export default function NewArrivalsManager() {
    const [allProducts, setAllProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [togglingId, setTogglingId] = useState<string | null>(null);
    const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
    const [filterMode, setFilterMode] = useState<'all' | 'active'>('all');
    const [showUploadForm, setShowUploadForm] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    
    // Quick Upload State
    const [formData, setFormData] = useState({
        name: '',
        category: 'Gold',
        subcategory: '',
        price: '',
        image: '',
        description: 'Upcoming New Arrival'
    });

    const fileInputRef = useRef<HTMLInputElement>(null);

    const showToast = (message: string, type: 'success' | 'error') => {
        setToast({ message, type });
        setTimeout(() => setToast(null), 3000);
    };

    const fetchProducts = async () => {
        setLoading(true);
        try {
            const res = await fetch('http://localhost:5000/api/products?limit=500');
            const data = await res.json();
            if (res.ok) {
                setAllProducts(data.products || []);
            }
        } catch (err) {
            console.error('Error fetching products:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const toggleNewArrival = async (product: any) => {
        setTogglingId(product._id);
        try {
            const token = localStorage.getItem('soni_token');
            const res = await fetch(`http://localhost:5000/api/products/${product._id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ isNewArrival: !product.isNewArrival })
            });
            if (res.ok) {
                setAllProducts(prev =>
                    prev.map(p => p._id === product._id ? { ...p, isNewArrival: !p.isNewArrival } : p)
                );
                showToast(
                    !product.isNewArrival
                        ? `✨ "${product.name}" added to New Arrivals!`
                        : `"${product.name}" removed from New Arrivals.`,
                    'success'
                );
            } else {
                showToast('Failed to update product.', 'error');
            }
        } catch (err) {
            showToast('Network error.', 'error');
        } finally {
            setTogglingId(null);
        }
    };

    const resetAllNewArrivals = async () => {
        if (!confirm('Are you sure you want to remove ALL products from New Arrivals?')) return;
        setLoading(true);
        try {
            const token = localStorage.getItem('soni_token');
            const activeProducts = allProducts.filter(p => p.isNewArrival);
            
            // Sequential updates to avoid overloading or if there's no bulk endpoint
            for (const p of activeProducts) {
                await fetch(`http://localhost:5000/api/products/${p._id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
                    body: JSON.stringify({ isNewArrival: false })
                });
            }
            
            await fetchProducts();
            showToast('All products removed from New Arrivals.', 'success');
        } catch (err) {
            showToast('Failed to reset.', 'error');
        } finally {
            setLoading(false);
        }
    };

    const resizeImage = (base64Str: string, maxWidth = 800): Promise<string> => {
        return new Promise((resolve) => {
            const img = new Image();
            img.src = base64Str;
            img.onload = () => {
                const canvas = document.createElement('canvas');
                let width = img.width;
                let height = img.height;
                if (width > maxWidth) {
                    height = Math.round((height * maxWidth) / width);
                    width = maxWidth;
                }
                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');
                ctx?.drawImage(img, 0, 0, width, height);
                resolve(canvas.toDataURL('image/jpeg', 0.8));
            };
            img.onerror = () => resolve(base64Str);
        });
    };

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = async () => {
                const resized = await resizeImage(reader.result as string);
                setFormData({ ...formData, image: resized });
            };
            reader.readAsDataURL(file);
        }
    };

    const handleQuickUpload = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            const token = localStorage.getItem('soni_token');
            const productData = {
                ...formData,
                price: Number(formData.price),
                images: formData.image ? [formData.image] : [],
                isNewArrival: true,
                metal: formData.category === 'Silver' ? '925 Silver' : '22K Gold',
                stock: 1
            };

            const res = await fetch('http://localhost:5000/api/products', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(productData)
            });

            const data = await res.json();

            if (res.ok) {
                showToast(`🚀 "${formData.name}" uploaded and set as New Arrival!`, 'success');
                setShowUploadForm(false);
                setFormData({ name: '', category: 'Gold', subcategory: '', price: '', image: '', description: 'Upcoming New Arrival' });
                fetchProducts();
            } else {
                showToast(data.message || 'Failed to upload product.', 'error');
            }
        } catch (err) {
            showToast('Network error.', 'error');
        } finally {
            setSubmitting(false);
        }
    };

    const filtered = allProducts.filter(p => {
        const matchesSearch = p.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.category?.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = filterMode === 'all' || p.isNewArrival;
        return matchesSearch && matchesFilter;
    });

    const activeCount = allProducts.filter(p => p.isNewArrival).length;

    return (
        <div className="space-y-6">
            {/* Toast */}
            {toast && (
                <div className={`fixed top-6 right-6 z-[100] flex items-center gap-3 px-5 py-4 rounded-xl shadow-2xl text-white text-sm font-medium transition-all animate-in slide-in-from-top-2 duration-300 ${toast.type === 'success' ? 'bg-emerald-600' : 'bg-red-600'}`}>
                    {toast.type === 'success' ? <CheckCircle className="w-5 h-5 shrink-0" /> : <XCircle className="w-5 h-5 shrink-0" />}
                    {toast.message}
                </div>
            )}

            {/* Header Card */}
            <div className="bg-gradient-to-br from-[#111111] via-[#1a1a1a] to-[#2a2416] rounded-2xl p-8 text-white relative overflow-hidden shadow-2xl">
                <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                    <div>
                        <div className="flex items-center gap-3 mb-3">
                            <div className="w-12 h-12 bg-gold/20 rounded-2xl flex items-center justify-center border border-gold/30">
                                <Sparkles className="w-6 h-6 text-gold" />
                            </div>
                            <h2 className="font-serif text-3xl text-gold">New Arrivals Manager</h2>
                        </div>
                        <p className="text-white/60 text-sm max-w-lg leading-relaxed">
                            Upload upcoming products or toggle existing ones. These items will appear as <strong className="text-gold">COMING SOON</strong> on the storefront.
                        </p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                        <div className="text-5xl font-serif text-gold font-bold">{activeCount}</div>
                        <div className="text-white/50 text-[10px] font-black uppercase tracking-[0.2em]">Active Upcoming</div>
                    </div>
                </div>
                
                {/* Quick Actions in Header */}
                <div className="mt-8 pt-8 border-t border-white/10 flex flex-wrap gap-4 relative z-10">
                    <button
                        onClick={() => setShowUploadForm(true)}
                        className="px-6 py-3 bg-gold hover:bg-gold-dark text-white rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2 shadow-lg transition-all transform active:scale-95"
                    >
                        <Plus className="w-4 h-4" /> ADD NEW UPCOMING PRODUCT
                    </button>
                    <button
                        onClick={resetAllNewArrivals}
                        disabled={activeCount === 0}
                        className="px-6 py-3 bg-white/10 hover:bg-red-500 hover:text-white text-white/80 rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                        <Trash2 className="w-4 h-4" /> RESET ALL ARRIVALS
                    </button>
                </div>
            </div>

            {/* Controls Bar */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
                <div className="relative flex-1">
                    <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search arrivals..."
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                        className="w-full pl-11 pr-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-gold/20 text-sm transition-all"
                    />
                </div>
                <div className="flex items-center bg-gray-100 rounded-xl p-1 gap-1">
                    <button
                        onClick={() => setFilterMode('all')}
                        className={`px-5 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${filterMode === 'all' ? 'bg-white text-charcoal shadow-sm' : 'text-warm-gray hover:text-charcoal'}`}
                    >
                        ALL PRODUCTS
                    </button>
                    <button
                        onClick={() => setFilterMode('active')}
                        className={`px-5 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${filterMode === 'active' ? 'bg-gold text-white shadow-sm' : 'text-warm-gray hover:text-charcoal'}`}
                    >
                        ACTIVE ({activeCount})
                    </button>
                </div>
                <button
                    onClick={fetchProducts}
                    className="p-3 bg-gray-50 rounded-xl text-warm-gray hover:text-gold transition-all"
                >
                    <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                </button>
            </div>

            {/* Product Grid */}
            {loading ? (
                <div className="flex flex-col items-center justify-center py-24">
                    <Loader2 className="w-10 h-10 animate-spin mb-4 text-gold" />
                    <p className="text-warm-gray font-medium">Synchronizing Inventory...</p>
                </div>
            ) : filtered.length === 0 ? (
                <div className="bg-white rounded-3xl p-20 text-center border-2 border-dashed border-gray-100">
                    <Star className="w-16 h-16 mb-6 text-gold/20 mx-auto" />
                    <p className="font-serif text-2xl text-charcoal mb-2">No arrivals found</p>
                    <p className="text-warm-gray text-sm">Start by adding a new product or toggling existing ones.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filtered.map(product => {
                        const isToggling = togglingId === product._id;
                        const isActive = product.isNewArrival;
                        const img = product.images?.[0] || product.image;

                        return (
                            <div
                                key={product._id}
                                className={`group relative bg-white rounded-2xl overflow-hidden border-2 transition-all duration-500 hover:shadow-xl ${isActive ? 'border-gold shadow-gold/5' : 'border-transparent shadow-sm'}`}
                            >
                                <div className="aspect-square bg-gray-50 overflow-hidden relative">
                                    <img
                                        src={img && !img.startsWith('data:') ? img : '/images/placeholder.jpg'}
                                        alt={product.name}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        onError={e => { e.currentTarget.src = '/images/placeholder.jpg'; }}
                                    />
                                    {isActive && (
                                        <div className="absolute top-4 left-4 bg-gold text-white text-[9px] font-black uppercase tracking-[0.2em] px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg">
                                            <Sparkles className="w-3 h-3" /> COMING SOON
                                        </div>
                                    )}
                                </div>

                                <div className="p-5">
                                    <p className="text-[10px] text-warm-gray font-bold uppercase tracking-[0.15em] mb-1">{product.category} · {product.subcategory}</p>
                                    <h4 className="font-serif text-base text-charcoal leading-tight mb-1 line-clamp-2 min-h-[2.5rem]">{product.name}</h4>
                                    <p className="text-gold font-bold text-lg mb-4">₹{Number(product.price)?.toLocaleString('en-IN')}</p>

                                    <button
                                        onClick={() => toggleNewArrival(product)}
                                        disabled={isToggling}
                                        className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                                            isActive
                                                ? 'bg-charcoal text-white hover:bg-red-600'
                                                : 'bg-gold/10 text-gold border border-gold/20 hover:bg-gold hover:text-white'
                                        }`}
                                    >
                                        {isToggling ? (
                                            <Loader2 className="w-4 h-4 animate-spin" />
                                        ) : isActive ? (
                                            <><XCircle className="w-4 h-4" /> REMOVE FROM ARRIVALS</>
                                        ) : (
                                            <><Plus className="w-4 h-4" /> ADD TO ARRIVALS</>
                                        )}
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {/* Quick Upload Modal */}
            {showUploadForm && (
                <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-charcoal/80 backdrop-blur-sm animate-in fade-in duration-300">
                    <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-2xl overflow-hidden relative animate-in zoom-in-95 duration-300">
                        <div className="p-8 border-b border-gray-100 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-gold/10 rounded-xl flex items-center justify-center">
                                    <Upload className="w-5 h-5 text-gold" />
                                </div>
                                <h3 className="font-serif text-2xl text-charcoal">Quick Arrival Upload</h3>
                            </div>
                            <button onClick={() => setShowUploadForm(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                                <X className="w-6 h-6 text-warm-gray" />
                            </button>
                        </div>
                        
                        <form onSubmit={handleQuickUpload} className="p-8 space-y-6">
                            <div className="grid grid-cols-2 gap-6">
                                <div className="col-span-2">
                                    <label className="block text-xs font-black uppercase tracking-widest text-warm-gray mb-2">Product Name</label>
                                    <input type="text" required value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} className="w-full px-5 py-3.5 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-gold/20 text-sm" placeholder="e.g. Heritage Temple Necklace" />
                                </div>
                                <div>
                                    <label className="block text-xs font-black uppercase tracking-widest text-warm-gray mb-2">Category</label>
                                    <select value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })} className="w-full px-5 py-3.5 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-gold/20 text-sm">
                                        <option value="Gold">Gold</option>
                                        <option value="Silver">Silver</option>
                                        <option value="1Gram">1 Gram</option>
                                        <option value="GemStone">Gem Stone</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-black uppercase tracking-widest text-warm-gray mb-2">Subcategory</label>
                                    <input type="text" required value={formData.subcategory} onChange={e => setFormData({ ...formData, subcategory: e.target.value })} className="w-full px-5 py-3.5 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-gold/20 text-sm" placeholder="e.g. Necklaces" />
                                </div>
                                <div className="col-span-2">
                                    <label className="block text-xs font-black uppercase tracking-widest text-warm-gray mb-2">Price (₹)</label>
                                    <input type="number" required value={formData.price} onChange={e => setFormData({ ...formData, price: e.target.value })} className="w-full px-5 py-3.5 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-gold/20 text-sm" placeholder="45000" />
                                </div>
                            </div>

                            <div className="relative group">
                                <label className="block text-xs font-black uppercase tracking-widest text-warm-gray mb-2">Product Image</label>
                                <div 
                                    onClick={() => fileInputRef.current?.click()}
                                    className="border-2 border-dashed border-gold/20 rounded-3xl p-10 flex flex-col items-center justify-center text-center bg-gray-50 hover:bg-gold/5 transition-all cursor-pointer overflow-hidden relative min-h-[200px]"
                                >
                                    {formData.image ? (
                                        <img src={formData.image} alt="Preview" className="absolute inset-0 w-full h-full object-cover" />
                                    ) : (
                                        <>
                                            <Upload className="w-10 h-10 text-gold/40 mb-3 group-hover:scale-110 transition-transform" />
                                            <p className="text-sm font-medium text-charcoal">Click to select image</p>
                                            <p className="text-[10px] text-warm-gray mt-1">Recommended: 800x1000px</p>
                                        </>
                                    )}
                                </div>
                                <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*" />
                                {formData.image && (
                                    <button 
                                        type="button" 
                                        onClick={(e) => { e.stopPropagation(); setFormData({...formData, image: ''}); }}
                                        className="absolute top-10 right-2 bg-red-500 text-white p-1.5 rounded-full shadow-lg"
                                    >
                                        <X className="w-3 h-3" />
                                    </button>
                                )}
                            </div>

                            <div className="flex items-center gap-4 pt-4">
                                <button type="button" onClick={() => setShowUploadForm(false)} className="flex-1 py-4 text-xs font-black uppercase tracking-widest text-warm-gray hover:text-charcoal transition-colors">CANCEL</button>
                                <button type="submit" disabled={submitting} className="flex-[2] py-4 bg-gold hover:bg-gold-dark text-white rounded-2xl text-xs font-black uppercase tracking-widest shadow-xl transition-all disabled:opacity-50 flex items-center justify-center gap-2">
                                    {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
                                    UPLOAD & SET LIVE
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
