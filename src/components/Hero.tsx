import React from 'react';
import { ArrowDown, ChevronRight, Award, Sparkles, MapPin } from 'lucide-react';

interface HeroProps {
  onOpenReservation: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenReservation }) => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-[#222222]">
      {/* Background Image with Temple Architectural Feeling */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=2000"
          alt="Āvanyā Temple Courtyard Fine Dining Architecture"
          className="w-full h-full object-cover object-center scale-105 animate-pulse-slow transition-transform duration-1000"
          referrerPolicy="no-referrer"
        />
        {/* Soft Cream & Terracotta Subtle Dual Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#222222]/90 via-[#222222]/70 to-[#222222]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#F9F7F2] via-transparent to-[#222222]/60" />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12 text-center text-[#F9F7F2] mt-12">
        {/* Eyebrow Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E8DFC8]/20 backdrop-blur-md border border-[#C89B3C]/40 text-[#E8DFC8] text-xs font-inter tracking-[0.2em] uppercase mb-8 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-[#C89B3C]" />
          <span>Heritage Architecture • Pure Vegetarian Dining</span>
        </div>

        {/* Main Headline in Cormorant Garamond */}
        <h1 className="font-cormorant text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-light tracking-tight leading-[1.08] text-[#F9F7F2] max-w-5xl mx-auto drop-shadow-sm">
          Authentic South Indian Flavours. <br className="hidden sm:inline" />
          <span className="italic font-normal text-[#E8DFC8] text-gold-gradient">Crafted with Tradition.</span>
        </h1>

        {/* Subtext */}
        <p className="mt-6 md:mt-8 text-base md:text-xl font-manrope font-light text-[#E8DFC8]/90 max-w-2xl mx-auto leading-relaxed">
          Freshly prepared vegetarian delicacies served every day with uncompromising quality, hygiene, and the tranquil warmth of a temple courtyard.
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
          <a
            href="#menu"
            id="hero-view-menu-btn"
            className="w-full sm:w-auto px-8 py-4 bg-[#A55032] hover:bg-[#883d23] text-white font-inter text-xs uppercase tracking-[0.2em] font-semibold rounded-sm shadow-lg transition-all duration-300 flex items-center justify-center gap-2 group"
          >
            <span>View Menu</span>
            <ChevronRight className="w-4 h-4 text-[#E8DFC8] group-hover:translate-x-1 transition-transform" />
          </a>

          <a
            href="#location"
            id="hero-visit-us-btn"
            className="w-full sm:w-auto px-8 py-4 bg-[#F9F7F2]/10 hover:bg-[#F9F7F2]/20 backdrop-blur-md text-[#F9F7F2] border border-[#E8DFC8]/40 hover:border-[#C89B3C] font-inter text-xs uppercase tracking-[0.2em] font-semibold rounded-sm transition-all duration-300 flex items-center justify-center gap-2"
          >
            <MapPin className="w-4 h-4 text-[#C89B3C]" />
            <span>Visit Us</span>
          </a>

          <button
            onClick={onOpenReservation}
            id="hero-reserve-table-btn"
            className="w-full sm:w-auto px-8 py-4 bg-[#C89B3C] hover:bg-[#b0852e] text-[#222222] font-inter text-xs uppercase tracking-[0.2em] font-bold rounded-sm shadow-lg transition-all duration-300 cursor-pointer"
          >
            Reserve Table
          </button>
        </div>

        {/* Highlights Bar */}
        <div className="mt-16 pt-8 border-t border-[#E8DFC8]/20 grid grid-cols-2 md:grid-cols-4 gap-6 text-left max-w-4xl mx-auto">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded bg-[#C89B3C]/20 border border-[#C89B3C]/40 text-[#C89B3C]">
              <Award className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-wider font-inter font-semibold text-[#F9F7F2]">100% Vegetarian</h4>
              <p className="text-[11px] text-[#E8DFC8]/70 mt-0.5 font-inter">Pure satvik preparation</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2 rounded bg-[#C89B3C]/20 border border-[#C89B3C]/40 text-[#C89B3C]">
              <span className="font-cormorant font-bold text-sm leading-none">A2</span>
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-wider font-inter font-semibold text-[#F9F7F2]">Pure A2 Desi Ghee</h4>
              <p className="text-[11px] text-[#E8DFC8]/70 mt-0.5 font-inter">Hand-churned richness</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2 rounded bg-[#C89B3C]/20 border border-[#C89B3C]/40 text-[#C89B3C]">
              <span className="font-cormorant font-bold text-sm leading-none">14h</span>
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-wider font-inter font-semibold text-[#F9F7F2]">Natural Ferment</h4>
              <p className="text-[11px] text-[#E8DFC8]/70 mt-0.5 font-inter">Traditional stone grinding</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2 rounded bg-[#C89B3C]/20 border border-[#C89B3C]/40 text-[#C89B3C]">
              <span className="font-cormorant font-bold text-sm leading-none">⭐</span>
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-wider font-inter font-semibold text-[#F9F7F2]">4.4 Google Rating</h4>
              <p className="text-[11px] text-[#E8DFC8]/70 mt-0.5 font-inter">1,800+ Verified Reviews</p>
            </div>
          </div>
        </div>
      </div>

      {/* Down Scroll Indicator */}
      <a
        href="#menu"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-[#E8DFC8]/70 hover:text-[#C89B3C] transition-colors group"
        aria-label="Scroll down to Signature Dishes"
      >
        <span className="text-[10px] uppercase tracking-[0.2em] font-inter">Explore Menu</span>
        <ArrowDown className="w-4 h-4 animate-bounce text-[#C89B3C]" />
      </a>
    </section>
  );
};
