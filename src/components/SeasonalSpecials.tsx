import React from 'react';
import { SEASONAL_SPECIALS } from '../data/restaurantData';
import { SeasonalSpecial } from '../types';
import { Calendar, Sparkles, CheckCircle2, ChevronRight, Clock } from 'lucide-react';

interface SeasonalSpecialsProps {
  onOpenReservation: () => void;
}

export const SeasonalSpecials: React.FC<SeasonalSpecialsProps> = ({ onOpenReservation }) => {
  return (
    <section id="specials" className="py-24 bg-[#E8DFC8]/30 border-y border-[#E8DFC8] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Magazine Style Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-inter uppercase tracking-[0.25em] text-[#A55032] font-semibold mb-3">
              <Sparkles className="w-4 h-4 text-[#C89B3C]" />
              <span>Limited Edition Offerings</span>
            </div>
            <h2 className="font-cormorant text-4xl sm:text-5xl md:text-6xl font-normal text-[#222222] tracking-tight">
              Seasonal Delicacies
            </h2>
          </div>
          <div className="flex items-center gap-3 text-xs font-inter text-[#222222]/80">
            <Clock className="w-4 h-4 text-[#A55032]" />
            <span>Rotated bi-weekly according to solar calendar & harvest cycles</span>
          </div>
        </div>

        {/* Magazine Horizontal Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SEASONAL_SPECIALS.map((item: SeasonalSpecial) => (
            <div
              key={item.id}
              className="bg-[#FFFFFF] border border-[#E8DFC8] rounded-md overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 group flex flex-col justify-between"
            >
              <div>
                {/* Image & Badges */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#222222]/70 via-transparent to-transparent opacity-60" />

                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-[#A55032] text-white text-[10px] font-inter uppercase tracking-widest font-semibold rounded-sm shadow-md animate-pulse">
                      {item.edition}
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                    <span className="px-3 py-1 bg-[#222222]/80 backdrop-blur-md text-[#E8DFC8] text-xs font-inter rounded-sm border border-[#C89B3C]/40 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#C89B3C]" />
                      {item.availableUntil}
                    </span>
                    <span className="font-cormorant font-bold text-2xl text-[#F9F7F2] drop-shadow-md">
                      ₹{item.price}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 sm:p-8">
                  <span className="text-[11px] font-inter uppercase tracking-[0.15em] text-[#C89B3C] font-semibold block mb-1">
                    {item.subtitle}
                  </span>
                  <h3 className="font-cormorant text-2xl font-semibold text-[#222222] group-hover:text-[#A55032] transition-colors mb-3">
                    {item.title}
                  </h3>
                  <p className="text-xs font-manrope font-light text-[#222222]/80 leading-relaxed mb-6">
                    {item.description}
                  </p>

                  {/* Highlights Bullet List */}
                  <div className="space-y-2 pt-4 border-t border-[#E8DFC8]/60 mb-6">
                    {item.highlights.map((hl, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs font-inter text-[#222222]/80">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#70876A] shrink-0" />
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-6 pt-0">
                <button
                  onClick={onOpenReservation}
                  className="w-full py-3 bg-[#E8DFC8]/40 hover:bg-[#A55032] text-[#222222] hover:text-white font-inter text-xs uppercase tracking-[0.15em] font-semibold rounded-sm transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer group-hover:bg-[#A55032] group-hover:text-white"
                >
                  <span>Taste Seasonal Offerings</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
