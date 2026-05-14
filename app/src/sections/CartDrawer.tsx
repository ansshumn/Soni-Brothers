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
}

export default function CartDrawer({ isOpen, onClose, onProductClick, onShopClick }: CartDrawerProps) {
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
    if (!isAuthenticated) {
      setIsAuthModalOpen(true);
      return;
    }
    setIsCheckoutOpen(true);
  };

  const shipping = 0; // Example shipping
  const tax = 0; // Example tax
  const giftCharge = giftWrapEnabled ? 500 : 0;
  const discountAmount = appliedCoupon?.discountAmount || 0;
  const finalTotal = Math.max(0, cartTotal - discountAmount + giftCharge + shipping + tax);

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-charcoal/60 backdrop-blur-sm z-50 transition-opacity"
        onClick={onClose}
      />

      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-50 flex flex-col shadow-2xl animate-in slide-in-from-right duration-300">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-light-gray/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gold/10 rounded-full flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 text-gold" />
            </div>
            <div>
              <h2 className="font-serif text-xl text-charcoal leading-none">Your Bag</h2>
              <span className="text-warm-gray text-[10px] font-black uppercase tracking-widest mt-1 block">
                {cartCount} items selected
              </span>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-warm-gray hover:text-charcoal transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-6 scrollbar-hide">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-10">
              <div className="w-24 h-24 bg-ivory rounded-full flex items-center justify-center mb-6">
                <ShoppingBag className="w-10 h-10 text-gold/30" />
              </div>
              <p className="text-charcoal font-serif text-2xl mb-2">Your bag is empty</p>
              <button
                onClick={() => {
                  if (onShopClick) onShopClick();
                  onClose();
                }}
                className="w-full py-4 border-2 border-gold text-gold rounded-full font-bold tracking-widest hover:bg-gold hover:text-white transition-all"
              >
                START SHOPPING
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {cartItems.map((item) => (
                <div key={item.id} className="group flex gap-4 pb-6 border-b border-light-gray/10">
                  <div 
                    onClick={() => { onProductClick(item); onClose(); }}
                    className="w-24 h-24 bg-ivory rounded-2xl overflow-hidden flex-shrink-0 shadow-sm transition-transform group-hover:scale-105 cursor-pointer"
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
                          className="text-charcoal text-sm font-bold font-serif group-hover:text-gold transition-colors cursor-pointer"
                        >
                          {item.name}
                        </h3>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-warm-gray hover:text-red-500 transition-colors bg-white shadow-sm rounded-full p-1 opacity-0 group-hover:opacity-100"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                      
                      <div className="flex items-center gap-4 mt-2">
                         <div className="flex items-center gap-3 bg-ivory/50 px-3 py-1 rounded-full border border-gold/5">
                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="text-gold hover:scale-110 transition-transform"><Minus className="w-3 h-3" /></button>
                            <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="text-gold hover:scale-110 transition-transform"><Plus className="w-3 h-3" /></button>
                         </div>
                         <span className="text-sm font-bold text-charcoal">₹{(item.price * item.quantity).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Offers & Gift Wrap */}
              <div className="pt-6 space-y-4">
                <div className="bg-ivory/30 rounded-2xl p-6 border border-gold/5">
                  <div className="flex items-center gap-3 mb-4">
                    <Ticket className="w-4 h-4 text-gold" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-charcoal">Apply Coupons</span>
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
                        className="w-full bg-white border border-gold/10 rounded-full py-2.5 px-4 text-[10px] font-bold tracking-widest focus:ring-1 focus:ring-gold/30 uppercase"
                      />
                      {appliedCoupon && (
                        <button 
                          onClick={handleRemoveCoupon}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-black text-red-500 hover:text-red-600 underline"
                        >
                          REMOVE
                        </button>
                      )}
                    </div>
                    {!appliedCoupon && (
                      <button
                        onClick={() => handleApplyCoupon()}
                        disabled={couponLoading}
                        className="px-6 py-2.5 bg-charcoal text-white rounded-full text-xs font-bold hover:bg-gold transition-all shadow-md disabled:opacity-50"
                      >
                        {couponLoading ? '...' : 'APPLY'}
                      </button>
                    )}
                  </div>

                  {couponError && <p className="text-red-500 text-[10px] mt-2 font-bold">{couponError}</p>}
                  {couponSuccess && <p className="text-green-600 text-[10px] mt-2 font-bold">{couponSuccess}</p>}

                  {/* Available Offers Section */}
                  {availableOffers.length > 0 && (
                    <div className="mt-6 pt-6 border-t border-gold/10">
                      <h4 className="text-[10px] font-black uppercase tracking-widest text-warm-gray mb-4">Available Offers</h4>
                      <div className="space-y-3">
                        {availableOffers.map((offer) => (
                          <div 
                            key={offer.code}
                            onClick={() => {
                              setCouponCode(offer.code);
                              handleApplyCoupon(offer.code);
                            }}
                            className="group cursor-pointer p-3 bg-white border border-gold/10 rounded-xl hover:border-gold/30 transition-all active:scale-[0.98]"
                          >
                            <div className="flex items-center justify-between mb-1">
                              <span className="bg-gold/10 text-gold text-[10px] font-black px-2 py-0.5 rounded uppercase">{offer.code}</span>
                              <span className="text-[10px] font-bold text-gold uppercase tracking-tighter">Apply</span>
                            </div>
                            <p className="text-[11px] font-bold text-charcoal">{offer.title}</p>
                            <p className="text-[10px] text-warm-gray">{offer.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <label className="flex items-center justify-between p-4 bg-gold/5 rounded-2xl border border-gold/10 cursor-pointer group">
                  <div className="flex items-center gap-3">
                    <Gift className="w-4 h-4 text-gold" />
                    <div>
                      <span className="text-charcoal text-xs font-bold block leading-none">Premium Gifting</span>
                      <span className="text-warm-gray text-[10px] mt-1 block">Luxury packaging & note</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-gold font-bold text-xs">+₹500</span>
                    <input
                      type="checkbox"
                      checked={giftWrapEnabled}
                      onChange={(e) => setGiftWrapEnabled(e.target.checked)}
                      className="w-5 h-5 accent-gold cursor-pointer"
                    />
                  </div>
                </label>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="p-8 border-t border-light-gray/20 bg-white space-y-6">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-warm-gray text-xs font-medium uppercase tracking-widest">Bag Subtotal</span>
                <span className="text-charcoal font-bold">₹{cartTotal.toLocaleString()}</span>
              </div>
              {giftWrapEnabled && (
                <div className="flex justify-between items-center">
                  <span className="text-warm-gray text-xs font-medium uppercase tracking-widest">Gift Packaging</span>
                  <span className="text-charcoal font-bold">₹500</span>
                </div>
              )}
              {appliedCoupon && (
                <div className="flex justify-between items-center text-green-600">
                  <span className="text-xs uppercase tracking-widest">Coupon Applied ({appliedCoupon.code})</span>
                  <span className="font-bold">-₹{appliedCoupon.discountAmount.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between items-end pt-2">
                <div>
                  <span className="text-charcoal font-black text-xs uppercase tracking-widest block mb-1">Total Amount</span>
                  <span className="text-warm-gray text-[10px]">inclusive of all taxes & GST</span>
                </div>
                <span className="text-gold text-3xl font-serif font-bold">
                  ₹{finalTotal.toLocaleString()}
                </span>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              className="w-full bg-gold hover:bg-gold-dark text-white py-5 rounded-full font-bold tracking-widest shadow-xl"
            >
              PROCEED TO CHECKOUT
            </button>
          </div>
        )}
      </div>

      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />

      <CheckoutFlow 
        isOpen={isCheckoutOpen} 
        onClose={() => setIsCheckoutOpen(false)} 
        totalAmount={finalTotal} 
      />
    </>
  );
}
