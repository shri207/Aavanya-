import React, { useState } from 'react';
import { MapPin, Clock, Car, Utensils, ShoppingBag, Truck, Phone, Navigation, ExternalLink, Calendar, CheckCircle2 } from 'lucide-react';

interface LocationSectionProps {
  onOpenReservation: () => void;
}

export const LocationSection: React.FC<LocationSectionProps> = ({ onOpenReservation }) => {
  const [copiedAddress, setCopiedAddress] = useState(false);

  const infoCards = [
    {
      icon: <MapPin className="w-5 h-5 text-[#A55032]" />,
      title: 'Location',
      value: 'Kompally, Hyderabad',
      detail: 'Survey No. 42, Main Highway Road, Opposite Platinum Heights, Kompally, Hyderabad, Telangana 500014',
    },
    {
      icon: <Clock className="w-5 h-5 text-[#C89B3C]" />,
      title: 'Timings',
      value: 'Opens 7:00 AM Daily',
      detail: '7:00 AM – 10:30 PM • Breakfast 7:00 AM - 11:30 AM • Lunch 12:00 PM - 4:00 PM • High Tea 4:00 PM - 7:00 PM • Dinner 7:00 PM - 10:30 PM',
    },
    {
      icon: <Car className="w-5 h-5 text-[#70876A]" />,
      title: 'Parking',
      value: 'Free Valet Parking',
      detail: 'Complimentary spacious valet parking for over 80+ vehicles with 24/7 security attendants.',
    },
    {
      icon: <Utensils className="w-5 h-5 text-[#A55032]" />,
      title: 'Dine-In',
      value: 'Temple Courtyard & AC Hall',
      detail: 'Capacity for 220 guests with private family verandah zones and peaceful water feature acoustic seating.',
    },
    {
      icon: <ShoppingBag className="w-5 h-5 text-[#C89B3C]" />,
      title: 'Takeaway',
      value: 'Express Heritage Counter',
      detail: 'Dedicated eco-friendly banana leaf wrapped packing counter for quick takeaway pickup.',
    },
    {
      icon: <Truck className="w-5 h-5 text-[#70876A]" />,
      title: 'Delivery',
      value: 'Direct & Partner Delivery',
      detail: 'Insulated thermal delivery boxes maintaining piping hot crispy dosas and fresh chutneys.',
    },
  ];

  const handleCopyAddress = () => {
    navigator.clipboard.writeText('Kanchi Cafe - Kompally (కంచి కేఫ్ - కొంపల్లి), Survey No. 42, Main Highway Road, Kompally, Hyderabad 500014');
    setCopiedAddress(true);
    setTimeout(() => setCopiedAddress(false), 3000);
  };

  return (
    <section id="location" className="py-24 bg-[#F9F7F2] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-inter uppercase tracking-[0.25em] text-[#A55032] font-semibold block mb-3">
            Visit Our Courtyard Sanctuary
          </span>
          <h2 className="font-cormorant text-4xl sm:text-5xl md:text-6xl font-normal text-[#222222] tracking-tight">
            Location & Dining Information
          </h2>
          <div className="w-24 h-[1px] bg-[#C89B3C] mx-auto my-6" />
          <p className="text-base text-[#222222]/80 font-manrope font-light max-w-xl mx-auto leading-relaxed">
            Conveniently situated on Kompally Main Highway with generous green courtyard grounds and easy access from all parts of Hyderabad.
          </p>
        </div>

        {/* Info Cards Grid (6 Highlights as specified) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {infoCards.map((card, idx) => (
            <div
              key={idx}
              className="p-6 bg-white border border-[#E8DFC8] rounded-md shadow-sm hover:border-[#C89B3C] hover:shadow-md transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2.5 bg-[#F9F7F2] rounded-sm border border-[#E8DFC8]">
                    {card.icon}
                  </div>
                  <div>
                    <span className="text-[10px] font-inter uppercase tracking-[0.15em] text-[#222222]/60 font-semibold block">
                      {card.title}
                    </span>
                    <h3 className="font-cormorant text-xl font-bold text-[#222222]">
                      {card.value}
                    </h3>
                  </div>
                </div>
                <p className="text-xs font-manrope text-[#222222]/70 leading-relaxed pl-12">
                  {card.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Large Embedded Map & Direct Directions Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch rounded-md overflow-hidden border border-[#E8DFC8] bg-white shadow-xl">
          {/* Map Section */}
          <div className="lg:col-span-8 min-h-[380px] relative bg-[#222222]/10 overflow-hidden">
            {/* Custom Styled Map Frame */}
            <iframe
              title="Kanchi Cafe Kompally Hyderabad Google Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3804.148118228514!2d78.4839814!3d17.5480838!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb8f3cf50dbdb1%3A0x6b7468bb71c26c11!2sKompally%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              className="w-full h-full min-h-[400px] border-0 filter grayscale contrast-125 opacity-90 hover:opacity-100 transition-opacity"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />

            <div className="absolute top-4 left-4 bg-[#222222]/90 backdrop-blur-md text-[#E8DFC8] border border-[#C89B3C]/40 px-4 py-2 rounded-sm text-xs font-inter flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#C89B3C]" />
              <span>Kanchi Cafe - Kompally • కంచి కేఫ్ - కొంపల్లి</span>
            </div>
          </div>

          {/* Quick Contact & Directions Panel */}
          <div className="lg:col-span-4 p-8 bg-[#F9F7F2] flex flex-col justify-between space-y-6">
            <div>
              <span className="text-[10px] font-inter uppercase tracking-[0.2em] text-[#A55032] font-semibold block mb-1">
                Directions & Contact
              </span>
              <h3 className="font-cormorant text-3xl font-semibold text-[#222222]">
                Plan Your Visit
              </h3>
              <p className="text-xs font-manrope text-[#222222]/80 mt-2 leading-relaxed">
                Located just 12 minutes from Suchitra Junction. We welcome walk-in guests and advanced table reservations.
              </p>

              <div className="mt-6 space-y-4 text-xs font-inter text-[#222222]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#A55032] shrink-0 mt-0.5" />
                  <span>Survey No. 42, Main Highway Road, Kompally, Hyderabad, Telangana 500014</span>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#C89B3C] shrink-0" />
                  <a href="tel:+914023456789" className="hover:text-[#A55032] font-semibold">
                    +91 40 2345 6789 / +91 98765 43210
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-6 border-t border-[#E8DFC8]">
              <button
                onClick={handleCopyAddress}
                className="w-full py-3 bg-white hover:bg-[#E8DFC8]/40 border border-[#E8DFC8] text-[#222222] font-inter text-xs uppercase tracking-wider font-semibold rounded-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                {copiedAddress ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-[#70876A]" />
                    <span>Address Copied!</span>
                  </>
                ) : (
                  <>
                    <Navigation className="w-4 h-4 text-[#A55032]" />
                    <span>Copy Full Address</span>
                  </>
                )}
              </button>

              <a
                href="https://maps.google.com/?q=Kompally,Hyderabad"
                target="_blank"
                rel="noreferrer"
                className="w-full py-3 bg-[#A55032] hover:bg-[#883d23] text-white font-inter text-xs uppercase tracking-wider font-semibold rounded-sm transition-colors flex items-center justify-center gap-2"
              >
                <ExternalLink className="w-4 h-4 text-[#E8DFC8]" />
                <span>Open Google Maps</span>
              </a>

              <button
                onClick={onOpenReservation}
                className="w-full py-3 bg-[#222222] text-[#F9F7F2] hover:bg-[#C89B3C] hover:text-[#222222] font-inter text-xs uppercase tracking-wider font-semibold rounded-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Table Online</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
