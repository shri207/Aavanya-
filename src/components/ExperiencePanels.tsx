import React, { useState } from 'react';
import { EXPERIENCE_PANELS } from '../data/restaurantData';
import { Landmark, Sparkles, Users, Sun, CheckCircle, ShieldCheck, Zap } from 'lucide-react';

export const ExperiencePanels: React.FC = () => {
  const [activePanel, setActivePanel] = useState<string>(EXPERIENCE_PANELS[0].id);

  const iconMap: Record<string, React.ReactNode> = {
    Landmark: <Landmark className="w-5 h-5" />,
    Sparkles: <Sparkles className="w-5 h-5" />,
    Users: <Users className="w-5 h-5" />,
    Sun: <Sun className="w-5 h-5" />,
  };

  return (
    <section id="experience" className="py-24 bg-[#222222] text-[#F9F7F2] relative overflow-hidden">
      {/* Decorative Warm Ambient Glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-[#C89B3C]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-[#A55032]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 border-b border-[#E8DFC8]/20 pb-8">
          <div>
            <span className="text-xs font-inter uppercase tracking-[0.25em] text-[#C89B3C] font-semibold block mb-3">
              Sanctuary Architecture & Hospitality
            </span>
            <h2 className="font-cormorant text-4xl sm:text-5xl md:text-6xl font-light tracking-tight text-[#F9F7F2]">
              The Kanchi Cafe Experience
            </h2>
          </div>
          <p className="text-sm font-manrope font-light text-[#E8DFC8]/80 max-w-md leading-relaxed">
            More than dining — entering our doors feels like stepping into a tranquil temple courtyard where tradition, sacred hygiene, and modern architectural comfort meet.
          </p>
        </div>

        {/* Architectural Image Panels Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Interactive Selector List */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
            {EXPERIENCE_PANELS.map((panel) => {
              const isActive = activePanel === panel.id;
              return (
                <div
                  key={panel.id}
                  onClick={() => setActivePanel(panel.id)}
                  className={`p-6 rounded-md border transition-all duration-500 cursor-pointer flex flex-col justify-between ${
                    isActive
                      ? 'bg-[#E8DFC8]/15 border-[#C89B3C] shadow-lg translate-x-2'
                      : 'bg-[#222222]/60 hover:bg-[#E8DFC8]/5 border-[#E8DFC8]/20'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`p-2.5 rounded-sm transition-colors ${
                        isActive ? 'bg-[#C89B3C] text-[#222222]' : 'bg-[#E8DFC8]/10 text-[#C89B3C]'
                      }`}>
                        {iconMap[panel.iconName] || <Sparkles className="w-5 h-5" />}
                      </div>
                      <div>
                        <span className="text-[10px] uppercase font-inter tracking-[0.2em] text-[#C89B3C] block">
                          {panel.subtitle}
                        </span>
                        <h3 className="font-cormorant text-2xl font-semibold text-[#F9F7F2] mt-0.5">
                          {panel.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  {isActive && (
                    <p className="mt-4 text-xs font-manrope text-[#E8DFC8]/90 leading-relaxed animate-fade-in pl-11">
                      {panel.description}
                    </p>
                  )}
                </div>
              );
            })}

            {/* Micro Pillars Highlight Box */}
            <div className="p-6 bg-gradient-to-r from-[#A55032]/20 to-[#C89B3C]/10 border border-[#C89B3C]/30 rounded-md mt-6">
              <h4 className="font-cormorant text-xl text-[#F9F7F2] font-semibold flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#C89B3C]" />
                Full Hygiene & Efficiency Commitment
              </h4>
              <div className="mt-3 grid grid-cols-2 gap-3 text-xs font-inter text-[#E8DFC8]">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-[#70876A]" />
                  <span>Medical Grade RO Water</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-[#70876A]" />
                  <span>Live Stainless Kitchen</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="w-3.5 h-3.5 text-[#C89B3C]" />
                  <span>Self-Service & Dine-In</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-[#70876A]" />
                  <span>Spacious Valet Parking</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Large Dynamic Showcase Image Panel */}
          <div className="lg:col-span-7 relative min-h-[480px] lg:min-h-[600px] rounded-md overflow-hidden border border-[#E8DFC8]/30 shadow-2xl">
            {EXPERIENCE_PANELS.map((panel) => {
              const isActive = activePanel === panel.id;
              return (
                <div
                  key={panel.id}
                  className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                    isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                  }`}
                >
                  <img
                    src={panel.image}
                    alt={panel.title}
                    className="w-full h-full object-cover object-center scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#222222] via-[#222222]/30 to-transparent" />

                  {/* Panel Overlay Caption */}
                  <div className="absolute bottom-8 left-8 right-8 p-6 bg-[#222222]/80 backdrop-blur-md border border-[#C89B3C]/40 rounded-sm">
                    <span className="text-[10px] font-inter uppercase tracking-[0.2em] text-[#C89B3C] font-semibold block mb-1">
                      {panel.tag}
                    </span>
                    <h3 className="font-cormorant text-3xl font-semibold text-[#F9F7F2]">
                      {panel.title}
                    </h3>
                    <p className="text-xs font-manrope font-light text-[#E8DFC8]/90 mt-2 leading-relaxed">
                      {panel.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
