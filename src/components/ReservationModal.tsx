import React, { useState } from 'react';
import { ReservationDetails } from '../types';
import { X, Calendar, Clock, Users, Sparkles, CheckCircle2, Landmark, ShieldCheck } from 'lucide-react';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReservationModal: React.FC<ReservationModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<'form' | 'confirmed'>('form');
  const [bookingId, setBookingId] = useState('');

  const [formData, setFormData] = useState<ReservationDetails>({
    name: '',
    phone: '',
    email: '',
    date: new Date().toISOString().split('T')[0],
    time: '19:30',
    guests: 2,
    seatingArea: 'courtyard',
    specialOccasion: 'None',
    dietaryNotes: '',
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomId = 'AVN-' + Math.floor(100000 + Math.random() * 900000);
    setBookingId(randomId);
    setStep('confirmed');
  };

  const handleReset = () => {
    setStep('form');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#222222]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-2xl bg-[#F9F7F2] rounded-md border border-[#E8DFC8] shadow-2xl overflow-hidden my-8">
        {/* Header */}
        <div className="p-6 bg-[#222222] text-[#F9F7F2] flex items-center justify-between border-b border-[#C89B3C]/40">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full border border-[#C89B3C] bg-[#C89B3C]/20 flex items-center justify-center">
              <span className="font-cormorant font-bold text-[#C89B3C]">Ā</span>
            </div>
            <div>
              <h3 className="font-cormorant text-2xl font-semibold tracking-wide">
                Table Reservation
              </h3>
              <p className="text-[10px] font-inter uppercase tracking-[0.2em] text-[#C89B3C]">
                Āvanyā Courtyard Sanctuary • Kompally
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-[#E8DFC8] hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {step === 'form' ? (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
            {/* Seating Area Selection */}
            <div>
              <label className="block text-xs font-inter uppercase tracking-[0.15em] text-[#A55032] font-semibold mb-3">
                Preferred Seating Sanctuary
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, seatingArea: 'courtyard' })}
                  className={`p-4 rounded border text-left transition-all ${
                    formData.seatingArea === 'courtyard'
                      ? 'bg-[#E8DFC8]/40 border-[#A55032] ring-1 ring-[#A55032]'
                      : 'bg-white border-[#E8DFC8] hover:border-[#C89B3C]'
                  }`}
                >
                  <Landmark className="w-4 h-4 text-[#C89B3C] mb-2" />
                  <span className="font-cormorant font-bold text-lg text-[#222222] block">Temple Courtyard</span>
                  <span className="text-[10px] font-inter text-[#222222]/70 block mt-0.5">Open water features</span>
                </button>

                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, seatingArea: 'sanctuary' })}
                  className={`p-4 rounded border text-left transition-all ${
                    formData.seatingArea === 'sanctuary'
                      ? 'bg-[#E8DFC8]/40 border-[#A55032] ring-1 ring-[#A55032]'
                      : 'bg-white border-[#E8DFC8] hover:border-[#C89B3C]'
                  }`}
                >
                  <Sparkles className="w-4 h-4 text-[#C89B3C] mb-2" />
                  <span className="font-cormorant font-bold text-lg text-[#222222] block">Sanctuary AC Hall</span>
                  <span className="text-[10px] font-inter text-[#222222]/70 block mt-0.5">Climate controlled</span>
                </button>

                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, seatingArea: 'private_verandah' })}
                  className={`p-4 rounded border text-left transition-all ${
                    formData.seatingArea === 'private_verandah'
                      ? 'bg-[#E8DFC8]/40 border-[#A55032] ring-1 ring-[#A55032]'
                      : 'bg-white border-[#E8DFC8] hover:border-[#C89B3C]'
                  }`}
                >
                  <Users className="w-4 h-4 text-[#C89B3C] mb-2" />
                  <span className="font-cormorant font-bold text-lg text-[#222222] block">Family Verandah</span>
                  <span className="text-[10px] font-inter text-[#222222]/70 block mt-0.5">Private family zones</span>
                </button>
              </div>
            </div>

            {/* Date, Time & Guests Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-inter uppercase tracking-wider text-[#222222] font-semibold mb-2 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#A55032]" /> Date
                </label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white border border-[#E8DFC8] rounded-sm text-xs font-inter text-[#222222] focus:border-[#C89B3C] outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-inter uppercase tracking-wider text-[#222222] font-semibold mb-2 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#A55032]" /> Preferred Time
                </label>
                <select
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white border border-[#E8DFC8] rounded-sm text-xs font-inter text-[#222222] focus:border-[#C89B3C] outline-none"
                >
                  <option value="08:00">08:00 AM (Breakfast)</option>
                  <option value="09:30">09:30 AM (Breakfast)</option>
                  <option value="12:30">12:30 PM (Lunch Thali)</option>
                  <option value="14:00">02:00 PM (Lunch Thali)</option>
                  <option value="17:00">05:00 PM (High Tea & Coffee)</option>
                  <option value="19:30">07:30 PM (Dinner)</option>
                  <option value="21:00">09:00 PM (Dinner)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-inter uppercase tracking-wider text-[#222222] font-semibold mb-2 flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-[#A55032]" /> Number of Guests
                </label>
                <select
                  value={formData.guests}
                  onChange={(e) => setFormData({ ...formData, guests: parseInt(e.target.value) })}
                  className="w-full px-4 py-2.5 bg-white border border-[#E8DFC8] rounded-sm text-xs font-inter text-[#222222] focus:border-[#C89B3C] outline-none"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 15].map((num) => (
                    <option key={num} value={num}>
                      {num} {num === 1 ? 'Guest' : 'Guests'}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Guest Contact Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-inter uppercase tracking-wider text-[#222222] font-semibold mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Ananya Sharma"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white border border-[#E8DFC8] rounded-sm text-xs font-inter text-[#222222] focus:border-[#C89B3C] outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-inter uppercase tracking-wider text-[#222222] font-semibold mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white border border-[#E8DFC8] rounded-sm text-xs font-inter text-[#222222] focus:border-[#C89B3C] outline-none"
                  required
                />
              </div>
            </div>

            {/* Special Request / Dietary Notes */}
            <div>
              <label className="block text-xs font-inter uppercase tracking-wider text-[#222222] font-semibold mb-2">
                Dietary Notes or Special Occasion (Optional)
              </label>
              <textarea
                rows={2}
                placeholder="e.g. Birthday celebration, require Jain food or high chair for toddler..."
                value={formData.dietaryNotes}
                onChange={(e) => setFormData({ ...formData, dietaryNotes: e.target.value })}
                className="w-full px-4 py-2.5 bg-white border border-[#E8DFC8] rounded-sm text-xs font-inter text-[#222222] focus:border-[#C89B3C] outline-none resize-none"
              />
            </div>

            <div className="p-4 bg-[#E8DFC8]/30 rounded text-xs font-inter text-[#222222]/80 flex items-center gap-3 border border-[#E8DFC8]">
              <ShieldCheck className="w-5 h-5 text-[#70876A] shrink-0" />
              <span>No pre-payment required. Your table will be held for 15 minutes past reserved time.</span>
            </div>

            {/* Submit */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#E8DFC8]">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-3 border border-[#E8DFC8] text-[#222222] hover:bg-[#E8DFC8]/30 text-xs font-inter uppercase tracking-wider font-semibold rounded-sm transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-8 py-3 bg-[#A55032] hover:bg-[#883d23] text-white text-xs font-inter uppercase tracking-[0.15em] font-semibold rounded-sm transition-colors shadow-md cursor-pointer"
              >
                Confirm Table Reservation
              </button>
            </div>
          </form>
        ) : (
          /* Confirmation Screen */
          <div className="p-8 text-center space-y-6">
            <div className="w-16 h-16 bg-[#70876A]/20 border-2 border-[#70876A] rounded-full flex items-center justify-center mx-auto text-[#70876A]">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <span className="text-xs font-inter uppercase tracking-[0.2em] text-[#A55032] font-semibold block mb-1">
                Reservation Confirmed
              </span>
              <h3 className="font-cormorant text-3xl font-semibold text-[#222222]">
                We Look Forward to Welcoming You
              </h3>
              <p className="text-xs font-manrope text-[#222222]/80 mt-2 max-w-md mx-auto">
                A confirmation SMS has been sent to <span className="font-semibold">{formData.phone}</span>.
              </p>
            </div>

            <div className="p-6 bg-white border border-[#E8DFC8] rounded-md max-w-md mx-auto text-left space-y-3 text-xs font-inter">
              <div className="flex justify-between border-b border-[#E8DFC8] pb-2">
                <span className="text-[#222222]/60">Booking Reference:</span>
                <span className="font-bold text-[#A55032]">{bookingId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#222222]/60">Guest Name:</span>
                <span className="font-semibold text-[#222222]">{formData.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#222222]/60">Date & Time:</span>
                <span className="font-semibold text-[#222222]">{formData.date} at {formData.time}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#222222]/60">Party Size:</span>
                <span className="font-semibold text-[#222222]">{formData.guests} Guests</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#222222]/60">Seating Area:</span>
                <span className="font-semibold text-[#222222] uppercase">{formData.seatingArea.replace('_', ' ')}</span>
              </div>
            </div>

            <button
              onClick={handleReset}
              className="px-8 py-3 bg-[#222222] text-white text-xs font-inter uppercase tracking-[0.2em] font-semibold rounded-sm cursor-pointer"
            >
              Done & Return to Site
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
