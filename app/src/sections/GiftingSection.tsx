import GiftingModule from '../modules/gifting/GiftingModule';

interface GiftingSectionProps {
  onShopClick?: () => void;
  onInquiryClick?: () => void;
}

export default function GiftingSection({ onShopClick, onInquiryClick }: GiftingSectionProps) {
  return (
    <section
      id="gifting-module"
      className="relative w-full bg-cream overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-4 pt-40 pb-16 text-center">
        <h2 className="font-serif text-6xl text-charcoal mb-8 leading-tight">The Art of <span className="text-gold italic">Gifting</span></h2>
        <p className="text-warm-gray text-xl max-w-3xl mx-auto leading-relaxed">Discover the perfect expression of love with our curated collection of fine jewelry gifts, handcrafted for every milestone.</p>
      </div>

      <GiftingModule onShopClick={onShopClick} onInquiryClick={onInquiryClick} />
    </section>
  );
}
