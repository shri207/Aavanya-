import React, { useState } from 'react';
import { Coffee, Flame, Sparkles, Volume2, VolumeX } from 'lucide-react';

export const FilterCoffeeExperience: React.FC = () => {
  const [foamLevel, setFoamLevel] = useState(3);
  const [isPlayingAromaSound, setIsPlayingAromaSound] = useState(false);

  return (
    <section className="py-20 bg-gradient-to-b from-[#222222] via-[#2D231F] to-[#222222] text-[#F9F7F2] relative overflow-hidden border-y border-[#C89B3C]/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C89B3C]/20 border border-[#C89B3C]/40 text-[#C89B3C] text-xs font-inter tracking-[0.2em] uppercase">
              <Coffee className="w-3.5 h-3.5" />
              <span>Sacred South Indian Pour</span>
            </div>

            <h2 className="font-cormorant text-4xl sm:text-5xl font-light text-[#F9F7F2] tracking-tight leading-tight">
              Kumbakonam Brass <br />
              <span className="italic text-[#E8DFC8]">Filter Coffee Ritual</span>
            </h2>

            <p className="text-sm font-manrope font-light text-[#E8DFC8]/90 leading-relaxed">
              Brewed twice daily using hand-selected dark-roasted beans from shade-grown estates in Chikmagalur. Decocted through brass drip filters and poured with high-froth aeration into traditional brass Davarah & Tumblers.
            </p>

            {/* Interactive Aeration Level Control */}
            <div className="p-6 bg-[#222222]/80 border border-[#C89B3C]/30 rounded-md backdrop-blur-md space-y-4">
              <div className="flex items-center justify-between text-xs font-inter text-[#E8DFC8]">
                <span className="uppercase tracking-wider font-semibold">Aeration Froth Customizer</span>
                <span className="text-[#C89B3C] font-bold">
                  {foamLevel === 1 ? 'Mild Froth' : foamLevel === 2 ? 'Traditional Lift' : 'High Temple Crown (Classic)'}
                </span>
              </div>

              <input
                type="range"
                min="1"
                max="3"
                value={foamLevel}
                onChange={(e) => setFoamLevel(parseInt(e.target.value))}
                className="w-full accent-[#C89B3C] bg-[#E8DFC8]/20 h-1.5 rounded-lg cursor-pointer"
              />

              <div className="flex items-center justify-between text-[11px] font-inter text-[#E8DFC8]/60">
                <span>10 cm Pour</span>
                <span>30 cm High Pour</span>
                <span>50 cm Royal Pour</span>
              </div>
            </div>

            {/* Notes Badges */}
            <div className="grid grid-cols-3 gap-4 text-center pt-2">
              <div className="p-3 bg-[#E8DFC8]/10 rounded border border-[#E8DFC8]/20">
                <span className="font-cormorant text-xl font-bold text-[#C89B3C] block">80 : 20</span>
                <span className="text-[10px] font-inter uppercase text-[#E8DFC8]/70 block mt-0.5">Coffee : Chicory</span>
              </div>
              <div className="p-3 bg-[#E8DFC8]/10 rounded border border-[#E8DFC8]/20">
                <span className="font-cormorant text-xl font-bold text-[#C89B3C] block">100%</span>
                <span className="text-[10px] font-inter uppercase text-[#E8DFC8]/70 block mt-0.5">Full Cream Milk</span>
              </div>
              <div className="p-3 bg-[#E8DFC8]/10 rounded border border-[#E8DFC8]/20">
                <span className="font-cormorant text-xl font-bold text-[#C89B3C] block">Brass</span>
                <span className="text-[10px] font-inter uppercase text-[#E8DFC8]/70 block mt-0.5">Davarah Vessel</span>
              </div>
            </div>
          </div>

          {/* Right Image Showcase */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-md overflow-hidden border-2 border-[#C89B3C]/50 shadow-2xl group">
              <img
                src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=1000"
                alt="South Indian Brass Filter Coffee Aeration Pour"
                className="w-full h-[450px] object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#222222] via-transparent to-transparent opacity-60" />

              {/* Dynamic Froth Crown Effect Badge */}
              <div className="absolute top-6 right-6 p-4 bg-[#222222]/90 border border-[#C89B3C] rounded-sm backdrop-blur-md shadow-xl">
                <div className="flex items-center gap-2">
                  <Flame className="w-4 h-4 text-[#A55032] animate-bounce" />
                  <span className="text-xs font-inter uppercase tracking-wider text-[#F9F7F2] font-semibold">
                    Served Piping Hot (85°C)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
