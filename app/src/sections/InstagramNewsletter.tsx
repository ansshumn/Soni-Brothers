import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Instagram, Facebook, Youtube, Send, Check } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function InstagramNewsletter() {
  const sectionRef = useRef<HTMLElement>(null);
  const mosaicRef = useRef<HTMLDivElement>(null);
  const newsletterRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const socialPlatforms = [
    {
      name: 'Instagram',
      icon: Instagram,
      image: '/images/instagram_01.jpg',
      link: 'https://instagram.com/sonibrothers'
    },
    {
      name: 'Facebook',
      icon: Facebook,
      image: '/images/instagram_02.jpg',
      link: 'https://facebook.com/sonibrothers'
    },
    {
      name: 'YouTube',
      icon: Youtube,
      image: '/images/instagram_03.jpg',
      link: 'https://youtube.com/@sonibrothers'
    }
  ];

  useEffect(() => {
    const section = sectionRef.current;
    const mosaic = mosaicRef.current;
    const newsletter = newsletterRef.current;
    if (!section || !mosaic || !newsletter) return;

    // Mosaic images animation
    const images = mosaic.querySelectorAll('.social-image');
    images.forEach((img, index) => {
      gsap.fromTo(img,
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.5,
          delay: index * 0.1,
          scrollTrigger: {
            trigger: mosaic,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          }
        }
      );
    });

    // Newsletter animation
    gsap.fromTo(newsletter,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        scrollTrigger: {
          trigger: newsletter,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        }
      }
    );

  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setTimeout(() => {
        setIsSubscribed(false);
        setEmail('');
      }, 3000);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-cream py-16 lg:py-24"
    >
      {/* Social Mosaic */}
      <div
        ref={mosaicRef}
        className="flex w-full mb-12"
      >
        {socialPlatforms.map((platform, index) => {
          const Icon = platform.icon;
          return (
            <a
              key={index}
              href={platform.link}
              target="_blank"
              rel="noopener noreferrer"
              className="social-image relative aspect-[4/3] w-1/3 overflow-hidden group cursor-pointer"
            >
              <img
                src={platform.image}
                alt={`${platform.name} Feed`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/40 transition-colors duration-300 flex flex-col items-center justify-center gap-2">
                <Icon className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0" />
                <span className="text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 delay-75 translate-y-4 group-hover:translate-y-0 tracking-wider">
                  {platform.name}
                </span>
              </div>
            </a>
          );
        })}
      </div>

      {/* Connect CTA */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-6 text-charcoal text-sm font-medium">
          <span className="text-warm-gray tracking-widest uppercase text-xs">Connect with us</span>
          <div className="flex items-center gap-4">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors"><Instagram className="w-5 h-5" /></a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors"><Facebook className="w-5 h-5" /></a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors"><Youtube className="w-5 h-5" /></a>
          </div>
        </div>
      </div>

      {/* Newsletter */}
      <div
        ref={newsletterRef}
        className="container-premium max-w-xl text-center"
      >
        <h3 className="font-serif text-2xl lg:text-3xl text-charcoal mb-3">
          Join the Inner Circle
        </h3>
        <p className="text-warm-gray text-sm mb-8">
          New drops, early access, and studio notes.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full px-5 py-3.5 bg-white border border-light-gray rounded-full text-sm text-charcoal placeholder:text-warm-gray focus:outline-none focus:border-gold transition-colors"
              required
            />
          </div>
          <button
            type="submit"
            disabled={isSubscribed}
            className={`px-6 py-3.5 rounded-full flex items-center justify-center gap-2 transition-all font-medium ${isSubscribed
                ? 'bg-green-500 text-white'
                : 'bg-gold text-white hover:bg-gold-dark hover:shadow-gold'
              }`}
          >
            {isSubscribed ? (
              <>
                <Check className="w-4 h-4" />
                Subscribed
              </>
            ) : (
              <>
                Subscribe
                <Send className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  );
}
