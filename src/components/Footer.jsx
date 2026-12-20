import React from 'react';
import { CuteDumpling, CuteChili, JuicyBadge } from './MomoStickers';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
     <footer className="bg-[#024535] text-white py-12 px-4 sm:px-6 lg:px-8 rounded-t-2xl shadow-xl mt-12 relative overflow-hidden">
      {/* Decorative cute background stickers */}
      <div className="absolute top-4 right-8 opacity-10 pointer-events-none hidden md:block">
        <CuteDumpling size={160} expression="happy" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Top section: Catchy Momo Headline & Contact CTA */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 pb-8 border-b border-[#174a37]">
          <div className="flex items-center gap-4 mb-6 md:mb-0 text-center md:text-left">
            <CuteDumpling size={52} expression="eating" className="hidden sm:inline-block" />
            <div>
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#ECD8A0]">
                Cravings calling? Say <span className='font-libre italic text-[#FFFCED]'>Momo!</span> 🥟✨
              </h2>
              <p className="text-sm text-[#F4FFE2]/80 mt-1">
                Hand-rolled with love, steamed to juicy perfection every single day.
              </p>
            </div>
          </div>
          <Link to="/contact">
            <button className="button-variant bg-[#ECD8A0] text-brown hover:bg-[#F4E6B0] font-semibold flex items-center gap-2">
              <span>Find Our Store</span>
              <CuteChili size={24} />
            </button>
          </Link>
        </div>

        {/* Middle section: Brand Info, Navigation, Utilities, and Subscribe */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Logo, Mascot and Bio */}
          <div className="flex flex-col items-start">
            <div className="flex items-center gap-3 mb-4">
              <CuteDumpling size={38} expression="happy" />
              <span className="text-2xl font-bold tracking-tight text-[#ECD8A0]">MOMO MAGIC</span>
            </div>
            <p className="text-sm text-[#F4FFE2]/80 mb-4 leading-relaxed">
              Authentic Himalayan dumplings handcrafted with fresh ingredients, heritage spice blends, and unforgettable fiery chutneys.
            </p>
            <div className="mt-2">
              <JuicyBadge text="FRESH DAILY" subtext="ZERO PRESERVATIVES" />
            </div>
          </div>

          {/* Menu Links */}
          <div className='md:ml-[-40px]'>
            <h3 className="text-lg font-semibold mb-4 text-[#ECD8A0] flex items-center gap-2">
              <span>Explore Menu</span>
              <span className="text-sm">🥢</span>
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/menu" className="text-gray-300 hover:text-[#ECD8A0] transition-colors">Classic Steamed Momos</Link></li>
              <li><Link to="/menu" className="text-gray-300 hover:text-[#ECD8A0] transition-colors">Crispy Kothey Pan-Fried</Link></li>
              <li><Link to="/menu" className="text-gray-300 hover:text-[#ECD8A0] transition-colors">Fiery Kathmandu Jhol</Link></li>
              <li><Link to="/menu" className="text-gray-300 hover:text-[#ECD8A0] transition-colors">Crunchy Kurkure Momos</Link></li>
              <li><Link to="/menu" className="text-gray-300 hover:text-[#ECD8A0] transition-colors">Sweet Chocolate Lava Momos</Link></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className='md:ml-[-60px]'>
            <h3 className="text-lg font-semibold mb-4 text-[#ECD8A0] flex items-center gap-2">
              <span>Quick Links</span>
              <span className="text-sm">✨</span>
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/" className="text-gray-300 hover:text-[#ECD8A0] transition-colors">Home</Link></li>
              <li><Link to="/about" className="text-gray-300 hover:text-[#ECD8A0] transition-colors">Our Himalayan Story</Link></li>
              <li><Link to="/catering" className="text-gray-300 hover:text-[#ECD8A0] transition-colors">Party Catering & Live Counters</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-[#ECD8A0] transition-colors">Locations & Contact</Link></li>
              <li><a href="#book" className="text-gray-300 hover:text-[#ECD8A0] transition-colors">Book a Table</a></li>
            </ul>
          </div>

          {/* Subscribe Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#ECD8A0] flex items-center gap-2">
              <span>Momo Club VIP</span>
              <span>🌶️</span>
            </h3>
            <p className="text-sm text-[#F4FFE2]/80 mb-4">
              Get secret tasting menu invites, spicy discounts, and free chutney refills on your birthday!
            </p>
            <div className="flex flex-col sm:flex-row gap-2 mb-3">
              <input
                type="email"
                placeholder="your.email@momo.com"
                className="flex-grow p-2.5 rounded-lg border border-[#174a37] bg-[#013529] text-white text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#ECD8A0]"
              />
              <button className="button-variant text-brown bg-[#ECD8A0] text-sm px-4 py-2.5 font-bold whitespace-nowrap">
                Join Club
              </button>
            </div>
            <p className="text-xs text-gray-400">
              We never spam — only send hot & juicy dumpling updates!
            </p>
          </div>
        </div>

        {/* Bottom section: Copyright, Brand Info, and Social Icons */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-[#174a37] text-gray-400 text-xs sm:text-sm">
          <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-4 mb-4 md:mb-0">
            <span>© {new Date().getFullYear()} Momo Magic Australia. Handcrafted with love.</span>
            <span className="hidden md:inline">|</span>
            <span className="text-[#ECD8A0]">Himalayan Flavors • Steamed Daily</span>
          </div>
          <div className="flex space-x-5 text-lg text-[#ECD8A0]">
            <a href="#" className="hover:text-white transition-colors" title="Instagram">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="#" className="hover:text-white transition-colors" title="Facebook">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="#" className="hover:text-white transition-colors" title="TikTok">
              <i className="fab fa-tiktok"></i>
            </a>
          </div>
        </div>
      </div>
      {/* Font Awesome for social icons */}
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css" />
    </footer>
  );
};

export default Footer;
