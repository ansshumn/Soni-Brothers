import React, { useEffect, useState } from 'react';
import { IndianRupee, ShoppingBag, Users as UsersIcon, PackageOpen, ArrowUpRight, ArrowDownRight, TrendingUp, Loader2 } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

const COLORS = ['#B8860B', '#D4A843', '#E8E0D0', '#1a1a1a', '#8884d8'];

export default function Dashboard() {
    const [stats, setStats] = useState({
        revenue: 0,
        orders: 0,
        customers: 0,
        products: 0,
        lowStock: 0
    });
    const [revenueTrend, setRevenueTrend] = useState<any[]>([]);
    const [categoryData, setCategoryData] = useState<any[]>([]);
    const [paymentData, setPaymentData] = useState<any[]>([]);
    const [recentOrders, setRecentOrders] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const token = localStorage.getItem('soni_token');
                if (!token) return;

                const res = await fetch('http://localhost:5000/api/admin/dashboard/stats', {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                const data = await res.json();
                if (data.success) {
                    setStats(data.stats);
                    setRevenueTrend(data.revenueData);
                    setRecentOrders(data.recentOrders || []);
                    setCategoryData(data.categoryData || []);
                    setPaymentData(data.orderStatusData || []);
                }
            } catch (err) {
                console.error('Error fetching admin stats:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center h-[60vh]">
                <Loader2 className="w-10 h-10 animate-spin text-gold mb-4" />
                <p className="font-serif text-xl text-charcoal">Loading dashboard intelligence...</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Top Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white p-6 rounded-xl border border-[#E8E0D0] shadow-sm">
                    <div className="flex justify-between items-start">
                        <h3 className="text-warm-gray text-sm font-medium">Total Revenue</h3>
                        <div className="p-2 bg-gold/10 rounded-lg text-gold"><IndianRupee className="w-4 h-4" /></div>
                    </div>
                    <div className="mt-4 flex items-baseline gap-2">
                        <span className="text-2xl font-serif text-charcoal">₹{(stats.revenue / 100000).toFixed(2)}L</span>
                        <span className="flex items-center text-xs font-semibold text-green-600 bg-green-50 px-1.5 py-0.5 rounded">
                            <ArrowUpRight className="w-3 h-3 mr-1" /> +12%
                        </span>
                    </div>
                    <p className="text-xs text-warm-gray mt-1">vs last month</p>
                </div>

                <div className="bg-white p-6 rounded-xl border border-[#E8E0D0] shadow-sm">
                    <div className="flex justify-between items-start">
                        <h3 className="text-warm-gray text-sm font-medium">Total Orders</h3>
                        <div className="p-2 bg-charcoal/5 rounded-lg text-charcoal"><ShoppingBag className="w-4 h-4" /></div>
                    </div>
                    <div className="mt-4 flex items-baseline gap-2">
                        <span className="text-2xl font-serif text-charcoal">{stats.orders}</span>
                        <span className="flex items-center text-xs font-semibold text-green-600 bg-green-50 px-1.5 py-0.5 rounded">
                            <ArrowUpRight className="w-3 h-3 mr-1" /> +5%
                        </span>
                    </div>
                    <p className="text-xs text-warm-gray mt-1">all time</p>
                </div>

                <div className="bg-white p-6 rounded-xl border border-[#E8E0D0] shadow-sm">
                    <div className="flex justify-between items-start">
                        <h3 className="text-warm-gray text-sm font-medium">Customers</h3>
                        <div className="p-2 bg-charcoal/5 rounded-lg text-charcoal"><UsersIcon className="w-4 h-4" /></div>
                    </div>
                    <div className="mt-4 flex items-baseline gap-2">
                        <span className="text-2xl font-serif text-charcoal">{stats.customers}</span>
                    </div>
                    <p className="text-xs text-warm-gray mt-1">registered users</p>
                </div>

                <div className="bg-white p-6 rounded-xl border border-[#E8E0D0] shadow-sm">
                    <div className="flex justify-between items-start">
                        <h3 className="text-warm-gray text-sm font-medium">Total Products</h3>
                        <div className="p-2 bg-charcoal/5 rounded-lg text-charcoal"><PackageOpen className="w-4 h-4" /></div>
                    </div>
                    <div className="mt-4 flex justify-between items-end">
                        <span className="text-2xl font-serif text-charcoal">{stats.products}</span>
                        <div className="text-right">
                            <span className="text-sm font-bold text-red-500">{stats.lowStock} alerts</span>
                            <p className="text-xs text-warm-gray">low stock</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl border border-[#E8E0D0] shadow-sm">
                    <h3 className="font-serif text-lg text-charcoal mb-4 flex items-center"><TrendingUp className="w-4 h-4 mr-2 text-gold" /> Revenue Trends</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={revenueTrend}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E8E0D0" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#8a8a8a', fontSize: 12 }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#8a8a8a', fontSize: 12 }} dx={-10} tickFormatter={(val) => `₹${val / 1000}k`} />
                                <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '8px', border: '1px solid #E8E0D0' }} />
                                <Area type="monotone" dataKey="value" stroke="#B8860B" fill="#fcfaf5" strokeWidth={3} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-white p-6 rounded-xl border border-[#E8E0D0] shadow-sm flex flex-col items-center">
                        <h3 className="font-serif text-md text-charcoal mb-4 w-full text-left">Products by Category</h3>
                        <div className="h-48 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={categoryData}>
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#8a8a8a', fontSize: 10 }} />
                                    <Tooltip cursor={{ fill: '#fcfaf5' }} contentStyle={{ borderRadius: '8px', border: '1px solid #E8E0D0' }} />
                                    <Bar dataKey="value" fill="#B8860B" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-xl border border-[#E8E0D0] shadow-sm flex flex-col items-center">
                        <h3 className="font-serif text-md text-charcoal mb-2 w-full text-left">Order Status</h3>
                        <div className="h-48 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie data={paymentData} innerRadius={40} outerRadius={60} paddingAngle={2} dataKey="value" nameKey="name">
                                        {paymentData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color || COLORS[index % COLORS.length]} />)}
                                    </Pie>
                                    <Tooltip wrapperStyle={{ outline: 'none' }} />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 mt-2">
                            {paymentData.map((p, i) => (
                                <div key={p.name} className="flex items-center text-[10px] text-warm-gray">
                                    <div className="w-2 h-2 rounded-full mr-1" style={{ backgroundColor: p.color || COLORS[i % COLORS.length] }}></div>{p.name}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Orders Table */}
            <div className="bg-white border border-[#E8E0D0] rounded-xl shadow-sm overflow-hidden">
                <div className="p-6 border-b border-[#E8E0D0] flex justify-between items-center">
                    <h3 className="font-serif text-lg text-charcoal">Recent Orders</h3>
                    <button className="text-sm font-bold text-gold hover:underline">View All</button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-charcoal">
                        <thead className="bg-[#fcfaf5] text-warm-gray border-b border-[#E8E0D0]">
                            <tr>
                                <th className="px-6 py-4 font-medium">Order ID</th>
                                <th className="px-6 py-4 font-medium">Customer</th>
                                <th className="px-6 py-4 font-medium">Items</th>
                                <th className="px-6 py-4 font-medium">Amount</th>
                                <th className="px-6 py-4 font-medium">Status</th>
                                <th className="px-6 py-4 font-medium text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E8E0D0]">
                            {recentOrders.length > 0 ? recentOrders.map((order) => (
                                <tr key={order._id} className="hover:bg-cream transition-colors">
                                    <td className="px-6 py-4 font-medium font-mono text-xs text-gold uppercase">#{order._id.slice(-6)}</td>
                                    <td className="px-6 py-4">
                                        <div className="font-medium">{order.user?.name || 'Customer'}</div>
                                        <div className="text-[10px] text-warm-gray">{order.user?.email}</div>
                                    </td>
                                    <td className="px-6 py-4 text-warm-gray">{order.items?.length || 0} items</td>
                                    <td className="px-6 py-4 font-bold">₹{order.totalAmount?.toLocaleString()}</td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                                            order.status === 'delivered' ? 'bg-green-50 text-green-700 border-green-200' : 
                                            order.status === 'cancelled' ? 'bg-red-50 text-red-700 border-red-200' :
                                            'bg-yellow-50 text-yellow-700 border-yellow-200'
                                        }`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="text-gold font-bold text-[10px] uppercase tracking-widest hover:underline">View</button>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan={6} className="px-6 py-10 text-center text-warm-gray">No orders yet.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}
