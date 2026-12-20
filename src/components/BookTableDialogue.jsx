import React, { useState } from 'react';
import { CuteDumpling, CuteChili } from './MomoStickers';

const BookingDialog = ({ isOpen, onClose }) => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    momoPreference: 'both',
    notes: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      onClose();
    }, 2400);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl transform transition-all border border-[#ECD8A0]">
        {/* Dialog Header */}
        <div className="bg-[#004233] p-6 text-white relative">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <CuteDumpling size={44} expression="happy" />
              <div>
                <h2 className="text-2xl font-bold text-[#ECD8A0]">Book a Table</h2>
                <p className="text-xs text-[#F4FFE2]">Reserve your dumpling feast at Momo Magic</p>
              </div>
            </div>
            <button 
              onClick={onClose}
              className="text-gray-300 hover:text-white p-1 rounded-full text-xl"
              aria-label="Close"
            >
              ✕
            </button>
          </div>
          
          <div className="mt-3 inline-flex items-center gap-2 bg-[#174a37] px-3 py-1 rounded-full text-xs text-[#ECD8A0]">
            <span>🥟 Free tasting chutney platter with table booking!</span>
          </div>
        </div>
        
        {/* Dialog Body */}
        {isSubmitted ? (
          <div className="p-8 text-center flex flex-col items-center justify-center">
            <div className="animate-bounce">
              <CuteDumpling size={72} expression="eating" />
            </div>
            <h3 className="text-2xl font-bold text-brown mt-4">Table Reserved! 🥟🎉</h3>
            <p className="text-sm text-brown/80 mt-2">
              We've got your table ready and the bamboo steamers fired up. See you soon!
            </p>
          </div>
        ) : (
          <div className="p-6 max-h-[75vh] overflow-y-auto">
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label className="block text-brown text-sm font-semibold mb-1" htmlFor="name">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-2 border border-[#ECD8A0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#004233] bg-[#FFFCED]"
                  placeholder="e.g. Maya Chen"
                />
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-brown text-sm font-semibold mb-1" htmlFor="email">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-2 border border-[#ECD8A0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#004233] bg-[#FFFCED]"
                    placeholder="maya@email.com"
                  />
                </div>
                
                <div>
                  <label className="block text-brown text-sm font-semibold mb-1" htmlFor="phone">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full px-4 py-2 border border-[#ECD8A0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#004233] bg-[#FFFCED]"
                    placeholder="+61 400 123 456"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-brown text-sm font-semibold mb-1" htmlFor="date">
                    Date *
                  </label>
                  <input
                    type="date"
                    id="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                    className="w-full px-4 py-2 border border-[#ECD8A0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#004233] bg-[#FFFCED]"
                  />
                </div>
                
                <div>
                  <label className="block text-brown text-sm font-semibold mb-1" htmlFor="time">
                    Time *
                  </label>
                  <input
                    type="time"
                    id="time"
                    required
                    value={formData.time}
                    onChange={(e) => setFormData({...formData, time: e.target.value})}
                    className="w-full px-4 py-2 border border-[#ECD8A0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#004233] bg-[#FFFCED]"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-brown text-sm font-semibold mb-1" htmlFor="guests">
                    Party Size
                  </label>
                  <select
                    id="guests"
                    value={formData.guests}
                    onChange={(e) => setFormData({...formData, guests: e.target.value})}
                    className="w-full px-4 py-2 border border-[#ECD8A0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#004233] bg-[#FFFCED]"
                  >
                    <option value="1">1 Dumpling Lover</option>
                    <option value="2">2 People</option>
                    <option value="3">3 People</option>
                    <option value="4">4 People</option>
                    <option value="5">5+ (Party Platter)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-brown text-sm font-semibold mb-1" htmlFor="momoPreference">
                    Preference
                  </label>
                  <select
                    id="momoPreference"
                    value={formData.momoPreference}
                    onChange={(e) => setFormData({...formData, momoPreference: e.target.value})}
                    className="w-full px-4 py-2 border border-[#ECD8A0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#004233] bg-[#FFFCED]"
                  >
                    <option value="both">Veg & Non-Veg</option>
                    <option value="pure-veg">100% Veg & Jain</option>
                    <option value="chicken-meat">Chicken / Meat</option>
                    <option value="spicy-jhol">Fiery Jhol Fans 🔥</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block text-brown text-sm font-semibold mb-1" htmlFor="notes">
                  Special Notes or Spice Tolerance
                </label>
                <textarea
                  id="notes"
                  rows="2"
                  value={formData.notes}
                  onChange={(e) => setFormData({...formData, notes: e.target.value})}
                  className="w-full px-4 py-2 border border-[#ECD8A0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#004233] bg-[#FFFCED] text-sm"
                  placeholder="e.g. Extra spicy red chutney, celebrating birthday..."
                ></textarea>
              </div>

              {/* Dialog Footer */}
              <div className="pt-2 flex justify-end gap-3 border-t border-gray-100">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-brown border cursor-pointer border-brown rounded-lg hover:bg-[#FFFCED] transition font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-[#004233] cursor-pointer text-[#ECD8A0] font-bold rounded-lg hover:bg-[#003325] transition flex items-center gap-2"
                >
                  <span>Confirm Table</span>
                  <span>🥟</span>
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingDialog;
