import React, { useEffect, useState } from 'react';
import { Gift, Search, Plus, Calendar, CheckCircle, XCircle, Copy } from 'lucide-react';

export default function GiftCards() {
    const [giftCards, setGiftCards] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [formData, setFormData] = useState({ customCode: '', value: 1000, expiryDays: 30, description: '', isPublic: false });

    useEffect(() => {
        const fetchGiftCards = async () => {
            try {
                const token = localStorage.getItem('soni_token');
                const res = await fetch('http://localhost:5000/api/gift-cards', { // Need endpoint
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                const data = await res.json();
                if (res.ok) setGiftCards(data || []);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchGiftCards();
    }, []);

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        // API call to create gift card...
        const token = localStorage.getItem('soni_token');
        const res = await fetch('http://localhost:5000/api/gift-cards', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
            body: JSON.stringify(formData)
        });
        if (res.ok) {
            alert('Coupon Created!');
            setShowCreateModal(false);
            // Refresh logic...
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center bg-white p-6 rounded-2xl border border-gold/10 shadow-sm">
                <div>
                    <h2 className="font-serif text-3xl text-charcoal">Coupon Management</h2>
                    <p className="text-xs text-warm-gray mt-1">Generate and track promotional coupons for Soni Brothers.</p>
                </div>
                <button
                    onClick={() => setShowCreateModal(true)}
                    className="px-6 py-3 bg-gold hover:bg-gold-dark text-white rounded-full font-bold tracking-widest flex items-center gap-2 shadow-lg transition-transform hover:scale-105"
                >
                    <Plus className="w-5 h-5" /> GENERATE COUPON
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {giftCards.length > 0 ? giftCards.map(card => (
                    <div key={card._id} className="bg-gradient-to-br from-[#1a1a1a] to-[#333333] text-white rounded-2xl p-6 relative overflow-hidden shadow-2xl group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-gold opacity-10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
                        <div className="flex justify-between items-start mb-10">
                            <div className="w-10 h-10 bg-gold/20 rounded-lg flex items-center justify-center text-gold"><Gift className="w-6 h-6" /></div>
                            <span className="font-serif text-xl">₹{card.value?.toLocaleString()}</span>
                        </div>
                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <span className="text-[10px] font-black uppercase tracking-[.2em] text-gold">Promotional Coupon Code</span>
                                <button className="text-gold/50 hover:text-gold transition-colors"><Copy className="w-3 h-3" /></button>
                            </div>
                            <div className="font-serif text-2xl tracking-[.15em]">{card.code}</div>
                        </div>
                        <div className="mt-8 pt-6 border-t border-white/10 flex justify-between items-center text-[10px] uppercase font-bold tracking-widest">
                            <div className="flex items-center gap-2">
                                {card.isUsed ? <XCircle className="w-3 h-3 text-red-500" /> : <CheckCircle className="w-3 h-3 text-green-500" />}
                                {card.isUsed ? 'REDEEMED' : 'ACTIVE'}
                            </div>
                            <div className="flex items-center gap-2 text-warm-gray">
                                <Calendar className="w-3 h-3" /> EXP: {new Date(card.expiryDate).toLocaleDateString()}
                            </div>
                        </div>
                    </div>
                )) : (
                    <div className="col-span-full py-20 bg-white border border-dashed border-gold/20 rounded-3xl text-center">
                        <Gift className="w-16 h-16 text-gold/20 mx-auto mb-4" />
                        <h3 className="font-serif text-xl text-charcoal">No Coupons Issued</h3>
                        <p className="text-xs text-warm-gray mb-8">Start issuing coupons to reward your best customers.</p>
                        <button onClick={() => setShowCreateModal(true)} className="px-8 py-3 bg-charcoal text-white rounded-full font-bold hover:bg-gold transition-colors">ISSUE FIRST COUPON</button>
                    </div>
                )}
            </div>

            {/* Create Modal (Simple) */}
            {showCreateModal && (
                <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl p-8 max-w-sm w-full animate-in zoom-in duration-200">
                        <h3 className="font-serif text-2xl mb-6">Issue New Coupon</h3>
                        <form onSubmit={handleCreate} className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold uppercase mb-1">Custom Code (Optional)</label>
                                <input type="text" placeholder="e.g. WELCOME10" value={formData.customCode || ''} onChange={e => setFormData({ ...formData, customCode: e.target.value.toUpperCase() })} className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg" />
                                <p className="text-[9px] text-warm-gray mt-1">Leave blank to auto-generate a secure code.</p>
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase mb-1">Card Value (₹)</label>
                                <input type="number" required value={formData.value} onChange={e => setFormData({ ...formData, value: Number(e.target.value) })} className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg" />
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase mb-1">Expiry (Days)</label>
                                <input type="number" required value={formData.expiryDays} onChange={e => setFormData({ ...formData, expiryDays: Number(e.target.value) })} className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg" />
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase mb-1">Description (Optional)</label>
                                <input type="text" placeholder="e.g. Special Diwali Discount" value={formData.description || ''} onChange={e => setFormData({ ...formData, description: e.target.value })} className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg" />
                            </div>
                            <div className="flex items-center gap-2">
                                <input type="checkbox" id="isPublic" checked={formData.isPublic || false} onChange={e => setFormData({ ...formData, isPublic: e.target.checked })} className="w-4 h-4 accent-gold" />
                                <label htmlFor="isPublic" className="text-xs font-bold uppercase cursor-pointer">Make Public (Show to all users)</label>
                            </div>
                            <div className="flex gap-4 pt-4">
                                <button type="button" onClick={() => setShowCreateModal(false)} className="flex-1 py-3 text-charcoal font-bold hover:bg-gray-100 rounded-lg">CANCEL</button>
                                <button type="submit" className="flex-1 py-3 bg-gold text-white font-bold rounded-lg shadow-gold/20 shadow-lg">CREATE</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
