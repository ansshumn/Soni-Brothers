import React, { useState, useEffect } from 'react';
import { Search, Star, ToggleLeft, ToggleRight, Loader2, CheckCircle, XCircle, Sparkles, RefreshCw } from 'lucide-react';

export default function NewArrivalsManager() {
    const [allProducts, setAllProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [togglingId, setTogglingId] = useState<string | null>(null);
    const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
    const [filterMode, setFilterMode] = useState<'all' | 'active'>('all');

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
                showToast('Failed to update product. Please try again.', 'error');
            }
        } catch (err) {
            showToast('Network error. Please try again.', 'error');
        } finally {
            setTogglingId(null);
        }
    };

    const filtered = allProducts.filter(p => {
        const matchesSearch = p.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.category?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.subcategory?.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = filterMode === 'all' || p.isNewArrival;
        return matchesSearch && matchesFilter;
    });

    const activeCount = allProducts.filter(p => p.isNewArrival).length;

    return (
        <div className="space-y-6">
            {/* Toast */}
            {toast && (
                <div className={`fixed top-6 right-6 z-50 flex items-center gap-3 px-5 py-4 rounded-xl shadow-2xl text-white text-sm font-medium transition-all animate-in slide-in-from-top-2 duration-300 ${toast.type === 'success' ? 'bg-emerald-600' : 'bg-red-600'}`}>
                    {toast.type === 'success' ? <CheckCircle className="w-5 h-5 shrink-0" /> : <XCircle className="w-5 h-5 shrink-0" />}
                    {toast.message}
                </div>
            )}

            {/* Header */}
            <div className="bg-gradient-to-r from-[#111111] to-[#2a2416] rounded-2xl p-8 text-white flex items-start justify-between">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 bg-gold/20 rounded-xl flex items-center justify-center">
                            <Sparkles className="w-5 h-5 text-gold" />
                        </div>
                        <h2 className="font-serif text-2xl text-gold">New Arrivals Manager</h2>
                    </div>
                    <p className="text-white/60 text-sm max-w-lg">
                        Toggle which products appear in the <strong className="text-white/80">New Arrivals</strong> section on the Home Page. Click the switch on any product to instantly add or remove it.
                    </p>
                </div>
                <div className="text-right">
                    <div className="text-4xl font-serif text-gold font-bold">{activeCount}</div>
                    <div className="text-white/50 text-xs uppercase tracking-widest mt-1">Currently Active</div>
                </div>
            </div>

            {/* Controls */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <div className="relative flex-1">
                    <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search by name, category..."
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                        className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-gold bg-white text-sm"
                    />
                </div>
                <div className="flex items-center bg-white border border-gray-200 rounded-xl p-1 gap-1">
                    <button
                        onClick={() => setFilterMode('all')}
                        className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${filterMode === 'all' ? 'bg-charcoal text-white' : 'text-warm-gray hover:text-charcoal'}`}
                    >
                        All Products
                    </button>
                    <button
                        onClick={() => setFilterMode('active')}
                        className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${filterMode === 'active' ? 'bg-gold text-white' : 'text-warm-gray hover:text-charcoal'}`}
                    >
                        ✨ Active ({activeCount})
                    </button>
                </div>
                <button
                    onClick={fetchProducts}
                    className="p-3 bg-white border border-gray-200 rounded-xl text-warm-gray hover:text-gold hover:border-gold transition-all"
                    title="Refresh"
                >
                    <RefreshCw className="w-4 h-4" />
                </button>
            </div>

            {/* Product Grid */}
            {loading ? (
                <div className="flex flex-col items-center justify-center py-24 text-warm-gray">
                    <Loader2 className="w-8 h-8 animate-spin mb-3 text-gold" />
                    <p className="text-sm">Loading products...</p>
                </div>
            ) : filtered.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-24 text-warm-gray">
                    <Star className="w-10 h-10 mb-3 text-gold/30" />
                    <p className="font-serif text-lg text-charcoal">No products found</p>
                    <p className="text-sm mt-1">Try adjusting your search or filter.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {filtered.map(product => {
                        const isToggling = togglingId === product._id;
                        const isActive = product.isNewArrival;
                        const img = product.images?.[0] || product.image;

                        return (
                            <div
                                key={product._id}
                                className={`relative bg-white rounded-2xl overflow-hidden border-2 transition-all duration-300 shadow-sm hover:shadow-md ${isActive ? 'border-gold shadow-gold/10' : 'border-transparent'}`}
                            >
                                {/* Active Badge */}
                                {isActive && (
                                    <div className="absolute top-3 left-3 z-10 bg-gold text-white text-[9px] font-black uppercase tracking-[0.2em] px-2 py-1 rounded-full flex items-center gap-1">
                                        <Sparkles className="w-2.5 h-2.5" /> Live
                                    </div>
                                )}

                                {/* Image */}
                                <div className="aspect-square bg-gray-50 overflow-hidden">
                                    {img ? (
                                        <img
                                            src={img.startsWith('data:') ? '/images/placeholder.jpg' : img}
                                            alt={product.name}
                                            className="w-full h-full object-cover"
                                            onError={e => { e.currentTarget.src = '/images/placeholder.jpg'; }}
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-gray-300 text-xs">No Image</div>
                                    )}
                                </div>

                                {/* Info */}
                                <div className="p-4">
                                    <p className="text-[10px] text-warm-gray uppercase tracking-widest mb-0.5">{product.category} · {product.subcategory}</p>
                                    <h4 className="font-serif text-sm text-charcoal leading-tight mb-1 line-clamp-2">{product.name}</h4>
                                    <p className="text-gold font-bold text-sm mb-3">₹{Number(product.price)?.toLocaleString('en-IN')}</p>

                                    {/* Toggle */}
                                    <button
                                        onClick={() => toggleNewArrival(product)}
                                        disabled={isToggling}
                                        className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                                            isActive
                                                ? 'bg-gold/10 text-gold border border-gold/30 hover:bg-red-50 hover:text-red-500 hover:border-red-200'
                                                : 'bg-gray-50 text-warm-gray border border-gray-200 hover:bg-gold/10 hover:text-gold hover:border-gold/30'
                                        }`}
                                    >
                                        {isToggling ? (
                                            <Loader2 className="w-4 h-4 animate-spin" />
                                        ) : isActive ? (
                                            <><ToggleRight className="w-4 h-4" /> Remove from New Arrivals</>
                                        ) : (
                                            <><ToggleLeft className="w-4 h-4" /> Add to New Arrivals</>
                                        )}
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
