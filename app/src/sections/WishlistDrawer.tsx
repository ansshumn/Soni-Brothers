import { X, ShoppingBag, Trash2, Heart } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';

interface WishlistDrawerProps {
    isOpen: boolean;
    onClose: () => void;
    onProductClick: (product: any) => void;
    onShopClick?: () => void;
    theme?: 'default' | 'maysha';
}

export default function WishlistDrawer({ isOpen, onClose, onProductClick, onShopClick, theme }: WishlistDrawerProps) {
    const { wishlistItems, removeFromWishlist } = useWishlist();
    const { addToCart } = useCart();

    const isMaysha = theme === 'maysha';
    const t = {
        bg: isMaysha ? 'bg-[#1A1520]' : 'bg-white',
        textMain: isMaysha ? 'text-white' : 'text-charcoal',
        textAccent: isMaysha ? 'text-[#B8A9D4]' : 'text-gold',
        textMuted: isMaysha ? 'text-white/50' : 'text-warm-gray',
        borderLight: isMaysha ? 'border-white/10' : 'border-light-gray/20',
        iconBg: isMaysha ? 'bg-[#B8A9D4]/10' : 'bg-light-gray/20',
        cardBg: isMaysha ? 'bg-white/5' : 'bg-light-gray/10',
        btnPrimary: isMaysha 
            ? 'bg-gradient-to-r from-[#B8A9D4] to-[#D4A9B8] text-[#1A1520] hover:shadow-[0_8px_30px_rgba(184,169,212,0.3)] transition-all'
            : 'bg-charcoal text-white hover:bg-gold transition-colors',
    };

    if (!isOpen) return null;

    return (
        <>
            <div
                className={`fixed inset-0 ${isMaysha ? 'bg-[#0D0A12]/80' : 'bg-charcoal/40'} backdrop-blur-sm z-50 transition-opacity`}
                onClick={onClose}
            />

            <div className={`fixed right-0 top-0 h-full w-[85%] sm:w-[400px] ${t.bg} z-50 shadow-2xl flex flex-col animate-in slide-in-from-right duration-300`}>
                {/* Header */}
                <div className={`flex items-center justify-between p-6 border-b ${t.borderLight}`}>
                    <div>
                        <h2 className={`font-serif text-2xl ${t.textMain}`}>Your Wishlist</h2>
                        <p className={`text-sm ${t.textMuted} mt-1`}>{wishlistItems.length} items</p>
                    </div>
                    <button
                        onClick={onClose}
                        className={`p-2 ${t.iconBg} rounded-full transition-colors`}
                    >
                        <X className={`w-5 h-5 ${t.textMain}`} />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6">
                    {wishlistItems.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                            <div className={`w-16 h-16 rounded-full ${t.iconBg} flex items-center justify-center mb-2`}>
                                <Heart className={`w-6 h-6 ${t.textMuted}`} />
                            </div>
                            <h3 className={`font-serif text-xl ${t.textMain}`}>Your wishlist is empty</h3>
                            <p className={`${t.textMuted} text-sm max-w-[250px]`}>
                                Save your favorite pieces here to easily find them later.
                            </p>
                            <button
                                onClick={() => {
                                    if (onShopClick) onShopClick();
                                    onClose();
                                }}
                                className={`mt-4 px-8 py-3 rounded-full text-sm font-bold tracking-wider ${t.btnPrimary}`}
                            >
                                DISCOVER JEWELLERY
                            </button>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {wishlistItems.map((item) => (
                                <div key={item.id} className="flex gap-4 group">
                                    <div
                                        onClick={() => {
                                            onProductClick(item);
                                            onClose();
                                        }}
                                        className={`w-20 h-20 sm:w-24 sm:h-24 rounded-lg overflow-hidden ${t.cardBg} flex-shrink-0 cursor-pointer border ${t.borderLight}`}
                                    >
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        />
                                    </div>

                                    <div className="flex-1 flex flex-col justify-between py-1">
                                        <div>
                                            <div className="flex justify-between items-start gap-2">
                                                <h4
                                                    onClick={() => {
                                                        onProductClick(item);
                                                        onClose();
                                                    }}
                                                    className={`font-serif ${t.textMain} leading-tight cursor-pointer hover:${t.textAccent} transition-colors text-sm sm:text-base`}
                                                >
                                                    {item.name}
                                                </h4>
                                                <button
                                                    onClick={() => removeFromWishlist(item.id)}
                                                    className={`p-1 ${t.textMuted} hover:text-red-500 transition-colors`}
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                            <p className={`${t.textAccent} font-medium mt-1 text-sm sm:text-base`}>₹{item.price.toLocaleString()}</p>
                                        </div>

                                        <button
                                            onClick={() => {
                                                addToCart({
                                                    id: item.id,
                                                    name: item.name,
                                                    price: item.price,
                                                    image: item.image
                                                });
                                                removeFromWishlist(item.id);
                                            }}
                                            className={`flex items-center gap-2 text-xs font-bold tracking-wider ${t.textMain} hover:${t.textAccent} transition-colors mt-2 uppercase`}
                                        >
                                            <ShoppingBag className="w-3.5 h-3.5" />
                                            Move to Cart
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}
