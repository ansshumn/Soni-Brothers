import { useState, useEffect } from 'react';
import { ArrowLeft, Heart, Share2, Truck, ShieldCheck, RotateCcw, Plus, Minus, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

interface ProductDetailProps {
  product: any;
  onBack: () => void;
  isMaysha?: boolean;
}

export default function ProductDetail({ product, onBack, isMaysha }: ProductDetailProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedMetal, setSelectedMetal] = useState('22K Gold');
  const [selectedSize, setSelectedSize] = useState('');
  const [customSize, setCustomSize] = useState('');
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState('description');
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const metals = ['9K Gold', '14K Gold', '18K Gold', '20K Gold', '22K Gold'];
  
  const getAvailableSizes = () => {
    const category = (product.category || '').toLowerCase();
    const name = (product.name || '').toLowerCase();
    const combined = `${category} ${name}`;

    if (combined.includes('ring') || combined.includes('toe ring') || combined.includes('bichhiya')) return ['6', '7', '8', '9', '10', '11', '12'];
    if (combined.includes('bangle') || combined.includes('bracelet') || combined.includes('kada') || combined.includes('anklet') || combined.includes('payal')) return ['2.2', '2.4', '2.6', '2.8', 'Standard'];
    if (combined.includes('necklace') || combined.includes('chain') || combined.includes('pendant') || combined.includes('choker') || combined.includes('set') || combined.includes('mala') || combined.includes('mangalsutra') || combined.includes('haram')) return ['16"', '18"', '20"', '24"', '30"'];
    return null;
  };

  const availableSizes = getAvailableSizes();

  useEffect(() => {
    if (availableSizes && availableSizes.length > 0 && !selectedSize) {
      setSelectedSize(availableSizes[0]);
    }
  }, [availableSizes]);

  const handleAddToCart = async () => {
    const finalSize = selectedSize === 'Custom' ? (customSize || 'Custom') : (selectedSize || 'Standard');
    await addToCart({
      ...product,
      quantity,
      metal: selectedMetal,
      size: finalSize
    });
    window.dispatchEvent(new Event('open-cart'));
  };

  const handleBuyNow = async () => {
    const finalSize = selectedSize === 'Custom' ? (customSize || 'Custom') : (selectedSize || 'Standard');
    await addToCart({
      ...product,
      quantity,
      metal: selectedMetal,
      size: finalSize
    });
    window.dispatchEvent(new Event('open-checkout'));
  };

  const tabs = [
    { id: 'description', label: 'Description' },
    { id: 'specifications', label: 'Specifications' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'shipping', label: 'Shipping' },
  ];

  const t = {
    bg: isMaysha ? 'text-white/95' : 'bg-cream text-charcoal',
    textMain: isMaysha ? 'text-white/95' : 'text-charcoal',
    textAccent: isMaysha ? 'text-[#B8A9D4]' : 'text-gold',
    textMuted: isMaysha ? 'text-white/40' : 'text-warm-gray',
    borderLight: isMaysha ? 'border-white/10' : 'border-light-gray',
    cardBg: isMaysha ? 'bg-white/5 backdrop-blur-md border-white/10 border' : 'bg-white',
    btnPrimary: isMaysha 
      ? 'bg-gradient-to-r from-[#B8A9D4] to-[#D4A9B8] text-[#1A1520] hover:shadow-[0_8px_30px_rgba(184,169,212,0.3)] transition-all'
      : 'btn-primary',
    btnOutline: isMaysha
      ? 'border border-[#B8A9D4]/30 text-[#B8A9D4] hover:bg-[#B8A9D4]/10 transition-all'
      : 'btn-outline',
    star: isMaysha ? 'text-[#B8A9D4]' : 'text-gold'
  };

  return (
    <div 
      className={`min-h-screen ${t.bg} pt-32 pb-20 px-6 lg:px-8 relative`}
      style={isMaysha ? { background: 'linear-gradient(180deg, #0D0A12 0%, #1A1520 30%, #15121C 70%, #0D0A12 100%)' } : {}}
    >
      {isMaysha && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full opacity-10"
            style={{ background: 'radial-gradient(circle, rgba(184,169,212,0.3) 0%, transparent 70%)', filter: 'blur(80px)' }} />
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full opacity-10"
            style={{ background: 'radial-gradient(circle, rgba(212,169,184,0.3) 0%, transparent 70%)', filter: 'blur(80px)' }} />
        </div>
      )}
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Breadcrumb */}
        <button
          onClick={onBack}
          className={`flex items-center gap-2 ${isMaysha ? 'text-white/40 hover:text-[#B8A9D4]' : 'text-warm-gray hover:text-gold'} transition-colors mb-8`}
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Shop
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className={`aspect-square ${t.cardBg} rounded-2xl overflow-hidden shadow-premium relative group`}>
              <img
                src={product.images && product.images.length > 0 ? product.images[selectedImageIndex] : (product.image || product.images?.[0] || '/images/gold_necklace_1.jpg')}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                onError={(e) => { e.currentTarget.src = '/images/gold_necklace_1.jpg' }}
              />
            </div>
            {product.images && product.images.length > 1 && (
              <div className="grid grid-cols-5 gap-3">
                {product.images.map((img: string, i: number) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImageIndex(i)}
                    className={`aspect-square rounded-xl overflow-hidden cursor-pointer transition-all border-2 ${selectedImageIndex === i ? (isMaysha ? 'border-[#B8A9D4] shadow-md scale-95' : 'border-gold shadow-md scale-95') : `border-transparent ${isMaysha ? 'hover:border-[#B8A9D4]/30' : 'hover:border-gold/30'} hover:shadow-sm`}`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} thumbnail ${i + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div>
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className={`${t.textAccent} text-sm mb-2 font-medium tracking-widest uppercase`}>{product.category}</p>
                <h1 className={`font-serif text-3xl lg:text-4xl ${t.textMain} mb-2`}>
                  {product.name}
                </h1>
                <div className="flex items-center gap-3">
                  <div className={`flex ${t.star} text-sm`}>
                    {'★'.repeat(Math.floor(product.rating || 4.5))}
                  </div>
                  <span className={`${t.textMuted} text-sm`}>({product.isNewArrival ? 0 : (product.reviews || 0)} reviews)</span>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => toggleWishlist(product)}
                  className={`p-3 border rounded-full transition-colors ${isInWishlist(product.id)
                    ? (isMaysha ? 'bg-[#B8A9D4] border-[#B8A9D4] text-white' : 'bg-gold border-gold text-white')
                    : `${t.borderLight} ${t.textMain} ${isMaysha ? 'hover:border-[#B8A9D4] hover:text-[#B8A9D4]' : 'hover:border-gold hover:text-gold'}`
                    }`}
                >
                  <Heart className={`w-5 h-5 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
                </button>
                <button className={`p-3 border ${t.borderLight} rounded-full ${t.textMain} ${isMaysha ? 'hover:border-[#B8A9D4] hover:text-[#B8A9D4]' : 'hover:border-gold hover:text-gold'} transition-colors`}>
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3 mb-6">
              <span className={`text-3xl ${t.textAccent} font-medium`}>
                ₹{((Number(product.price) || 0) * quantity).toLocaleString()}
              </span>
              {product.originalPrice && (
                <span className={`${t.textMuted} text-xl line-through`}>
                  ₹{((Number(product.originalPrice) || 0) * quantity).toLocaleString()}
                </span>
              )}
            </div>

            {/* Metal Selection — only for real Gold, not 1 Gram Gold */}
            {!(product.category || '').toLowerCase().includes('1 gram') && (
            <div className="mb-6">
              <label className={`${t.textMain} text-sm font-medium mb-3 block`}>Select Metal</label>
              <div className="flex flex-wrap gap-2">
                {metals.map((metal) => (
                  <button
                    key={metal}
                    onClick={() => setSelectedMetal(metal)}
                    className={`px-4 py-2 border rounded-full text-sm transition-colors ${selectedMetal === metal
                      ? (isMaysha ? 'border-[#B8A9D4] bg-[#B8A9D4]/10 text-[#B8A9D4]' : 'border-gold bg-gold/10 text-gold')
                      : `${t.borderLight} ${t.textMuted} ${isMaysha ? 'hover:border-[#B8A9D4]' : 'hover:border-gold'}`
                      }`}
                  >
                    {metal}
                  </button>
                ))}
              </div>
            </div>
            )}

            {/* Size Selection */}
            {availableSizes && (
              <div className="mb-6">
                <label className={`${t.textMain} text-sm font-medium mb-3 block`}>Select Size</label>
                <div className="flex flex-wrap gap-2">
                  {availableSizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => { setSelectedSize(size); setCustomSize(''); }}
                      className={`h-12 border rounded-full text-sm transition-all flex items-center justify-center ${
                        size.length > 4 ? 'px-4 w-auto' : 'w-12'
                      } ${
                        selectedSize === size && selectedSize !== 'Custom'
                          ? (isMaysha ? 'border-[#B8A9D4] bg-[#B8A9D4] text-[#1A1520] shadow-md' : 'border-gold bg-gold text-white shadow-md')
                          : `${t.borderLight} ${t.textMuted} ${isMaysha ? 'hover:border-[#B8A9D4] hover:text-[#B8A9D4]' : 'hover:border-gold hover:text-gold'}`
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                  {/* Custom size button */}
                  <button
                    onClick={() => setSelectedSize('Custom')}
                    className={`px-4 h-12 border rounded-full text-sm transition-all flex items-center justify-center ${
                      selectedSize === 'Custom'
                        ? (isMaysha ? 'border-[#B8A9D4] bg-[#B8A9D4] text-[#1A1520] shadow-md' : 'border-gold bg-gold text-white shadow-md')
                        : `${t.borderLight} ${t.textMuted} ${isMaysha ? 'hover:border-[#B8A9D4] hover:text-[#B8A9D4]' : 'hover:border-gold hover:text-gold'}`
                    }`}
                  >
                    Custom
                  </button>
                </div>
                {selectedSize === 'Custom' && (
                  <div className="mt-3">
                    <input
                      type="text"
                      value={customSize}
                      onChange={(e) => setCustomSize(e.target.value)}
                      placeholder="Enter your size (e.g. 21, 2.5, 22&quot;)"
                      className={`w-full px-4 py-2.5 border rounded-xl text-sm focus:outline-none transition-colors ${
                        isMaysha 
                          ? 'border-white/20 bg-white/5 text-white placeholder-white/30 focus:border-[#B8A9D4]' 
                          : 'border-gold/40 bg-white text-charcoal placeholder-warm-gray focus:border-gold'
                      }`}
                    />
                    <p className={`text-xs ${t.textMuted} mt-1`}>We'll confirm this size before dispatching your order.</p>
                  </div>
                )}
              </div>
            )}

            {/* Quantity */}
            <div className="mb-8">
              <label className={`${t.textMain} text-sm font-medium mb-3 block`}>Quantity</label>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className={`w-10 h-10 border ${t.borderLight} rounded-full flex items-center justify-center ${t.textMain} ${isMaysha ? 'hover:border-[#B8A9D4]' : 'hover:border-gold'} transition-colors`}
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className={`${t.textMain} w-8 text-center font-medium`}>{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className={`w-10 h-10 border ${t.borderLight} rounded-full flex items-center justify-center ${t.textMain} ${isMaysha ? 'hover:border-[#B8A9D4]' : 'hover:border-gold'} transition-colors`}
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              {product.isNewArrival ? (
                <button
                  disabled
                  className={`w-full py-4 rounded-full font-bold tracking-widest uppercase cursor-not-allowed border ${isMaysha ? 'bg-white/5 text-white/30 border-white/10' : 'bg-warm-gray/10 text-warm-gray border-warm-gray/20'}`}
                >
                  COMING SOON TO SHOP
                </button>
              ) : (
                <>
                  <button
                    onClick={handleAddToCart}
                    className={`flex-1 ${t.btnPrimary} py-4 rounded-full font-bold tracking-widest uppercase`}
                  >
                    Add to Cart
                  </button>
                  <button
                    onClick={handleBuyNow}
                    className={`flex-1 ${t.btnOutline} py-4 rounded-full font-bold tracking-widest uppercase`}
                  >
                    Buy Now
                  </button>
                </>
              )}
            </div>

            {/* Trust Badges */}
            <div className={`grid grid-cols-3 gap-4 py-6 border-t ${t.borderLight}`}>
              <div className="flex flex-col items-center text-center gap-2">
                <Truck className={`w-5 h-5 ${t.textAccent}`} />
                <span className={`${t.textMuted} text-xs`}>Free Shipping</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <ShieldCheck className={`w-5 h-5 ${t.textAccent}`} />
                <span className={`${t.textMuted} text-xs`}>BIS Certified</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <RotateCcw className={`w-5 h-5 ${t.textAccent}`} />
                <span className={`${t.textMuted} text-xs`}>Easy Returns</span>
              </div>
            </div>

            {/* Tabs */}
            <div className={`border-t ${t.borderLight} pt-6`}>
              <div className="flex gap-6 mb-6 overflow-auto">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`text-sm whitespace-nowrap pb-2 border-b-2 transition-colors ${activeTab === tab.id
                      ? (isMaysha ? 'text-[#B8A9D4] border-[#B8A9D4]' : 'text-gold border-gold')
                      : `${t.textMuted} border-transparent ${isMaysha ? 'hover:text-white' : 'hover:text-charcoal'}`
                      }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className={`${t.textMuted} text-sm leading-relaxed`}>
                {activeTab === 'description' && (
                  <p>
                    {product.description || 'No description available for this product.'}
                  </p>
                )}
                {activeTab === 'specifications' && (
                  <div className="space-y-2">
                    {(product.metal || selectedMetal) && (
                      <div className={`flex justify-between py-2 border-b ${t.borderLight}`}>
                        <span>Metal Purity</span>
                        <span className={`${t.textMain} font-medium`}>{product.metal || selectedMetal}</span>
                      </div>
                    )}
                    {product.weight && (
                      <div className={`flex justify-between py-2 border-b ${t.borderLight}`}>
                        <span>Weight</span>
                        <span className={`${t.textMain} font-medium`}>{product.weight}</span>
                      </div>
                    )}
                    {product.category && (
                      <div className={`flex justify-between py-2 border-b ${t.borderLight}`}>
                        <span>Category</span>
                        <span className={`${t.textMain} font-medium`}>{product.category}</span>
                      </div>
                    )}
                    {product.specifications && Object.entries(product.specifications).map(([key, val]: [string, any]) => (
                      <div key={key} className={`flex justify-between py-2 border-b ${t.borderLight}`}>
                        <span className="capitalize">{key}</span>
                        <span className={`${t.textMain} font-medium`}>{val}</span>
                      </div>
                    ))}
                  </div>
                )}
                {activeTab === 'reviews' && (
                  <div className="space-y-4">
                    {product.isNewArrival ? (
                      <div className={`py-8 text-center ${isMaysha ? 'bg-white/5 border-white/10' : 'bg-gray-50 border-gray-200'} rounded-2xl border border-dashed`}>
                        <Sparkles className={`w-8 h-8 ${isMaysha ? 'text-[#B8A9D4]/30' : 'text-gold/30'} mx-auto mb-3`} />
                        <p className={`font-serif ${t.textMain} italic`}>Launching Soon!</p>
                        <p className="text-xs mt-1">Reviews will be available after the official drop.</p>
                      </div>
                    ) : product.reviewsList && product.reviewsList.length > 0 ? (
                      product.reviewsList.map((review: any, idx: number) => (
                        <div key={idx} className={`border-b ${t.borderLight} pb-4`}>
                          <div className="flex items-center gap-2 mb-2">
                            <div className={`flex ${t.textAccent} text-xs`}>
                              {'★'.repeat(review.rating || 5)}
                            </div>
                            <span className={`${t.textMain} text-sm font-medium`}>{review.author || 'Verified Buyer'}</span>
                          </div>
                          <p className={`${t.textMuted} text-sm`}>
                            {review.text}
                          </p>
                        </div>
                      ))
                    ) : (
                      <div className="py-8 text-center">
                        <p className={`${t.textMuted} text-sm`}>No reviews yet. Be the first to review this product!</p>
                      </div>
                    )}
                  </div>
                )}
                {activeTab === 'shipping' && (
                  <div className="space-y-3">
                    <p>Free shipping across India on all orders.</p>
                    <p>Delivery within 5-7 business days.</p>
                    <p>30-day easy return policy.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
