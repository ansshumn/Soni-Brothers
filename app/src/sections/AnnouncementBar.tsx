import { Shield, Truck } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function AnnouncementBar() {

  return (
    <div className="w-full bg-charcoal py-2 px-4 z-50 border-b border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2 text-[10px] text-white/40 tracking-[0.25em] font-black uppercase">
          <Shield className="w-3 h-3 text-gold/60" />
          <span className="hidden sm:inline">Certified High Jewelry</span>
          <span className="sm:hidden font-black">Certified</span>
        </div>

        <div className="flex items-center gap-2 text-[10px] text-white/40 tracking-[0.25em] font-black uppercase">
          <Truck className="w-3 h-3 text-gold/60" />
          <span>Complimentary Delivery</span>
        </div>

      </div>
    </div>
  );
}
