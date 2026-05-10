import React, { useState } from 'react';
import { X, Send, CheckCircle2 } from 'lucide-react';

interface CorporateInquiryModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function CorporateInquiryModal({ isOpen, onClose }: CorporateInquiryModalProps) {
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
    const [formData, setFormData] = useState({
        name: '',
        company: '',
        email: '',
        phone: '',
        message: ''
    });

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('submitting');
        // Simulate API call
        setTimeout(() => {
            setStatus('success');
            setTimeout(() => {
                onClose();
                setStatus('idle');
                setFormData({ name: '', company: '', email: '', phone: '', message: '' });
            }, 3000);
        }, 1500);
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-charcoal/60 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-white w-full max-w-2xl rounded-[2.5rem] shadow-2xl overflow-hidden relative animate-in slide-in-from-bottom-8 duration-500">
                <button 
                    onClick={onClose}
                    className="absolute top-8 right-8 text-warm-gray hover:text-gold transition-colors z-10"
                >
                    <X className="w-8 h-8" />
                </button>

                {status === 'success' ? (
                    <div className="p-20 flex flex-col items-center text-center space-y-6">
                        <div className="w-24 h-24 rounded-full bg-gold/10 flex items-center justify-center text-gold mb-4">
                            <CheckCircle2 className="w-12 h-12 animate-in zoom-in duration-500" />
                        </div>
                        <h2 className="font-serif text-4xl text-charcoal">Request Received</h2>
                        <p className="text-warm-gray text-lg">Thank you for choosing Soni Brothers. Our concierge team will get back to you within 24 hours.</p>
                    </div>
                ) : (
                    <div className="flex flex-col md:flex-row">
                        {/* Left Info Panel */}
                        <div className="w-full md:w-1/3 bg-ivory/50 p-12 flex flex-col justify-between border-r border-gold/10">
                            <div>
                                <h2 className="font-serif text-4xl text-gold mb-4 leading-tight">Corporate Solutions</h2>
                                <p className="text-sm text-warm-gray">Bespoke gifting experiences for your organization.</p>
                            </div>
                            <div className="space-y-4 pt-8">
                                <div className="text-[10px] uppercase tracking-widest font-bold text-gold/60">Includes:</div>
                                <ul className="text-xs text-charcoal/70 space-y-2">
                                    <li>• Custom Branding</li>
                                    <li>• Luxury Packaging</li>
                                    <li>• Bulk Delivery</li>
                                </ul>
                            </div>
                        </div>

                        {/* Right Form Panel */}
                        <div className="flex-1 p-12">
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] uppercase tracking-widest font-bold text-warm-gray">Your Name</label>
                                        <input 
                                            required
                                            type="text" 
                                            value={formData.name}
                                            onChange={e => setFormData({...formData, name: e.target.value})}
                                            className="w-full border-0 border-b border-gold/20 focus:border-gold py-2 text-sm focus:ring-0 transition-all bg-transparent"
                                            placeholder="John Doe"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] uppercase tracking-widest font-bold text-warm-gray">Company</label>
                                        <input 
                                            required
                                            type="text" 
                                            value={formData.company}
                                            onChange={e => setFormData({...formData, company: e.target.value})}
                                            className="w-full border-0 border-b border-gold/20 focus:border-gold py-2 text-sm focus:ring-0 transition-all bg-transparent"
                                            placeholder="Acme Corp"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest font-bold text-warm-gray">Email Address</label>
                                    <input 
                                        required
                                        type="email" 
                                        value={formData.email}
                                        onChange={e => setFormData({...formData, email: e.target.value})}
                                        className="w-full border-0 border-b border-gold/20 focus:border-gold py-2 text-sm focus:ring-0 transition-all bg-transparent"
                                        placeholder="john@company.com"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest font-bold text-warm-gray">Your Message</label>
                                    <textarea 
                                        required
                                        rows={3}
                                        value={formData.message}
                                        onChange={e => setFormData({...formData, message: e.target.value})}
                                        className="w-full border-0 border-b border-gold/20 focus:border-gold py-2 text-sm focus:ring-0 transition-all bg-transparent resize-none"
                                        placeholder="Tell us about your requirements..."
                                    />
                                </div>

                                <button 
                                    type="submit"
                                    disabled={status === 'submitting'}
                                    className="w-full bg-gold text-white py-4 rounded-full font-bold text-xs tracking-widest uppercase hover:bg-gold-dark transition-all shadow-xl flex items-center justify-center gap-3 disabled:opacity-50"
                                >
                                    {status === 'submitting' ? 'Sending...' : 'Submit Inquiry'}
                                    <Send className="w-4 h-4" />
                                </button>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
