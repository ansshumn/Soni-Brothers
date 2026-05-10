import React, { useEffect, useState } from 'react';
import { Star, MessageSquare, Trash2, Search, Filter, ShieldCheck, User } from 'lucide-react';

export default function Reviews() {
    const [reviews, setReviews] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchReviews = async () => {
            try {
                const token = localStorage.getItem('soni_token');
                const res = await fetch('http://localhost:5000/api/reviews', { // Endpoint placeholder
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                const data = await res.json();
                if (res.ok) setReviews(data || []);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchReviews();
    }, []);

    const filteredReviews = reviews.filter(r =>
        r.product?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.comment.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center px-6 py-4 bg-white border border-[#E8E0D0] rounded-xl shadow-sm">
                <div>
                    <h2 className="font-serif text-3xl text-charcoal">Product Reviews</h2>
                    <p className="text-xs text-warm-gray mt-1">Review and manage customer feedback for your products.</p>
                </div>
                <div className="flex gap-4">
                    <div className="relative">
                        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search reviews..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-gold w-64"
                        />
                    </div>
                </div>
            </div>

            <div className="bg-white border border-[#E8E0D0] rounded-xl shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-charcoal">
                        <thead className="bg-[#fcfaf5] text-warm-gray border-b border-[#E8E0D0]">
                            <tr>
                                <th className="px-6 py-4 font-medium uppercase tracking-widest text-[10px]">Product / Image</th>
                                <th className="px-6 py-4 font-medium uppercase tracking-widest text-[10px]">Customer</th>
                                <th className="px-6 py-4 font-medium uppercase tracking-widest text-[10px]">Rating</th>
                                <th className="px-6 py-4 font-medium uppercase tracking-widest text-[10px]">Comment</th>
                                <th className="px-6 py-4 font-medium uppercase tracking-widest text-[10px] text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E8E0D0]">
                            {loading ? (
                                <tr><td colSpan={5} className="px-6 py-10 text-center">Loading reviews...</td></tr>
                            ) : filteredReviews.length > 0 ? filteredReviews.map((review) => (
                                <tr key={review._id} className="hover:bg-cream transition-colors group">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-12 h-12 bg-ivory rounded-lg overflow-hidden border border-gold/5 flex-shrink-0">
                                                <img src={review.product?.images?.[0] || '/images/gold_necklace_1.jpg'} alt="p" className="w-full h-full object-cover" />
                                            </div>
                                            <span className="font-serif font-bold text-xs truncate max-w-[150px]">{review.product?.name || 'Deleted Product'}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <div className="w-6 h-6 rounded-full bg-gold/10 flex items-center justify-center text-gold text-[10px]"><User className="w-3 h-3" /></div>
                                            <span className="font-medium">{review.user?.name || 'Customer'}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-0.5">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} className={`w-3 h-3 ${i < review.rating ? 'text-gold fill-gold' : 'text-gray-200'}`} />
                                            ))}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <p className="text-xs text-warm-gray italic line-clamp-2 max-w-[300px]">"{review.comment}"</p>
                                        <span className="text-[9px] text-gray-400 mt-1 block uppercase font-bold tracking-widest">{new Date(review.createdAt).toLocaleDateString()}</span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button className="p-2 text-warm-gray hover:text-red-500 rounded-lg hover:bg-red-50 transition-all"><Trash2 className="w-4 h-4" /></button>
                                            <button className="p-2 text-gold hover:bg-gold/5 rounded-lg transition-all"><ShieldCheck className="w-4 h-4" /></button>
                                        </div>
                                    </td>
                                </tr>
                            )) : (
                                <tr><td colSpan={5} className="px-6 py-20 text-center text-warm-gray font-serif text-lg italic">No reviews found in your collection.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
