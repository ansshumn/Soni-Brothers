import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Phone, Mail, CreditCard, ShieldCheck, Truck, RotateCcw, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // Animation removed to ensure consistent visibility
  }, []);

  const footerLinks = {
    shop: ['Gold', 'Silver', '1 Gram', 'Gem Stone', 'Mysha Collection', 'New Arrivals'],
    support: ['Shipping & Returns', 'Care Guide', 'Size Guide', 'FAQ', 'Contact Us'],
    company: ['Our Story', 'Craftsmanship', 'Sustainability', 'Careers', 'Press'],
  };

  const trustBadges = [
    { icon: ShieldCheck, label: 'BIS Hallmark' },
    { icon: CreditCard, label: 'Secure Payment' },
    { icon: Truck, label: 'Free Shipping' },
    { icon: RotateCcw, label: 'Easy Returns' },
  ];

  return (
    <footer
      ref={footerRef}
      className="relative w-full bg-charcoal pt-16 pb-8"
    >
      {/* Trust Badges */}
      <div className="container-premium mb-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {trustBadges.map((badge, index) => (
            <div
              key={index}
              className="flex items-center gap-3 text-white/70"
            >
              <badge.icon className="w-5 h-5 text-gold" />
              <span className="text-sm">{badge.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container-premium">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 mb-12">
          {/* Brand Column */}
          <div className="footer-col lg:col-span-2">
            {/* Premium Footer Logo */}
            <div className="flex flex-col items-start mb-6 group cursor-pointer">
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-5 h-5 text-gold group-hover:rotate-12 transition-transform duration-500" />
                <h3 className="font-serif text-2xl lg:text-3xl text-white tracking-widest uppercase">
                  Soni Brothers
                </h3>
              </div>
              <div className="text-[0.65rem] uppercase mt-1 pl-6 flex items-center gap-1.5 text-white/50">
                <span>स्पर्श</span>
                <span className="tracking-[0.3em]">of Gold</span>
              </div>
            </div>
            <p className="text-white/60 text-sm mb-6 max-w-sm leading-relaxed">
              Modern heirlooms, crafted in India. We blend timeless tradition
              with contemporary design to create jewelry that tells your story.
            </p>
            <div className="space-y-2 text-sm text-white/60">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-gold" />
                <span>Ahmedabad, Gujarat, India</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-gold" />
                <span>+91 9909797980</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-gold" />
                <span>hello@sonibrothers.com</span>
              </div>
            </div>
          </div>

          {/* Shop Links */}
          <div className="footer-col">
            <h4 className="text-white font-medium mb-4 text-sm uppercase tracking-wider">
              Shop
            </h4>
            <ul className="space-y-2">
              {footerLinks.shop.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-white/60 text-sm hover:text-gold transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div className="footer-col">
            <h4 className="text-white font-medium mb-4 text-sm uppercase tracking-wider">
              Support
            </h4>
            <ul className="space-y-2">
              {footerLinks.support.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-white/60 text-sm hover:text-gold transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div className="footer-col">
            <h4 className="text-white font-medium mb-4 text-sm uppercase tracking-wider">
              Company
            </h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-white/60 text-sm hover:text-gold transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/50 text-xs">
            © 2026 Soni Brothers. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-xs text-white/50">
            <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-gold transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
