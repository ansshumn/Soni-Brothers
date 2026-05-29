import { useState, useEffect } from 'react';
import { Search, Heart, ShoppingBag, User, Menu, X, ChevronDown, Sparkles, Link, Disc, Gift, Package, MapPin, LogOut, Clock } from 'lucide-react';

interface HeaderProps {
  onHomeClick: () => void;
  onShopClick: (category?: string, subcategory?: string) => void;
  onGiftingClick: () => void;
  onCorporateClick: () => void;
  onCustomizationClick: (section?: string, category?: string) => void;
  onCartClick: () => void;
  onWishlistClick: () => void;
  onSearch: (query: string) => void;
  cartCount: number;
  wishlistCount: number;
  onAccountClick?: (tab?: 'profile' | 'orders' | 'addresses' | 'track' | 'goldcoins') => void;
}


import { useAuth } from '../context/AuthContext';
import { AuthModal } from '../components/AuthModal';

export default function Header({
  onHomeClick,
  onShopClick,
  onGiftingClick,
  onCorporateClick,
  onCustomizationClick,
  onCartClick,
  onWishlistClick,
  onSearch,
  cartCount,
  wishlistCount,
  onAccountClick
}: HeaderProps) {

  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [dynamicSuggestions, setDynamicSuggestions] = useState<string[]>([
    'Antique Gold', 'Silver Rings', 'Bridal Chokers', 'Gemstone Pendants'
  ]);
  const { isAuthenticated, logout } = useAuth();

  useEffect(() => {
    const fetchSuggestions = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/products?limit=150');
        const data = await res.json();
        if (res.ok && data.products) {
          const categories = new Set<string>();
          const subcategories = new Set<string>();
          data.products.forEach((p: any) => {
            if (p.category) categories.add(p.category);
            if (p.subcategory) subcategories.add(p.subcategory);
          });
          const allSuggestions = Array.from(new Set([
            ...Array.from(categories),
            ...Array.from(subcategories)
          ])).filter(Boolean) as string[];
          
          if (allSuggestions.length > 0) {
            setDynamicSuggestions(allSuggestions);
          }
        }
      } catch (err) {
        console.error('Failed to fetch dynamic suggestions', err);
      }
    };
    fetchSuggestions();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrollY(currentScrollY);
      setIsScrolled(currentScrollY > 36);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Perfectly synchronized top position to eliminate gaps
  const headerTop = Math.max(0, 36 - scrollY);

  const menuData: Record<string, {
    title: string;
    layout?: 'grid' | 'gifting';
    banner: { image: string; title: string; subtitle: string; cta: string };
    items: { label: string; icon?: string; image?: string }[];
    sidebar?: string[];
  }> = {
    'Gold': {
      title: 'Gold Jewellery',
      banner: {
        image: '/images/gold_necklace_1.jpg',
        title: 'The Heritage Collection',
        subtitle: 'Handcrafted masterpieces in 22K Gold',
        cta: 'Explore All Gold',
      },
      items: [
        { label: 'All Gold', icon: 'Sparkles' },
        { label: 'Gold Bangles', icon: 'Circle' },
        { label: 'Gold Earrings', icon: 'Zap' },
        { label: 'Gold Chains', icon: 'Link' },
        { label: 'Gold Pendants', icon: 'Diamond' },
        { label: 'Gold Engagement Rings', icon: 'CircleDot' },
        { label: 'Gold Necklaces', icon: 'Disc' },
        { label: 'Gold Nose Pins', icon: 'Dot' },
        { label: 'Gold Kadas', icon: 'Focus' },
        { label: 'Gold Bracelets', icon: 'Circle' },
        { label: 'Gold mangalsutras', icon: 'Heart' },
      ],
    },
    'Silver': {
      title: '925 Silver Jewellery',
      banner: {
        image: '/images/silver_necklace_1.jpg',
        title: 'The Silver Edit',
        subtitle: 'Minimalist & Bohemian 925 Hallmark Silver',
        cta: 'Discover Silver',
      },
      items: [
        { label: 'Silver', icon: 'Sparkles' },
        { label: 'Maysha 92.5 Premium Silver', icon: 'Sparkles' },
      ],
    },
    '1 Gram Gold': {
      title: 'Premium 1 Gram Gold',
      banner: {
        image: '/images/onegram_heavy_bridal_choker_01.jpg',
        title: 'Royalty Within Reach',
        subtitle: 'Traditional designs with eternal polish',
        cta: 'Shop 1 Gram',
      },
      items: [
        { label: 'All 1 Gram', icon: 'Sparkles' },
        { label: 'Heavy Bridal Chokers', icon: 'Layers' },
        { label: 'Long Haram Necklaces', icon: 'Minus' },
        { label: 'Matt Finish Sets', icon: 'Cloud' },
        { label: 'Daily Wear Bangles', icon: 'Circle' },
        { label: 'Temple Design Sets', icon: 'Castle' },
        { label: 'Antique Finish Jhumkas', icon: 'Aperture' },
        { label: 'CZ Diamond Finish', icon: 'Diamond' },
      ],
    },
    'Gem Stone': {
      title: 'Healing Gemstones',
      banner: {
        image: '/images/gemstone_ruby_01.jpg',
        title: 'The Zodiac Collection',
        subtitle: 'Natural certified gemstones for every star',
        cta: 'Shop Gemstones',
      },
      items: [
        { label: 'All Gemstones', icon: 'Sparkles' },
        { label: 'Ruby (Manik)', icon: 'Diamond' },
        { label: 'Emerald (Panna)', icon: 'Diamond' },
        { label: 'Sapphire (Neelam)', icon: 'Diamond' },
        { label: 'Pearl (Moti)', icon: 'CircleDot' },
        { label: 'Coral (Moonga)', icon: 'Diamond' },
        { label: 'Birthstone Rings', icon: 'CircleDot' },
        { label: 'Gemstone Necklaces', icon: 'Disc' },
      ],
    },
    'Gifting': {
      title: 'Gifting',
      layout: 'gifting',
      banner: {
        image: '/images/gifting_hands.jpg',
        title: 'Bespoke Gifting',
        subtitle: 'Handcrafted with love',
        cta: 'Explore Gifting',
      },
      sidebar: ['Price', 'Occasion', 'Corporate Gifting'],
      items: [
        { label: 'Her', image: '/images/gifting_her.png' },
        { label: 'Him', image: '/images/gifting_him.png' },
        { label: 'Kids', image: '/images/gifting_kids.png' },
      ],
    },
    'Customize': {
      title: 'Custom Creations',
      banner: {
        image: 'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=1000&auto=format&fit=crop',
        title: 'Artisan Configurator',
        subtitle: 'Design your dream piece from scratch',
        cta: 'Start Designing',
      },
      items: [
        { label: 'Custom Gold', icon: 'Sparkles' },
        { label: 'Custom Silver', icon: 'Diamond' },
        { label: '1 Gram Customize', icon: 'Layers' },
        { label: 'Gallery of Dreams', icon: 'Sun' },
        { label: 'Bespoke Process', icon: 'Activity' },
      ],
    },
  };

  const getIcon = (iconName?: string) => {
    switch (iconName) {
      case 'Sparkles': return <Sparkles className="w-5 h-5" />;
      case 'Circle': return <div className="w-4 h-4 rounded-full border-2 border-current" />;
      case 'CircleDot': return <div className="w-4 h-4 rounded-full border-2 border-current flex items-center justify-center"><div className="w-1 h-1 bg-current rounded-full" /></div>;
      case 'Link': return <Link className="w-4 h-4" />;
      case 'Diamond': return <div className="w-4 h-4 rotate-45 border-2 border-current" />;
      case 'Heart': return <Heart className="w-4 h-4" />;
      case 'Zap': return <div className="flex gap-0.5"><div className="w-1.5 h-1.5 rounded-full bg-current" /><div className="w-1.5 h-1.5 rounded-full bg-current" /></div>;
      case 'Dot': return <div className="w-2 h-2 rounded-full bg-current" />;
      case 'Focus': return <div className="w-4 h-4 rounded-full border-4 border-current" />;
      case 'Activity': return <div className="w-5 h-2 border-b-2 border-current" />;
      case 'Sun': return <div className="w-5 h-5 rounded-full border-2 border-dotted border-current" />;
      case 'Gift': return <Gift className="w-4 h-4" />;
      case 'Layers': return <div className="flex flex-col gap-0.5"><div className="w-4 h-1 border-b-2 border-current" /><div className="w-4 h-1 border-b-2 border-current" /></div>;
      case 'Minus': return <div className="w-5 h-0.5 bg-current" />;
      case 'Cloud': return <div className="w-4 h-4 rounded-full bg-current opacity-40" />;
      case 'Castle': return <div className="w-4 h-4 border-2 border-current border-b-0" />;
      case 'Disc': return <Disc className="w-4 h-4" />;
      case 'Aperture': return <div className="w-4 h-4 rounded-full border-2 border-current border-dashed" />;
      default: return <Sparkles className="w-4 h-4" />;
    }
  };

  return (
    <>
      <header
        className={`fixed left-0 right-0 z-50 transition-[background-color,shadow,border-color] duration-500 ease-in-out border-b
          ${isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.06)] border-gold/10'
            : 'bg-white border-transparent'}
        `}
        style={{ top: `${headerTop}px` }}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">

          {/* Top Row: Original Layout Structure but More Aesthetic */}
          <div className={`flex items-center justify-between transition-all duration-500 ease-in-out gap-8 ${isScrolled ? 'h-[70px]' : 'h-[85px]'}`}>

            {/* Logo */}
            <button
              onClick={onHomeClick}
              className="flex items-center transition-all hover:scale-105 group flex-shrink-0"
            >
              <img 
                src="/images/logo.png" 
                alt="Soni Brothers Logo" 
                className="h-[65px] lg:h-[80px] w-auto object-contain"
                onError={(e) => {
                  e.currentTarget.src = 'https://via.placeholder.com/200x80?text=Soni+Brothers';
                }}
              />
            </button>

            {/* Original Styled Search Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (searchQuery.trim()) {
                  onSearch(searchQuery);
                  setSearchQuery('');
                }
              }}
              className="hidden lg:flex flex-1 max-w-lg mx-auto relative"
            >
              <div className="relative w-full group">
                <button
                  type="submit"
                  className="absolute inset-y-0 left-0 pl-4 flex items-center text-charcoal/40 hover:text-gold transition-colors z-10 cursor-pointer"
                  aria-label="Search"
                >
                  <Search className="h-4 w-4" />
                </button>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search collections..."
                  className="block w-full bg-charcoal/[0.03] border border-transparent py-2.5 pl-11 pr-10 text-[13px] rounded-xl focus:outline-none focus:bg-white focus:border-gold/30 focus:shadow-[0_0_0_3px_rgba(191,155,48,0.08)] hover:bg-charcoal/[0.05] transition-all placeholder:text-charcoal/50"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-charcoal/30 hover:text-gold transition-colors"
                    aria-label="Clear search"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              {/* Suggestions Dropdown */}
              {searchQuery && searchQuery.length > 1 && (() => {
                const filtered = dynamicSuggestions.filter(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
                return (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] border border-gold/10 overflow-hidden z-[100]" style={{ animation: 'fadeSlideDown 0.2s ease-out' }}>
                    <div className="px-4 py-3 border-b border-gold/5 bg-gradient-to-r from-ivory/40 to-transparent">
                      <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-gold/80">Suggested Collections</p>
                    </div>
                    <div className="py-1 max-h-[280px] overflow-y-auto">
                      {filtered.length > 0 ? (
                        filtered.map((s, idx) => {
                          const matchIdx = s.toLowerCase().indexOf(searchQuery.toLowerCase());
                          const before = s.slice(0, matchIdx);
                          const match = s.slice(matchIdx, matchIdx + searchQuery.length);
                          const after = s.slice(matchIdx + searchQuery.length);
                          return (
                            <button
                              key={idx}
                              onClick={() => {
                                onSearch(s);
                                setSearchQuery('');
                              }}
                              className="w-full text-left px-4 py-2.5 text-sm text-charcoal hover:bg-gold/5 flex items-center gap-3 transition-colors"
                            >
                              <Search className="w-3.5 h-3.5 text-gold/40 flex-shrink-0" />
                              <span>{before}<strong className="text-gold">{match}</strong>{after}</span>
                            </button>
                          );
                        })
                      ) : (
                        <div className="px-4 py-4 text-center text-charcoal/40 text-xs">
                          No matching collections
                        </div>
                      )}
                    </div>
                    <div className="border-t border-gold/5">
                      <button
                        onClick={() => {
                          onSearch(searchQuery);
                          setSearchQuery('');
                        }}
                        className="w-full text-left px-4 py-3 text-sm text-gold font-semibold bg-gold/[0.03] hover:bg-gold/[0.08] flex items-center justify-between group transition-colors"
                      >
                        <span>Search for "<strong>{searchQuery}</strong>"</span>
                        <ChevronDown className="w-4 h-4 -rotate-90 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                );
              })()}
            </form>

            {/* Original Right Side Icons */}
            <div className="flex items-center gap-5 lg:gap-8 flex-shrink-0">
              <button
                onClick={onWishlistClick}
                className="hidden sm:flex flex-col items-center gap-1 text-charcoal hover:text-gold transition-all duration-300 relative group"
              >
                <div className="p-2 rounded-full group-hover:bg-gold/5 transition-colors">
                  <Heart strokeWidth={1.5} className="w-[22px] h-[22px]" />
                </div>
                {wishlistCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-gold text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">
                    {wishlistCount}
                  </span>
                )}
                <span className="text-[10px] uppercase tracking-[0.2em] hidden xl:block font-bold">Wishlist</span>
              </button>

              <button
                onClick={onCartClick}
                className="flex flex-col items-center gap-1 text-charcoal hover:text-gold transition-all duration-300 relative group"
              >
                <div className="p-2 rounded-full group-hover:bg-gold/5 transition-colors">
                  <ShoppingBag strokeWidth={1.5} className="w-[22px] h-[22px]" />
                </div>
                {cartCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-gold text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">
                    {cartCount}
                  </span>
                )}
                <span className="text-[10px] uppercase tracking-[0.2em] hidden xl:block font-bold">Bag</span>
              </button>

              <div className="relative group">
                <button
                  onClick={() => !isAuthenticated && setIsAuthModalOpen(true)}
                  className="flex flex-col items-center gap-1 text-charcoal hover:text-gold transition-all duration-300 group"
                >
                  <div className="p-2 rounded-full group-hover:bg-gold/5 transition-colors">
                    <User strokeWidth={1.5} className="w-[22px] h-[22px]" />
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.2em] hidden xl:block font-bold">
                    {isAuthenticated ? 'Account' : 'Login'}
                  </span>
                </button>

                {isAuthenticated && (
                  <div className="absolute right-0 top-[120%] pt-2 opacity-0 translate-y-2 invisible group-hover:opacity-100 group-hover:translate-y-0 group-hover:visible transition-all duration-300 z-50">
                    <div className="bg-white border border-gold/10 p-0 rounded-2xl shadow-2xl min-w-[280px] overflow-hidden">
                      {/* User Header */}
                      <div className="bg-gradient-to-br from-charcoal to-[#2d2d2d] p-6 text-white relative">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center border border-gold/30">
                            <User className="w-6 h-6 text-gold" />
                          </div>
                          <div>
                            <h4 className="font-serif text-lg leading-tight">Welcome,</h4>
                            <p className="text-gold font-bold tracking-wider uppercase text-xs">{(useAuth() as any).user?.name || 'Valued Guest'}</p>
                          </div>
                          <Sparkles className="absolute top-4 right-4 w-5 h-5 text-gold/40" />
                        </div>
                          <div 
                            onClick={() => onAccountClick?.('goldcoins')}
                            className="mt-4 flex items-center justify-between bg-white/5 rounded-xl p-3 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer group/coins"
                          >
                            <div className="flex items-center gap-2">
                              <div className="w-5 h-5 rounded-full bg-gold/80 flex items-center justify-center text-charcoal text-[10px] font-black italic">SB</div>
                              <span className="text-[10px] uppercase tracking-widest font-bold opacity-80">View GoldCoins</span>
                            </div>
                            <ChevronDown className="w-3 h-3 group-hover/coins:translate-y-0.5 transition-transform" />
                          </div>

                      </div>

                      {/* Menu Items */}
                      <div className="py-2">
                        {[
                          { label: 'Order History', icon: Package, tab: 'orders' as const },
                          { label: 'Corporate Gifting', icon: Gift, action: onCorporateClick },
                          { label: 'Track Order', icon: Clock, tab: 'track' as const },
                          { label: 'Manage Addresses', icon: MapPin, tab: 'addresses' as const },
                          { label: 'Contact Us', icon: Sparkles, action: () => alert('Contact us at support@sonibrothers.com') }
                        ].map((item, idx) => (
                          <button
                            key={idx}
                            onClick={() => {
                              if ('tab' in item) onAccountClick?.(item.tab);
                              else if (item.action) item.action();
                            }}
                            className="w-full flex items-center justify-between px-6 py-4 text-charcoal hover:bg-gold/5 transition-colors group/item"
                          >
                            <div className="flex items-center gap-4">
                              <item.icon className="w-[18px] h-[18px] text-charcoal/40 group-hover/item:text-gold transition-colors" />
                              <span className="text-[13px] font-medium tracking-wide">{item.label}</span>
                            </div>
                            <ChevronDown className="w-4 h-4 -rotate-90 text-charcoal/20 group-hover/item:text-gold transition-colors" />
                          </button>
                        ))}

                      </div>

                      {/* Logout Section */}
                      <div className="border-t border-gold/5 p-4">
                        <button
                          onClick={logout}
                          className="w-full flex items-center justify-center gap-3 py-3 bg-red-50 text-red-500 rounded-xl hover:bg-red-100 transition-colors text-xs font-bold tracking-[0.2em] uppercase"
                        >
                          <LogOut className="w-4 h-4" />
                          Log Out
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Auth Modal */}
              <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden p-2 text-charcoal"
              >
                {isMenuOpen ? <X strokeWidth={1.5} className="w-6 h-6" /> : <Menu strokeWidth={1.5} className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Bottom Row: Original Navigation Structure but Cleaned Up */}
          <div className="hidden lg:flex items-center justify-center h-16 border-t border-charcoal/5">
            <nav className="flex items-center gap-12">
              {Object.keys(menuData).map((category) => (
                <div
                  key={category}
                  className="relative h-full flex items-center"
                  onMouseEnter={() => setActiveMegaMenu(category)}
                  onMouseLeave={() => setActiveMegaMenu(null)}
                >
                  <button
                    onClick={() => { 
                      if (category === 'Customize') onCustomizationClick();
                      else onShopClick(category); 
                      setActiveMegaMenu(null); 
                    }}
                    className={`flex items-center gap-2 text-[11px] font-bold tracking-[0.25em] uppercase py-5 transition-all duration-300 relative
                      ${activeMegaMenu === category ? 'text-gold' : 'text-charcoal hover:text-gold'}`}
                  >
                    {category}
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-500 ${activeMegaMenu === category ? 'rotate-180 text-gold' : 'text-charcoal/30'}`} />
                    {activeMegaMenu === category && (
                      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-gold animate-in fade-in zoom-in duration-300" />
                    )}
                  </button>
                </div>
              ))}
            </nav>
          </div>
        </div>

        {/* Mega Menu */}
        {activeMegaMenu && menuData[activeMegaMenu] && (
          <div
            className="absolute top-full left-0 right-0 bg-white shadow-[0_30px_60px_-15px_rgba(0,0,0,0.25)] border-t border-light-gray/10 z-[60] overflow-hidden"
            onMouseEnter={() => setActiveMegaMenu(activeMegaMenu)}
            onMouseLeave={() => setActiveMegaMenu(null)}
          >
            <div className="max-w-7xl mx-auto flex animate-in fade-in slide-in-from-top-4 duration-500">

              {menuData[activeMegaMenu].layout === 'gifting' ? (
                // Gifting Specific Layout
                <div className="flex w-full">
                  {/* Left Sidebar */}
                  <div className="w-64 p-10 border-r border-light-gray/10 bg-ivory/20 text-left">
                    <h4 className="font-serif text-charcoal font-bold mb-6 text-lg border-b border-gold/30 pb-2">Gifts For</h4>
                    <div className="flex flex-col gap-4">
                      {menuData[activeMegaMenu].sidebar?.map((link) => (
                        <button
                          key={link}
                          onClick={() => {
                            // Ensure Price and Occasion from mega menu take you to Gifting Page Results view
                            onGiftingClick();
                            setActiveMegaMenu(null);
                          }}
                          className="text-left text-sm text-warm-gray hover:text-gold transition-colors block"
                        >
                          {link}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Main Content Area */}
                  <div className="flex-1 p-10 flex flex-col gap-10">
                    {/* Circle Image Categories */}
                    <div className="flex justify-around items-center">
                      {menuData[activeMegaMenu].items.map((item, idx) => (
                        <button key={idx} onClick={() => { onShopClick(activeMegaMenu!, item.label); setActiveMegaMenu(null); }} className="group flex flex-col items-center gap-4">
                          <div className="w-40 h-40 rounded-2xl overflow-hidden border-2 border-transparent group-hover:border-gold transition-all duration-500 shadow-lg">
                            <img
                              src={item.image}
                              alt={item.label}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                              onError={(e) => {
                                e.currentTarget.src = `https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&q=80`; // Fallback jewelry image
                              }}
                            />
                          </div>
                          <span className="font-serif text-xl text-charcoal group-hover:text-gold transition-colors">{item.label}</span>
                        </button>
                      ))}
                    </div>

                    {/* Bottom Promo Banner */}
                    <div className="bg-ivory rounded-2xl p-6 flex items-center justify-between border border-gold/10 shadow-sm transition-all hover:bg-gold/5 cursor-pointer group" onClick={() => { onShopClick(); setActiveMegaMenu(null); }}>
                      <div className="flex items-center gap-6">
                        <div className="flex -space-x-4">
                          {[
                            '/images/gifting_her.png',
                            '/images/gifting_him.png',
                            '/images/campaign_portrait.jpg'
                          ].map(src => (
                            <div key={src} className="w-12 h-12 rounded-lg border-2 border-white overflow-hidden bg-white shadow-sm">
                              <img src={src} alt="" className="w-full h-full object-cover" onError={(e) => e.currentTarget.src = 'https://images.unsplash.com/photo-1599643478518-a78b59d89d3d?w=100&q=80'} />
                            </div>
                          ))}
                        </div>
                        <div className="text-left">
                          <h5 className="text-charcoal font-bold text-base leading-tight group-hover:text-gold transition-colors">Celebrate life's joys with Soni Brothers.</h5>
                          <p className="text-warm-gray text-xs">Find the jewellery for all occasions and celebrations here.</p>
                        </div>
                      </div>
                      <button onClick={(e) => { e.stopPropagation(); onShopClick(); setActiveMegaMenu(null); }} className="bg-gold text-white px-8 py-2.5 rounded-full text-xs font-bold hover:bg-gold-dark transition-all shadow-md">VIEW ALL</button>
                    </div>
                  </div>

                  {/* Right Sidebar / Banner */}
                  <div className="w-80 bg-ivory/50 p-8 flex flex-col justify-center border-l border-light-gray/10 text-center">
                    <div className="relative aspect-[3/4] rounded-xl overflow-hidden shadow-2xl group flex flex-col items-center justify-center p-6 bg-gradient-to-br from-gold/20 to-ivory cursor-pointer" onClick={() => { onGiftingClick(); setActiveMegaMenu(null); }}>
                      <div className="absolute top-0 right-0 p-4">
                        <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-gold shadow-md">
                          <Sparkles className="w-6 h-6" />
                        </div>
                      </div>

                      <div className="z-10 text-center">
                        <h5 className="text-2xl font-serif text-gold mb-2">Special Gifts</h5>
                        <p className="text-xs text-warm-gray mb-6">Discover the perfect piece for your loved ones.</p>
                        <div className="w-32 h-1 bg-gold/30 mx-auto rounded-full mb-8" />
                        <button className="text-charcoal text-[10px] tracking-[0.2em] font-bold border border-charcoal/20 px-6 py-3 rounded-full hover:bg-gold hover:text-white hover:border-gold transition-all">VIEW COLLECTION</button>
                      </div>

                      {/* Symbolic Ribbon/Decoration */}
                      <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-gold/5 rounded-full blur-3xl" />
                    </div>
                  </div>

                </div>
              ) : (
                // Default Grid Layout
                <>
                  {/* Category Sub-items Grid */}
                  <div className="flex-1 p-12 pr-6 text-left">
                    <div className="mb-10 flex items-center gap-4">
                      <h3 className="font-serif text-3xl text-charcoal">{menuData[activeMegaMenu].title}</h3>
                      <div className="h-px flex-1 bg-gradient-to-r from-gold/40 to-transparent" />
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-x-12 gap-y-6">
                      {menuData[activeMegaMenu].items.map((item, idx) => (
                        <button
                          key={idx}
                          onClick={() => { 
                            if (activeMegaMenu === 'Customize') {
                              const sectionMap: Record<string, string> = {
                                'Gallery of Dreams': 'gallery',
                                'Bespoke Process': 'process'
                              };
                              const categoryMap: Record<string, string> = {
                                'Custom Gold': 'gold',
                                'Custom Silver': 'silver',
                                '1 Gram Customize': '1gram'
                              };
                              onCustomizationClick(sectionMap[item.label] || 'configurator', categoryMap[item.label]);
                            }
                            else onShopClick(activeMegaMenu!, item.label); 
                            setActiveMegaMenu(null); 
                          }}
                          className={item.label.includes('Maysha') ? "col-span-full md:col-span-2 mt-2 group flex items-center justify-between p-4 pr-6 rounded-2xl border transition-all duration-500 shadow-lg hover:shadow-2xl hover:-translate-y-1 relative overflow-hidden" : "group flex items-center gap-4 text-left transition-all hover:translate-x-1"}
                          style={item.label.includes('Maysha') ? { background: 'linear-gradient(135deg, #2D1B4E 0%, #160D27 100%)', borderColor: 'rgba(184,169,212,0.3)', boxShadow: '0 10px 30px -10px rgba(45,27,78,0.5)' } : {}}
                        >
                          {item.label.includes('Maysha') ? (
                            <>
                              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 mix-blend-overlay pointer-events-none"></div>
                              <div className="absolute inset-0 bg-gradient-to-tr from-[#B8A9D4]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                              <div className="flex items-center gap-5 relative z-10">
                                <div className="w-14 h-14 rounded-full flex items-center justify-center transition-all duration-500 shadow-inner overflow-hidden group-hover:scale-110 border border-white/20 bg-white/10 backdrop-blur-md">
                                  <Sparkles className="w-6 h-6 text-[#E6E6FA] drop-shadow-md" />
                                </div>
                                <div className="flex flex-col gap-1 text-left">
                                  <span className="text-[18px] font-serif text-white transition-colors tracking-widest drop-shadow-md">
                                    Maysha
                                  </span>
                                  <span className="text-[9px] text-[#B8A9D4] uppercase tracking-[0.3em] font-black drop-shadow-sm">
                                    The Luxury Label
                                  </span>
                                </div>
                              </div>
                              <div className="hidden sm:flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] px-5 py-2.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white shadow-lg group-hover:bg-white group-hover:text-[#2D1B4E] transition-all duration-500 relative z-10">
                                <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse"></span>
                                Explore
                              </div>
                            </>
                          ) : (
                            <>
                              <div className="w-14 h-14 rounded-full bg-ivory flex items-center justify-center group-hover:bg-gold/10 group-hover:scale-110 transition-all duration-300 border border-light-gray/10 text-gold/60 group-hover:text-gold shadow-sm">
                                {getIcon(item.icon)}
                              </div>
                              <span className="text-[14px] text-charcoal font-normal group-hover:text-gold group-hover:font-medium transition-all flex items-center gap-2">
                                {item.label}
                              </span>
                            </>
                          )}
                        </button>
                      ))}

                      {/* View All Button */}
                      <button onClick={() => { onShopClick(activeMegaMenu!); setActiveMegaMenu(null); }} className="col-span-full mt-6 flex items-center gap-2 text-gold font-bold text-xs uppercase tracking-widest hover:gap-4 transition-all">
                        Shop All {activeMegaMenu} <span className="text-lg">→</span>
                      </button>
                    </div>
                  </div>

                  {/* Right Side Featured Banner */}
                  <div className="w-[400px] bg-ivory/50 p-8 flex flex-col justify-center border-l border-light-gray/10 text-left">
                    <div className="relative aspect-[4/5] rounded-xl overflow-hidden group shadow-2xl cursor-pointer" onClick={() => { onShopClick(); setActiveMegaMenu(null); }}>
                      {/* Fallback pattern if image is missing */}
                      <div className="absolute inset-0 bg-gold/5 flex items-center justify-center">
                        <Sparkles className="w-20 h-20 text-gold/20" />
                      </div>
                      <img
                        src={menuData[activeMegaMenu].banner.image}
                        alt={menuData[activeMegaMenu].banner.title}
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                        onClick={() => {
                          if (activeMegaMenu === 'Customize') onCustomizationClick();
                          else onShopClick();
                          setActiveMegaMenu(null);
                        }}
                        onError={(e) => (e.currentTarget.style.display = 'none')}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/30 to-transparent flex flex-col justify-end p-8 text-left">
                        <p className="text-gold text-[10px] uppercase tracking-[.3em] font-bold mb-3">{activeMegaMenu} Collection</p>
                        <h5 className="text-white text-2xl font-serif mb-3 leading-tight leading-relaxed">{menuData[activeMegaMenu].banner.title}</h5>
                        <p className="text-white/70 text-xs mb-6 font-light">{menuData[activeMegaMenu].banner.subtitle}</p>
                        <button className="w-fit text-white text-[11px] uppercase tracking-[.2em] font-bold border-b border-gold/60 pb-1.5 hover:text-gold hover:border-gold transition-colors">
                          {menuData[activeMegaMenu].banner.cta}
                        </button>
                      </div>
                    </div>

                    {/* Secondary highlight articles article */}
                    <div className="mt-8 flex items-center gap-4 p-4 rounded-xl bg-white/60 border border-gold/10 hover:border-gold/30 transition-colors">
                      <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center">
                        <Sparkles className="w-5 h-5 text-gold" />
                      </div>
                      <div className="text-left">
                        <p className="text-[10px] uppercase text-warm-gray font-bold tracking-tighter">Special Offer</p>
                        <p className="text-xs font-semibold text-charcoal">Get 10% Off on Making Charges</p>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-40 bg-white pt-28 px-6 lg:hidden overflow-y-auto">
          <nav className="flex flex-col gap-6 pb-20">
            {/* Mobile Search */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (searchQuery.trim()) {
                  onSearch(searchQuery);
                  setIsMenuOpen(false);
                }
              }}
              className="relative w-full group mb-4"
            >
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-gold" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search jewellery..."
                className="block w-full bg-charcoal/[0.03] border border-gold/10 py-4 pl-12 pr-4 text-base rounded-2xl focus:outline-none focus:bg-white focus:border-gold transition-all"
              />
            </form>

            <div>
              <h3 className="text-gold text-sm font-semibold mb-3">Categories</h3>
              <div className="grid gap-4 text-left">
                {Object.keys(menuData).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => { onShopClick(); setIsMenuOpen(false); }}
                    className="text-left text-charcoal hover:text-gold transition-colors py-2 capitalize font-medium text-lg border-b border-light-gray/10"
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
            <button
              onClick={() => { onShopClick('Silver', 'Maysha 92.5 Premium Silver'); setIsMenuOpen(false); }}
              className="text-gold font-bold text-left text-xl tracking-wider py-4 bg-gold/5 px-4 rounded-xl"
            >
              Mysha Collection
            </button>
          </nav>
        </div>
      )}
    </>
  );
}
