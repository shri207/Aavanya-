import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/restaurantData';
import { GalleryItem } from '../types';
import { Sparkles, Maximize2, X } from 'lucide-react';

export const PhotoGallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<GalleryItem['category']>('all');
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const categories: { id: GalleryItem['category']; label: string }[] = [
    { id: 'all', label: 'All Photos' },
    { id: 'restaurant', label: 'Architecture & Interior' },
    { id: 'dosa', label: 'Dosas & Podi' },
    { id: 'meals', label: 'Royal Meals' },
    { id: 'pongal', label: 'Pongal & Sweets' },
    { id: 'idli', label: 'Thatte Idlis' },
    { id: 'family', label: 'Family Dining' },
    { id: 'kitchen', label: 'Open Kitchen' },
  ];

  const filteredItems = activeCategory === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="gallery" className="py-24 bg-[#F9F7F2] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E8DFC8]/50 border border-[#C89B3C]/30 text-[#A55032] text-xs font-inter tracking-[0.2em] uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#C89B3C]" />
            <span>Visual Journal</span>
          </div>
          <h2 className="font-cormorant text-4xl sm:text-5xl md:text-6xl font-normal text-[#222222] tracking-tight">
            Kanchi Cafe - Kompally Gallery
          </h2>
          <div className="w-24 h-[1px] bg-[#C89B3C] mx-auto my-6" />
          <p className="text-base text-[#222222]/80 font-manrope font-light max-w-xl mx-auto leading-relaxed">
            A glimpse into carved sandstone pillars, gleaming brass urns, crisp golden dosas, and joyful family moments.
          </p>
        </div>

        {/* Category Pills */}
        <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 text-xs font-inter uppercase tracking-[0.15em] rounded-full transition-all duration-300 cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-[#222222] text-[#F9F7F2] font-semibold shadow-sm'
                  : 'bg-[#E8DFC8]/40 hover:bg-[#E8DFC8] text-[#222222]/80'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Pinterest-Inspired Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedImage(item)}
              className={`group relative overflow-hidden rounded-md border border-[#E8DFC8] shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer ${
                item.span || 'col-span-1'
              }`}
            >
              <div className="relative h-80 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#222222]/90 via-[#222222]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 text-white" />

                {/* Hover overlay content */}
                <div className="absolute bottom-6 left-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0 text-white">
                  <span className="text-[10px] font-inter uppercase tracking-[0.2em] text-[#C89B3C] font-semibold block mb-1">
                    {item.category}
                  </span>
                  <h3 className="font-cormorant text-2xl font-semibold leading-tight text-[#F9F7F2]">
                    {item.title}
                  </h3>
                  <p className="text-xs font-manrope font-light text-[#E8DFC8] mt-1">
                    {item.caption}
                  </p>
                </div>

                <div className="absolute top-4 right-4 p-2 bg-[#222222]/70 backdrop-blur-md rounded-full text-[#E8DFC8] opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-[#222222]/90 backdrop-blur-xl flex items-center justify-center p-6 animate-fade-in">
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 p-3 text-[#E8DFC8] hover:text-white bg-[#222222] rounded-full border border-[#E8DFC8]/30 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="max-w-4xl w-full bg-[#FFFFFF] rounded-md overflow-hidden border border-[#E8DFC8] shadow-2xl">
            <div className="relative max-h-[70vh] overflow-hidden">
              <img
                src={selectedImage.image}
                alt={selectedImage.title}
                className="w-full h-full object-contain bg-[#222222]"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-8 bg-[#F9F7F2] flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#E8DFC8]">
              <div>
                <span className="text-xs font-inter uppercase tracking-[0.2em] text-[#A55032] font-semibold block">
                  {selectedImage.category}
                </span>
                <h3 className="font-cormorant text-3xl font-semibold text-[#222222] mt-1">
                  {selectedImage.title}
                </h3>
                <p className="text-sm font-manrope font-light text-[#222222]/80 mt-1">
                  {selectedImage.caption}
                </p>
              </div>
              <button
                onClick={() => setSelectedImage(null)}
                className="px-6 py-2.5 bg-[#222222] text-[#F9F7F2] font-inter text-xs uppercase tracking-wider font-semibold rounded-sm"
              >
                Close View
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
