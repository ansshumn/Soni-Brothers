import React, { useEffect, useState } from 'react';
import { Gem, Mail, Calendar, Search, Trash2, CheckCircle, Clock, AlertTriangle, User, Loader2 } from 'lucide-react';

export default function Bespoke() {
    const [requests, setRequests] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    const fetchRequests = async () => {
        setLoading(true);
        try {
            const token = localStorage.getItem('soni_token');
            const res = await fetch('http://localhost:5000/api/bespoke/all', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await res.json();
            if (res.ok) {
                setRequests(data || []);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRequests();
    }, []);

    const updateStatus = async (id: string, status: string, budget?: number) => {
        try {
            const token = localStorage.getItem('soni_token');
            const res = await fetch(`http://localhost:5000/api/bespoke/${id}/status`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ status, budget })
            });
            if (res.ok) {
                fetchRequests();
            }
        } catch (err) {
            console.error(err);
        }
    };

    const handleQuote = (id: string) => {
        const price = prompt('Enter the final quoted price (total) for this bespoke request:');
        if (price && !isNaN(Number(price))) {
            updateStatus(id, 'reviewed', Number(price));
        }
    };

    const filteredRequests = requests.filter(r =>
        (r.user?.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (r.user?.email || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (r.description || '').toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getStatusStyles = (status: string) => {
        switch (status) {
            case 'completed': return 'bg-green-50 text-green-700 border-green-200';
            case 'in-progress': return 'bg-blue-50 text-blue-700 border-blue-200';
            case 'reviewed': return 'bg-purple-50 text-purple-700 border-purple-200';
            case 'cancelled': return 'bg-red-50 text-red-700 border-red-200';
            default: return 'bg-yellow-50 text-yellow-700 border-yellow-200';
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white px-6 py-4 border border-[#E8E0D0] rounded-xl shadow-sm">
                <div>
                    <h2 className="font-serif text-3xl text-charcoal">Bespoke Design Requests</h2>
                    <p className="text-xs text-warm-gray mt-1">Manage custom jewellery design consultations from your clients.</p>
                </div>
                <div className="relative w-full sm:w-64">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search requests..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-gold"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {loading ? (
                    <div className="col-span-full py-20 text-center text-warm-gray">
                        <Loader2 className="w-8 h-8 animate-spin mx-auto mb-2 text-gold" />
                        Loading bespoke requests...
                    </div>
                ) : filteredRequests.length > 0 ? filteredRequests.map((request) => (
                    <div key={request._id} className="bg-white border border-[#E8E0D0] rounded-2xl p-6 shadow-sm hover:shadow-md transition-all relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-gold/5 -mr-12 -mt-12 rounded-full transform rotate-45 group-hover:scale-110 transition-transform"></div>

                        <div className="flex justify-between items-start mb-6">
                            <div className="w-12 h-12 bg-ivory rounded-xl flex items-center justify-center text-gold shadow-sm">
                                <Gem className="w-6 h-6" />
                            </div>
                            <select 
                                value={request.status || 'pending'} 
                                onChange={(e) => updateStatus(request._id, e.target.value)}
                                className={`px-2 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border focus:outline-none cursor-pointer ${getStatusStyles(request.status)}`}
                            >
                                <option value="pending">Pending</option>
                                <option value="reviewed">Reviewed (Payment Pending)</option>
                                <option value="in-progress">In-Progress</option>
                                <option value="completed">Completed</option>
                                <option value="cancelled">Cancelled</option>
                            </select>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <h3 className="font-serif text-xl text-charcoal">{request.user?.name || 'Guest User'}</h3>
                                <div className="flex items-center gap-2 text-xs text-warm-gray mt-1">
                                    <Mail className="w-3 h-3 text-gold" /> {request.user?.email || 'No email provided'}
                                </div>
                                <div className="flex items-center gap-2 text-xs text-warm-gray mt-1">
                                    <User className="w-3 h-3 text-gold" /> {request.metal} | {request.stone || 'No stone'}
                                </div>
                            </div>

                            <div className="bg-cream/30 rounded-xl p-4 text-xs text-charcoal leading-relaxed shadow-sm border border-gold/5">
                                <p className="font-bold text-[10px] uppercase tracking-wider text-warm-gray mb-1">Requirement:</p>
                                {request.description}
                                {request.budget && <p className="mt-2 font-bold text-gold">Budget: ₹{request.budget.toLocaleString()}</p>}
                                {request.status === 'pending' && (
                                    <button 
                                        onClick={() => handleQuote(request._id)}
                                        className="mt-3 w-full py-2 bg-charcoal text-white text-[10px] font-black uppercase tracking-widest rounded-lg hover:bg-gold transition-colors"
                                    >
                                        Set Final Price & Accept
                                    </button>
                                )}
                            </div>

                            <div className="flex items-center justify-between pt-4 border-t border-light-gray/20">
                                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#B8860B]">
                                    <Calendar className="w-3 h-3" /> {new Date(request.createdAt).toLocaleDateString()}
                                </div>
                                <div className="flex gap-2">
                                    <button className="p-2 bg-gray-50 text-warm-gray hover:text-red-500 rounded-lg border border-gray-200 transition-colors">
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                    <button 
                                        onClick={() => updateStatus(request._id, 'completed')}
                                        className="p-2 bg-charcoal text-white rounded-lg hover:bg-gold transition-colors shadow-sm"
                                    >
                                        <CheckCircle className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )) : (
                    <div className="col-span-full py-20 text-center bg-white border border-[#E8E0D0] rounded-2xl">
                        <div className="w-16 h-16 bg-ivory rounded-full flex items-center justify-center text-gold/30 mx-auto mb-4">
                            <Gem className="w-8 h-8" />
                        </div>
                        <p className="text-warm-gray font-serif text-lg">No bespoke requests yet.</p>
                        <p className="text-xs text-warm-gray mt-2">When clients send custom design requests from the website, they will appear here.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
