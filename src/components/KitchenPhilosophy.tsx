import React from 'react';
import { Leaf, Award, Utensils, Clock, CheckCircle } from 'lucide-react';

export const KitchenPhilosophy: React.FC = () => {
  const philosophyBadges = [
    {
      title: 'Fresh Ingredients',
      description: 'Single-estate spices & organic produce sourced daily at dawn.',
      icon: <Leaf className="w-6 h-6 text-[#70876A]" />,
    },
    {
      title: '100% Vegetarian',
      description: 'Satvik sanctuary with strictly zero meat, egg, or animal derivatives.',
      icon: <Award className="w-6 h-6 text-[#C89B3C]" />,
    },
    {
      title: 'Daily Preparation',
      description: 'Stone-ground naturally fermented batter made fresh every single morning.',
      icon: <Clock className="w-6 h-6 text-[#A55032]" />,
    },
    {
      title: 'Traditional Recipes',
      description: 'Ancient temple culinary manuscripts preserved across generations.',
      icon: <Utensils className="w-6 h-6 text-[#222222]" />,
    },
  ];

  return (
    <section id="philosophy" className="py-24 bg-[#F9F7F2] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Chef Preparation Photo Frame */}
          <div className="lg:col-span-6 relative">
            <div className="relative z-10 rounded-md overflow-hidden shadow-2xl border-2 border-[#E8DFC8]">
              <img
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=1000"
                alt="Chef preparing fresh South Indian delicacies at Kanchi Cafe open kitchen"
                className="w-full h-[520px] object-cover object-center"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#222222]/80 via-transparent to-transparent opacity-50" />

              {/* Floating Quote Card */}
              <div className="absolute bottom-6 left-6 right-6 p-6 bg-[#F9F7F2]/95 backdrop-blur-md border border-[#C89B3C] rounded-sm shadow-xl">
                <p className="font-cormorant italic text-lg text-[#222222] leading-snug">
                  "Food cooked with devotion and purity nourishes both body and soul."
                </p>
                <span className="text-[10px] font-inter uppercase tracking-[0.2em] text-[#A55032] font-semibold block mt-2">
                  — Master Chef Parthasarathy, Culinary Director
                </span>
              </div>
            </div>

            {/* Back Accent Box */}
            <div className="absolute -top-6 -left-6 w-full h-full border-2 border-[#C89B3C]/40 rounded-md pointer-events-none hidden sm:block z-0" />
          </div>

          {/* Right Column: Philosophy Copy & Illustrated Icons */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <span className="text-xs font-inter uppercase tracking-[0.25em] text-[#A55032] font-semibold block mb-3">
                Uncompromising Purity & Heritage
              </span>
              <h2 className="font-cormorant text-4xl sm:text-5xl md:text-6xl font-normal text-[#222222] tracking-tight leading-tight">
                Our Kitchen Philosophy
              </h2>
            </div>

            <blockquote className="p-6 bg-[#E8DFC8]/30 border-l-4 border-[#A55032] font-cormorant text-2xl text-[#222222] leading-relaxed italic">
              "Our kitchen follows transparency, hygiene, and authentic recipes that preserve the rich flavors of South India."
            </blockquote>

            <p className="text-sm font-manrope font-light text-[#222222]/80 leading-relaxed">
              In our open cooking theater, guests witness every step of preparation. From the stone-milling of organic rice and urad dal to the crackle of fresh mustard seeds in pure cold-pressed sesame oil — we honor time-tested cooking methods without shortcuts.
            </p>

            {/* 4 Illustrated Badges Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              {philosophyBadges.map((badge, idx) => (
                <div key={idx} className="p-5 bg-white border border-[#E8DFC8] rounded-md shadow-sm hover:border-[#C89B3C] transition-colors">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-[#F9F7F2] rounded-sm border border-[#E8DFC8]">
                      {badge.icon}
                    </div>
                    <h3 className="font-cormorant text-xl font-semibold text-[#222222]">
                      {badge.title}
                    </h3>
                  </div>
                  <p className="text-xs font-manrope font-light text-[#222222]/70 leading-relaxed">
                    {badge.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Quality Checklist */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-inter text-[#A55032] pt-2">
              <span className="flex items-center gap-1.5 font-semibold">
                <CheckCircle className="w-4 h-4 text-[#70876A]" /> No Artificial Food Colors
              </span>
              <span className="flex items-center gap-1.5 font-semibold">
                <CheckCircle className="w-4 h-4 text-[#70876A]" /> Zero Preservatives
              </span>
              <span className="flex items-center gap-1.5 font-semibold">
                <CheckCircle className="w-4 h-4 text-[#70876A]" /> RO Purified Alkaline Water
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
