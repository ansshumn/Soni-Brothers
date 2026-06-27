import React, { useState, useEffect } from 'react';


import { User, Package, MapPin, Clock, ChevronRight, LogOut, Search, CreditCard, Sparkles, ExternalLink, Mail, Phone as PhoneIcon, Users, ShoppingBag, Gift } from 'lucide-react';


import { useAuth } from '../context/AuthContext';
import AddressModal from '../components/AddressModal';


interface Order {
    _id: string;
    items: {
        product: {
            name: string;
            images: string[];
        };
        quantity: number;
        price: number;
        metal: string;
        size: string;
    }[];
    totalAmount: number;
    status: string;
    createdAt: string;
}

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

interface AccountPageProps {
    onBack: () => void;
    initialTab?: 'profile' | 'orders' | 'addresses' | 'track';
}

export default function AccountPage({ onBack, initialTab = 'profile' }: AccountPageProps) {
    const [activeTab, setActiveTab] = useState(initialTab);
    const { user, logout, token, updateUser } = useAuth();
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(false);
    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

    // Address Modal State
    const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
    const [editingAddress, setEditingAddress] = useState<Address | null>(null);
    const [savingAddress, setSavingAddress] = useState(false);

    // Profile Edit State
    const [isEditingProfile, setIsEditingProfile] = useState(false);
    const [profileForm, setProfileForm] = useState({
        name: user?.name || '',
        email: user?.email || '',
        phone: user?.phone || ''
    });


    useEffect(() => {
        if ((activeTab === 'orders' || activeTab === 'track') && token) {
            fetchOrders();
        }
    }, [activeTab, token]);

    const fetchOrders = async () => {
        setLoading(true);
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/api/orders/myorders`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            const data = await response.json();
            setOrders(data);
        } catch (error) {
            console.error('Error fetching orders:', error);
        } finally {
            setLoading(false);
        }
    };


    const handleSaveAddress = async (address: Address) => {
        setSavingAddress(true);
        try {
            let newAddresses = [...((user as any)?.addresses || [])];

            
            if (editingAddress) {
                // Update existing
                newAddresses = newAddresses.map(addr => addr._id === editingAddress._id ? address : addr);
            } else {
                // Add new (with a temporary ID if backend doesn't provide one immediately)
                newAddresses.push({ ...address, _id: Date.now().toString() });
            }

            // If this is set as default, unset others
            if (address.isDefault) {
                newAddresses = newAddresses.map(addr => ({
                    ...addr,
                    isDefault: addr._id === address._id || (editingAddress ? addr._id === editingAddress._id : addr._id === newAddresses[newAddresses.length-1]._id)
                }));
            }

            const response = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/profile`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ addresses: newAddresses })
            });

            if (response.ok) {
                const updatedUser = await response.json();
                updateUser(updatedUser);
                setIsAddressModalOpen(false);
                setEditingAddress(null);
            } else {
                const error = await response.json();
                alert(error.message || 'Failed to save address');
            }
        } catch (error) {
            console.error('Error saving address:', error);
            alert('Something went wrong. Please try again.');
        } finally {
            setSavingAddress(false);
        }
    };

    const handleDeleteAddress = async (addressId: string) => {
        if (!confirm('Are you sure you want to delete this address?')) return;
        
        try {
            const newAddresses = ((user as any)?.addresses || []).filter((addr: any) => addr._id !== addressId);

            const response = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/profile`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ addresses: newAddresses })
            });

            if (response.ok) {
                const updatedUser = await response.json();
                updateUser(updatedUser);
            }
        } catch (error) {
            console.error('Error deleting address:', error);
        }
    };

    const handleUpdateProfile = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/profile`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(profileForm)
            });

            if (response.ok) {
                const updatedUser = await response.json();
                updateUser(updatedUser);
                setIsEditingProfile(false);
                alert('Profile updated successfully!');
            }
        } catch (error) {
            console.error('Error updating profile:', error);
        }
    };

    const tabs = [

        { id: 'profile', label: 'My Profile', icon: User },
        { id: 'orders', label: 'Order History', icon: Package },
        { id: 'addresses', label: 'Manage Addresses', icon: MapPin },
        { id: 'track', label: 'Track Order', icon: Clock },
    ];

    return (
        <div className="min-h-screen bg-[#FDFCFB] pt-32 pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-8">
                {/* Breadcrumbs */}
                <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-warm-gray mb-8">
                    <button onClick={onBack} className="hover:text-gold transition-colors">Home</button>
                    <ChevronRight className="w-3 h-3" />
                    <span className="text-charcoal font-bold">My Account</span>
                </div>

                <div className="grid lg:grid-cols-[300px_1fr] gap-12">
                    {/* Sidebar */}
                    <div className="space-y-8">
                        <div className="bg-white rounded-3xl p-8 shadow-[0_10px_40px_rgba(0,0,0,0.04)] border border-gold/10">
                            <div className="flex items-center gap-4 mb-8">
                                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gold/20 to-gold/5 flex items-center justify-center border border-gold/20">
                                    <User className="w-8 h-8 text-gold" />
                                </div>
                                <div>
                                    <h2 className="font-serif text-xl text-charcoal">{user?.name}</h2>
                                    <p className="text-xs text-warm-gray">{user?.email}</p>
                                </div>
                            </div>

                            <nav className="space-y-1">
                                {tabs.map((tab) => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id as any)}
                                        className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-300 group
                                            ${activeTab === tab.id 
                                                ? 'bg-gold text-white shadow-lg shadow-gold/20' 
                                                : 'text-charcoal hover:bg-gold/5 hover:text-gold'}`}
                                    >
                                        <tab.icon className={`w-5 h-5 ${activeTab === tab.id ? 'text-white' : 'text-charcoal/40 group-hover:text-gold'}`} />
                                        <span className="text-sm font-medium">{tab.label}</span>
                                    </button>
                                ))}
                                <button
                                    onClick={logout}
                                    className="w-full flex items-center gap-4 px-4 py-3.5 rounded-xl text-red-500 hover:bg-red-50 transition-all duration-300 mt-4"
                                >
                                    <LogOut className="w-5 h-5" />
                                    <span className="text-sm font-medium">Logout</span>
                                </button>
                            </nav>
                        </div>

                    </div>

                    {/* Content Area */}
                    <div className="bg-white rounded-[2.5rem] p-8 lg:p-12 shadow-[0_10px_60px_rgba(0,0,0,0.03)] border border-gold/5 min-h-[600px]">
                        {activeTab === 'profile' && (
                            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <h3 className="font-serif text-3xl text-charcoal mb-8">Personal Information</h3>
                                
                                {isEditingProfile ? (
                                    <form onSubmit={handleUpdateProfile} className="space-y-8 max-w-2xl">
                                        <div className="grid md:grid-cols-2 gap-8">
                                            <div className="space-y-2">
                                                <label className="text-[10px] uppercase tracking-widest font-bold text-warm-gray">Full Name</label>
                                                <input 
                                                    type="text"
                                                    className="w-full p-4 bg-ivory/30 border border-gold/10 rounded-2xl text-charcoal font-medium focus:border-gold outline-none"
                                                    value={profileForm.name}
                                                    onChange={(e) => setProfileForm({...profileForm, name: e.target.value})}
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-[10px] uppercase tracking-widest font-bold text-warm-gray">Email Address</label>
                                                <input 
                                                    type="email"
                                                    className="w-full p-4 bg-ivory/30 border border-gold/10 rounded-2xl text-charcoal font-medium focus:border-gold outline-none"
                                                    value={profileForm.email}
                                                    onChange={(e) => setProfileForm({...profileForm, email: e.target.value})}
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-[10px] uppercase tracking-widest font-bold text-warm-gray">Phone Number</label>
                                                <input 
                                                    type="tel"
                                                    className="w-full p-4 bg-ivory/30 border border-gold/10 rounded-2xl text-charcoal font-medium focus:border-gold outline-none"
                                                    value={profileForm.phone}
                                                    onChange={(e) => setProfileForm({...profileForm, phone: e.target.value})}
                                                />
                                            </div>
                                        </div>
                                        <div className="flex gap-4">
                                            <button type="submit" className="bg-charcoal text-white px-10 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-gold transition-all shadow-xl">
                                                Save Changes
                                            </button>
                                            <button type="button" onClick={() => setIsEditingProfile(false)} className="border border-gold/20 text-charcoal px-10 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-gold/5 transition-all">
                                                Cancel
                                            </button>
                                        </div>
                                    </form>
                                ) : (
                                    <>
                                        <div className="grid md:grid-cols-2 gap-8">
                                            <div className="space-y-2">
                                                <label className="text-[10px] uppercase tracking-widest font-bold text-warm-gray">Full Name</label>
                                                <div className="p-4 bg-ivory/30 border border-gold/10 rounded-2xl text-charcoal font-medium">{user?.name}</div>
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-[10px] uppercase tracking-widest font-bold text-warm-gray">Email Address</label>
                                                <div className="p-4 bg-ivory/30 border border-gold/10 rounded-2xl text-charcoal font-medium">{user?.email}</div>
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-[10px] uppercase tracking-widest font-bold text-warm-gray">Phone Number</label>
                                                <div className="p-4 bg-ivory/30 border border-gold/10 rounded-2xl text-charcoal font-medium">{user?.phone || 'Not provided'}</div>
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-[10px] uppercase tracking-widest font-bold text-warm-gray">Account Type</label>
                                                <div className="p-4 bg-gold/5 border border-gold/20 rounded-2xl text-gold font-bold flex items-center gap-2">
                                                    <Sparkles className="w-4 h-4" />
                                                    Gold Member
                                                </div>
                                            </div>
                                        </div>
                                        <button 
                                            onClick={() => setIsEditingProfile(true)}
                                            className="mt-12 bg-charcoal text-white px-10 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-gold transition-all shadow-xl"
                                        >
                                            Edit Profile
                                        </button>
                                    </>
                                )}
                            </div>
                        )}


                        {activeTab === 'orders' && (
                            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <h3 className="font-serif text-3xl text-charcoal mb-8">Order History</h3>
                                {loading ? (
                                    <div className="flex flex-col items-center justify-center py-20">
                                        <div className="w-12 h-12 border-4 border-gold/20 border-t-gold rounded-full animate-spin mb-4" />
                                        <p className="text-warm-gray text-sm">Fetching your orders...</p>
                                    </div>
                                ) : orders.length > 0 ? (
                                    <div className="space-y-6">
                                        {orders.map((order) => (
                                            <div key={order._id} className="border border-gold/10 rounded-3xl overflow-hidden hover:border-gold/30 transition-all group">
                                                <div className="bg-ivory/20 p-6 flex flex-wrap items-center justify-between gap-6 border-b border-gold/5">
                                                    <div className="flex gap-8">
                                                        <div>
                                                            <p className="text-[10px] uppercase tracking-widest font-bold text-warm-gray mb-1">Order Date</p>
                                                            <p className="text-sm font-bold text-charcoal">{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                                                        </div>
                                                        <div>
                                                            <p className="text-[10px] uppercase tracking-widest font-bold text-warm-gray mb-1">Total Amount</p>
                                                            <p className="text-sm font-bold text-gold">₹{order.totalAmount.toLocaleString('en-IN')}</p>
                                                        </div>
                                                        <div>
                                                            <p className="text-[10px] uppercase tracking-widest font-bold text-warm-gray mb-1">Order ID</p>
                                                            <p className="text-sm font-mono text-charcoal/60">#{order._id.slice(-8).toUpperCase()}</p>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-3">
                                                        <p className="text-sm text-warm-gray mt-2">Estimated Delivery: {order.status === 'delivered' ? 'Delivered' : '6-7 working days'}</p>
                                                        <span className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest
                                                            ${order.status === 'delivered' ? 'bg-green-100 text-green-600' : 
                                                              order.status === 'shipped' ? 'bg-blue-100 text-blue-600' : 'bg-gold/10 text-gold'}`}>
                                                            {order.status}
                                                        </span>
                                                        <button className="p-2 hover:bg-gold/10 rounded-full transition-colors">
                                                            <ChevronRight className="w-5 h-5 text-gold" />
                                                        </button>
                                                    </div>
                                                </div>
                                                <div className="p-6">
                                                    {order.items.map((item, idx) => (
                                                        <div key={idx} className="flex gap-6 items-center">
                                                            <div className="w-20 h-20 rounded-2xl overflow-hidden border border-gold/10 bg-ivory/10">
                                                                <img 
                                                                    src={item.product?.images?.[0] || '/images/placeholder.jpg'} 
                                                                    alt={item.product?.name}
                                                                    className="w-full h-full object-cover"
                                                                />
                                                            </div>
                                                            <div className="flex-1">
                                                                <h4 className="font-serif text-lg text-charcoal">{item.product?.name}</h4>
                                                                <div className="flex gap-4 mt-1 text-[11px] text-warm-gray">
                                                                    <span>Quantity: {item.quantity}</span>
                                                                    <span>Metal: {item.metal}</span>
                                                                    <span>Size: {item.size}</span>
                                                                </div>
                                                            </div>
                                                            <div className="flex flex-col gap-2">
                                                                <button 
                                                                    onClick={() => {
                                                                        setSelectedOrder(order);
                                                                        setActiveTab('track');
                                                                    }}
                                                                    className="text-[10px] font-bold text-gold uppercase tracking-widest border border-gold/20 px-4 py-2 rounded-full hover:bg-gold hover:text-white transition-all whitespace-nowrap"
                                                                >
                                                                    Track Order
                                                                </button>
                                                                <button className="text-[10px] font-bold text-charcoal/60 uppercase tracking-widest border border-gold/10 px-4 py-2 rounded-full hover:bg-gold/5 transition-all whitespace-nowrap">
                                                                    View Details
                                                                </button>
                                                            </div>

                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="text-center py-20 bg-ivory/20 rounded-3xl border border-dashed border-gold/30">
                                        <Package className="w-16 h-16 text-gold/30 mx-auto mb-4" />
                                        <h4 className="text-xl font-serif text-charcoal mb-2">No Orders Yet</h4>
                                        <p className="text-warm-gray text-sm mb-8">You haven't placed any orders with us so far.</p>
                                        <button className="bg-gold text-white px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest shadow-xl">
                                            Start Shopping
                                        </button>
                                    </div>
                                )}
                            </div>
                        )}

                        {activeTab === 'addresses' && (
                            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <div className="flex items-center justify-between mb-8">
                                    <h3 className="font-serif text-3xl text-charcoal">Manage Addresses</h3>
                                    <button 
                                        onClick={() => {
                                            setEditingAddress(null);
                                            setIsAddressModalOpen(true);
                                        }}
                                        className="flex items-center gap-2 text-gold font-bold text-xs uppercase tracking-widest group"
                                    >
                                        <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center group-hover:bg-gold group-hover:text-white transition-all">
                                            <span className="text-lg">+</span>
                                        </div>
                                        Add New Address
                                    </button>
                                </div>
                                <div className="grid md:grid-cols-2 gap-6">
                                    {(user as any)?.addresses?.length > 0 ? (
                                        (user as any)?.addresses.map((address: Address, idx: number) => (

                                            <div key={idx} className={`p-8 rounded-3xl border transition-all relative group
                                                ${address.isDefault ? 'border-gold bg-gold/5 shadow-xl shadow-gold/5' : 'border-gold/10 hover:border-gold/30'}`}>
                                                {address.isDefault && (
                                                    <span className="absolute top-4 right-4 bg-gold text-white text-[8px] font-black uppercase tracking-widest px-3 py-1 rounded-full">Default</span>
                                                )}
                                                <h4 className="font-serif text-xl text-charcoal mb-4">{address.name}</h4>
                                                <div className="space-y-1 text-sm text-warm-gray leading-relaxed mb-8">
                                                    <p>{address.street}</p>
                                                    <p>{address.city}, {address.state} - {address.pinCode}</p>
                                                    <p className="mt-2 flex items-center gap-2"><PhoneIcon className="w-3 h-3" /> {address.phone}</p>
                                                </div>
                                                <div className="flex gap-4 border-t border-gold/10 pt-6">
                                                    <button 
                                                        onClick={() => {
                                                            setEditingAddress(address);
                                                            setIsAddressModalOpen(true);
                                                        }}
                                                        className="text-[10px] font-bold text-charcoal uppercase tracking-widest hover:text-gold transition-colors"
                                                    >
                                                        Edit
                                                    </button>
                                                    <button 
                                                        onClick={() => handleDeleteAddress(address._id!)}
                                                        className="text-[10px] font-bold text-red-500 uppercase tracking-widest hover:text-red-600 transition-colors"
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="col-span-full text-center py-20 bg-ivory/20 rounded-3xl border border-dashed border-gold/30">
                                            <MapPin className="w-16 h-16 text-gold/30 mx-auto mb-4" />
                                            <p className="text-warm-gray text-sm">No addresses saved yet.</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {activeTab === 'track' && (() => {
                            const orderToTrack = selectedOrder || (orders.length > 0 ? orders[0] : null);
                            const steps = [
                                { label: 'Order Placed', desc: 'We have received your order' },
                                { label: 'Confirmed', desc: 'Your masterpiece is being prepared' },
                                { label: 'Shipped', desc: 'On its way to you' },
                                { label: 'Delivered', desc: 'Arrived at your doorstep' }
                            ];
                            const getActiveStepIndex = (status: string) => {
                                switch (status) {
                                    case 'pending': return 0;
                                    case 'confirmed':
                                    case 'processing': return 1;
                                    case 'shipped': return 2;
                                    case 'delivered': return 3;
                                    default: return 0;
                                }
                            };
                            const activeStepIndex = orderToTrack ? getActiveStepIndex(orderToTrack.status) : 0;
                            const isCancelled = orderToTrack?.status === 'cancelled';

                            return (
                                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-2xl mx-auto">
                                    <h3 className="font-serif text-3xl text-charcoal mb-4 text-center">Track Your Masterpiece</h3>
                                    <p className="text-warm-gray text-sm mb-8 text-center leading-relaxed">
                                        Monitor the design and delivery status of your Soni Brothers order.
                                    </p>

                                    {orders.length > 1 && (
                                        <div className="mb-12 max-w-md mx-auto">
                                            <label className="text-[10px] uppercase tracking-widest font-bold text-warm-gray block mb-2 text-center">Track Another Order</label>
                                            <select 
                                                value={orderToTrack?._id || ''} 
                                                onChange={(e) => {
                                                    const selected = orders.find(o => o._id === e.target.value);
                                                    if (selected) setSelectedOrder(selected);
                                                }}
                                                className="w-full p-4 bg-ivory/30 border border-gold/20 rounded-2xl text-charcoal font-medium focus:border-gold outline-none text-sm cursor-pointer"
                                            >
                                                {orders.map(o => (
                                                    <option key={o._id} value={o._id}>
                                                        Order #{o._id.slice(-8).toUpperCase()} - {new Date(o.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })} ({o.status})
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    )}

                                    {orderToTrack ? (
                                        <div className="bg-gold/5 rounded-3xl p-8 border border-gold/20 animate-in zoom-in duration-500 space-y-8">
                                            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-gold/10">
                                                <div>
                                                    <p className="text-[10px] uppercase tracking-widest font-bold text-gold mb-1">Order Number</p>
                                                    <h4 className="text-xl font-mono text-charcoal font-bold">#{orderToTrack._id.slice(-8).toUpperCase()}</h4>
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-[10px] uppercase tracking-widest font-bold text-warm-gray mb-1">Estimated Delivery</p>
                                                    <p className="text-sm font-bold text-charcoal">
                                                        {isCancelled ? 'Cancelled' : orderToTrack.status === 'delivered' ? 'Delivered' : '6-7 working days'}
                                                    </p>
                                                </div>
                                            </div>

                                            {isCancelled ? (
                                                <div className="p-6 bg-red-50 rounded-2xl border border-red-100 text-center">
                                                    <p className="text-red-600 font-bold text-sm">This order has been cancelled.</p>
                                                    <p className="text-xs text-warm-gray mt-1">If you have any questions or require assistance, please contact our support team.</p>
                                                </div>
                                            ) : (
                                                <div className="space-y-8">
                                                    {/* Stepper progress */}
                                                    <div className="relative pl-8 space-y-8 before:content-[''] before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-gold/20">
                                                        {steps.map((step, idx) => {
                                                            const isCompleted = idx < activeStepIndex;
                                                            const isActive = idx === activeStepIndex;
                                                            return (
                                                                <div key={idx} className="relative">
                                                                    <div className={`absolute -left-[27px] top-1.5 w-4 h-4 rounded-full border-2 border-white shadow-md transition-all duration-500
                                                                        ${isActive ? 'bg-gold scale-125 animate-pulse' : isCompleted ? 'bg-gold/85' : 'bg-gold/25'}`} />
                                                                    <p className={`text-sm font-bold transition-all duration-300 ${isActive ? 'text-gold' : isCompleted ? 'text-charcoal' : 'text-charcoal/40'}`}>
                                                                        {step.label}
                                                                    </p>
                                                                    <p className="text-xs text-warm-gray mt-0.5">{step.desc}</p>
                                                                </div>
                                                            );
                                                        })}
                                                    </div>
                                                </div>
                                            )}

                                            {/* Products Summary */}
                                            <div className="pt-6 border-t border-gold/10">
                                                <h5 className="text-[10px] uppercase tracking-widest font-bold text-warm-gray mb-4">Items in Shipment</h5>
                                                <div className="space-y-4">
                                                    {orderToTrack.items.map((item, idx) => (
                                                        <div key={idx} className="flex gap-4 items-center">
                                                            <div className="w-12 h-12 rounded-xl overflow-hidden border border-gold/10 bg-ivory/10 flex-shrink-0">
                                                                <img 
                                                                    src={item.product?.images?.[0] || '/images/placeholder.jpg'} 
                                                                    alt={item.product?.name}
                                                                    className="w-full h-full object-cover"
                                                                />
                                                            </div>
                                                            <div className="flex-1">
                                                                <h6 className="font-serif text-sm text-charcoal">{item.product?.name}</h6>
                                                                <p className="text-[10px] text-warm-gray mt-0.5">Qty: {item.quantity} | {item.metal} | Size: {item.size}</p>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="text-center py-20 bg-ivory/20 rounded-3xl border border-dashed border-gold/30">
                                            <Package className="w-16 h-16 text-gold/30 mx-auto mb-4" />
                                            <h4 className="text-xl font-serif text-charcoal mb-2">No Active Shipments</h4>
                                            <p className="text-warm-gray text-sm">Once you place an order, you can track its delivery status here.</p>
                                        </div>
                                    )}
                                </div>
                            );
                        })()}

                    </div>
                </div>

            </div>

            <AddressModal
                isOpen={isAddressModalOpen}
                onClose={() => setIsAddressModalOpen(false)}
                onSave={handleSaveAddress}
                initialData={editingAddress}
                savingAddress={savingAddress}
            />

        </div>
    );
}

