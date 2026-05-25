import { useState, useEffect } from 'react';
import { ArrowLeft, Heart, Share2, Truck, ShieldCheck, RotateCcw, Plus, Minus, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

interface ProductDetailProps {
  product: any;
  onBack: () => void;
}

export default function ProductDetail({ product, onBack }: ProductDetailProps) {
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

  const tabs = [
    { id: 'description', label: 'Description' },
    { id: 'specifications', label: 'Specifications' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'shipping', label: 'Shipping' },
  ];

  return (
    <div className="min-h-screen bg-cream pt-32 pb-20 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-warm-gray hover:text-gold transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Shop
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="aspect-square bg-white rounded-2xl overflow-hidden shadow-premium relative group">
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
                    className={`aspect-square rounded-xl overflow-hidden cursor-pointer transition-all border-2 ${selectedImageIndex === i ? 'border-gold shadow-md scale-95' : 'border-transparent hover:border-gold/30 hover:shadow-sm'}`}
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
                <p className="text-gold text-sm mb-2">{product.category}</p>
                <h1 className="font-serif text-3xl lg:text-4xl text-charcoal mb-2">
                  {product.name}
                </h1>
                <div className="flex items-center gap-3">
                  <div className="flex text-gold text-sm">
                    {'★'.repeat(Math.floor(product.rating || 4.5))}
                  </div>
                  <span className="text-warm-gray text-sm">({product.isNewArrival ? 0 : (product.reviews || 0)} reviews)</span>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => toggleWishlist(product)}
                  className={`p-3 border rounded-full transition-colors ${isInWishlist(product.id)
                    ? 'bg-gold border-gold text-white'
                    : 'border-light-gray text-charcoal hover:border-gold hover:text-gold'
                    }`}
                >
                  <Heart className={`w-5 h-5 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
                </button>
                <button className="p-3 border border-light-gray rounded-full text-charcoal hover:border-gold hover:text-gold transition-colors">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl text-gold font-medium">
                ₹{((Number(product.price) || 0) * quantity).toLocaleString()}
              </span>
              {product.originalPrice && (
                <span className="text-warm-gray text-xl line-through">
                  ₹{((Number(product.originalPrice) || 0) * quantity).toLocaleString()}
                </span>
              )}
            </div>

            {/* Metal Selection */}
            <div className="mb-6">
              <label className="text-charcoal text-sm font-medium mb-3 block">Select Metal</label>
              <div className="flex flex-wrap gap-2">
                {metals.map((metal) => (
                  <button
                    key={metal}
                    onClick={() => setSelectedMetal(metal)}
                    className={`px-4 py-2 border rounded-full text-sm transition-colors ${selectedMetal === metal
                      ? 'border-gold bg-gold/10 text-gold'
                      : 'border-light-gray text-warm-gray hover:border-gold'
                      }`}
                  >
                    {metal}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selection */}
            {availableSizes && (
              <div className="mb-6">
                <label className="text-charcoal text-sm font-medium mb-3 block">Select Size</label>
                <div className="flex flex-wrap gap-2">
                  {availableSizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => { setSelectedSize(size); setCustomSize(''); }}
                      className={`h-12 border rounded-full text-sm transition-all flex items-center justify-center ${
                        size.length > 4 ? 'px-4 w-auto' : 'w-12'
                      } ${
                        selectedSize === size && selectedSize !== 'Custom'
                          ? 'border-gold bg-gold text-white shadow-md'
                          : 'border-light-gray text-warm-gray hover:border-gold hover:text-gold'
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
                        ? 'border-gold bg-gold text-white shadow-md'
                        : 'border-light-gray text-warm-gray hover:border-gold hover:text-gold'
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
                      className="w-full px-4 py-2.5 border border-gold/40 rounded-xl text-sm text-charcoal focus:outline-none focus:border-gold bg-white placeholder-warm-gray"
                    />
                    <p className="text-xs text-warm-gray mt-1">We'll confirm this size before dispatching your order.</p>
                  </div>
                )}
              </div>
            )}

            {/* Quantity */}
            <div className="mb-8">
              <label className="text-charcoal text-sm font-medium mb-3 block">Quantity</label>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 border border-light-gray rounded-full flex items-center justify-center text-charcoal hover:border-gold transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="text-charcoal w-8 text-center font-medium">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 border border-light-gray rounded-full flex items-center justify-center text-charcoal hover:border-gold transition-colors"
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
                  className="w-full py-4 bg-warm-gray/10 text-warm-gray rounded-full font-bold tracking-widest uppercase cursor-not-allowed border border-warm-gray/20"
                >
                  COMING SOON TO SHOP
                </button>
              ) : (
                <>
                  <button
                    onClick={handleAddToCart}
                    className="flex-1 btn-primary py-4"
                  >
                    Add to Cart
                  </button>
                  <button className="flex-1 btn-outline py-4">
                    Buy Now
                  </button>
                </>
              )}
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 py-6 border-t border-light-gray">
              <div className="flex flex-col items-center text-center gap-2">
                <Truck className="w-5 h-5 text-gold" />
                <span className="text-warm-gray text-xs">Free Shipping</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <ShieldCheck className="w-5 h-5 text-gold" />
                <span className="text-warm-gray text-xs">BIS Certified</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <RotateCcw className="w-5 h-5 text-gold" />
                <span className="text-warm-gray text-xs">Easy Returns</span>
              </div>
            </div>

            {/* Tabs */}
            <div className="border-t border-light-gray pt-6">
              <div className="flex gap-6 mb-6 overflow-auto">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`text-sm whitespace-nowrap pb-2 border-b-2 transition-colors ${activeTab === tab.id
                      ? 'text-gold border-gold'
                      : 'text-warm-gray border-transparent hover:text-charcoal'
                      }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="text-warm-gray text-sm leading-relaxed">
                {activeTab === 'description' && (
                  <p>
                    {product.description || 'No description available for this product.'}
                  </p>
                )}
                {activeTab === 'specifications' && (
                  <div className="space-y-2">
                    {(product.metal || selectedMetal) && (
                      <div className="flex justify-between py-2 border-b border-light-gray">
                        <span>Metal Purity</span>
                        <span className="text-charcoal font-medium">{product.metal || selectedMetal}</span>
                      </div>
                    )}
                    {product.weight && (
                      <div className="flex justify-between py-2 border-b border-light-gray">
                        <span>Weight</span>
                        <span className="text-charcoal font-medium">{product.weight}</span>
                      </div>
                    )}
                    {product.category && (
                      <div className="flex justify-between py-2 border-b border-light-gray">
                        <span>Category</span>
                        <span className="text-charcoal font-medium">{product.category}</span>
                      </div>
                    )}
                    {product.specifications && Object.entries(product.specifications).map(([key, val]: [string, any]) => (
                      <div key={key} className="flex justify-between py-2 border-b border-light-gray">
                        <span className="capitalize">{key}</span>
                        <span className="text-charcoal font-medium">{val}</span>
                      </div>
                    ))}
                  </div>
                )}
                {activeTab === 'reviews' && (
                  <div className="space-y-4">
                    {product.isNewArrival ? (
                      <div className="py-8 text-center bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                        <Sparkles className="w-8 h-8 text-gold/30 mx-auto mb-3" />
                        <p className="font-serif text-charcoal italic">Launching Soon!</p>
                        <p className="text-xs mt-1">Reviews will be available after the official drop.</p>
                      </div>
                    ) : product.reviewsList && product.reviewsList.length > 0 ? (
                      product.reviewsList.map((review: any, idx: number) => (
                        <div key={idx} className="border-b border-light-gray pb-4">
                          <div className="flex items-center gap-2 mb-2">
                            <div className="flex text-gold text-xs">
                              {'★'.repeat(review.rating || 5)}
                            </div>
                            <span className="text-charcoal text-sm font-medium">{review.author || 'Verified Buyer'}</span>
                          </div>
                          <p className="text-warm-gray text-sm">
                            {review.text}
                          </p>
                        </div>
                      ))
                    ) : (
                      <div className="py-8 text-center">
                        <p className="text-warm-gray text-sm">No reviews yet. Be the first to review this product!</p>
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
