import React, { useState, useEffect } from 'react';
import { Search, Eye, Package, XCircle } from 'lucide-react';

export default function Orders() {
    const [orders, setOrders] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [selectedOrder, setSelectedOrder] = useState<any>(null);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        setLoading(true);
        try {
            const token = localStorage.getItem('soni_token');
            const res = await fetch(`http://localhost:5000/api/orders`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await res.json();
            if (res.ok) setOrders(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const updateStatus = async (id: string, status: string) => {
        try {
            const token = localStorage.getItem('soni_token');
            const res = await fetch(`http://localhost:5000/api/orders/${id}/status`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ status })
            });
            if (res.ok) {
                alert('Order status updated');
                fetchOrders();
                setSelectedOrder(null);
            }
        } catch (err) {
            console.error(err);
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'pending': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
            case 'confirmed': return 'bg-blue-100 text-blue-700 border-blue-200';
            case 'processing': return 'bg-purple-100 text-purple-700 border-purple-200';
            case 'shipped': return 'bg-indigo-100 text-indigo-700 border-indigo-200';
            case 'delivered': return 'bg-green-100 text-green-700 border-green-200';
            case 'cancelled': return 'bg-red-100 text-red-700 border-red-200';
            default: return 'bg-gray-100 text-gray-700 border-gray-200';
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div className="relative w-full max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-warm-gray" />
                    <input
                        type="text"
                        placeholder="Search orders (ID, Customer...)"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-white border border-[#E8E0D0] rounded-lg text-sm focus:outline-none focus:border-gold"
                    />
                </div>
            </div>

            <div className="bg-white border border-[#E8E0D0] rounded-xl shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-charcoal whitespace-nowrap">
                        <thead className="bg-[#fcfaf5] text-warm-gray border-b border-[#E8E0D0]">
                            <tr>
                                <th className="px-6 py-4 font-medium">Order ID</th>
                                <th className="px-6 py-4 font-medium">Customer</th>
                                <th className="px-6 py-4 font-medium">Date</th>
                                <th className="px-6 py-4 font-medium">Amount</th>
                                <th className="px-6 py-4 font-medium">Status</th>
                                <th className="px-6 py-4 font-medium text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E8E0D0]">
                            {loading ? (
                                <tr><td colSpan={6} className="px-6 py-10 text-center">Loading orders...</td></tr>
                            ) : orders.length === 0 ? (
                                <tr><td colSpan={6} className="px-6 py-10 text-center">No orders found.</td></tr>
                            ) : (
                                orders.filter((o: any) => o._id.includes(search) || o.user?.name.toLowerCase().includes(search.toLowerCase())).map((order: any) => (
                                    <tr key={order._id} className="hover:bg-cream transition-colors group">
                                        <td className="px-6 py-4 font-mono text-xs uppercase text-gold font-bold">
                                            #{order._id.slice(-8)}
                                        </td>
                                        <td className="px-6 py-4">
                                            <p className="font-medium">{order.user?.name}</p>
                                            <p className="text-xs text-warm-gray">{order.user?.email}</p>
                                        </td>
                                        <td className="px-6 py-4">
                                            {new Date(order.createdAt).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4 font-bold">
                                            ₹{order.totalAmount.toLocaleString()}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${getStatusColor(order.status)}`}>
                                                {order.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button
                                                onClick={() => setSelectedOrder(order)}
                                                className="p-2 text-warm-gray hover:text-gold transition-colors bg-white hover:bg-gold/5 rounded-lg border border-transparent hover:border-gold/20"
                                            >
                                                <Eye className="w-4 h-4" />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Order Detail Modal */}
            {selectedOrder && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/80 overflow-y-auto">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl my-8 relative p-6">
                        <div className="flex justify-between items-center mb-6 border-b pb-4">
                            <h2 className="font-serif text-2xl text-charcoal">Order Details #{selectedOrder._id.slice(-8)}</h2>
                            <button onClick={() => setSelectedOrder(null)}><XCircle className="w-6 h-6 text-warm-gray" /></button>
                        </div>

                        <div className="grid grid-cols-2 gap-8 mb-8">
                            <div>
                                <h3 className="text-xs font-bold text-warm-gray uppercase tracking-widest mb-2">Customer Info</h3>
                                <p className="font-medium text-charcoal">{selectedOrder.user?.name}</p>
                                <p className="text-sm text-warm-gray">{selectedOrder.user?.email}</p>
                                <p className="text-sm text-warm-gray">{selectedOrder.shippingAddress?.phone}</p>
                            </div>
                            <div>
                                <h3 className="text-xs font-bold text-warm-gray uppercase tracking-widest mb-2">Shipping Address</h3>
                                <p className="text-sm text-charcoal">
                                    {selectedOrder.shippingAddress?.street}<br />
                                    {selectedOrder.shippingAddress?.city}, {selectedOrder.shippingAddress?.state}<br />
                                    PIN: {selectedOrder.shippingAddress?.pinCode}
                                </p>
                            </div>
                        </div>

                        <div className="mb-8">
                            <h3 className="text-xs font-bold text-warm-gray uppercase tracking-widest mb-4">Ordered Items</h3>
                            <div className="space-y-4 border-t pt-4">
                                {selectedOrder.items.map((item: any, i: number) => (
                                    <div key={i} className="flex justify-between items-center">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 bg-gray-50 rounded border flex items-center justify-center">
                                                <Package className="w-6 h-6 text-gray-300" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium">{item.product?.name || 'Jewelry Piece'}</p>
                                                <p className="text-xs text-warm-gray">
                                                    Qty: {item.quantity}
                                                    {item.metal && item.metal !== 'N/A' && <> · <span className="text-gold font-semibold">{item.metal}</span></>}
                                                    {item.size && item.size !== 'N/A' && <> · Size: <span className="font-semibold">{item.size}</span></>}
                                                </p>
                                            </div>
                                        </div>
                                        <p className="font-bold">₹{(item.price * item.quantity).toLocaleString()}</p>
                                    </div>
                                ))}
                                <div className="border-t pt-4 flex justify-between items-center font-serif text-xl">
                                    <span>Total Amount</span>
                                    <span className="text-gold font-bold">₹{selectedOrder.totalAmount.toLocaleString()}</span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-cream/30 p-6 rounded-xl border border-gold/10">
                            <h3 className="text-xs font-bold text-warm-gray uppercase tracking-widest mb-4">Manage Status</h3>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                {['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'].map(s => (
                                    <button
                                        key={s}
                                        onClick={() => updateStatus(selectedOrder._id, s)}
                                        className={`px-3 py-2 text-[10px] font-bold uppercase rounded-lg border transition-all ${selectedOrder.status === s ? 'bg-gold text-white border-gold' : 'bg-white text-charcoal border-gray-200 hover:border-gold/50'
                                            }`}
                                    >
                                        {s}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
