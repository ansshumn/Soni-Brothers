import type { Product } from '../data/products';
import { ShoppingBag, Heart, ExternalLink } from 'lucide-react';
import { useCart } from '../../../context/CartContext';
import { useWishlist } from '../../../context/WishlistContext';

interface GiftingGridProps {
    products: Product[];
    isLoading?: boolean;
}

export default function GiftingGrid({ products, isLoading }: GiftingGridProps) {
    const { addToCart } = useCart();
    const { toggleWishlist, isInWishlist } = useWishlist();

    if (isLoading) {
        return (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
                {[1, 2, 3, 4, 5, 6].map(i => (
                    <div key={i} className="animate-pulse bg-ivory/30 rounded-2xl h-[400px]" />
                ))}
            </div>
        );
    }

    if (products.length === 0) {
        return (
            <div className="col-span-full py-20 text-center animate-in fade-in slide-in-from-bottom-4">
                <h3 className="font-serif text-2xl text-charcoal mb-2">No gifts found</h3>
                <p className="text-warm-gray">Try adjusting your filters or search terms.</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
            {products.map((p) => (
                <div key={p.id} className="group bg-white rounded-3xl overflow-hidden border border-gold/5 hover:border-gold/20 transition-all duration-500 hover:shadow-2xl animate-in fade-in zoom-in-95 duration-500">
                    <div className="relative aspect-square overflow-hidden bg-ivory">
                        <img
                            src={p.image}
                            alt={p.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                            loading="lazy"
                        />
                        
                        {/* Hover Actions */}
                        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                            <button 
                                onClick={() => addToCart({ ...p, id: String(p.id), metal: 'Gold', size: 'Standard' })}

                                className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-charcoal hover:bg-gold hover:text-white transition-all shadow-xl transform translate-y-4 group-hover:translate-y-0 duration-500"
                            >
                                <ShoppingBag className="w-5 h-5" />
                            </button>
                            <button 
                                onClick={() => toggleWishlist({ ...p, id: String(p.id) })}
                                className={`w-12 h-12 rounded-full flex items-center justify-center transition-all shadow-xl transform translate-y-4 group-hover:translate-y-0 duration-500 delay-75 ${isInWishlist(String(p.id)) ? 'bg-gold text-white' : 'bg-white text-charcoal hover:bg-gold hover:text-white'}`}

                            >
                                <Heart className={`w-5 h-5 ${isInWishlist(String(p.id)) ? 'fill-current' : ''}`} />

                            </button>
                        </div>

                        {/* Top Badges */}
                        <div className="absolute top-4 left-4">
                            <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-[10px] font-bold uppercase tracking-widest text-gold rounded-full shadow-sm">{p.occasion}</span>
                        </div>
                    </div>
                    
                    <div className="p-6 text-left">
                        <div className="flex justify-between items-start mb-2">
                            <div>
                                <p className="text-[10px] uppercase tracking-[0.2em] text-warm-gray mb-1">{p.type}</p>
                                <h4 className="font-serif text-xl text-charcoal group-hover:text-gold transition-colors line-clamp-1">{p.name}</h4>
                            </div>
                        </div>
                        
                        <div className="flex items-center justify-between mt-6">
                            <div className="flex flex-col">
                                <span className="text-[10px] text-warm-gray uppercase tracking-widest">Price</span>
                                <span className="text-2xl font-bold text-charcoal">₹{p.price.toLocaleString()}</span>
                            </div>
                            <button className="flex items-center gap-2 text-[11px] font-bold text-gold uppercase tracking-widest hover:gap-4 transition-all group/btn">
                                Details <ExternalLink className="w-3 h-3" />
                            </button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
