import { useState, useEffect } from 'react';
import { Search, SlidersHorizontal, Grid3X3, LayoutList, Heart, ArrowLeft, Sparkles, ArrowRight, X, Check } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';

interface ShopPageProps {
  onProductClick: (product: any) => void;
  onHomeClick: () => void;
  onMayshaClick?: () => void;
  initialFilter?: { category?: string; subcategory?: string; priceRange?: [number, number]; gender?: string; search?: string; newArrivals?: boolean } | null;
}

const allProducts = [
  // Gold Necklaces (5)
  { id: 'gn1', name: 'Antique Gold Choker', price: 155000, originalPrice: 165000, image: '/images/gold_necklace_1.jpg', category: 'Gold', subcategory: 'Gold Necklaces', metal: '22K Gold', weight: '26.5g', rating: 4.8, reviews: 45, badge: 'Heritage' },
  { id: 'gn2', name: 'Bridal Heritage Set', price: 160000, image: '/images/gold_necklace_2.jpg', category: 'Gold', subcategory: 'Gold Necklaces', metal: '22K Gold', weight: '28g', rating: 4.9, reviews: 32 },
  { id: 'gn3', name: 'Royal Rani Haar', price: 165000, image: '/images/gold_necklace_3.jpg', category: 'Gold', subcategory: 'Gold Necklaces', metal: '22K Gold', weight: '29.5g', rating: 4.7, reviews: 18 },
  { id: 'gn4', name: 'Traditional Kolhapuri Saaj', price: 170000, image: '/images/gold_necklace_4.jpg', category: 'Gold', subcategory: 'Gold Necklaces', metal: '22K Gold', weight: '31g', rating: 4.6, reviews: 25 },
  { id: 'gn5', name: 'Modern Gold Gala Set', price: 175000, image: '/images/gold_necklace_5.jpg', category: 'Gold', subcategory: 'Gold Necklaces', metal: '22K Gold', weight: '32.5g', rating: 5.0, reviews: 12 },

  // Gold Rings (5)
  { id: 'gr1', name: 'The Pearl & Gold Ring', price: 45000, originalPrice: 52000, image: '/images/gold_ring_1.jpg', category: 'Gold', subcategory: 'Gold Engagement Rings', metal: '22K Gold', weight: '6g', rating: 5.0, reviews: 87, badge: 'Popular' },
  { id: 'gr2', name: 'Classic Solitaire Ring', price: 50000, image: '/images/gold_ring_2.jpg', category: 'Gold', subcategory: 'Gold Engagement Rings', metal: '22K Gold', weight: '7.5g', rating: 4.9, reviews: 56 },
  { id: 'gr3', name: 'Eternity Diamond Gold Ring', price: 55000, image: '/images/gold_ring_3.jpg', category: 'Gold', subcategory: 'Gold Engagement Rings', metal: '22K Gold', weight: '9g', rating: 4.8, reviews: 34 },
  { id: 'gr4', name: 'Asscher Cut Luxury Ring', price: 60000, image: '/images/gold_ring_4.jpg', category: 'Gold', subcategory: 'Gold Engagement Rings', metal: '22K Gold', weight: '10.5g', rating: 4.7, reviews: 28 },
  { id: 'gr5', name: 'Vintage Floral Band', price: 65000, image: '/images/gold_ring_5.jpg', category: 'Gold', subcategory: 'Gold Engagement Rings', metal: '22K Gold', weight: '12g', rating: 4.9, reviews: 42 },

  // Gold Nose Pins (5)
  { id: 'np1', name: 'Classic Nath Pin', price: 13000, image: '/images/gold_nosepin_1.jpg', category: 'Gold', subcategory: 'Gold Nose Pins', metal: '22K Gold', weight: '1.3g', rating: 4.9, reviews: 156 },
  { id: 'np2', name: 'Floral Stud Nosepin', price: 18000, image: '/images/gold_nosepin_2.jpg', category: 'Gold', subcategory: 'Gold Nose Pins', metal: '22K Gold', weight: '2g', rating: 4.8, reviews: 112 },
  { id: 'np3', name: 'Traditional Marathi Nath', price: 23000, image: '/images/gold_nosepin_3.jpg', category: 'Gold', subcategory: 'Gold Nose Pins', metal: '22K Gold', weight: '3.5g', rating: 4.7, reviews: 89 },
  { id: 'np4', name: 'Modern Diamond Nosepin', price: 28000, image: '/images/gold_nosepin_4.jpg', category: 'Gold', subcategory: 'Gold Nose Pins', metal: '22K Gold', weight: '2.5g', rating: 4.6, reviews: 67 },
  { id: 'np5', name: 'Bridal Heavy Nosepin', price: 33000, image: '/images/gold_nosepin_5.jpg', category: 'Gold', subcategory: 'Gold Nose Pins', metal: '22K Gold', weight: '4g', rating: 4.9, reviews: 92 },

  // Gold Kadas (5)
  { id: 'kd1', name: 'Royal Gold Kada', price: 130000, image: '/images/gold_kada_1.jpg', category: 'Gold', subcategory: 'Gold Kadas', metal: '22K Gold', weight: '28g', rating: 5.0, reviews: 42 },
  { id: 'kd2', name: 'Antique Lion Face Kada', price: 145000, image: '/images/gold_kada_2.jpg', category: 'Gold', subcategory: 'Gold Kadas', metal: '22K Gold', weight: '32g', rating: 4.9, reviews: 38 },
  { id: 'kd3', name: 'Heritage Carved Kada', price: 140000, image: '/images/gold_kada_3.jpg', category: 'Gold', subcategory: 'Gold Kadas', metal: '22K Gold', weight: '26g', rating: 4.8, reviews: 25 },
  { id: 'kd4', name: 'Strong Men\'s Gold Kada', price: 115000, image: '/images/gold_kada_4.jpg', category: 'Gold', subcategory: 'Gold Kadas', metal: '22K Gold', weight: '24g', rating: 4.7, reviews: 19 },
  { id: 'kd5', name: 'Contemporary Gold Kada', price: 120000, image: '/images/gold_kada_5.jpg', category: 'Gold', subcategory: 'Gold Kadas', metal: '22K Gold', weight: '25.5g', rating: 4.9, reviews: 31 },

  // Gold Bracelets (5)
  { id: 'br1', name: 'Designer Gold Bracelet', price: 70000, image: '/images/gold_bracelet_1.jpg', category: 'Gold', subcategory: 'Gold Bracelets', metal: '22K Gold', weight: '13.5g', rating: 4.8, reviews: 64 },
  { id: 'br2', name: 'Elegant Wave Bracelet', price: 75000, image: '/images/gold_bracelet_2.jpg', category: 'Gold', subcategory: 'Gold Bracelets', metal: '22K Gold', weight: '15g', rating: 4.7, reviews: 52 },
  { id: 'br3', name: 'Heavy Mesh Bracelet', price: 80000, image: '/images/gold_bracelet_3.jpg', category: 'Gold', subcategory: 'Gold Bracelets', metal: '22K Gold', weight: '16.5g', rating: 4.9, reviews: 41 },
  { id: 'br4', name: 'Classic Link Bracelet', price: 85000, image: '/images/gold_bracelet_4.jpg', category: 'Gold', subcategory: 'Gold Bracelets', metal: '22K Gold', weight: '18g', rating: 4.6, reviews: 33 },
  { id: 'br5', name: 'Gold Bangle-Bracelet', price: 90000, image: '/images/gold_bracelet_5.jpg', category: 'Gold', subcategory: 'Gold Bracelets', metal: '22K Gold', weight: '19.5g', rating: 4.8, reviews: 29 },

  // Gold Mangalsutras (5)
  { id: 'ms1', name: 'Heritage Mangalsutra', price: 190000, image: '/images/gold_mangalsutra_1.jpg', category: 'Gold', subcategory: 'Gold mangalsutras', metal: '22K Gold', weight: '16.5g', rating: 5.0, reviews: 104 },
  { id: 'ms2', name: 'Diamond Drop Mangalsutra', price: 215000, image: '/images/gold_mangalsutra_2.jpg', category: 'Gold', subcategory: 'Gold mangalsutras', metal: '22K Gold', weight: '18g', rating: 4.9, reviews: 88 },
  { id: 'ms3', name: 'Traditional Black Bead', price: 175000, image: '/images/gold_mangalsutra_3.jpg', category: 'Gold', subcategory: 'Gold mangalsutras', metal: '22K Gold', weight: '19.5g', rating: 4.8, reviews: 72 },
  { id: 'ms4', name: 'Modern Daily Wear', price: 125000, image: '/images/gold_mangalsutra_4.jpg', category: 'Gold', subcategory: 'Gold mangalsutras', metal: '22K Gold', weight: '12g', rating: 4.7, reviews: 65 },
  { id: 'ms5', name: 'Royal Bridal MS', price: 255000, image: '/images/gold_mangalsutra_5.jpg', category: 'Gold', subcategory: 'Gold mangalsutras', metal: '22K Gold', weight: '28g', rating: 4.9, reviews: 93 },

  // Gold Bangles (5)
  { id: 'bg1', name: 'Antique Gold BangleSet', price: 95000, image: '/images/gold_bangle_1.jpg', category: 'Gold', subcategory: 'Gold Bangles', metal: '22K Gold', weight: '19g', rating: 4.9, reviews: 45 },
  { id: 'bg2', name: 'Viking Style Bangles', price: 100000, image: '/images/gold_bangle_2.jpg', category: 'Gold', subcategory: 'Gold Bangles', metal: '22K Gold', weight: '21g', rating: 4.8, reviews: 38 },
  { id: 'bg3', name: 'Thin Stackable Bangles', price: 105000, image: '/images/gold_bangle_3.jpg', category: 'Gold', subcategory: 'Gold Bangles', metal: '22K Gold', weight: '22.5g', rating: 4.7, reviews: 29 },
  { id: 'bg4', name: 'Ornate Bridal Bangles', price: 110000, image: '/images/gold_bangle_4.jpg', category: 'Gold', subcategory: 'Gold Bangles', metal: '22K Gold', weight: '24g', rating: 4.6, reviews: 18 },
  { id: 'bg5', name: 'Simple Polished Band', price: 115000, image: '/images/gold_bangle_5.jpg', category: 'Gold', subcategory: 'Gold Bangles', metal: '22K Gold', weight: '25.5g', rating: 4.9, reviews: 31 },

  // Gold Earrings (5)
  { id: 'er1', name: 'Polki Drop Earrings', price: 32000, image: '/images/gold_earring_1.jpg', category: 'Gold', subcategory: 'Gold Earrings', metal: '22K Gold', weight: '7.5g', rating: 4.9, reviews: 156 },
  { id: 'er2', name: 'Floral Stud Earrings', price: 35000, image: '/images/gold_earring_2.jpg', category: 'Gold', subcategory: 'Gold Earrings', metal: '22K Gold', weight: '9g', rating: 4.8, reviews: 142 },
  { id: 'er3', name: 'Jhumka Heritage Drops', price: 40000, image: '/images/gold_earring_3.jpg', category: 'Gold', subcategory: 'Gold Earrings', metal: '22K Gold', weight: '10.5g', rating: 4.7, reviews: 112 },
  { id: 'er4', name: 'Chandbali Gold Earrings', price: 45000, image: '/images/gold_earring_4.jpg', category: 'Gold', subcategory: 'Gold Earrings', metal: '22K Gold', weight: '12g', rating: 4.6, reviews: 98 },
  { id: 'er5', name: 'Modern Hoop Earrings', price: 50000, image: '/images/gold_earring_5.jpg', category: 'Gold', subcategory: 'Gold Earrings', metal: '22K Gold', weight: '13.5g', rating: 4.9, reviews: 87 },

  // Gold Pendants (5)
  { id: 'pd1', name: 'Gold Ripple Pendant', price: 24000, image: '/images/gold_pendant_1.jpg', category: 'Gold', subcategory: 'Gold Pendants', metal: '22K Gold', weight: '4.5g', rating: 4.9, reviews: 124 },
  { id: 'pd2', name: 'Lotus Heart Pendant', price: 25000, image: '/images/gold_pendant_2.jpg', category: 'Gold', subcategory: 'Gold Pendants', metal: '22K Gold', weight: '6g', rating: 4.8, reviews: 112 },
  { id: 'pd3', name: 'Spiritual Gold Pendant', price: 30000, image: '/images/gold_pendant_3.jpg', category: 'Gold', subcategory: 'Gold Pendants', metal: '22K Gold', weight: '7.5g', rating: 4.7, reviews: 89 },
  { id: 'pd4', name: 'Modern Geometric Gold', price: 35000, image: '/images/gold_pendant_4.jpg', category: 'Gold', subcategory: 'Gold Pendants', metal: '22K Gold', weight: '9g', rating: 4.6, reviews: 67 },
  { id: 'pd5', name: 'Tear Drop Pendant', price: 40000, image: '/images/gold_pendant_5.jpg', category: 'Gold', subcategory: 'Gold Pendants', metal: '22K Gold', weight: '10.5g', rating: 4.9, reviews: 93 },

  // Gold Chains (5)
  { id: 'ch1', name: 'Gold Mens Chain', price: 8500, image: '/images/gold_chain_1.jpg', category: 'Gold', subcategory: 'Gold Chains', metal: '22K Gold', weight: '8.5g', rating: 4.9, reviews: 204 },
  { id: 'ch2', name: 'Classic Rope Chain', price: 55000, image: '/images/gold_chain_2.jpg', category: 'Gold', subcategory: 'Gold Chains', metal: '22K Gold', weight: '10g', rating: 4.8, reviews: 188 },
  { id: 'ch3', name: 'Snake Link Gold Chain', price: 60000, image: '/images/gold_chain_3.jpg', category: 'Gold', subcategory: 'Gold Chains', metal: '22K Gold', weight: '11.5g', rating: 4.7, reviews: 156 },
  { id: 'ch5', name: 'Delicate Daily Chain', price: 70000, image: '/images/gold_chain_5.jpg', category: 'Gold', subcategory: 'Gold Chains', metal: '22K Gold', weight: '14.5g', rating: 4.9, reviews: 142 },

  // Silver Necklaces (5)
  { id: 'sn1', name: 'Elegant Silver Choker', price: 12000, image: '/images/silver_necklace_1.jpg', category: 'Silver', subcategory: 'Necklaces', metal: '925 Silver', weight: '12g', rating: 4.9, reviews: 88, badge: 'New' },
  { id: 'sn2', name: 'Silver Layered Chain', price: 15000, image: '/images/silver_necklace_2.jpg', category: 'Silver', subcategory: 'Necklaces', metal: '925 Silver', weight: '14g', rating: 4.8, reviews: 42 },
  { id: 'sn3', name: 'Oxidized Silver Rani Haar', price: 18000, image: '/images/silver_necklace_3.jpg', category: 'Silver', subcategory: 'Necklaces', metal: '925 Silver', weight: '18g', rating: 4.7, reviews: 29 },
  { id: 'sn4', name: 'Floral Silver Mala', price: 22000, image: '/images/silver_necklace_4.jpg', category: 'Silver', subcategory: 'Necklaces', metal: '925 Silver', weight: '22g', rating: 4.9, reviews: 56 },
  { id: 'sn5', name: 'Classic Silver Torque', price: 25000, image: '/images/silver_necklace_5.jpg', category: 'Silver', subcategory: 'Necklaces', metal: '925 Silver', weight: '25g', rating: 4.8, reviews: 31 },

  // Silver Earrings (5)
  { id: 'se1', name: 'Sparkling Silver Drops', price: 4500, image: '/images/silver_earing_1.jpg', category: 'Silver', subcategory: 'Earrings', metal: '925 Silver', weight: '6g', rating: 4.9, reviews: 92, badge: 'New' },
  { id: 'se2', name: 'Silver Floral Studs', price: 3200, image: '/images/silver_earing_2.jpg', category: 'Silver', subcategory: 'Earrings', metal: '925 Silver', weight: '4.5g', rating: 4.8, reviews: 65 },
  { id: 'se3', name: 'Elegant Silver Jhumkas', price: 5800, image: '/images/silver_earing_3.jpg', category: 'Silver', subcategory: 'Earrings', metal: '925 Silver', weight: '9.2g', rating: 4.7, reviews: 48 },
  { id: 'se4', name: 'Minimal Silver Hoops', price: 2800, image: '/images/silver_earing_4.jpg', category: 'Silver', subcategory: 'Earrings', metal: '925 Silver', weight: '3.8g', rating: 4.9, reviews: 120 },
  { id: 'se5', name: 'Vintage Oxidized Studs', price: 3500, image: '/images/silver_earing_5.jpg', category: 'Silver', subcategory: 'Earrings', metal: '925 Silver', weight: '5.5g', rating: 4.8, reviews: 37 },

  // Silver Rings (5)
  { id: 'sr1', name: 'Modern Silver Band', price: 2500, image: '/images/silver_ring_1.jpg', category: 'Silver', subcategory: 'Rings', metal: '925 Silver', weight: '4g', rating: 4.9, reviews: 42 },
  { id: 'sr2', name: 'Silver Solitaire Ring', price: 5500, image: '/images/silver_ring_2.jpg', category: 'Silver', subcategory: 'Rings', metal: '925 Silver', weight: '5g', rating: 4.8, reviews: 31 },
  { id: 'sr3', name: 'Boho Silver Ring', price: 3500, image: '/images/silver_ring_3.jpg', category: 'Silver', subcategory: 'Rings', metal: '925 Silver', weight: '5.5g', rating: 4.7, reviews: 29 },
  { id: 'sr4', name: 'Eternity Silver Band', price: 4500, image: '/images/silver_ring_4.jpg', category: 'Silver', subcategory: 'Rings', metal: '925 Silver', weight: '6g', rating: 4.6, reviews: 18 },
  { id: 'sr5', name: 'Silver Floral Ring', price: 4000, image: '/images/silver_ring_5.jpg', category: 'Silver', subcategory: 'Rings', metal: '925 Silver', weight: '5.2g', rating: 4.9, reviews: 22 },

  // Silver Bangles (5)
  { id: 'sb1', name: 'Classic Silver Bangle', price: 5500, image: '/images/silver_bangle_1.jpg', category: 'Silver', subcategory: 'Bangles', metal: '925 Silver', weight: '12g', rating: 4.9, reviews: 56 },
  { id: 'sb2', name: 'Designer Silver Kada', price: 8500, image: '/images/silver_bangle_2.jpg', category: 'Silver', subcategory: 'Bangles', metal: '925 Silver', weight: '15g', rating: 4.8, reviews: 42 },
  { id: 'sb3', name: 'Silver Adjustable Bangle', price: 6500, image: '/images/silver_bangle_3.jpg', category: 'Silver', subcategory: 'Bangles', metal: '925 Silver', weight: '13g', rating: 4.7, reviews: 29 },
  { id: 'sb4', name: 'Filigree Silver Bangle', price: 7500, image: '/images/silver_bangle_4.jpg', category: 'Silver', subcategory: 'Bangles', metal: '925 Silver', weight: '14.5g', rating: 4.6, reviews: 33 },
  { id: 'sb5', name: 'Thin Stackable Silver', price: 4000, image: '/images/silver_bangle_5.jpg', category: 'Silver', subcategory: 'Bangles', metal: '925 Silver', weight: '10g', rating: 4.9, reviews: 41 },

  // Silver Anklets (5)
  { id: 'sa1', name: 'Traditional Pajeb', price: 4500, image: '/images/silver_anklet_1.jpg', category: 'Silver', subcategory: 'Anklets', metal: '925 Silver', weight: '15g', rating: 4.9, reviews: 120 },
  { id: 'sa2', name: 'Modern Chain Payal', price: 3500, image: '/images/silver_anklet_2.jpg', category: 'Silver', subcategory: 'Anklets', metal: '925 Silver', weight: '12g', rating: 4.8, reviews: 88 },
  { id: 'sa3', name: 'Beaded Silver Anklet', price: 3800, image: '/images/silver_anklet_3.jpg', category: 'Silver', subcategory: 'Anklets', metal: '925 Silver', weight: '13.5g', rating: 4.7, reviews: 65 },
  { id: 'sa4', name: 'Heavy Bridal Payal', price: 12000, image: '/images/silver_anklet_4.jpg', category: 'Silver', subcategory: 'Anklets', metal: '925 Silver', weight: '35g', rating: 4.9, reviews: 52 },
  { id: 'sa5', name: 'Minimal Daily Payal', price: 2800, image: '/images/silver_anklet_5.jpg', category: 'Silver', subcategory: 'Anklets', metal: '925 Silver', weight: '10g', rating: 4.8, reviews: 41 },

  // Silver Pooja (5)
  { id: 'sp1', name: 'Silver Pooja Thali', price: 18000, image: '/images/silver_pooja_1.jpg', category: 'Silver', subcategory: 'Pooja Articles', metal: '925 Silver', weight: '45g', rating: 4.9, reviews: 32 },
  { id: 'sp2', name: 'Silver Diya Stand', price: 5500, image: '/images/silver_pooja_2.jpg', category: 'Silver', subcategory: 'Pooja Articles', metal: '925 Silver', weight: '15g', rating: 4.8, reviews: 25 },
  { id: 'sp3', name: 'Silver Ganesha Idol', price: 7500, image: '/images/silver_pooja_3.jpg', category: 'Silver', subcategory: 'Pooja Articles', metal: '925 Silver', weight: '20g', rating: 4.9, reviews: 44 },
  { id: 'sp4', name: 'Silver Incense Holder', price: 3200, image: '/images/silver_pooja_4.jpg', category: 'Silver', subcategory: 'Pooja Articles', metal: '925 Silver', weight: '10g', rating: 4.7, reviews: 19 },
  { id: 'sp5', name: 'Silver Kumkum Box', price: 2500, image: '/images/silver_pooja_5.jpg', category: 'Silver', subcategory: 'Pooja Articles', metal: '925 Silver', weight: '8g', rating: 4.8, reviews: 29 },

  // Maysha 92.5 Premium Silver (5)
  { id: 'mys1', name: 'Maysha Premium Necklace', price: 35000, image: '/images/silver_necklace_1.jpg', category: 'Silver', subcategory: 'Maysha 92.5 Premium Silver', metal: '925 Silver', weight: '25g', rating: 4.9, reviews: 120, badge: 'Mysha' },
  { id: 'mys2', name: 'Maysha Royal Earrings', price: 18000, image: '/images/silver_earing_1.jpg', category: 'Silver', subcategory: 'Maysha 92.5 Premium Silver', metal: '925 Silver', weight: '12g', rating: 4.8, reviews: 85, badge: 'Mysha' },
  { id: 'mys3', name: 'Maysha Heritage Kada', price: 28000, image: '/images/silver_bangle_1.jpg', category: 'Silver', subcategory: 'Maysha 92.5 Premium Silver', metal: '925 Silver', weight: '30g', rating: 4.9, reviews: 64, badge: 'Mysha' },
  { id: 'mys4', name: 'Maysha Classic Ring', price: 12000, image: '/images/silver_ring_1.jpg', category: 'Silver', subcategory: 'Maysha 92.5 Premium Silver', metal: '925 Silver', weight: '8g', rating: 4.7, reviews: 42, badge: 'Mysha' },
  { id: 'mys5', name: 'Maysha Bridal Anklet', price: 42000, image: '/images/silver_anklet_1.jpg', category: 'Silver', subcategory: 'Maysha 92.5 Premium Silver', metal: '925 Silver', weight: '50g', rating: 5.0, reviews: 110, badge: 'Mysha' },

  // Gifting Categories (20)
  ...[
    { name: 'Her', prefix: 'gifting_for_her' },
    { name: 'Him', prefix: 'gifting_for_him' },
    { name: 'Kids', prefix: 'gifting_for_kids' },
    { name: 'Corporate Gifting', prefix: 'gifting_corporate' }
  ].flatMap(sub =>
    [1, 2, 3, 4, 5].map(i => ({
      id: `gifting-${sub.prefix}-${i}`,
      name: `Premium Gift for ${sub.name} Vol. ${i}`,
      price: 5000 + (i * 2500),
      image: `/images/${sub.prefix}_0${i}.jpg`,
      images: [
        `/images/${sub.prefix}_0${i}.jpg`,
        `/images/${sub.prefix}_01.jpg`,
        `/images/${sub.prefix}_02.jpg`,
        `/images/${sub.prefix}_03.jpg`,
        `/images/${sub.prefix}_04.jpg`,
        `/images/${sub.prefix}_05.jpg`
      ].filter((img, idx, self) => self.indexOf(img) === idx),
      category: 'Gifting',
      subcategory: sub.name,
      metal: '925 Silver / 18K Gold',
      weight: `${10 + (i * 5)}g`,
      rating: 4.9,
      reviews: 35
    }))
  ),
  // 1 Gram Gold - Heavy Bridal Chokers (5)
  ...[1, 2, 3, 4, 5].map(i => ({
    id: `onegram-choker-${i}`,
    name: `Royal Heritage Heavy Bridal Choker Vol. ${i}`,
    price: 8500 + (i * 1000),
    image: `/images/onegram_heavy_bridal_choker_0${i}.jpg`,
    images: [
      `/images/onegram_heavy_bridal_choker_0${i}.jpg`,
      '/images/onegram_heavy_bridal_choker_01.jpg',
      '/images/onegram_heavy_bridal_choker_02.jpg',
      '/images/onegram_heavy_bridal_choker_03.jpg',
      '/images/onegram_heavy_bridal_choker_04.jpg',
      '/images/onegram_heavy_bridal_choker_05.jpg'
    ].filter((img, idx, self) => self.indexOf(img) === idx),
    category: '1Gram',
    subcategory: 'Heavy Bridal Chokers',
    metal: '1 Gram Gold Polish',
    weight: `${120 + (i * 5)}g`,
    rating: 5.0,
    reviews: 12,
    badge: i === 1 ? 'Heritage' : undefined
  })),

  // 1 Gram Gold - Long Haram Necklaces (5)
  ...[1, 2, 3, 4, 5].map(i => ({
    id: `onegram-haram-${i}`,
    name: `Traditional Royal Long Haram Vol. ${i}`,
    price: 12500 + (i * 1200),
    image: `/images/onegram_long_haram_0${i}.jpg`,
    images: [
      `/images/onegram_long_haram_0${i}.jpg`,
      '/images/onegram_long_haram_01.jpg',
      '/images/onegram_long_haram_02.jpg',
      '/images/onegram_long_haram_03.jpg',
      '/images/onegram_long_haram_04.jpg',
      '/images/onegram_long_haram_05.jpg'
    ].filter((img, idx, self) => self.indexOf(img) === idx),
    category: '1Gram',
    subcategory: 'Long Haram Necklaces',
    metal: '1 Gram Gold Plated',
    weight: `${85 + (i * 8)}g`,
    rating: 4.9,
    reviews: 8
  })),

  ...[1, 2, 3, 4, 5].map(i => ({
    id: `onegram-matt-${i}`,
    name: `1 Gram Gold Matt Finish Set Vol. ${i}`,
    price: 3500 + (i * 1200),
    image: `/images/onegram_matt_finish_0${i}.jpg`,
    images: [`/images/onegram_matt_finish_0${i}.jpg`, '/images/onegram_matt_finish_01.jpg', '/images/onegram_matt_finish_02.jpg', '/images/onegram_matt_finish_03.jpg', '/images/onegram_matt_finish_04.jpg', '/images/onegram_matt_finish_05.jpg'].filter((img, idx, self) => self.indexOf(img) === idx),
    category: '1Gram', subcategory: 'Matt Finish Sets', metal: '1 Gram Gold Plated', weight: `${15 + (i * 8)}g`, rating: 4.8, reviews: 15
  })),
  ...[1, 2, 3, 4, 5].map(i => ({
    id: `onegram-bangles-${i}`, name: `1 Gram Gold Daily Bangle Vol. ${i}`, price: 3500 + (i * 1200),
    image: `/images/onegram_daily_bangles_0${i}.jpg`,
    images: [`/images/onegram_daily_bangles_0${i}.jpg`, '/images/onegram_daily_bangles_01.jpg', '/images/onegram_daily_bangles_02.jpg', '/images/onegram_daily_bangles_03.jpg', '/images/onegram_daily_bangles_04.jpg', '/images/onegram_daily_bangles_05.jpg'].filter((img, idx, self) => self.indexOf(img) === idx),
    category: '1Gram', subcategory: 'Daily Wear Bangles', metal: '1 Gram Gold Plated', weight: `${15 + (i * 8)}g`, rating: 4.8, reviews: 15
  })),
  ...[1, 2, 3, 4, 5].map(i => ({
    id: `onegram-temple-${i}`, name: `1 Gram Gold Temple Set Vol. ${i}`, price: 3500 + (i * 1200),
    image: `/images/onegram_temple_set_0${i}.jpg`,
    images: [`/images/onegram_temple_set_0${i}.jpg`, '/images/onegram_temple_set_01.jpg', '/images/onegram_temple_set_02.jpg', '/images/onegram_temple_set_03.jpg', '/images/onegram_temple_set_04.jpg', '/images/onegram_temple_set_05.jpg'].filter((img, idx, self) => self.indexOf(img) === idx),
    category: '1Gram', subcategory: 'Temple Design Sets', metal: '1 Gram Gold Plated', weight: `${15 + (i * 8)}g`, rating: 4.8, reviews: 15
  })),
  ...[1, 2, 3, 4, 5].map(i => ({
    id: `onegram-jhumka-${i}`, name: `1 Gram Gold Antique Jhumka Vol. ${i}`, price: 3500 + (i * 1200),
    image: `/images/onegram_antique_jhumka_0${i}.jpg`,
    images: [`/images/onegram_antique_jhumka_0${i}.jpg`, '/images/onegram_antique_jhumka_01.jpg', '/images/onegram_antique_jhumka_02.jpg', '/images/onegram_antique_jhumka_03.jpg', '/images/onegram_antique_jhumka_04.jpg', '/images/onegram_antique_jhumka_05.jpg'].filter((img, idx, self) => self.indexOf(img) === idx),
    category: '1Gram', subcategory: 'Antique Finish Jhumkas', metal: '1 Gram Gold Plated', weight: `${15 + (i * 8)}g`, rating: 4.8, reviews: 15
  })),
  ...[1, 2, 3, 4, 5].map(i => ({
    id: `onegram-cz-${i}`, name: `1 Gram Gold CZ Diamond Vol. ${i}`, price: 3500 + (i * 1200),
    image: `/images/onegram_cz_diamond_0${i}.jpg`,
    images: [`/images/onegram_cz_diamond_0${i}.jpg`, '/images/onegram_cz_diamond_01.jpg', '/images/onegram_cz_diamond_02.jpg', '/images/onegram_cz_diamond_03.jpg', '/images/onegram_cz_diamond_04.jpg', '/images/onegram_cz_diamond_05.jpg'].filter((img, idx, self) => self.indexOf(img) === idx),
    category: '1Gram', subcategory: 'CZ Diamond Finish', metal: '1 Gram Gold Plated', weight: `${15 + (i * 8)}g`, rating: 4.8, reviews: 15
  })),

  // Gem Stones (35)
  ...[
    { name: 'Ruby (Manik)', prefix: 'gemstone_ruby' },
    { name: 'Emerald (Panna)', prefix: 'gemstone_emerald' },
    { name: 'Sapphire (Neelam)', prefix: 'gemstone_sapphire' },
    { name: 'Pearl (Moti)', prefix: 'gemstone_pearl' },
    { name: 'Coral (Moonga)', prefix: 'gemstone_coral' },
    { name: 'Birthstone Rings', prefix: 'gemstone_birthstone_ring' },
    { name: 'Gemstone Necklaces', prefix: 'gemstone_necklace' }
  ].flatMap(sub =>
    [1, 2, 3, 4, 5].map(i => ({
      id: `gemstone-${sub.prefix}-${i}`,
      name: `Natural Certified ${sub.name.replace(/\s*\(.*?\)/, '')} Vol. ${i}`,
      price: 15000 + (i * 5000),
      image: `/images/${sub.prefix}_0${i}.jpg`,
      images: [
        `/images/${sub.prefix}_0${i}.jpg`,
        `/images/${sub.prefix}_01.jpg`,
        `/images/${sub.prefix}_02.jpg`,
        `/images/${sub.prefix}_03.jpg`,
        `/images/${sub.prefix}_04.jpg`,
        `/images/${sub.prefix}_05.jpg`
      ].filter((img, idx, self) => self.indexOf(img) === idx),
      category: 'GemStone',
      subcategory: sub.name,
      metal: '18K Gold / 925 Silver',
      weight: `${5 + i}g`,
      rating: 4.8,
      reviews: 20
    }))
  )
];

export default function ShopPage({ onProductClick, onHomeClick, onMayshaClick, initialFilter }: ShopPageProps) {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilters, setActiveFilters] = useState({
    priceRange: [0, 500000],
    metal: [] as string[],
    category: [] as string[],
    subcategory: '' as string,
    collection: [] as string[],
    occasion: [] as string[],
    newArrivals: false as boolean,
  });
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToCart } = useCart();

  const [silverSubLevel, setSilverSubLevel] = useState<'top' | 'detailed'>('top');

  useEffect(() => {
    if (initialFilter) {
      setActiveFilters(prev => ({
        ...prev,
        category: initialFilter.category ? [initialFilter.category] : (initialFilter.gender ? [initialFilter.gender] : []),
        subcategory: initialFilter.subcategory || '',
        priceRange: initialFilter.priceRange || prev.priceRange,
        newArrivals: initialFilter.newArrivals || false,
      }));
      if (initialFilter.search) setSearchQuery(initialFilter.search);
      
      // Reset silver level when switching categories
      if (initialFilter.category === 'Silver') {
        if (initialFilter.subcategory === 'Silver' || (initialFilter.subcategory && initialFilter.subcategory !== 'Maysha 92.5 Premium Silver')) {
          setSilverSubLevel('detailed');
          // If subcategory is just 'Silver', clear it to show all
          if (initialFilter.subcategory === 'Silver') {
            setActiveFilters(prev => ({ ...prev, subcategory: '' }));
          }
        } else {
          setSilverSubLevel('top');
        }
      }
    }
  }, [initialFilter]);

  const filters = {
    metal: ['22K Gold', '18K Gold', '925 Silver', '1 Gram Gold'],
    category: ['Gold', 'Silver', '1 Gram Gold', 'Gem Stone', 'Wedding'],
    collection: ['Mysha collection'],
    occasion: ['Daily Wear', 'Wedding', 'Engagement', 'Festive'],
  };

  const toggleFilter = (type: keyof typeof activeFilters, value: string) => {
    setActiveFilters(prev => {
      const current = prev[type] as string[];
      if (type === 'collection' && value === 'Mysha collection') {
        return { ...prev, collection: ['Mysha collection'], category: [] };
      }
      if (current.includes(value)) {
        return { ...prev, [type]: current.filter(v => v !== value) };
      }
      return { ...prev, [type]: [...current, value] };
    });
  };

  const [products, setProducts] = useState<any[]>(allProducts);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const response = await fetch('http://localhost:5000/api/products?limit=200');
        const data = await response.json();
        if (response.ok && data.products && data.products.length > 0) {
          const mapped = data.products.map((p: any) => ({
            ...p,
            id: p._id || p.id,
            image: p.images?.[0] || p.image || '/images/placeholder.jpg',
            rating: p.ratings?.average || 4.5,
            reviews: p.ratings?.count || 0
          }));
          setProducts(mapped.length > 0 ? mapped : allProducts);
        } else {
          setProducts(allProducts);
        }
      } catch (err) {
        console.error('Failed to load real products:', err);
        setProducts(allProducts);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);


  const filteredProducts = products.filter(product => {
    // New Arrivals Filter
    if (activeFilters.newArrivals && !product.isNewArrival) return false;

    // Mysha Collection Filter
    const isMyshaSelected = activeFilters.collection.includes('Mysha collection');
    if (isMyshaSelected && product.badge !== 'Mysha') return false;

    // Search Query Filter
    if (searchQuery) {
      const qWords = searchQuery.toLowerCase().split(' ').filter(w => w.length > 0);
      const productText = `${product.name} ${product.category} ${product.subcategory || ''} ${product.metal || ''}`.toLowerCase();

      const isMatch = qWords.every(word => productText.includes(word));
      if (!isMatch) return false;
    }

    // Price Filter
    if (product.price < activeFilters.priceRange[0] || product.price > activeFilters.priceRange[1]) return false;

    // Category / Gender Filter
    if (activeFilters.category.length > 0) {
      const normalizedCategories = activeFilters.category.map(c => c === '1 Gram Gold' ? '1Gram' : (c === 'Gem Stone' ? 'GemStone' : c));

      const categoryMatch = normalizedCategories.some(cat => {
        if (cat === 'Women') return product.subcategory === 'Her' || product.category === 'Women';
        if (cat === 'Men') return product.subcategory === 'Him' || product.category === 'Men';
        if (cat === 'Wedding') return product.category === 'Wedding' || product.subcategory === 'Wedding' || (product.occasion && product.occasion.includes('Wedding'));
        // Handle cases where product category might have spaces or not
        return product.category === cat || product.category?.replace(/\s/g, '') === cat.replace(/\s/g, '');
      });

      if (!categoryMatch) return false;
    }

    // Subcategory Filter
    if (activeFilters.subcategory && !activeFilters.subcategory.startsWith('All ')) {
      const sub = activeFilters.subcategory.toLowerCase();
      const pSub = (product.subcategory || '').toLowerCase();
      if (!sub.includes(pSub) && !pSub.includes(sub)) return false;
    }

    // Metal Filter
    if (activeFilters.metal.length > 0) {
      const normalizedProductMetal = product.metal === 'Silver 925' ? '925 Silver' : (product.metal || '');
      const hasMetalMatch = activeFilters.metal.some(activeMetal => normalizedProductMetal.includes(activeMetal));
      if (!hasMetalMatch) return false;
    }

    // Exclude Maysha from traditional Silver browsing unless explicitly selected
    if (product.subcategory === 'Maysha 92.5 Premium Silver' && activeFilters.subcategory !== 'Maysha 92.5 Premium Silver') {
      return false;
    }

    return true;
  }).sort((a, b) => {
    // Sort by price Low to High by default when a price filter is applied
    if (activeFilters.priceRange[0] > 0 || activeFilters.priceRange[1] < 1000000) {
      return a.price - b.price;
    }
    return 0;
  });

  const handleAddToCart = async (e: React.MouseEvent, product: any) => {
    e.stopPropagation();
    await addToCart(product);
    window.dispatchEvent(new Event('open-cart'));
  };

  const getPageTitle = () => {
    if (activeFilters.priceRange[1] === 2999) return 'Daily Elegance: Under ₹2,999';
    if (activeFilters.priceRange[1] === 4999) return 'Heritage Pieces: Under ₹4,999';
    if (activeFilters.priceRange[0] === 9999) return 'Couture Selection: Above ₹9,999';
    if (activeFilters.category.includes('Women')) return 'For Her: Signature Collection';
    if (activeFilters.category.includes('Men')) return 'For Him: Legacy Collection';
    if (activeFilters.newArrivals) return 'New Arrivals: Freshly Dropped';
    return activeFilters.subcategory || (activeFilters.category.length === 1 ? `${activeFilters.category[0]} Jewellery` : 'Shop All Jewellery');
  };

  const pageTitle = getPageTitle();

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <div className="w-12 h-12 border-4 border-gold/20 border-t-gold rounded-full animate-spin"></div>
        <p className="text-warm-gray font-serif animate-pulse text-lg tracking-widest">UNCAPPING THE TREASURY...</p>
      </div>
    );
  }

  const isSilverCategory = activeFilters.category.includes('Silver');
  const mayshaProducts = allProducts.filter(p => p.subcategory === 'Maysha 92.5 Premium Silver').slice(0, 5);

  return (
    <div className="min-h-screen bg-cream pt-32 pb-20 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <button onClick={onHomeClick} className="flex items-center gap-2 text-warm-gray hover:text-gold transition-colors text-sm mb-3">
              <ArrowLeft className="w-4 h-4" /> Back to Home
            </button>
            <h1 className="font-serif text-3xl lg:text-4xl text-charcoal mb-2">{pageTitle}</h1>
            <p className="text-warm-gray text-sm">{filteredProducts.length} products found</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative hidden sm:block">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-warm-gray" />
              <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search products..." className="pl-11 pr-4 py-2.5 bg-white border border-light-gray rounded-full text-sm text-charcoal focus:outline-none focus:border-gold w-64" />
            </div>
            <div className="flex items-center border border-light-gray rounded-lg overflow-hidden bg-white">
              <button onClick={() => setViewMode('grid')} className={`p-2.5 ${viewMode === 'grid' ? 'bg-gold text-white' : 'text-warm-gray'}`}><Grid3X3 className="w-4 h-4" /></button>
              <button onClick={() => setViewMode('list')} className={`p-2.5 ${viewMode === 'list' ? 'bg-gold text-white' : 'text-warm-gray'}`}><LayoutList className="w-4 h-4" /></button>
            </div>
            <button 
              onClick={() => setIsFilterOpen(!isFilterOpen)} 
              className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-bold tracking-widest transition-all duration-300 border ${
                isFilterOpen 
                ? 'bg-charcoal text-white border-charcoal shadow-lg' 
                : 'bg-white text-charcoal border-gold/20 hover:border-gold hover:shadow-md'
              }`}
            >
              <SlidersHorizontal className={`w-4 h-4 ${isFilterOpen ? 'animate-pulse' : ''}`} />
              FILTERS
              {activeFilters.metal.length + activeFilters.category.length + (activeFilters.priceRange[1] < 500000 ? 1 : 0) > 0 && (
                <span className="w-5 h-5 bg-gold text-white rounded-full flex items-center justify-center text-[10px]">
                  {activeFilters.metal.length + activeFilters.category.length + (activeFilters.priceRange[1] < 500000 ? 1 : 0)}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Sub-category Navigation for Silver (Two-Level) */}
        {isSilverCategory && (
          <div className="mb-16 space-y-12">
            {/* Level 1: Primary Options (Always Visible) */}
            <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-16 py-8 bg-white/50 rounded-[3rem] border border-gold/10 shadow-premium">
              {/* Silver Option */}
              <button 
                onClick={() => { setSilverSubLevel('detailed'); setActiveFilters(prev => ({ ...prev, subcategory: '' })); }}
                className="flex items-center gap-4 lg:gap-6 group"
              >
                <div className={`w-16 h-16 lg:w-24 lg:h-24 rounded-full flex items-center justify-center transition-all duration-500 shadow-premium ${
                  silverSubLevel === 'detailed' && activeFilters.subcategory !== 'Maysha 92.5 Premium Silver'
                  ? 'bg-gold text-white scale-110 shadow-xl' 
                  : 'bg-white border border-gold/20 text-gold group-hover:scale-110 group-hover:bg-gold group-hover:text-white'
                }`}>
                  <Sparkles className="w-8 h-8 lg:w-10 lg:h-10" />
                </div>
                <div className="text-left">
                  <span className={`block text-[12px] lg:text-[14px] font-black uppercase tracking-[0.2em] transition-colors ${
                    silverSubLevel === 'detailed' && activeFilters.subcategory !== 'Maysha 92.5 Premium Silver' ? 'text-gold' : 'text-charcoal'
                  }`}>Silver</span>
                  <span className="text-[9px] text-charcoal/40 uppercase tracking-widest font-bold">Traditional</span>
                </div>
              </button>

              <div className="w-[1px] h-12 bg-gold/20 hidden sm:block"></div>

              {/* Maysha Option (Premium Sub-brand Styling) */}
              <button 
                onClick={() => onMayshaClick && onMayshaClick()}
                className="flex items-center gap-4 lg:gap-6 group"
              >
                <div className="w-16 h-16 lg:w-24 lg:h-24 rounded-full flex items-center justify-center transition-all duration-500 shadow-premium maysha-gradient-border relative overflow-hidden group-hover:scale-110" style={{ background: 'rgba(184,169,212,0.05)' }}>
                  <div className="absolute inset-0 maysha-aurora-bg opacity-30 group-hover:opacity-60 transition-opacity"></div>
                  <Sparkles className="w-8 h-8 lg:w-10 lg:h-10 relative z-10" style={{ color: '#B8A9D4' }} />
                </div>
                <div className="text-left">
                  <span className="block text-[12px] lg:text-[14px] font-black uppercase tracking-[0.2em] transition-colors maysha-shimmer-text">Maysha</span>
                  <span className="text-[9px] text-[#B8A9D4] uppercase tracking-widest font-bold">The Luxury Label</span>
                </div>
              </button>
            </div>

            {/* Level 2: Detailed Subcategories (Only for Silver) */}
            {silverSubLevel === 'detailed' && activeFilters.subcategory !== 'Maysha 92.5 Premium Silver' && (
              <div className="animate-in fade-in slide-in-from-top-4 duration-500 pt-4 border-t border-gold/5">
                <div className="flex gap-6 lg:gap-10 overflow-x-auto pb-6 scrollbar-hide">
                  {[
                    { label: 'All Silver', sub: '' },
                    { label: 'Necklaces', sub: 'Silver Necklaces' },
                    { label: 'Earrings', sub: 'Silver Earrings' },
                    { label: 'Bangles', sub: 'Silver Bangles' },
                    { label: 'Rings', sub: 'Silver Rings' },
                    { label: 'Anklets', sub: 'Silver Anklets (Payal)' },
                    { label: 'Pooja', sub: 'Silver Pooja Articles' }
                  ].map((item) => (
                    <button 
                      key={item.label}
                      onClick={() => setActiveFilters(prev => ({ ...prev, subcategory: item.sub }))}
                      className="flex items-center gap-4 min-w-fit group flex-shrink-0"
                    >
                      <div className={`w-12 h-12 lg:w-14 lg:h-14 rounded-full flex items-center justify-center transition-all duration-500 shadow-premium ${
                        activeFilters.subcategory === item.sub 
                        ? 'bg-gold text-white scale-110 shadow-lg' 
                        : 'bg-white border border-gold/10 text-gold/60 group-hover:bg-gold/5 group-hover:scale-105'
                      }`}>
                        <Sparkles className={`w-5 h-5 lg:w-6 lg:h-6 ${activeFilters.subcategory === item.sub ? 'animate-pulse' : ''}`} />
                      </div>
                      <span className={`text-[10px] lg:text-[11px] font-black uppercase tracking-[0.2em] text-left max-w-[120px] transition-colors leading-tight ${
                        activeFilters.subcategory === item.sub ? 'text-gold' : 'text-charcoal/70 group-hover:text-gold'
                      }`}>
                        {item.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Products Grid */}
        {/* Products Grid & Sidebar */}
        <div className="flex gap-10 mt-12">
          {/* Enhanced Filter Sidebar */}
          <aside 
            className={`
              ${isFilterOpen ? 'fixed inset-0 z-[100] lg:relative lg:inset-auto lg:z-0 lg:block' : 'hidden lg:block'} 
              w-full lg:w-72 flex-shrink-0
            `}
          >
            {/* Mobile Overlay */}
            {isFilterOpen && (
              <div 
                className="fixed inset-0 bg-charcoal/40 backdrop-blur-sm lg:hidden"
                onClick={() => setIsFilterOpen(false)}
              />
            )}

            <div className={`
              bg-white rounded-[2rem] p-8 shadow-premium sticky top-36 
              h-[calc(100vh-200px)] lg:h-auto overflow-y-auto lg:overflow-visible
              transition-all duration-500
              ${isFilterOpen ? 'fixed bottom-0 left-0 right-0 rounded-t-[3rem] lg:relative lg:rounded-[2rem] animate-in slide-in-from-bottom duration-500' : ''}
            `}>
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-gold/10">
                <div>
                  <h3 className="text-charcoal font-serif text-xl font-bold">Refine By</h3>
                  <p className="text-[9px] text-warm-gray font-black uppercase tracking-[0.2em] mt-1">Curated Filters</p>
                </div>
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => setActiveFilters({
                      priceRange: [0, 500000],
                      metal: [],
                      category: [],
                      subcategory: '',
                      collection: [],
                      occasion: [],
                      newArrivals: false,
                    })}



                    className="text-[10px] font-black uppercase tracking-tighter text-gold hover:text-charcoal transition-colors underline"
                  >
                    Reset
                  </button>
                  <button onClick={() => setIsFilterOpen(false)} className="lg:hidden p-2 bg-ivory rounded-full">
                    <X className="w-4 h-4 text-charcoal" />
                  </button>
                </div>
              </div>

              <div className="space-y-10">
                {/* Price Range */}
                <div className="bg-ivory/30 p-5 rounded-2xl border border-gold/5">
                  <h4 className="text-charcoal font-bold mb-4 text-[11px] uppercase tracking-widest flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-gold"></div>
                    Price Range
                  </h4>
                  <div className="px-2">
                    <div className="flex justify-between text-[11px] font-black text-gold mb-3 tracking-tighter">
                      <span>STRETCH</span>
                      <span className="bg-gold text-white px-2 py-0.5 rounded">₹0 - ₹{activeFilters.priceRange[1].toLocaleString()}</span>
                    </div>
                    <input 
                      type="range" 
                      min="0" 
                      max="500000" 
                      step="1000" 
                      value={activeFilters.priceRange[1]} 
                      onChange={(e) => setActiveFilters(prev => ({ ...prev, priceRange: [0, parseInt(e.target.value)] }))} 
                      className="w-full h-1.5 bg-gold/10 rounded-lg appearance-none cursor-pointer accent-gold" 
                    />
                    <div className="flex justify-between text-[10px] text-warm-gray mt-3 font-bold">
                      <span>MIN</span>
                      <span>MAX (5L+)</span>
                    </div>
                  </div>
                </div>

                {/* Metal Selection */}
                <div>
                  <h4 className="text-charcoal font-bold mb-4 text-[11px] uppercase tracking-widest flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-gold"></div>
                    Metal Purity
                  </h4>
                  <div className="space-y-3">
                    {filters.metal.map((m) => (
                      <label key={m} className="flex items-center gap-3 cursor-pointer group">
                        <div className="relative flex items-center justify-center">
                          <input 
                            type="checkbox" 
                            checked={activeFilters.metal.includes(m)} 
                            onChange={() => toggleFilter('metal', m)} 
                            className="peer appearance-none w-5 h-5 border-2 border-gold/20 rounded-md checked:bg-gold checked:border-gold transition-all" 
                          />
                          <Check className="absolute w-3 h-3 text-white opacity-0 peer-checked:opacity-100 transition-opacity" />
                        </div>
                        <span className={`text-sm transition-colors ${activeFilters.metal.includes(m) ? 'text-charcoal font-bold' : 'text-warm-gray group-hover:text-gold'}`}>
                          {m}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Category Selection */}
                <div>
                  <h4 className="text-charcoal font-bold mb-4 text-[11px] uppercase tracking-widest flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-gold"></div>
                    Category
                  </h4>
                  <div className="space-y-3">
                    {filters.category.map((c) => (
                      <label key={c} className="flex items-center gap-3 cursor-pointer group">
                        <div className="relative flex items-center justify-center">
                          <input 
                            type="checkbox" 
                            checked={activeFilters.category.includes(c)} 
                            onChange={() => toggleFilter('category', c)} 
                            className="peer appearance-none w-5 h-5 border-2 border-gold/20 rounded-md checked:bg-gold checked:border-gold transition-all" 
                          />
                          <Check className="absolute w-3 h-3 text-white opacity-0 peer-checked:opacity-100 transition-opacity" />
                        </div>
                        <span className={`text-sm transition-colors ${activeFilters.category.includes(c) ? 'text-charcoal font-bold' : 'text-warm-gray group-hover:text-gold'}`}>
                          {c}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </aside>

          <div className="flex-1">
            <div className={`grid ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'} gap-6`}>
              {filteredProducts.length > 0 ? filteredProducts.map((product) => (
                <div key={product.id} className="group flex flex-col h-full">
                  <div onClick={() => onProductClick(product)} className="relative aspect-[4/5] rounded-xl overflow-hidden mb-4 bg-white shadow-premium cursor-pointer shrink-0">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    {product.badge && (
                      <span className="absolute top-3 left-3 bg-gold text-charcoal text-[8px] font-black uppercase tracking-widest px-2.5 py-1 rounded shadow-md z-10">
                        {product.badge}
                      </span>
                    )}
                    <button onClick={(e) => { e.stopPropagation(); toggleWishlist(product); }} className={`absolute bottom-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all ${isInWishlist(product.id) ? 'bg-gold text-white' : 'bg-white text-charcoal opacity-0 group-hover:opacity-100'}`}><Heart className={`w-4 h-4 ${isInWishlist(product.id) ? 'fill-current' : ''}`} /></button>
                  </div>
                  <div className="flex flex-col flex-grow">
                    <h3 
                      onClick={() => onProductClick(product)} 
                      className="font-serif text-lg text-charcoal group-hover:text-gold transition-colors mb-1 cursor-pointer line-clamp-2 min-h-[3rem]"
                      title={product.name}
                    >
                      {product.name}
                    </h3>
                    <p className="text-gold font-bold text-lg mb-4">₹{product.price?.toLocaleString()}</p>
                    <div className="mt-auto">
                      {product.isNewArrival ? (
                        <button disabled className="w-full px-3 py-2 bg-warm-gray/20 text-warm-gray rounded-lg text-xs font-bold cursor-not-allowed">
                          COMING SOON
                        </button>
                      ) : (
                        <button onClick={(e) => handleAddToCart(e, product)} className="w-full px-3 py-2 bg-gold text-white rounded-lg text-xs font-bold hover:bg-gold-dark transition-all transform active:scale-95">
                          ADD TO BAG
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )) : (
                <div className="col-span-full flex flex-col items-center justify-center py-20 px-4 text-center">
                  <div className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center mb-6">
                    <Search className="w-10 h-10 text-gold" />
                  </div>
                  <h3 className="text-2xl font-serif text-charcoal mb-3">No matching products</h3>
                  <p className="text-warm-gray max-w-md">We couldn't find any products matching your current filters. Try removing some filters or adjusting your search.</p>
                  <button 
                    onClick={() => {
                        setActiveFilters({ metal: [], category: [], collection: [], priceRange: [0, 1000000], subcategory: '', occasion: [], newArrivals: false });
                        setSearchQuery('');
                    }}

                    className="mt-8 px-8 py-3 bg-charcoal text-white rounded-full font-bold hover:bg-gold transition-colors"
                  >
                    Clear All Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
