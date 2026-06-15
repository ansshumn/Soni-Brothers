import React, { useEffect, useState } from 'react';
import { Loader2, PlayCircle } from 'lucide-react';
import Header from '../sections/Header';
import Footer from '../sections/Footer';

interface CraftsmanshipPageProps {
  onBack: () => void;
}

export default function CraftsmanshipPage({ onBack }: CraftsmanshipPageProps) {
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchVideo = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/settings/craftsmanshipVideo');
        if (res.ok) {
          const data = await res.json();
          setVideoUrl(data.value);
        }
      } catch (err) {
        console.error('Failed to fetch craftsmanship video:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchVideo();
  }, []);

  return (
    <>
      <Header
        onHomeClick={onBack}
        onShopClick={() => {}}
        onGiftingClick={() => {}}
        onCorporateClick={() => {}}
        onCustomizationClick={() => {}}
        onCartClick={() => {}}
        onWishlistClick={() => {}}
        onSearch={() => {}}
        cartCount={0}
        wishlistCount={0}
        onAccountClick={() => {}}
      />

      <main style={{ minHeight: '100vh', background: '#faf8f5', paddingTop: '20px', paddingBottom: '80px' }}>
        <div className="container-premium">


          {/* Page Header */}
          <div style={{ maxWidth: '700px', marginBottom: '60px' }}>
            <h1
              style={{
                fontFamily: 'serif',
                fontSize: 'clamp(2.5rem, 6vw, 5rem)',
                color: '#2C2C2C',
                marginBottom: '20px',
                lineHeight: 1.1,
              }}
            >
              The{' '}
              <span style={{ color: '#8B7355', fontStyle: 'italic', fontWeight: 300 }}>
                Process
              </span>
            </h1>
            <p style={{ color: '#888', fontSize: '1.1rem', lineHeight: 1.8, fontWeight: 300 }}>
              Step inside our atelier and witness the dedication, precision, and passion that goes
              into crafting every single piece of Soni Brothers jewellery.
            </p>
          </div>

          {/* Video Player */}
          <div
            style={{
              width: '100%',
              background: '#111111',
              borderRadius: '2rem',
              overflow: 'hidden',
              boxShadow: '0 30px 80px rgba(0,0,0,0.18)',
              border: '1px solid rgba(139,115,85,0.2)',
              aspectRatio: '16/9',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {loading ? (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', color: 'rgba(255,255,255,0.5)' }}>
                <Loader2 size={48} style={{ marginBottom: '16px', color: '#8B7355', animation: 'spin 1s linear infinite' }} />
                <p style={{ fontSize: '13px', letterSpacing: '3px', textTransform: 'uppercase' }}>
                  Loading Experience...
                </p>
              </div>
            ) : videoUrl ? (
              <video
                src={videoUrl}
                autoPlay
                controls
                playsInline
                style={{ width: '100%', height: '100%', objectFit: 'contain' }}
              />
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '60px 40px' }}>
                <PlayCircle size={64} style={{ color: 'rgba(255,255,255,0.15)', marginBottom: '24px' }} />
                <h3 style={{ fontFamily: 'serif', fontSize: '2rem', color: '#fff', marginBottom: '12px' }}>
                  Documentation in Progress
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.5)', maxWidth: '400px', lineHeight: 1.7 }}>
                  Our master artisans are currently curating the process video. Please check back
                  later for an exclusive look into our workshop.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
