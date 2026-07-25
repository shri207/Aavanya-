import React from 'react';
import { Dish } from '../types';
import { X, Flame, Leaf, CheckCircle2, Calendar } from 'lucide-react';

interface DishDetailModalProps {
  dish: Dish | null;
  onClose: () => void;
  onOpenReservation: () => void;
}

export const DishDetailModal: React.FC<DishDetailModalProps> = ({ dish, onClose, onOpenReservation }) => {
  if (!dish) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#222222]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-2xl bg-[#F9F7F2] rounded-md border border-[#E8DFC8] shadow-2xl overflow-hidden my-8">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2.5 bg-[#222222]/80 backdrop-blur-md text-[#E8DFC8] hover:text-white rounded-full transition-colors"
          aria-label="Close dish detail modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Dish Image */}
        <div className="relative h-72 sm:h-80 overflow-hidden">
          <img
            src={dish.image}
            alt={dish.name}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#222222] via-[#222222]/30 to-transparent" />

          {/* Price Tag Overlay */}
          <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
            <div>
              {dish.nativeName && (
                <span className="text-white/80 font-cormorant text-2xl block tracking-wider font-light">
                  {dish.nativeName}
                </span>
              )}
              <h2 className="font-cormorant text-3xl sm:text-4xl font-bold text-white leading-none mt-1">
                {dish.name}
              </h2>
            </div>
            <span className="px-4 py-2 bg-[#A55032] text-white font-cormorant font-bold text-2xl rounded-sm shadow-md">
              ₹{dish.price}
            </span>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Quick Metas */}
          <div className="flex flex-wrap items-center gap-4 text-xs font-inter border-b border-[#E8DFC8] pb-4">
            {dish.tag && (
              <span className="px-3 py-1 bg-[#222222] text-[#E8DFC8] font-semibold uppercase tracking-wider rounded-sm">
                {dish.tag}
              </span>
            )}

            {dish.isJainAvailable && (
              <span className="flex items-center gap-1.5 text-[#70876A] font-semibold">
                <Leaf className="w-4 h-4" /> Jain Option Available
              </span>
            )}

            {dish.spiceLevel && (
              <span className="flex items-center gap-1.5 text-[#A55032] font-semibold">
                <Flame className="w-4 h-4" /> Spice Level {dish.spiceLevel}/3
              </span>
            )}

            {dish.calories && (
              <span className="text-[#222222]/60">
                Calories: {dish.calories}
              </span>
            )}
          </div>

          {/* Description & Heritage Story */}
          <div>
            <h4 className="text-xs font-inter uppercase tracking-[0.15em] text-[#A55032] font-semibold mb-2">
              Culinary Heritage & Process
            </h4>
            <p className="text-sm font-manrope font-light text-[#222222]/90 leading-relaxed">
              {dish.story || dish.description}
            </p>
          </div>

          {/* Ingredients List */}
          {dish.ingredients && dish.ingredients.length > 0 && (
            <div>
              <h4 className="text-xs font-inter uppercase tracking-[0.15em] text-[#A55032] font-semibold mb-3">
                Key Pure Ingredients
              </h4>
              <div className="flex flex-wrap gap-2">
                {dish.ingredients.map((ing, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-white border border-[#E8DFC8] text-xs font-inter text-[#222222] rounded-full flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#70876A]" />
                    {ing}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="pt-4 border-t border-[#E8DFC8] flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs font-inter text-[#222222]/70">
              Freshly prepared to order in our open kitchen.
            </span>
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                onClick={onClose}
                className="w-1/2 sm:w-auto px-5 py-2.5 border border-[#E8DFC8] text-[#222222] font-inter text-xs uppercase tracking-wider font-semibold rounded-sm hover:bg-[#E8DFC8]/30 transition-colors cursor-pointer"
              >
                Close
              </button>
              <button
                onClick={() => {
                  onClose();
                  onOpenReservation();
                }}
                className="w-1/2 sm:w-auto px-6 py-2.5 bg-[#A55032] hover:bg-[#883d23] text-white font-inter text-xs uppercase tracking-wider font-semibold rounded-sm shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-[#E8DFC8]" />
                <span>Reserve Table to Taste</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
