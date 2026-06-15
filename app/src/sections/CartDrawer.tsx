import { X, ShoppingBag, Trash2, Plus, Minus, ChevronRight, Shield, ArrowRight, Gift, Ticket, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useState, useEffect } from 'react';
import { AuthModal } from '../components/AuthModal';
import CheckoutFlow from './CheckoutFlow';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onProductClick: (product: any) => void;
  onShopClick?: () => void;
  theme?: 'default' | 'maysha';
}

export default function CartDrawer({ isOpen, onClose, onProductClick, onShopClick, theme }: CartDrawerProps) {
  const { cartItems, removeFromCart, updateQuantity, updateItem, cartTotal, cartCount, clearCart } = useCart();
  const { user, token, isAuthenticated } = useAuth();
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string, discountAmount: number, type: string, value: number } | null>(null);
  const [couponLoading, setCouponLoading] = useState(false);
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');
  const [availableOffers, setAvailableOffers] = useState<any[]>([
    {
      code: 'SAVE10',
      title: '10% OFF',
      description: 'On orders above ₹999'
    },
    {
      code: 'FLAT500',
      title: 'Flat ₹500 OFF',
      description: 'On orders above ₹4999'
    },
    {
      code: 'WELCOME50',
      title: 'First Order Special',
      description: 'Special discount for your first order'
    }
  ]);
  const [giftWrapEnabled, setGiftWrapEnabled] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [successOrder, setSuccessOrder] = useState<any>(null);
  const [showOffers, setShowOffers] = useState(true);

  useEffect(() => {
    const fetchOffers = async () => {
      try {
        const res = await fetch('/api/coupon/available');
        const data = await res.json();
        if (res.ok) setAvailableOffers(data || []);
      } catch (err) {
        console.error('Failed to fetch offers');
      }
    };
    fetchOffers();
  }, []);

  useEffect(() => {
    const handleTriggerCheckout = () => {
      setIsCheckoutOpen(true);
    };
    window.addEventListener('cart-trigger-checkout', handleTriggerCheckout);
    return () => {
      window.removeEventListener('cart-trigger-checkout', handleTriggerCheckout);
    };
  }, []);

  const handleApplyCoupon = async (codeToApply?: string) => {
    const code = codeToApply || couponCode;
    if (!code) return;

    setCouponLoading(true);
    setCouponError('');
    setCouponSuccess('');

    try {
      const res = await fetch('/api/coupon/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          code: code.toUpperCase(), 
          cartTotal,
          userId: (user as any)?._id

        })
      });
      const data = await res.json();
      if (res.ok) {
        setAppliedCoupon(data.coupon);
        setCouponSuccess(data.message);
        setCouponCode('');
      } else {
        setCouponError(data.message || 'Invalid coupon code.');
      }
    } catch (err: any) {
      console.error('Coupon Apply Error:', err);
      setCouponError(`Error: ${err.message || 'Connection failed'}`);
    } finally {
      setCouponLoading(false);
    }
  };

  const handleRemoveCoupon = async () => {
    try {
      await fetch('/api/coupon/remove', { method: 'POST' });
      setAppliedCoupon(null);
      setCouponSuccess('');
      setCouponError('');
    } catch (err) {
      console.error('Error removing coupon');
    }
  };

  const handleCheckout = () => {
    setIsCheckoutOpen(true);
  };

  const shipping = 0; // Example shipping
  const tax = 0; // Example tax
  const giftCharge = giftWrapEnabled ? 500 : 0;
  const discountAmount = appliedCoupon?.discountAmount || 0;
  const finalTotal = Math.max(0, cartTotal - discountAmount + giftCharge + shipping + tax);

  const isMaysha = theme === 'maysha';
  const t = {
    bg: isMaysha ? 'bg-[#1A1520]' : 'bg-white',
    textMain: isMaysha ? 'text-white' : 'text-charcoal',
    textAccent: isMaysha ? 'text-[#B8A9D4]' : 'text-gold',
    textMuted: isMaysha ? 'text-white/50' : 'text-warm-gray',
    borderLight: isMaysha ? 'border-white/10' : 'border-light-gray/20',
    borderStrong: isMaysha ? 'border-white/20' : 'border-gold/10',
    iconBg: isMaysha ? 'bg-[#B8A9D4]/10' : 'bg-gold/10',
    cardBg: isMaysha ? 'bg-white/5' : 'bg-ivory',
    inputBg: isMaysha ? 'bg-[#0D0A12]' : 'bg-white',
    btnPrimary: isMaysha 
      ? 'bg-gradient-to-r from-[#B8A9D4] to-[#D4A9B8] text-[#1A1520] hover:shadow-[0_8px_30px_rgba(184,169,212,0.3)] transition-all border-0'
      : 'bg-gold hover:bg-gold-dark text-white border-0 transition-all',
    btnOutline: isMaysha
      ? 'border-2 border-[#B8A9D4] text-[#B8A9D4] hover:bg-[#B8A9D4] hover:text-[#1A1520] transition-all'
      : 'border-2 border-gold text-gold hover:bg-gold hover:text-white transition-all',
    offerBg: isMaysha ? 'bg-[#0D0A12] hover:border-[#B8A9D4]/30' : 'bg-white hover:border-gold/30',
  };

  return (
    <>
      {isOpen && (
        <>
      <div
        className={`fixed inset-0 ${isMaysha ? 'bg-[#0D0A12]/80' : 'bg-charcoal/60'} backdrop-blur-sm z-50 transition-opacity`}
        onClick={onClose}
      />

      <div className={`fixed right-0 top-0 h-full w-full max-w-md ${t.bg} z-50 flex flex-col shadow-2xl animate-in slide-in-from-right duration-300`}>
        {/* Header */}
        <div className={`flex items-center justify-between p-6 border-b ${t.borderLight}`}>
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 ${t.iconBg} rounded-full flex items-center justify-center`}>
              <ShoppingBag className={`w-5 h-5 ${t.textAccent}`} />
            </div>
            <div>
              <h2 className={`font-serif text-xl ${t.textMain} leading-none`}>Your Bag</h2>
              <span className={`${t.textMuted} text-[10px] font-black uppercase tracking-widest mt-1 block`}>
                {cartCount} items selected
              </span>
            </div>
          </div>
          <button onClick={onClose} aria-label="Close cart" className={`p-2 ${t.textMuted} hover:${t.textMain} transition-colors`}>
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-6 scrollbar-hide">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-10">
              <div className="w-32 h-32 rounded-full overflow-hidden mb-8 shadow-xl shadow-gold/10 border border-gold/20">
                <img src="/images/campaign_portrait.jpg" alt="Empty Bag Inspiration" className="w-full h-full object-cover grayscale opacity-80 hover:grayscale-0 transition-all duration-700" />
              </div>
              <h3 className={`${t.textMain} font-serif text-3xl mb-3`}>Your Bag is <span className="text-[#C9A14A] italic">Empty</span></h3>
              <p className={`${t.textMuted} text-sm mb-10 leading-relaxed`}>
                "True luxury takes time to discover. Explore our masterfully crafted collections."
              </p>
              <button
                onClick={() => {
                  if (onShopClick) onShopClick();
                  onClose();
                }}
                className={`w-full py-4 ${t.btnOutline} rounded-full font-bold tracking-widest uppercase text-xs`}
              >
                Discover Collections
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {cartItems.map((item) => (
                <div key={item.id} className={`group flex gap-4 pb-6 border-b ${t.borderLight}`}>
                  <div 
                    onClick={() => { onProductClick(item); onClose(); }}
                    className={`w-24 h-24 ${t.cardBg} rounded-2xl overflow-hidden flex-shrink-0 shadow-sm transition-transform group-hover:scale-105 cursor-pointer border ${t.borderLight}`}
                  >
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover" 
                      onError={(e) => {
                        e.currentTarget.src = '/images/placeholder.jpg';
                      }}
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between mb-1">
                        <h3 
                          onClick={() => { onProductClick(item); onClose(); }}
                          className={`${t.textMain} text-sm font-bold font-serif hover:${t.textAccent} transition-colors cursor-pointer`}
                        >
                          {item.name}
                        </h3>
                        <button
                          aria-label={`Remove ${item.name} from cart`}
                          onClick={() => removeFromCart(item.id)}
                          className={`${t.textMuted} hover:text-red-500 transition-colors ${t.bg} shadow-sm rounded-full p-1 opacity-0 group-hover:opacity-100 border ${t.borderLight}`}
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                      
                      <div className="flex flex-col gap-0.5 mb-2">
                        {item.metal && <p className={`${t.textMuted} text-[10px]`}>Metal: {item.metal}</p>}
                        {item.size && <p className={`${t.textMuted} text-[10px]`}>Size: {item.size}</p>}
                        {item.weight && <p className={`${t.textMuted} text-[10px]`}>Weight: {item.weight}</p>}
                      </div>
                      
                      <div className="flex items-center gap-4 mt-2">
                         <div className={`flex items-center gap-3 ${t.cardBg} px-3 py-1 rounded-full border ${t.borderLight}`}>
                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className={`${t.textAccent} hover:scale-110 transition-transform`}><Minus className="w-3 h-3" /></button>
                            <span className={`text-xs font-bold w-4 text-center ${t.textMain}`}>{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className={`${t.textAccent} hover:scale-110 transition-transform`}><Plus className="w-3 h-3" /></button>
                         </div>
                         <span className={`text-sm font-bold ${t.textMain}`}>₹{(item.price * item.quantity).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Offers & Gift Wrap */}
              <div className="pt-6 space-y-4">
                <div className={`${t.cardBg} rounded-2xl p-6 border ${t.borderLight}`}>
                  <div className="flex items-center gap-3 mb-4">
                    <Ticket className={`w-4 h-4 ${t.textAccent}`} />
                    <span className={`text-[10px] font-black uppercase tracking-widest ${t.textMain}`}>Apply Coupons</span>
                  </div>
                  
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <input
                        type="text"
                        value={couponCode}
                        onChange={(e) => {
                          setCouponCode(e.target.value);
                          setCouponError('');
                        }}
                        placeholder="ENTER CODE"
                        className={`w-full ${t.inputBg} border ${t.borderStrong} rounded-full py-2.5 px-4 text-[10px] font-bold tracking-widest focus:ring-1 ${isMaysha ? 'focus:ring-[#B8A9D4]/50' : 'focus:ring-gold/30'} uppercase ${t.textMain}`}
                      />
                      {appliedCoupon && (
                        <button 
                          onClick={handleRemoveCoupon}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-black text-red-500 hover:text-red-400 underline"
                        >
                          REMOVE
                        </button>
                      )}
                    </div>
                    {!appliedCoupon && (
                      <button
                        onClick={() => handleApplyCoupon()}
                        disabled={couponLoading}
                        className={`px-6 py-2.5 ${t.textMain} ${t.iconBg} border ${t.borderStrong} rounded-full text-xs font-bold hover:scale-105 transition-all disabled:opacity-50`}
                      >
                        {couponLoading ? '...' : 'APPLY'}
                      </button>
                    )}
                  </div>

                  {couponError && <p className="text-red-500 text-[10px] mt-2 font-bold">{couponError}</p>}
                  {couponSuccess && <p className="text-green-600 text-[10px] mt-2 font-bold">{couponSuccess}</p>}

                  {/* Available Offers Section */}
                  {availableOffers.length > 0 && (
                    <div className={`mt-6 pt-6 border-t ${t.borderLight}`}>
                      <h4 className={`text-[10px] font-black uppercase tracking-widest ${t.textMuted} mb-4`}>Available Offers</h4>
                      <div className="space-y-3">
                        {availableOffers.map((offer) => (
                          <div 
                            key={offer.code}
                            onClick={() => {
                              setCouponCode(offer.code);
                              handleApplyCoupon(offer.code);
                            }}
                            className={`group cursor-pointer p-3 ${t.offerBg} border ${t.borderStrong} rounded-xl transition-all active:scale-[0.98]`}
                          >
                            <div className="flex items-center justify-between mb-1">
                              <span className={`${t.iconBg} ${t.textAccent} text-[10px] font-black px-2 py-0.5 rounded uppercase`}>{offer.code}</span>
                              <span className={`text-[10px] font-bold ${t.textAccent} uppercase tracking-tighter`}>Apply</span>
                            </div>
                            <p className={`text-[11px] font-bold ${t.textMain}`}>{offer.title}</p>
                            <p className={`text-[10px] ${t.textMuted}`}>{offer.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <label className={`flex items-center justify-between p-4 ${t.iconBg} rounded-2xl border ${t.borderStrong} cursor-pointer group`}>
                  <div className="flex items-center gap-3">
                    <Gift className={`w-4 h-4 ${t.textAccent}`} />
                    <div>
                      <span className={`${t.textMain} text-xs font-bold block leading-none`}>Premium Gifting</span>
                      <span className={`${t.textMuted} text-[10px] mt-1 block`}>Luxury packaging & note</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`${t.textAccent} font-bold text-xs`}>+₹500</span>
                    <input
                      type="checkbox"
                      checked={giftWrapEnabled}
                      onChange={(e) => setGiftWrapEnabled(e.target.checked)}
                      className={`w-5 h-5 cursor-pointer ${isMaysha ? 'accent-[#B8A9D4]' : 'accent-gold'}`}
                    />
                  </div>
                </label>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className={`p-8 border-t ${t.borderLight} ${t.bg} space-y-6`}>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className={`${t.textMuted} text-xs font-medium uppercase tracking-widest`}>Bag Subtotal</span>
                <span className={`${t.textMain} font-bold`}>₹{cartTotal.toLocaleString()}</span>
              </div>
              {giftWrapEnabled && (
                <div className="flex justify-between items-center">
                  <span className={`${t.textMuted} text-xs font-medium uppercase tracking-widest`}>Gift Packaging</span>
                  <span className={`${t.textMain} font-bold`}>₹500</span>
                </div>
              )}
              
              <div className="flex justify-between items-center pb-2 border-b border-dashed border-gray-300">
                <span className={`${t.textMuted} text-xs font-medium uppercase tracking-widest`}>Shipping</span>
                <span className="font-bold text-green-600">FREE</span>
              </div>
              
              {appliedCoupon && (
                <div className="flex justify-between items-center text-green-600 bg-green-50 p-2 rounded-lg">
                  <span className="text-xs uppercase font-bold tracking-widest">Total Savings ({appliedCoupon.code})</span>
                  <span className="font-black">-₹{appliedCoupon.discountAmount.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between items-end pt-2">
                <div>
                  <span className={`${t.textMain} font-black text-xs uppercase tracking-widest block mb-1`}>Total Amount</span>
                  <span className={`${t.textMuted} text-[10px]`}>inclusive of all taxes & GST</span>
                </div>
                <span className={`${t.textAccent} text-3xl font-serif font-bold`}>
                  ₹{finalTotal.toLocaleString()}
                </span>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-3 space-y-2 border border-gray-100">
              <p className="text-[10px] text-gray-600 font-medium flex items-center justify-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                Estimated Delivery: 3-5 Business Days
              </p>
              <p className="text-[10px] text-gray-500 text-center">
                14-Day Easy Returns & Exchanges
              </p>
            </div>

            <button
              onClick={handleCheckout}
              className={`w-full ${t.btnPrimary} py-5 rounded-full font-bold tracking-widest shadow-xl uppercase`}
            >
              PROCEED TO CHECKOUT
            </button>
            
            <button 
              onClick={onClose}
              className="w-full text-center text-xs font-bold uppercase tracking-widest text-warm-gray hover:text-gold transition-colors underline underline-offset-4"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  )}

      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />

      <CheckoutFlow 
        isOpen={isCheckoutOpen} 
        onClose={() => setIsCheckoutOpen(false)} 
        totalAmount={finalTotal} 
      />
    </>
  );
}
