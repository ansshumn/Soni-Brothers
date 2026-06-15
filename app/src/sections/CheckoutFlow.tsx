import React, { useState } from 'react';
import { ShieldCheck, Truck, CreditCard, ChevronRight, CheckCircle2, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

interface CheckoutFlowProps {
    isOpen: boolean;
    onClose: () => void;
    totalAmount: number;
}

export default function CheckoutFlow({ isOpen, onClose, totalAmount }: CheckoutFlowProps) {
    const { cartItems, clearCart } = useCart();
    const { user } = useAuth();
    const [step, setStep] = useState<'address' | 'payment' | 'confirm'>('address');
    const [isProcessing, setIsProcessing] = useState(false);
    
    const [address, setAddress] = useState({
        fullName: user?.name || '',
        email: user?.email || '',
        phone: user?.phone || '',
        street: '',
        city: '',
        pincode: ''
    });

    if (!isOpen) return null;

    const handlePlaceOrder = async () => {
        setIsProcessing(true);
        try {
            const token = localStorage.getItem('soni_token');
            const headers: any = {
                'Content-Type': 'application/json'
            };
            if (token) {
                headers['Authorization'] = `Bearer ${token}`;
            }

            const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/orders${!token ? '/guest' : ''}`, {
                method: 'POST',
                headers,
                body: JSON.stringify({
                    items: cartItems,
                    totalAmount,
                    shippingAddress: address
                })
            });

            if (!response.ok) {
                const errData = await response.json();
                throw new Error(errData.message || "Failed to place order");
            }

            setStep('confirm');
            setTimeout(() => {
                clearCart();
            }, 500);
        } catch (error) {
            console.error("Order error:", error);
            alert(error instanceof Error ? error.message : "Something went wrong while placing the order.");
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-end bg-charcoal/60 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-white w-full max-w-2xl h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-500 overflow-hidden">
                
                {/* Header */}
                <div className="p-8 border-b border-light-gray/20 flex items-center justify-between">
                    <button onClick={onClose} className="flex items-center gap-2 text-warm-gray hover:text-gold transition-colors font-bold uppercase tracking-widest text-[10px]">
                        <ArrowLeft className="w-4 h-4" /> Back to Bag
                    </button>
                    <div className="flex items-center gap-4">
                        {['address', 'payment', 'confirm'].map((s, i) => (
                            <div key={s} className="flex items-center gap-2">
                                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${step === s ? 'bg-gold text-white' : 'bg-ivory text-warm-gray'}`}>
                                    {i + 1}
                                </div>
                                {i < 2 && <div className="w-8 h-[1px] bg-gold/20" />}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex-1 overflow-auto p-12 scrollbar-hide">
                    {step === 'address' && (
                        <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-500">
                            <div className="space-y-2">
                                <h2 className="font-serif text-4xl text-charcoal">Shipping Details</h2>
                                <p className="text-warm-gray italic text-sm">Where should we send your luxury pieces?</p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest font-black text-warm-gray">Full Name</label>
                                    <input autoComplete="name" required value={address.fullName} onChange={e => setAddress({...address, fullName: e.target.value})} className="w-full border-0 border-b border-gold/20 focus:border-gold py-2 text-sm focus:ring-0 bg-transparent" placeholder="Enter name" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest font-black text-warm-gray">Phone Number</label>
                                    <input autoComplete="tel" required value={address.phone} onChange={e => setAddress({...address, phone: e.target.value})} className="w-full border-0 border-b border-gold/20 focus:border-gold py-2 text-sm focus:ring-0 bg-transparent" placeholder="+91" />
                                </div>
                                <div className="md:col-span-2 space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest font-black text-warm-gray">Street Address</label>
                                    <input autoComplete="street-address" required value={address.street} onChange={e => setAddress({...address, street: e.target.value})} className="w-full border-0 border-b border-gold/20 focus:border-gold py-2 text-sm focus:ring-0 bg-transparent" placeholder="Apt, Building, Street" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest font-black text-warm-gray">City</label>
                                    <input autoComplete="address-level2" required value={address.city} onChange={e => setAddress({...address, city: e.target.value})} className="w-full border-0 border-b border-gold/20 focus:border-gold py-2 text-sm focus:ring-0 bg-transparent" placeholder="City" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest font-black text-warm-gray">Pincode</label>
                                    <input autoComplete="postal-code" required value={address.pincode} onChange={e => setAddress({...address, pincode: e.target.value})} className="w-full border-0 border-b border-gold/20 focus:border-gold py-2 text-sm focus:ring-0 bg-transparent" placeholder="000 000" />
                                </div>
                            </div>
                        </div>
                    )}

                    {step === 'payment' && (
                        <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-500">
                            <div className="space-y-2">
                                <h2 className="font-serif text-4xl text-charcoal">Secure Payment</h2>
                                <p className="text-warm-gray italic text-sm">Every transaction is encrypted and protected.</p>
                            </div>

                            <div className="space-y-4">
                                {[
                                    { id: 'upi', label: 'UPI / Google Pay', icon: <CreditCard className="w-5 h-5" /> },
                                    { id: 'card', label: 'Credit / Debit Card', icon: <CreditCard className="w-5 h-5" /> },
                                    { id: 'cod', label: 'Cash on Delivery', icon: <Truck className="w-5 h-5" /> }
                                ].map(p => (
                                    <button key={p.id} className="w-full p-6 bg-ivory/30 rounded-2xl border border-gold/10 hover:border-gold transition-all flex items-center justify-between group">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-gold shadow-sm">{p.icon}</div>
                                            <span className="font-bold text-sm text-charcoal">{p.label}</span>
                                        </div>
                                        <div className="w-5 h-5 rounded-full border-2 border-gold/30 group-hover:border-gold flex items-center justify-center">
                                            <div className="w-2.5 h-2.5 bg-gold rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </div>
                                    </button>
                                ))}
                            </div>

                            {/* Summary Card */}
                            <div className="bg-gold/5 rounded-[2.5rem] p-10 space-y-6">
                                <div className="flex justify-between items-end border-b border-gold/10 pb-6">
                                    <div>
                                        <span className="text-[10px] uppercase font-black tracking-widest text-warm-gray block mb-2">Order Total</span>
                                        <span className="text-4xl font-serif font-bold text-gold">₹{totalAmount.toLocaleString()}</span>
                                    </div>
                                    <div className="text-right">
                                        <span className="text-[10px] text-green-600 font-bold uppercase tracking-widest block mb-1">Free Shipping</span>
                                        <span className="text-[10px] text-warm-gray">inclusive of GST</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 text-gold/60">
                                    <ShieldCheck className="w-5 h-5" />
                                    <span className="text-[10px] font-bold uppercase tracking-widest">Lifetime Guarantee & Certification Included</span>
                                </div>
                            </div>
                        </div>
                    )}

                    {step === 'confirm' && (
                        <div className="h-full flex flex-col items-center justify-center text-center space-y-8 animate-in zoom-in duration-500">
                            <div className="w-32 h-32 bg-green-50 rounded-full flex items-center justify-center text-green-500 shadow-xl shadow-green-100">
                                <CheckCircle2 className="w-16 h-16" />
                            </div>
                            <div className="space-y-4">
                                <h2 className="font-serif text-5xl text-charcoal">Masterpiece <span className="text-gold">Reserved</span></h2>
                                <p className="text-warm-gray max-w-sm mx-auto leading-relaxed">Your order <span className="font-bold text-charcoal font-sans">#SB-{Math.random().toString(36).substr(2, 6).toUpperCase()}</span> has been placed successfully. A confirmation has been sent to your email.</p>
                            </div>
                            <div className="w-24 h-[1px] bg-gold/20" />
                            <button onClick={onClose} className="px-16 py-5 bg-charcoal text-white rounded-full font-bold tracking-[0.3em] text-[10px] hover:bg-gold transition-all shadow-2xl">CONTINUE SHOPPING</button>
                        </div>
                    )}
                </div>

                {/* Footer Actions */}
                {step !== 'confirm' && (
                    <div className="p-10 border-t border-light-gray/20 bg-white">
                        {step === 'address' ? (
                            <button 
                                onClick={() => {
                                    if (address.fullName && address.phone && address.street && address.city && address.pincode) {
                                        setStep('payment');
                                    }
                                }} 
                                disabled={!address.fullName || !address.phone || !address.street || !address.city || !address.pincode}
                                className="w-full bg-gold text-white py-6 rounded-full font-bold tracking-[0.2em] text-xs shadow-2xl hover:bg-gold-dark transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                PROCEED TO PAYMENT <ChevronRight className="w-5 h-5" />
                            </button>
                        ) : (
                            <button onClick={handlePlaceOrder} disabled={isProcessing} className="w-full bg-charcoal text-white py-6 rounded-full font-bold tracking-[0.2em] text-xs shadow-2xl hover:bg-black transition-all flex items-center justify-center gap-3 disabled:opacity-70">
                                {isProcessing ? 'AUTHORIZING TRANSACTION...' : 'PLACE SECURE ORDER'}
                                {!isProcessing && <ShieldCheck className="w-5 h-5" />}
                            </button>
                        )}
                        
                        {step === 'payment' && (
                            <div className="mt-6 flex flex-col items-center justify-center gap-3 opacity-70">
                                <div className="flex items-center gap-2 text-[10px] font-bold tracking-widest text-warm-gray uppercase">
                                    <ShieldCheck className="w-4 h-4 text-green-600" />
                                    SSL Secured Checkout
                                </div>
                                <div className="flex items-center gap-4 opacity-50">
                                    <div className="text-[10px] font-black tracking-widest uppercase border border-warm-gray/30 px-3 py-1 rounded-sm text-charcoal">MasterCard</div>
                                    <div className="text-[10px] font-black tracking-widest uppercase border border-warm-gray/30 px-3 py-1 rounded-sm text-charcoal">VISA</div>
                                    <div className="text-[10px] font-black tracking-widest uppercase border border-warm-gray/30 px-3 py-1 rounded-sm text-charcoal">UPI</div>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
