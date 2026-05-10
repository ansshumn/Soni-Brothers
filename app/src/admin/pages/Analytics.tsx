import React, { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Users, ShoppingBag, CreditCard, ArrowUpRight, ArrowDownRight, Gem } from 'lucide-react';

export default function Analytics() {
    const [stats, setStats] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAnalytics = async () => {
            try {
                const token = localStorage.getItem('soni_token');
                const res = await fetch('http://localhost:5000/api/admin/dashboard/stats', {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                const data = await res.json();
                if (data.success) {
                    setStats(data);
                }
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchAnalytics();
    }, []);

    if (loading) return <div className="p-10 text-center font-serif text-xl animate-pulse">Analyzing Soni Brothers data...</div>;

    const COLORS = ['#D4AF37', '#2C2C2C', '#8E8E8E', '#E8E0D0'];

    const categoryData = [
        { name: 'Gold', value: 45 },
        { name: 'Silver', value: 30 },
        { name: 'Gifting', value: 15 },
        { name: 'Bespoke', value: 10 },
    ];

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="font-serif text-4xl text-charcoal">Analytics Intelligence</h2>
                    <p className="text-warm-gray mt-2">Deep dive into your business performance and growth metrics.</p>
                </div>
                <div className="flex gap-2 bg-white p-1 rounded-lg border border-gold/10 shadow-sm">
                    {['7D', '1M', '3M', '1Y', 'ALL'].map(t => (
                        <button key={t} className={`px-4 py-1.5 text-[10px] font-black tracking-widest rounded-md transition-all ${t === '1M' ? 'bg-gold text-white shadow-md' : 'text-warm-gray hover:text-gold'}`}>{t}</button>
                    ))}
                </div>
            </div>

            {/* Top Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-gold/10 shadow-sm relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-3 text-gold/20 group-hover:text-gold transition-colors"><TrendingUp className="w-8 h-8" /></div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-warm-gray mb-1">Conversion Rate</p>
                    <h3 className="text-3xl font-serif text-charcoal">3.24%</h3>
                    <div className="mt-4 flex items-center gap-2 text-green-600 text-[10px] font-bold">
                        <ArrowUpRight className="w-3 h-3" /> +0.8% FROM LAST MONTH
                    </div>
                </div>
                <div className="bg-[#1a1a1a] p-6 rounded-2xl border border-white/5 shadow-xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-3 text-gold/40"><Gem className="w-8 h-8" /></div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-gold mb-1">Avg. Order Value</p>
                    <h3 className="text-3xl font-serif text-white">₹42.5K</h3>
                    <div className="mt-4 flex items-center gap-2 text-gold text-[10px] font-bold">
                        <ArrowUpRight className="w-3 h-3" /> +12% FROM LAST QUARTER
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-gold/10 shadow-sm">
                    <p className="text-[10px] font-black uppercase tracking-widest text-warm-gray mb-1">New Customers</p>
                    <h3 className="text-3xl font-serif text-charcoal">{stats?.stats?.customers || 0}</h3>
                    <div className="mt-4 flex items-center gap-2 text-red-500 text-[10px] font-bold">
                        <ArrowDownRight className="w-3 h-3" /> -2% WEEK OVER WEEK
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-gold/10 shadow-sm">
                    <p className="text-[10px] font-black uppercase tracking-widest text-warm-gray mb-1">Site Sessions</p>
                    <h3 className="text-3xl font-serif text-charcoal">12.8K</h3>
                    <div className="mt-4 flex items-center gap-2 text-green-600 text-[10px] font-bold">
                        <ArrowUpRight className="w-3 h-3" /> +45% HOLIDAY TRAFFIC
                    </div>
                </div>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Revenue Trend */}
                <div className="bg-white p-8 rounded-3xl border border-gold/10 shadow-sm">
                    <div className="flex justify-between items-center mb-10">
                        <h4 className="font-serif text-xl text-charcoal">Revenue Trajectory</h4>
                        <span className="text-[10px] font-black uppercase tracking-[.2em] text-gold">Real-time Performance</span>
                    </div>
                    <div className="h-[350px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={stats?.revenueData || []}>
                                <defs>
                                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#D4AF37" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#999' }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#999' }} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                                    formatter={(value: any) => [`₹${(value / 1000).toFixed(1)}K`, 'Revenue']}
                                />
                                <Area type="monotone" dataKey="value" stroke="#D4AF37" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Pie Chart & Sales Distribution */}
                <div className="bg-white p-8 rounded-3xl border border-gold/10 shadow-sm flex flex-col">
                    <h4 className="font-serif text-xl text-charcoal mb-8">Sales Distribution by Category</h4>
                    <div className="flex-1 flex flex-col md:flex-row items-center">
                        <div className="w-full h-[300px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={categoryData}
                                        innerRadius={60}
                                        outerRadius={100}
                                        paddingAngle={8}
                                        dataKey="value"
                                    >
                                        {categoryData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="w-full space-y-4 px-6">
                            {categoryData.map((item, index) => (
                                <div key={item.name} className="flex items-center justify-between group">
                                    <div className="flex items-center gap-3">
                                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                                        <span className="text-sm font-medium text-warm-gray group-hover:text-charcoal transition-colors">{item.name} Collection</span>
                                    </div>
                                    <span className="font-serif text-lg text-charcoal">{item.value}%</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
