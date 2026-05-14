import React, { useState } from 'react';

import { X, MapPin, Phone, User, Landmark } from 'lucide-react';

interface Address {
    _id?: string;
    name: string;
    phone: string;
    street: string;
    city: string;
    state: string;
    pinCode: string;
    isDefault: boolean;
}

interface AddressModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (address: Address) => void;
    initialData?: Address | null;
    savingAddress?: boolean;
}


export default function AddressModal({ isOpen, onClose, onSave, initialData, savingAddress }: AddressModalProps) {

    const [formData, setFormData] = useState<Address>(initialData || {
        name: '',
        phone: '',
        street: '',
        city: '',
        state: '',
        pinCode: '',
        isDefault: false
    });

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 py-10">
            {/* Backdrop */}
            <div className="absolute inset-0 bg-charcoal/60 backdrop-blur-sm animate-in fade-in duration-300" onClick={onClose} />
            
            {/* Modal Content */}
            <div className="relative w-full max-w-xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in slide-in-from-bottom-4 duration-500">
                <div className="absolute top-6 right-6">
                    <button onClick={onClose} className="p-2 hover:bg-gold/10 rounded-full transition-colors text-charcoal/40 hover:text-gold">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <div className="p-8 lg:p-12">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="w-12 h-12 rounded-2xl bg-gold/10 flex items-center justify-center text-gold">
                            <MapPin className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="font-serif text-2xl text-charcoal">{initialData ? 'Edit' : 'Add New'} Address</h3>
                            <p className="text-xs text-warm-gray">Secure your delivery with a verified address</p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-[10px] uppercase tracking-widest font-bold text-warm-gray ml-1">Full Name</label>
                                <div className="relative">
                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/60" />
                                    <input
                                        required
                                        type="text"
                                        placeholder="Enter name"
                                        className="w-full bg-ivory/20 border border-gold/10 rounded-xl py-3 pl-11 pr-4 text-sm focus:outline-none focus:border-gold transition-all"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] uppercase tracking-widest font-bold text-warm-gray ml-1">Phone Number</label>
                                <div className="relative">
                                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/60" />
                                    <input
                                        required
                                        type="tel"
                                        placeholder="10-digit number"
                                        className="w-full bg-ivory/20 border border-gold/10 rounded-xl py-3 pl-11 pr-4 text-sm focus:outline-none focus:border-gold transition-all"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] uppercase tracking-widest font-bold text-warm-gray ml-1">Street Address</label>
                            <input
                                required
                                type="text"
                                placeholder="House No, Building, Area"
                                className="w-full bg-ivory/20 border border-gold/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-gold transition-all"
                                value={formData.street}
                                onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                            />
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                            <div className="space-y-2">
                                <label className="text-[10px] uppercase tracking-widest font-bold text-warm-gray ml-1">City</label>
                                <input
                                    required
                                    type="text"
                                    placeholder="City"
                                    className="w-full bg-ivory/20 border border-gold/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-gold transition-all"
                                    value={formData.city}
                                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] uppercase tracking-widest font-bold text-warm-gray ml-1">State</label>
                                <input
                                    required
                                    type="text"
                                    placeholder="State"
                                    className="w-full bg-ivory/20 border border-gold/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-gold transition-all"
                                    value={formData.state}
                                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                                />
                            </div>
                            <div className="col-span-2 md:col-span-1 space-y-2">
                                <label className="text-[10px] uppercase tracking-widest font-bold text-warm-gray ml-1">Pin Code</label>
                                <input
                                    required
                                    type="text"
                                    placeholder="6-digit code"
                                    className="w-full bg-ivory/20 border border-gold/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-gold transition-all"
                                    value={formData.pinCode}
                                    onChange={(e) => setFormData({ ...formData, pinCode: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="flex items-center gap-3 py-2 cursor-pointer group" onClick={() => setFormData({...formData, isDefault: !formData.isDefault})}>
                            <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all
                                ${formData.isDefault ? 'bg-gold border-gold' : 'border-gold/30'}`}>
                                {formData.isDefault && <X className="w-3 h-3 text-white rotate-45" />}
                            </div>
                            <span className="text-sm text-charcoal/60 group-hover:text-charcoal transition-colors">Set as default address</span>
                        </div>

                        <div className="pt-6 flex gap-4">
                            <button
                                type="button"
                                onClick={onClose}
                                className="flex-1 py-4 border border-gold/20 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-gold/5 transition-all"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={savingAddress}
                                className="flex-2 px-12 py-4 bg-charcoal text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-gold transition-all shadow-xl shadow-charcoal/10 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {savingAddress ? 'Saving...' : 'Save Address'}
                            </button>

                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
