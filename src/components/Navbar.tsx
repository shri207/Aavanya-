import React, { useState, useEffect } from 'react';
import { Utensils, Calendar, MapPin, Menu, X, Phone, Clock } from 'lucide-react';

interface NavbarProps {
  onOpenReservation: () => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenReservation, activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Menu', href: '#menu' },
    { name: 'Experience', href: '#experience' },
    { name: 'Specials', href: '#specials' },
    { name: 'Philosophy', href: '#philosophy' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Location', href: '#location' },
  ];

  return (
    <>
      {/* Top Notification Bar */}
      <div className="bg-[#222222] text-[#E8DFC8] text-xs py-2 px-4 text-center font-inter tracking-wider uppercase flex items-center justify-center gap-4 border-b border-[#C89B3C]/20 z-50 relative">
        <span className="flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5 text-[#C89B3C]" />
          Open Today: 7:00 AM – 10:30 PM
        </span>
        <span className="hidden sm:inline text-[#C89B3C]/50">•</span>
        <span className="hidden sm:flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-[#C89B3C]" />
          Kompally, Hyderabad
        </span>
        <span className="hidden md:inline text-[#C89B3C]/50">•</span>
        <span className="hidden md:inline text-[#C89B3C] font-semibold">
          100% Pure Vegetarian Heritage Fine Dining
        </span>
      </div>

      {/* Main Floating Glass Navbar */}
      <header
        className={`fixed top-8 left-0 right-0 z-40 transition-all duration-500 px-4 md:px-8 ${
          isScrolled
            ? 'top-2 py-3 bg-[#F9F7F2]/90 backdrop-blur-md shadow-md border-b border-[#E8DFC8]'
            : 'top-8 py-5 bg-gradient-to-b from-[#222222]/30 via-[#222222]/10 to-transparent text-white'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-3 group focus:outline-none"
            aria-label="Kanchi Cafe - Kompally Homepage"
          >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all duration-300 ${
              isScrolled ? 'border-[#C89B3C] bg-[#E8DFC8]/30' : 'border-[#C89B3C] bg-[#222222]/40'
            }`}>
              <span className="font-cormorant text-xl font-bold text-[#C89B3C]">K</span>
            </div>
            <div>
              <span
                className={`font-cormorant text-xl md:text-2xl font-semibold tracking-wider block leading-tight transition-colors ${
                  isScrolled ? 'text-[#222222]' : 'text-white'
                }`}
              >
                Kanchi Cafe
              </span>
              <span
                className={`text-[11px] font-medium block leading-tight transition-colors ${
                  isScrolled ? 'text-[#A55032]' : 'text-[#E8DFC8]'
                }`}
              >
                కంచి కేఫ్ - కొంపల్లి
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-7">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-inter tracking-wide transition-all duration-300 relative py-1 ${
                    isScrolled
                      ? isActive
                        ? 'text-[#A55032] font-semibold'
                        : 'text-[#222222]/80 hover:text-[#A55032]'
                      : isActive
                      ? 'text-[#C89B3C] font-semibold'
                      : 'text-white/90 hover:text-[#C89B3C]'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#C89B3C] rounded-full animate-pulse" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Actions: Phone & Reserve Button */}
          <div className="hidden sm:flex items-center space-x-4">
            <a
              href="tel:+914023456789"
              className={`flex items-center gap-2 text-xs font-inter tracking-wider transition-colors ${
                isScrolled ? 'text-[#222222] hover:text-[#A55032]' : 'text-white/90 hover:text-[#C89B3C]'
              }`}
            >
              <Phone className="w-3.5 h-3.5 text-[#C89B3C]" />
              <span className="hidden xl:inline">+91 40 2345 6789</span>
            </a>

            <button
              onClick={onOpenReservation}
              id="nav-reserve-btn"
              className="relative inline-flex items-center justify-center px-5 py-2.5 text-xs font-inter uppercase tracking-[0.15em] font-semibold text-white bg-[#A55032] hover:bg-[#883d23] rounded-sm transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer group"
            >
              <Calendar className="w-3.5 h-3.5 mr-2 text-[#E8DFC8] group-hover:rotate-12 transition-transform" />
              <span>Reserve Table</span>
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            id="mobile-menu-toggle-btn"
            className={`lg:hidden p-2 rounded-md transition-colors ${
              isScrolled ? 'text-[#222222] hover:bg-[#E8DFC8]/50' : 'text-white hover:bg-white/10'
            }`}
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6 text-[#A55032]" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-[#222222]/95 backdrop-blur-lg flex flex-col justify-between p-8 text-white animate-fade-in lg:hidden">
          <div className="flex items-center justify-between border-b border-[#E8DFC8]/20 pb-6">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full border border-[#C89B3C] bg-[#C89B3C]/20 flex items-center justify-center">
                <span className="font-cormorant text-lg font-bold text-[#C89B3C]">K</span>
              </div>
              <div>
                <span className="font-cormorant text-xl tracking-wider text-[#F9F7F2] block">Kanchi Cafe - Kompally</span>
                <span className="text-xs text-[#E8DFC8] block">కంచి కేఫ్ - కొంపల్లి</span>
              </div>
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 text-[#E8DFC8] hover:text-white"
            >
              <X className="w-7 h-7" />
            </button>
          </div>

          <nav className="flex flex-col space-y-6 my-auto text-center">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-cormorant text-3xl tracking-wide text-[#F9F7F2] hover:text-[#C89B3C] transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="space-y-4 pt-6 border-t border-[#E8DFC8]/20 text-center">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenReservation();
              }}
              className="w-full py-3.5 bg-[#A55032] text-white font-inter text-xs uppercase tracking-[0.2em] font-semibold rounded-sm shadow-md"
            >
              Reserve A Table
            </button>
            <p className="text-xs text-[#E8DFC8]/80 font-inter">
              📍 Kompally, Hyderabad • Opens 7:00 AM Daily
            </p>
          </div>
        </div>
      )}
    </>
  );
};
