import React, { useState } from 'react';
import { Dish } from '../types';
import { SIGNATURE_DISHES } from '../data/restaurantData';
import { Sparkles, Info, Flame, Leaf, ArrowUpRight } from 'lucide-react';

interface SignatureDishesProps {
  onSelectDish: (dish: Dish) => void;
  onOpenReservation: () => void;
}

export const SignatureDishes: React.FC<SignatureDishesProps> = ({ onSelectDish, onOpenReservation }) => {
  const [activeCategory, setActiveCategory] = useState<Dish['category']>('all');

  const filteredDishes = activeCategory === 'all'
    ? SIGNATURE_DISHES
    : SIGNATURE_DISHES.filter(dish => dish.category === activeCategory);

  const categories: { id: Dish['category']; label: string }[] = [
    { id: 'all', label: 'All Signatures' },
    { id: 'dosa', label: 'Crepes & Dosas' },
    { id: 'specialty', label: 'Heritage Classics' },
    { id: 'meals', label: 'Royal Thalis' },
    { id: 'sweets', label: 'Sacred Sweets' },
    { id: 'beverages', label: 'Filter Coffee' },
  ];

  return (
    <section id="menu" className="py-24 bg-[#F9F7F2] relative overflow-hidden">
      {/* Decorative Subtle Background Texture */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#E8DFC8]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#A55032]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E8DFC8]/50 border border-[#C89B3C]/30 text-[#A55032] text-xs font-inter tracking-[0.2em] uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#C89B3C]" />
            <span>Culinary Masterpieces</span>
          </div>
          <h2 className="font-cormorant text-4xl sm:text-5xl md:text-6xl font-normal text-[#222222] tracking-tight leading-tight">
            Our Signature Creations
          </h2>
          <div className="w-24 h-[1px] bg-[#C89B3C] mx-auto my-6" />
          <p className="text-base text-[#222222]/80 font-manrope font-light max-w-xl mx-auto leading-relaxed">
            Every dish is an homage to regional South Indian culinary sanctuaries, slow-cooked with single-estate spices, organic cold-pressed oils, and A2 Desi ghee.
          </p>
        </div>

        {/* Category Navigation Pills */}
        <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap mb-16">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              id={`filter-${cat.id}`}
              className={`px-5 py-2.5 text-xs font-inter uppercase tracking-[0.15em] rounded-full transition-all duration-300 cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-[#A55032] text-white shadow-md font-semibold'
                  : 'bg-[#E8DFC8]/40 hover:bg-[#E8DFC8] text-[#222222]/80 hover:text-[#222222]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Asymmetrical Grid Layout for Dishes */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDishes.map((dish, index) => {
            // Asymmetrical layout emphasis on specific cards
            const isFeatured = index === 0 || dish.id === 'south-indian-meals';

            return (
              <div
                key={dish.id}
                onClick={() => onSelectDish(dish)}
                className={`group relative bg-[#FFFFFF] rounded-md overflow-hidden border border-[#E8DFC8] shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer flex flex-col justify-between ${
                  isFeatured ? 'md:col-span-2 lg:col-span-2 bg-gradient-to-br from-[#FFFFFF] via-[#F9F7F2] to-[#E8DFC8]/20' : ''
                }`}
              >
                {/* Image Container with Zoom effect */}
                <div className={`relative overflow-hidden ${isFeatured ? 'h-72 sm:h-96' : 'h-64'}`}>
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#222222]/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                  {/* Badge & Price */}
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    {dish.tag && (
                      <span className="px-3 py-1 bg-[#222222]/80 backdrop-blur-md text-[#E8DFC8] border border-[#C89B3C]/40 text-[10px] font-inter uppercase tracking-widest font-semibold rounded-sm">
                        {dish.tag}
                      </span>
                    )}
                  </div>

                  <div className="absolute top-4 right-4">
                    <span className="px-3.5 py-1.5 bg-[#A55032] text-white font-cormorant font-bold text-lg rounded-sm shadow-md">
                      ₹{dish.price}
                    </span>
                  </div>

                  {/* Native Name overlay on image */}
                  {dish.nativeName && (
                    <div className="absolute bottom-4 left-4 text-white/90 font-cormorant text-xl tracking-wider font-light drop-shadow-md">
                      {dish.nativeName}
                    </div>
                  )}
                </div>

                {/* Content Details */}
                <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-cormorant text-2xl md:text-3xl font-semibold text-[#222222] group-hover:text-[#A55032] transition-colors">
                        {dish.name}
                      </h3>
                      <ArrowUpRight className="w-5 h-5 text-[#C89B3C] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </div>

                    <p className="text-sm font-manrope font-light text-[#222222]/80 leading-relaxed mb-6">
                      {dish.description}
                    </p>
                  </div>

                  {/* Bottom Metas */}
                  <div className="pt-4 border-t border-[#E8DFC8]/60 flex items-center justify-between text-xs font-inter text-[#222222]/70">
                    <div className="flex items-center gap-3">
                      {dish.isJainAvailable && (
                        <span className="flex items-center gap-1 text-[#70876A] font-medium" title="Jain Available">
                          <Leaf className="w-3.5 h-3.5" />
                          <span>Jain Available</span>
                        </span>
                      )}
                      {dish.spiceLevel && (
                        <span className="flex items-center gap-1 text-[#A55032]" title={`Spice Level: ${dish.spiceLevel}/3`}>
                          <Flame className="w-3.5 h-3.5" />
                          <span>Level {dish.spiceLevel}</span>
                        </span>
                      )}
                    </div>

                    <span className="text-[#C89B3C] font-semibold uppercase tracking-wider flex items-center gap-1 group-hover:underline">
                      <Info className="w-3.5 h-3.5" />
                      <span>Story & Recipe</span>
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Menu Reserve Callout */}
        <div className="mt-16 text-center bg-[#E8DFC8]/30 border border-[#E8DFC8] p-8 rounded-md max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-left">
            <h4 className="font-cormorant text-2xl text-[#222222] font-semibold">Special Dietary or Group Feasts?</h4>
            <p className="text-xs font-manrope text-[#222222]/80 mt-1">
              We offer customized Jain, satvik, and zero-onion-garlic meal options for family gatherings.
            </p>
          </div>
          <button
            onClick={onOpenReservation}
            className="whitespace-nowrap px-6 py-3 bg-[#222222] text-[#F9F7F2] hover:bg-[#A55032] text-xs font-inter uppercase tracking-[0.15em] font-semibold rounded-sm transition-colors cursor-pointer"
          >
            Pre-book Table
          </button>
        </div>
      </div>
    </section>
  );
};
