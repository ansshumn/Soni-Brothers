import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import Header from './sections/Header';
import AnnouncementBar from './sections/AnnouncementBar';
import HeroSection from './sections/HeroSection';
import StatementSection from './sections/StatementSection';
import CategoryGrid from './sections/CategoryGrid';
import NewArrivals from './sections/NewArrivals';
import AtelierSection from './sections/AtelierSection';
import CollectionGrid from './sections/CollectionGrid';
import CustomizationSection from './sections/CustomizationSection';
import CustomerStories from './sections/CustomerStories';
import InstagramNewsletter from './sections/InstagramNewsletter';
import Footer from './sections/Footer';
import ShopPage from './sections/ShopPage';
import GiftingSection from './sections/GiftingSection';
import CorporateInquiryModal from './modules/gifting/components/CorporateInquiryModal';
import ProductDetail from './sections/ProductDetail';
import CartDrawer from './sections/CartDrawer';
import WishlistDrawer from './sections/WishlistDrawer';
import CustomizationPage from './sections/CustomizationPage';
import AccountPage from './sections/AccountPage';
import MayshaSilverSection from './sections/MayshaSilverSection';
import CraftsmanshipPage from './sections/CraftsmanshipPage';
import BackToHome from './components/BackToHome';

import { CartProvider, useCart } from './context/CartContext';

import { WishlistProvider, useWishlist } from './context/WishlistContext';
import { AuthProvider } from './context/AuthContext';
import AdminLayout from './admin/AdminLayout';

function AppContent() {
  const [currentPage, setCurrentPage] = useState<'home' | 'shop' | 'product' | 'corporate' | 'customization' | 'gifting' | 'account' | 'maysha' | 'craftsmanship'>('home');
  const [accountTab, setAccountTab] = useState<'profile' | 'orders' | 'addresses' | 'track' | 'goldcoins'>('profile');

  const [previousPage, setPreviousPage] = useState<'home' | 'shop'>('home');
  const [isCorporateModalOpen, setIsCorporateModalOpen] = useState(false);
  const [targetSection, setTargetSection] = useState<string | undefined>(undefined);
  const [customCategory, setCustomCategory] = useState<string | undefined>(undefined);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [shopFilter, setShopFilter] = useState<{ category?: string; subcategory?: string; search?: string; priceRange?: [number, number]; gender?: string; newArrivals?: boolean } | null>(null);
  const { cartItems } = useCart();
  const { wishlistItems } = useWishlist();

  const isMayshaTheme = currentPage === 'maysha' || (currentPage === 'product' && selectedProduct?.subcategory === 'Maysha 92.5 Premium Silver');

  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Handle custom events from modules
    const handleNavToCorporate = () => setCurrentPage('corporate');
    const handleOpenInquiry = () => setIsCorporateModalOpen(true);
    const handleOpenCart = () => setIsCartOpen(true);
    const handleOpenCheckout = () => {
      window.dispatchEvent(new Event('cart-trigger-checkout'));
    };

    window.addEventListener('nav-to-corporate', handleNavToCorporate);
    window.addEventListener('open-corporate-inquiry', handleOpenInquiry);
    window.addEventListener('open-cart', handleOpenCart);
    window.addEventListener('open-checkout', handleOpenCheckout);

    return () => {
      window.removeEventListener('nav-to-corporate', handleNavToCorporate);
      window.removeEventListener('open-corporate-inquiry', handleOpenInquiry);
      window.removeEventListener('open-cart', handleOpenCart);
      window.removeEventListener('open-checkout', handleOpenCheckout);
    };
  }, [currentPage]);

  const handleProductClick = (product: any) => {
    setPreviousPage(currentPage === 'home' || currentPage === 'shop' ? currentPage : 'shop');
    setSelectedProduct(product);
    setCurrentPage('product');
  };

  const handleShopClick = (category?: string, subcategory?: string, priceRange?: [number, number], gender?: string, search?: string, newArrivals?: boolean, forceShop?: boolean) => {
    if (category === 'Silver' && subcategory === 'Maysha 92.5 Premium Silver' && !forceShop) {
      window.scrollTo(0, 0);
      setCurrentPage('maysha');
      return;
    }
    
    if (category || subcategory || priceRange || gender || search || newArrivals) {
      setShopFilter({ category, subcategory, priceRange, gender, search, newArrivals });
    } else {
      setShopFilter(null);
    }
    setCurrentPage('shop');
  };

  const handleHomeClick = () => {
    setCurrentPage('home');
  };


  return (
    <div className="relative min-h-screen bg-cream">
      {/* Announcement Bar */}
      {currentPage !== 'customization' && <AnnouncementBar />}

      {/* Header */}
      {currentPage !== 'customization' && (
        <Header
          onHomeClick={handleHomeClick}
          onShopClick={handleShopClick}
          onGiftingClick={() => setCurrentPage('gifting')}
          onCorporateClick={() => setCurrentPage('corporate')}
          onCustomizationClick={(section, category) => {
            setTargetSection(section);
            setCustomCategory(category);
            setCurrentPage('customization');
          }}
          onCartClick={() => setIsCartOpen(true)}
          onWishlistClick={() => setIsWishlistOpen(true)}
          onSearch={(query) => handleShopClick(undefined, undefined, undefined, undefined, query)}
          cartCount={cartItems.length}
          wishlistCount={wishlistItems.length}
          onAccountClick={(tab) => {
            if (tab) setAccountTab(tab);
            setCurrentPage('account');
            window.scrollTo(0, 0);
          }}

        />

      )}

      {/* Main Content */}
      <main>
        {currentPage === 'home' && (
          <>
            <HeroSection onShopClick={handleShopClick} />
            <StatementSection onShopClick={handleShopClick} />
            <CategoryGrid onShopClick={handleShopClick} />
            <NewArrivals
              onProductClick={handleProductClick}
              onShopClick={() => handleShopClick(undefined, undefined, undefined, undefined, undefined, true)}
            />
            <AtelierSection onProcessClick={() => setCurrentPage('craftsmanship')} />
            <CollectionGrid
              onProductClick={handleProductClick}
              onShopClick={() => handleShopClick()}
            />
            <CustomizationSection onCustomizationClick={(category) => {
              setCustomCategory(category);
              setCurrentPage('customization');
            }} />
            <CustomerStories />
            <InstagramNewsletter />
          </>
        )}

        {currentPage === 'shop' && (
          <>
            <BackToHome onClick={handleHomeClick} />
            <ShopPage
              onProductClick={handleProductClick}
              onHomeClick={handleHomeClick}
              initialFilter={shopFilter}
              onMayshaClick={() => {
                window.scrollTo(0, 0);
                setCurrentPage('maysha');
              }}
            />
          </>
        )}

        {currentPage === 'maysha' && (
          <div className="pt-20">
            <BackToHome onClick={handleHomeClick} />
            <MayshaSilverSection
              onProductClick={handleProductClick}
              onShopClick={handleShopClick}
            />
          </div>
        )}

        {currentPage === 'product' && selectedProduct && (
          <ProductDetail
            product={selectedProduct}
            onBack={() => setCurrentPage(previousPage)}
            isMaysha={isMayshaTheme}
          />
        )}

        {currentPage === 'customization' && (
          <CustomizationPage 
            onBack={() => {
              setTargetSection(undefined);
              setCustomCategory(undefined);
              setCurrentPage('home');
            }} 
            initialSection={targetSection}
            category={customCategory}
          />
        )}



        {currentPage === 'gifting' && (
          <>
            <BackToHome onClick={handleHomeClick} />
            <GiftingSection 
              onShopClick={handleShopClick} 
              onInquiryClick={() => setIsCorporateModalOpen(true)} 
            />
          </>
        )}

        {currentPage === 'corporate' && (
          <div className="pt-40 pb-20 px-4 min-h-screen bg-cream flex flex-col items-center justify-center text-center">
            <div style={{ position: 'absolute', top: '90px', left: 0, width: '100%' }}><BackToHome onClick={handleHomeClick} /></div>
            <h1 className="font-serif text-6xl text-charcoal mb-6">Corporate <span className="text-gold italic">Gifting</span></h1>
            <p className="text-warm-gray mb-16 max-w-2xl text-xl leading-relaxed">Elevate your corporate gifting experience with Soni Brothers. We provide bespoke jewellery gifting solutions for employees, partners, and events.</p>
            <div className="grid md:grid-cols-3 gap-12 max-w-7xl w-full mb-16">
              {[
                { title: 'Bespoke Designs', desc: 'Custom jewellery pieces tailored to your brand identity.' },
                { title: 'Luxury Packaging', desc: 'Exquisite signature boxes with personalized notes.' },
                { title: 'Global Concierge', desc: 'Priority shipping and bulk distribution worldwide.' }
              ].map(feature => (
                <div key={feature.title} className="bg-white p-12 rounded-[2rem] border border-gold/10 shadow-2xl hover:translate-y-[-8px] transition-all duration-500 group">
                  <div className="w-16 h-16 bg-gold/5 rounded-full flex items-center justify-center text-gold mx-auto mb-8 group-hover:scale-110 transition-transform">
                    <Sparkles className="w-8 h-8" />
                  </div>
                  <h3 className="font-serif text-2xl mb-4">{feature.title}</h3>
                  <p className="text-warm-gray leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
            <button 
              onClick={() => setIsCorporateModalOpen(true)}
              className="bg-gold text-white px-16 py-5 rounded-full font-bold text-lg hover:bg-gold-dark transition-all shadow-2xl transform hover:scale-105 uppercase tracking-widest"
            >
              INQUIRE NOW
            </button>
          </div>
        )}

        {currentPage === 'account' && (
          <>
            <BackToHome onClick={handleHomeClick} />
            <AccountPage 
              onBack={() => setCurrentPage('home')} 
              initialTab={accountTab}
            />
          </>
        )}
        {currentPage === 'craftsmanship' && (
          <CraftsmanshipPage onBack={() => setCurrentPage('home')} />
        )}




        <CorporateInquiryModal 
          isOpen={isCorporateModalOpen} 
          onClose={() => setIsCorporateModalOpen(false)} 
        />
      </main>

      {/* Cart Drawer Overlay & Drawer */}
      {(() => {
        const { addToCart } = useCart();
        (window as any).cartControls = { addToCart };
        return null;
      })()}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onProductClick={handleProductClick}
        onShopClick={handleShopClick}
        theme={isMayshaTheme ? 'maysha' : 'default'}
      />

      {/* Wishlist Drawer Overlay & Drawer */}
      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        onProductClick={handleProductClick}
        onShopClick={handleShopClick}
        theme={isMayshaTheme ? 'maysha' : 'default'}
      />

      {/* Footer */}
      <Footer />
    </div>
  );
}

function App() {
  const isAdminPath = window.location.pathname.startsWith('/admin');

  return (
    <AuthProvider>
      <CartProvider>
        <WishlistProvider>
          {isAdminPath ? <AdminLayout /> : <AppContent />}
        </WishlistProvider>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
