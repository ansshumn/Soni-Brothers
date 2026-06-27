import React, { useState, useEffect } from 'react';
import { LayoutDashboard, Package, ShoppingCart, Users, Gem, Gift, Star, Heart, BarChart3, Settings, LogOut, Menu, Bell, Search, AlertCircle, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import NewArrivalsManager from './pages/NewArrivalsManager';
import Orders from './pages/Orders';
import Customers from './pages/Customers';
import Bespoke from './pages/Bespoke';
import GiftCards from './pages/GiftCards';
import Reviews from './pages/Reviews';
import Analytics from './pages/Analytics';
import SettingsPage from './pages/Settings';
import CraftsmanshipManager from './pages/CraftsmanshipManager';
import GiftingSettingsManager from './pages/GiftingSettingsManager';
import { PlayCircle } from 'lucide-react';

export default function AdminLayout() {
    const { user, login, logout } = useAuth();

    // Basic routing state
    const [activePage, setActivePage] = useState(() => {
        const path = window.location.pathname;
        if (path.includes('/products')) return 'products';
        if (path.includes('/wedding')) return 'wedding';
        if (path.includes('/gifting-settings')) return 'gifting-settings';
        if (path.includes('/gifting')) return 'gifting';
        if (path.includes('/dailywear')) return 'dailywear';
        if (path.includes('/orders')) return 'orders';
        return 'dashboard';
    });

    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    // Auth protection (simplified)
    if (!user) {
        // Render Admin Login if not authenticated
        return (
            <div className="min-h-screen bg-[#111111] flex flex-col items-center justify-center p-4">
                <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl border border-gold/20">
                    <div className="flex flex-col items-center mb-8">
                        <img 
                            src="/images/logo.png" 
                            alt="Soni Brothers Logo" 
                            className="h-16 w-auto object-contain mb-4"
                        />
                        <h2 className="text-warm-gray text-sm tracking-widest">ADMIN PORTAL</h2>
                    </div>
                    <form onSubmit={async (e) => {
                        e.preventDefault();
                        const form = e.target as HTMLFormElement;
                        const email = (form.elements.namedItem('email') as HTMLInputElement).value;
                        const password = (form.elements.namedItem('password') as HTMLInputElement).value;

                        try {
                            const res = await fetch('http://localhost:5000/api/auth/login', {
                                method: 'POST',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify({ email, password })
                            });
                            const data = await res.json();
                            if (res.ok && data.role === 'admin') {
                                // Use the login function from context to save data correctly
                                login(data);
                                // Reload is actually handled by state change, but reload ensures fresh shop data too
                                window.location.reload();
                            } else {
                                alert(data.message || 'Authentication failed. Make sure you are an admin.');
                            }
                        } catch (err) {
                            alert('Network error. Please try again.');
                        }
                    }} className="space-y-6">
                        <div>
                            <label className="block text-sm text-charcoal mb-2">Admin Email</label>
                            <input name="email" type="email" required defaultValue="admin@sonibrothers.com" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-gold" />
                        </div>
                        <div>
                            <label className="block text-sm text-charcoal mb-2">Password</label>
                            <input name="password" type="password" required defaultValue="Admin@123" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-gold" />
                        </div>
                        <button type="submit" className="w-full bg-gold hover:bg-gold-dark text-white rounded-lg py-4 font-bold tracking-widest transition-colors">
                            SECURE LOGIN
                        </button>
                    </form>
                    <div className="mt-6 text-center">
                        <a href="/" className="text-sm text-warm-gray hover:text-gold transition-colors">← Back to Main Site</a>
                    </div>
                </div>
            </div>
        );
    }

    if (user && user.role !== 'admin') {
        return (
            <div className="min-h-screen bg-cream flex flex-col items-center justify-center p-4">
                <AlertCircle className="w-12 h-12 text-red-500 mb-4" />
                <h2 className="font-serif text-2xl text-charcoal mb-2">Access Denied</h2>
                <p className="text-warm-gray mb-6">You do not have administrator privileges.</p>
                <button onClick={() => window.location.href = '/'} className="px-6 py-3 bg-gold text-white rounded-full font-bold">Return Home</button>
            </div>
        );
    }

    const handleNavigate = (page: string, path: string) => {
        setActivePage(page);
        window.history.pushState({}, '', `/admin${path}`);
    };

    const navItems = [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '' },
        { id: 'products', label: 'Products', icon: Package, path: '/products' },
        { id: 'wedding', label: 'Wedding', icon: Star, path: '/wedding' },
        { id: 'gifting', label: 'Gifting', icon: Gift, path: '/gifting' },
        { id: 'dailywear', label: 'Dailywear', icon: Star, path: '/dailywear' },
        { id: 'new-arrivals', label: 'New Arrivals', icon: Sparkles, path: '/new-arrivals' },
        { id: 'orders', label: 'Orders', icon: ShoppingCart, path: '/orders' },
        { id: 'customers', label: 'Customers', icon: Users, path: '/customers' },
        { id: 'bespoke', label: 'Bespoke Requests', icon: Gem, path: '/bespoke' },
        { id: 'giftcards', label: 'Gift Cards', icon: Gift, path: '/giftcards' },
        { id: 'reviews', label: 'Reviews', icon: Star, path: '/reviews' },
        { id: 'analytics', label: 'Analytics', icon: BarChart3, path: '/analytics' },
        { id: 'settings', label: 'Settings', icon: Settings, path: '/settings' },
        { id: 'craftsmanship', label: 'Craftsmanship Video', icon: PlayCircle, path: '/craftsmanship' },
        { id: 'gifting-settings', label: 'Gifting Banners', icon: Gift, path: '/gifting-settings' }
    ];

    return (
        <div className="min-h-screen bg-cream flex flex-col md:flex-row">
            {/* Sidebar */}
            <aside className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-[#111111] text-[#E0D9CE] h-screen sticky top-0 flex-shrink-0 transition-all duration-300 hidden md:flex flex-col`}>
                <div className="p-4 flex items-center justify-between border-b border-white/10 h-16">
                    {isSidebarOpen && (
                        <img 
                            src="/images/logo.png" 
                            alt="Soni Brothers Logo" 
                            className="h-10 w-auto object-contain brightness-0 invert" 
                        />
                    )}
                    <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-1 hover:bg-white/10 rounded">
                        <Menu className="w-5 h-5" />
                    </button>
                </div>

                <nav className="flex-1 py-4 space-y-1">
                    {navItems.map(item => {
                        const Icon = item.icon;
                        const isActive = activePage === item.id;
                        return (
                            <button
                                key={item.id}
                                onClick={() => handleNavigate(item.id, item.path)}
                                className={`w-full flex items-center px-4 py-3 transition-colors ${isActive ? 'bg-gold/20 text-gold border-r-4 border-gold' : 'hover:bg-white/5'}`}
                            >
                                <Icon className={`w-5 h-5 ${isSidebarOpen ? 'mr-3' : 'mx-auto'}`} />
                                {isSidebarOpen && <span>{item.label}</span>}
                            </button>
                        )
                    })}
                </nav>

                <div className="p-4 border-t border-white/10">
                    <button onClick={() => { logout(); window.location.href = '/'; }} className="w-full flex items-center px-4 py-2 hover:bg-white/5 text-red-400 rounded transition-colors">
                        <LogOut className={`w-5 h-5 ${isSidebarOpen ? 'mr-3' : 'mx-auto'}`} />
                        {isSidebarOpen && <span>Logout</span>}
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col min-w-0">
                {/* Topbar */}
                <header className="h-16 bg-white border-b border-[#E8E0D0] flex items-center justify-between px-6 shrink-0">
                    <h1 className="font-serif text-2xl text-charcoal capitalize">{activePage.replace('-', ' ')}</h1>

                    <div className="flex items-center gap-4">
                        <div className="relative hidden md:block">
                            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input type="text" placeholder="Global search..." className="pl-9 pr-4 py-1.5 bg-gray-50 border border-gray-200 rounded-full text-sm focus:outline-none focus:border-gold w-64" />
                        </div>
                        <button className="relative p-2 text-gray-600 hover:text-gold transition-colors">
                            <Bell className="w-5 h-5" />
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
                        </button>
                        <div className="flex items-center gap-2 pl-4 border-l border-gray-200">
                            <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center text-gold font-bold">
                                A
                            </div>
                            <span className="text-sm font-medium text-charcoal hidden sm:block">Admin</span>
                        </div>
                    </div>
                </header>

                {/* Dynamic Page Content */}
                <div className="flex-1 overflow-auto p-6 bg-cream">
                    {activePage === 'dashboard' && <Dashboard />}
                    {activePage === 'products' && <Products />}
                    {activePage === 'wedding' && <Products filterCategory='Wedding' />}
                    {activePage === 'gifting' && <Products filterCategory='Gifting' />}
                    {activePage === 'dailywear' && <Products filterCategory='Dailywear' />}
                    {activePage === 'new-arrivals' && <NewArrivalsManager />}
                    {activePage === 'orders' && <Orders />}
                    {activePage === 'customers' && <Customers />}
                    {activePage === 'bespoke' && <Bespoke />}
                    {activePage === 'giftcards' && <GiftCards />}
                    {activePage === 'reviews' && <Reviews />}
                    {activePage === 'analytics' && <Analytics />}
                    {activePage === 'settings' && <SettingsPage />}
                    {activePage === 'craftsmanship' && <CraftsmanshipManager />}
                    {activePage === 'gifting-settings' && <GiftingSettingsManager />}
                </div>
            </main>
        </div>
    );
}
