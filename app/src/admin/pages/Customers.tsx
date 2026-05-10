import React, { useEffect, useState } from 'react';
import { Mail, Phone, Calendar, Search, User as UserIcon, Shield } from 'lucide-react';

export default function Customers() {
    const [customers, setCustomers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchCustomers = async () => {
            try {
                const token = localStorage.getItem('soni_token');
                const res = await fetch('http://localhost:5000/api/auth/customers', { // We'll add this route
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                const data = await res.json();
                if (res.ok) {
                    setCustomers(data || []);
                }
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchCustomers();
    }, []);

    const filteredCustomers = customers.filter(c =>
        c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="font-serif text-3xl text-charcoal">Customers Management</h2>
                <div className="relative">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search customers..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-9 pr-4 py-2 bg-white border border-[#E8E0D0] rounded-lg text-sm focus:outline-none focus:border-gold w-64"
                    />
                </div>
            </div>

            <div className="bg-white border border-[#E8E0D0] rounded-xl shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-charcoal">
                        <thead className="bg-[#fcfaf5] text-warm-gray border-b border-[#E8E0D0]">
                            <tr>
                                <th className="px-6 py-4 font-medium">Customer</th>
                                <th className="px-6 py-4 font-medium">Contact</th>
                                <th className="px-6 py-4 font-medium">Orders</th>
                                <th className="px-6 py-4 font-medium">Joined Date</th>
                                <th className="px-6 py-4 font-medium">Role</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E8E0D0]">
                            {loading ? (
                                <tr><td colSpan={5} className="px-6 py-10 text-center">Loading customers...</td></tr>
                            ) : filteredCustomers.length > 0 ? filteredCustomers.map((customer) => (
                                <tr key={customer._id} className="hover:bg-cream transition-colors">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center text-gold font-bold">
                                                {customer.name[0]}
                                            </div>
                                            <div>
                                                <div className="font-bold">{customer.name}</div>
                                                <div className="text-xs text-warm-gray">{customer.email}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="space-y-1">
                                            <div className="flex items-center gap-2 text-xs text-warm-gray">
                                                <Mail className="w-3 h-3" /> {customer.email}
                                            </div>
                                            <div className="flex items-center gap-2 text-xs text-warm-gray">
                                                <Phone className="w-3 h-3" /> {customer.phone || 'N/A'}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="font-bold underline cursor-pointer hover:text-gold">{customer.orderCount || 0} Orders</span>
                                    </td>
                                    <td className="px-6 py-4 text-warm-gray uppercase tracking-tighter">
                                        {new Date(customer.createdAt).toLocaleDateString()}
                                    </td>
                                    <td className="px-6 py-4">
                                        {customer.role === 'admin' ? (
                                            <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full bg-red-50 text-red-700 text-[10px] font-black uppercase tracking-widest border border-red-200">
                                                <Shield className="w-3 h-3" /> System Admin
                                            </span>
                                        ) : (
                                            <span className="px-2 py-1 rounded-full bg-blue-50 text-blue-700 text-[10px] font-black uppercase tracking-widest border border-blue-200">
                                                Verified Member
                                            </span>
                                        )}
                                    </td>
                                </tr>
                            )) : (
                                <tr><td colSpan={5} className="px-6 py-10 text-center text-warm-gray">No customers found.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
