
import React, { useState } from 'react';
import { Menu, X, Scissors } from 'lucide-react';
import { Page } from '../types';

interface NavigationProps {
  currentPage: Page;
  setPage: (page: Page) => void;
  isScrolled: boolean;
  onBook: () => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentPage, setPage, isScrolled, onBook }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks: { label: string; value: Page }[] = [
    { label: 'HOME', value: 'home' },
    { label: 'SERVICES', value: 'services' },
    { label: 'MEMBERSHIP', value: 'membership' },
    { label: 'ABOUT', value: 'about' },
    { label: 'CONTACT', value: 'contact' },
  ];

  const handleNavClick = (page: Page) => {
    setPage(page);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-[#0A0A0A]/90 backdrop-blur-md py-4' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => handleNavClick('home')}
        >
          <span className="text-3xl font-bold tracking-tighter serif text-[#FAFAF8]">
            LUMI<span className="text-[#C9A84C]">È</span>RE
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <button
              key={link.value}
              onClick={() => handleNavClick(link.value)}
              className={`text-sm tracking-[0.2em] font-medium transition-colors hover:text-[#C9A84C] ${currentPage === link.value ? 'text-[#C9A84C]' : 'text-[#FAFAF8]'}`}
            >
              {link.label}
            </button>
          ))}
          <button 
            onClick={onBook}
            className="px-6 py-2 border border-[#C9A84C] text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#0A0A0A] transition-all text-xs tracking-[0.2em]"
          >
            BOOK NOW
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-[#FAFAF8]" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="fixed inset-0 top-[88px] bg-[#0A0A0A] z-40 flex flex-col items-center justify-center gap-8 animate-in slide-in-from-top duration-300">
          {navLinks.map((link) => (
            <button
              key={link.value}
              onClick={() => handleNavClick(link.value)}
              className={`text-2xl tracking-[0.2em] serif ${currentPage === link.value ? 'text-[#C9A84C]' : 'text-[#FAFAF8]'}`}
            >
              {link.label}
            </button>
          ))}
          <button 
            onClick={onBook}
            className="mt-4 px-10 py-4 border border-[#C9A84C] text-[#C9A84C] text-lg tracking-[0.2em]"
          >
            BOOK APPOINTMENT
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
