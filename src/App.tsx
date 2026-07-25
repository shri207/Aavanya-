import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SignatureDishes } from './components/SignatureDishes';
import { ExperiencePanels } from './components/ExperiencePanels';
import { SeasonalSpecials } from './components/SeasonalSpecials';
import { KitchenPhilosophy } from './components/KitchenPhilosophy';
import { FilterCoffeeExperience } from './components/FilterCoffeeExperience';
import { CustomerReviews } from './components/CustomerReviews';
import { PhotoGallery } from './components/PhotoGallery';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';
import { ReservationModal } from './components/ReservationModal';
import { DishDetailModal } from './components/DishDetailModal';
import { Dish } from './types';

export default function App() {
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);
  const [activeSection, setActiveSection] = useState('hero');

  // Active section scroll observer
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'menu', 'experience', 'specials', 'philosophy', 'gallery', 'reviews', 'location'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#F9F7F2] text-[#222222] font-manrope selection:bg-[#C89B3C] selection:text-white">
      {/* Floating Glass Navbar */}
      <Navbar
        onOpenReservation={() => setIsReservationOpen(true)}
        activeSection={activeSection}
      />

      {/* Main Page Sections */}
      <main>
        {/* Full-Screen Cinematic Hero */}
        <Hero onOpenReservation={() => setIsReservationOpen(true)} />

        {/* Signature Dishes Asymmetrical Cards */}
        <SignatureDishes
          onSelectDish={(dish) => setSelectedDish(dish)}
          onOpenReservation={() => setIsReservationOpen(true)}
        />

        {/* Architectural Experience Image Panels */}
        <ExperiencePanels />

        {/* Magazine Style Seasonal Specials */}
        <SeasonalSpecials onOpenReservation={() => setIsReservationOpen(true)} />

        {/* Kitchen Philosophy & Transparency Story */}
        <KitchenPhilosophy />

        {/* Kumbakonam Brass Filter Coffee Ritual Showcase */}
        <FilterCoffeeExperience />

        {/* Customer Reviews & Google 4.4⭐ Highlight */}
        <CustomerReviews />

        {/* Pinterest-Inspired Photo Gallery */}
        <PhotoGallery />

        {/* Location & Kompally Hyderabad Info */}
        <LocationSection onOpenReservation={() => setIsReservationOpen(true)} />
      </main>

      {/* Minimal Luxury Footer */}
      <Footer />

      {/* Interactive Reservation Modal */}
      <ReservationModal
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
      />

      {/* Dish Recipe & Story Lightbox Modal */}
      <DishDetailModal
        dish={selectedDish}
        onClose={() => setSelectedDish(null)}
        onOpenReservation={() => setIsReservationOpen(true)}
      />
    </div>
  );
}
