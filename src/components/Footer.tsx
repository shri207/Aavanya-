import React, { useState } from 'react';
import { Phone, MapPin, Instagram, Clock, Mail, ArrowRight, CheckCircle2 } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  const instagramPosts = [
    { id: 1, image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&q=80&w=300', tag: '@avanya.dining' },
    { id: 2, image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=300', tag: '#templearchitecture' },
    { id: 3, image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=300', tag: '#filtercoffee' },
    { id: 4, image: 'https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&q=80&w=300', tag: '#southindianthali' },
  ];

  return (
    <footer className="bg-[#222222] text-[#F9F7F2] border-t border-[#C89B3C]/30 pt-20 pb-12 relative overflow-hidden">
      {/* Background Soft Gold Overlay */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#C89B3C]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16 pb-16 border-b border-[#E8DFC8]/20">
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full border border-[#C89B3C] bg-[#C89B3C]/20 flex items-center justify-center">
                <span className="font-cormorant text-2xl font-bold text-[#C89B3C]">Ā</span>
              </div>
              <div>
                <span className="font-cormorant text-3xl font-semibold tracking-widest block text-[#F9F7F2]">ĀVANYĀ</span>
                <span className="text-[9px] uppercase tracking-[0.25em] font-inter text-[#A55032] block">
                  South Indian Fine Dining
                </span>
              </div>
            </div>

            <p className="text-xs font-manrope font-light text-[#E8DFC8]/80 leading-relaxed max-w-sm">
              A luxury sanctuary of South Indian vegetarian dining blending temple architecture, pure satvik ingredients, and editorial minimalism.
            </p>

            {/* Newsletter */}
            <div className="pt-2">
              <span className="text-[11px] font-inter uppercase tracking-[0.15em] text-[#C89B3C] font-semibold block mb-2">
                Seasonal Dining Invitations
              </span>
              <form onSubmit={handleSubscribe} className="flex items-center gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="px-4 py-2.5 bg-[#E8DFC8]/10 border border-[#E8DFC8]/30 focus:border-[#C89B3C] text-xs font-inter text-[#F9F7F2] placeholder-[#E8DFC8]/50 rounded-sm outline-none w-full"
                  required
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-[#A55032] hover:bg-[#883d23] text-white font-inter text-xs rounded-sm transition-colors shrink-0"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
              {subscribed && (
                <p className="text-[11px] font-inter text-[#70876A] mt-2 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Thank you for subscribing to Āvanyā Journal.
                </p>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-cormorant text-xl text-[#F9F7F2] font-semibold tracking-wider border-b border-[#C89B3C]/30 pb-2">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-xs font-inter text-[#E8DFC8]/80">
              <li><a href="#hero" className="hover:text-[#C89B3C] transition-colors">Home Sanctuary</a></li>
              <li><a href="#menu" className="hover:text-[#C89B3C] transition-colors">Signature Menu</a></li>
              <li><a href="#experience" className="hover:text-[#C89B3C] transition-colors">Temple Architecture</a></li>
              <li><a href="#specials" className="hover:text-[#C89B3C] transition-colors">Seasonal Specials</a></li>
              <li><a href="#philosophy" className="hover:text-[#C89B3C] transition-colors">Kitchen Philosophy</a></li>
              <li><a href="#gallery" className="hover:text-[#C89B3C] transition-colors">Photo Journal</a></li>
              <li><a href="#location" className="hover:text-[#C89B3C] transition-colors">Location & Hours</a></li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-cormorant text-xl text-[#F9F7F2] font-semibold tracking-wider border-b border-[#C89B3C]/30 pb-2">
              Opening Hours
            </h4>
            <div className="space-y-3 text-xs font-inter text-[#E8DFC8]/90">
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-[#C89B3C] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-[#F9F7F2] block">Monday – Sunday</span>
                  <span className="text-[#E8DFC8]/70">7:00 AM – 10:30 PM (All Days)</span>
                </div>
              </div>

              <div className="pt-2 border-t border-[#E8DFC8]/10 space-y-1 text-[11px] text-[#E8DFC8]/70">
                <p>• Breakfast: 7:00 AM – 11:30 AM</p>
                <p>• Royal Feast Lunch: 12:00 PM – 4:00 PM</p>
                <p>• Filter Coffee & High Tea: 4:00 PM – 7:00 PM</p>
                <p>• Heritage Dinner: 7:00 PM – 10:30 PM</p>
              </div>
            </div>
          </div>

          {/* Instagram Feed Grid */}
          <div className="lg:col-span-3 space-y-4">
            <div className="flex items-center justify-between border-b border-[#C89B3C]/30 pb-2">
              <h4 className="font-cormorant text-xl text-[#F9F7F2] font-semibold tracking-wider">
                Instagram Journal
              </h4>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="text-xs text-[#C89B3C] hover:underline flex items-center gap-1"
              >
                <Instagram className="w-3.5 h-3.5" />
                <span>@avanya.dining</span>
              </a>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {instagramPosts.map((post) => (
                <a
                  key={post.id}
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="relative group overflow-hidden rounded-sm aspect-square border border-[#E8DFC8]/20"
                >
                  <img
                    src={post.image}
                    alt="Instagram Post Preview"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-[#222222]/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-2 text-center text-[10px] text-[#E8DFC8] font-inter">
                    {post.tag}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Credits */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-inter text-[#E8DFC8]/60">
          <p>© 2026 ĀVANYĀ South Indian Fine Dining. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-[#C89B3C]">Pure Vegetarian</span>
            <span>•</span>
            <span className="hover:text-[#C89B3C]">Kompally, Hyderabad</span>
            <span>•</span>
            <span className="hover:text-[#C89B3C]">Privacy Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
