
import React from 'react';
import { Instagram, Facebook, Youtube, MapPin, Phone, Mail } from 'lucide-react';
import { Page } from '../types';

interface FooterProps {
  setPage: (page: Page) => void;
}

const Footer: React.FC<FooterProps> = ({ setPage }) => {
  return (
    <footer className="bg-[#0A0A0A] border-t border-[#C9A84C]/20 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="md:col-span-2">
          <h2 className="text-4xl font-bold serif mb-6">LUMIÈRE</h2>
          <p className="text-[#888888] text-lg leading-relaxed max-w-md italic mb-8">
            "Redefining beauty through the lens of cinematic luxury and artisan craftsmanship since 2012."
          </p>
          <div className="flex gap-6">
            <a href="#" className="w-10 h-10 border border-[#C9A84C]/30 flex items-center justify-center rounded-full text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#0A0A0A] transition-all"><Instagram size={18} /></a>
            <a href="#" className="w-10 h-10 border border-[#C9A84C]/30 flex items-center justify-center rounded-full text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#0A0A0A] transition-all"><Facebook size={18} /></a>
            <a href="#" className="w-10 h-10 border border-[#C9A84C]/30 flex items-center justify-center rounded-full text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#0A0A0A] transition-all"><Youtube size={18} /></a>
          </div>
        </div>

        <div>
          <h4 className="text-[#C9A84C] text-xs tracking-[0.3em] font-bold mb-8 uppercase">Explore</h4>
          <ul className="space-y-4">
            <li><button onClick={() => setPage('home')} className="text-[#FAFAF8] hover:text-[#C9A84C] transition-colors text-sm tracking-wider">HOME</button></li>
            <li><button onClick={() => setPage('services')} className="text-[#FAFAF8] hover:text-[#C9A84C] transition-colors text-sm tracking-wider">SERVICES</button></li>
            <li><button onClick={() => setPage('membership')} className="text-[#FAFAF8] hover:text-[#C9A84C] transition-colors text-sm tracking-wider">MEMBERSHIP</button></li>
            <li><button onClick={() => setPage('about')} className="text-[#FAFAF8] hover:text-[#C9A84C] transition-colors text-sm tracking-wider">ABOUT US</button></li>
          </ul>
        </div>

        <div>
          <h4 className="text-[#C9A84C] text-xs tracking-[0.3em] font-bold mb-8 uppercase">Contact</h4>
          <ul className="space-y-4 text-sm text-[#888888] tracking-wider">
            <li className="flex items-center gap-3"><MapPin size={16} className="text-[#C9A84C]" /> 42 Luxury Heights, Mumbai</li>
            <li className="flex items-center gap-3"><Phone size={16} className="text-[#C9A84C]" /> +91 98765 43210</li>
            <li className="flex items-center gap-3"><Mail size={16} className="text-[#C9A84C]" /> bookings@lumiere.com</li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-[#FAFAF8]/5 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-[#888888] text-xs tracking-widest">&copy; 2024 LUMIÈRE SALON. ALL RIGHTS RESERVED.</p>
        <div className="flex gap-8">
          <a href="#" className="text-[#888888] text-[10px] tracking-widest hover:text-[#C9A84C]">PRIVACY POLICY</a>
          <a href="#" className="text-[#888888] text-[10px] tracking-widest hover:text-[#C9A84C]">TERMS OF SERVICE</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
