import React, { useState } from 'react';
import { Settings as SettingsIcon, Save, Lock, Bell, User, Camera, Shield, Mail, Globe, MapPin } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function Settings() {
    const { user } = useAuth();
    const [loading, setLoading] = useState(false);
    const [activeTab, setActiveTab] = useState('profile');

    const handleSave = () => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            alert('Settings updated successfully!');
        }, 1500);
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-in slide-in-from-bottom duration-500">
            <div>
                <h2 className="font-serif text-3xl text-charcoal">System Settings</h2>
                <p className="text-xs text-warm-gray mt-1">Configure your administrative workspace and account preferences.</p>
            </div>

            <div className="flex flex-col md:flex-row gap-8">
                {/* Navigation */}
                <aside className="w-full md:w-64 space-y-1">
                    {[
                        { id: 'profile', icon: User, label: 'Admin Profile' },
                        { id: 'security', icon: Lock, label: 'Security & Access' },
                        { id: 'notifications', icon: Bell, label: 'Notification Hub' },
                        { id: 'store', icon: Globe, label: 'Storefront Settings' },
                    ].map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold tracking-widest transition-all ${activeTab === tab.id ? 'bg-gold text-white shadow-lg' : 'text-warm-gray hover:bg-gold/5 hover:text-gold'}`}
                        >
                            <tab.icon className="w-4 h-4" /> {tab.label.toUpperCase()}
                        </button>
                    ))}
                </aside>

                <div className="flex-1 bg-white border border-gold/10 rounded-3xl p-8 shadow-sm">
                    {activeTab === 'profile' && (
                        <div className="space-y-8">
                            <div className="flex items-center gap-8 pb-8 border-b border-light-gray/20">
                                <div className="relative group">
                                    <div className="w-24 h-24 rounded-full bg-gold/5 flex items-center justify-center text-gold font-serif text-3xl border-2 border-gold/20 overflow-hidden relative">
                                        {user?.name?.[0] || 'A'}
                                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity cursor-pointer text-white text-[10px] font-bold">
                                            <Camera className="w-4 h-4 mb-1" /> EDIT
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <h3 className="font-serif text-xl text-charcoal">{user?.name || 'Administrator'}</h3>
                                    <p className="text-xs text-warm-gray">Full administrative control of Soni Brothers platform.</p>
                                    <div className="flex items-center gap-2 mt-3 text-[10px] font-black uppercase tracking-widest text-gold bg-gold/5 px-3 py-1 rounded-full w-max">
                                        <Shield className="w-3 h-3" /> SU-Admin Verified
                                    </div>
                                </div>
                            </div>

                            <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-[10px] font-black uppercase tracking-widest text-warm-gray mb-1">Display Name</label>
                                        <input type="text" defaultValue={user?.name} className="w-full px-4 py-2.5 bg-gray-50 border border-gold/10 rounded-xl focus:outline-none focus:border-gold transition-colors font-medium text-sm" />
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-black uppercase tracking-widest text-warm-gray mb-1">Work Email</label>
                                        <input type="email" defaultValue={user?.email} className="w-full px-4 py-2.5 bg-gray-50 border border-gold/10 rounded-xl focus:outline-none focus:border-gold transition-colors font-medium text-sm" />
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-[10px] font-black uppercase tracking-widest text-warm-gray mb-1">Official Phone</label>
                                        <input type="tel" defaultValue="+91 99999 00000" className="w-full px-4 py-2.5 bg-gray-50 border border-gold/10 rounded-xl focus:outline-none focus:border-gold transition-colors font-medium text-sm" />
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-black uppercase tracking-widest text-warm-gray mb-1">Primary Location</label>
                                        <input type="text" defaultValue="New Delhi, India" className="w-full px-4 py-2.5 bg-gray-50 border border-gold/10 rounded-xl focus:outline-none focus:border-gold transition-colors font-medium text-sm" />
                                    </div>
                                </div>
                            </form>
                        </div>
                    )}

                    {activeTab === 'security' && (
                        <div className="space-y-6">
                            <h3 className="font-serif text-xl mb-4 flex items-center gap-2"><Lock className="w-5 h-5 text-gold" /> Authentication Credentials</h3>
                            <div className="space-y-4 max-w-sm">
                                <div>
                                    <label className="block text-[10px] font-black uppercase tracking-widest text-warm-gray mb-1">Current Password</label>
                                    <input type="password" placeholder="••••••••" className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-gold" />
                                </div>
                                <div className="h-px bg-light-gray/10 my-4"></div>
                                <div>
                                    <label className="block text-[10px] font-black uppercase tracking-widest text-warm-gray mb-1">New Secure Password</label>
                                    <input type="password" placeholder="MIN 8 CHARS" className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-gold" />
                                </div>
                                <div>
                                    <label className="block text-[10px] font-black uppercase tracking-widest text-warm-gray mb-1">Confirm New Password</label>
                                    <input type="password" placeholder="MATCH ABOVE" className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-gold" />
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="mt-12 flex justify-end gap-4 border-t border-light-gray/20 pt-8">
                        <button className="px-6 py-2.5 text-xs font-black tracking-widest border border-gold/20 text-warm-gray hover:text-gold rounded-full transition-all">DISCARD CHANGES</button>
                        <button
                            onClick={handleSave}
                            disabled={loading}
                            className="px-8 py-3 bg-charcoal text-white rounded-full text-xs font-black tracking-[.25em] shadow-lg hover:shadow-gold/20 hover:bg-gold transition-all flex items-center gap-2 disabled:opacity-70"
                        >
                            {loading ? 'UPLOADING...' : <><Save className="w-4 h-4" /> SAVE CONFIGURATION</>}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
