import React, { useState } from 'react';
import { REVIEWS } from '../data/restaurantData';
import { Star, ChevronLeft, ChevronRight, Quote, CheckCircle2, Award } from 'lucide-react';

export const CustomerReviews: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextReview = () => {
    setCurrentIndex((prev) => (prev + 1) % REVIEWS.length);
  };

  const prevReview = () => {
    setCurrentIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  };

  return (
    <section id="reviews" className="py-24 bg-[#222222] text-[#F9F7F2] relative overflow-hidden">
      {/* Background Soft Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#C89B3C]/10 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        {/* Header & Google Rating Highlight Badge */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16 border-b border-[#E8DFC8]/20 pb-12">
          <div className="text-center md:text-left">
            <span className="text-xs font-inter uppercase tracking-[0.25em] text-[#C89B3C] font-semibold block mb-2">
              Patron Testimonials
            </span>
            <h2 className="font-cormorant text-4xl sm:text-5xl font-light tracking-tight text-[#F9F7F2]">
              Loved by Heritage Food Lovers
            </h2>
          </div>

          {/* Google Rating Banner Badge */}
          <div className="p-6 bg-[#E8DFC8]/10 border border-[#C89B3C]/40 rounded-md backdrop-blur-md flex items-center gap-6 shadow-xl">
            <div className="flex flex-col items-center justify-center border-r border-[#C89B3C]/30 pr-6">
              <span className="font-cormorant font-bold text-4xl text-[#F9F7F2]">4.4</span>
              <div className="flex items-center text-[#C89B3C] mt-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#C89B3C]" />
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="font-inter text-xs font-semibold uppercase tracking-wider text-[#E8DFC8]">Google Reviews</span>
                <Award className="w-4 h-4 text-[#C89B3C]" />
              </div>
              <p className="text-xs font-manrope text-[#E8DFC8]/80 mt-1">
                Over 1,800+ Verified Dining Ratings in Kompally, Hyderabad
              </p>
            </div>
          </div>
        </div>

        {/* Floating Testimonial Cards Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <div className="p-8 sm:p-12 bg-[#F9F7F2]/10 backdrop-blur-md border border-[#E8DFC8]/30 rounded-md shadow-2xl relative">
            <Quote className="w-12 h-12 text-[#C89B3C]/30 absolute top-6 right-6" />

            <div className="flex items-center gap-1 text-[#C89B3C] mb-6">
              {[...Array(REVIEWS[currentIndex].rating)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-[#C89B3C]" />
              ))}
            </div>

            <p className="font-cormorant text-2xl sm:text-3xl font-light italic text-[#F9F7F2] leading-relaxed mb-8">
              "{REVIEWS[currentIndex].comment}"
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-[#E8DFC8]/20">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-cormorant font-semibold text-xl text-[#F9F7F2]">
                    {REVIEWS[currentIndex].author}
                  </h3>
                  {REVIEWS[currentIndex].verifiedGuest && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-inter uppercase tracking-wider text-[#70876A] font-semibold bg-[#70876A]/20 px-2 py-0.5 rounded-sm">
                      <CheckCircle2 className="w-3 h-3" /> Verified Guest
                    </span>
                  )}
                </div>
                <p className="text-xs font-inter text-[#E8DFC8]/70 mt-1">
                  {REVIEWS[currentIndex].location} • {REVIEWS[currentIndex].date}
                </p>
              </div>

              <div className="px-3 py-1.5 bg-[#C89B3C]/20 border border-[#C89B3C]/40 text-[#E8DFC8] text-xs font-inter rounded-sm">
                Recommended: <span className="font-semibold text-[#F9F7F2]">{REVIEWS[currentIndex].dishRecommended}</span>
              </div>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-8">
            <div className="flex items-center gap-2">
              {REVIEWS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    currentIndex === idx ? 'w-8 bg-[#C89B3C]' : 'w-2 bg-[#E8DFC8]/30'
                  }`}
                  aria-label={`Go to review ${idx + 1}`}
                />
              ))}
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={prevReview}
                className="p-3 bg-[#E8DFC8]/10 hover:bg-[#C89B3C] text-[#F9F7F2] hover:text-[#222222] border border-[#E8DFC8]/30 rounded-full transition-colors cursor-pointer"
                aria-label="Previous Review"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextReview}
                className="p-3 bg-[#E8DFC8]/10 hover:bg-[#C89B3C] text-[#F9F7F2] hover:text-[#222222] border border-[#E8DFC8]/30 rounded-full transition-colors cursor-pointer"
                aria-label="Next Review"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
