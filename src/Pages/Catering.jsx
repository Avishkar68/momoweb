import React, { useState } from 'react';
import { FaUtensils, FaCalendarAlt, FaHeart, FaArrowRight, FaCheck } from 'react-icons/fa';
import { CuteDumpling, BambooSteamer, CuteChili, ChutneyDip, JuicyBadge } from '../components/MomoStickers';
import { Link } from 'react-router-dom';

const Catering = () => {
  const [selectedPackage, setSelectedPackage] = useState('fiesta');

  const packages = [
    {
      id: 'office',
      title: 'The Office Dumpling Feast',
      people: '15 - 30 Guests',
      price: '₹75',
      per: 'per person',
      features: [
        'Classic Steamed Veg & Juicy Chicken Momos (6 pcs/person)',
        'Twin House Chutneys (Red Chili & Sesame Achar)',
        'Eco-friendly bamboo plates, napkins & wooden picks',
        'Hot insulated thermal boxes delivered on time'
      ]
    },
    {
      id: 'fiesta',
      popular: true,
      title: 'The Street Food Fiesta',
      people: '30 - 80 Guests',
      price: '₹100',
      per: 'per person',
      features: [
        'Steamed, Crispy Kothey & Kurkure Crunchy Momos (8 pcs/person)',
        'Full Chutney Bar (All 3 signature dips + spicy mayo)',
        'Live Bamboo Steaming Setup & Chef on site (2 hrs)',
        'Himalayan Spiced Lemon Iced Tea dispensers included'
      ]
    },
    {
      id: 'banquet',
      title: 'Royal Himalayan Banquet',
      people: '80+ Guests',
      price: '₹125',
      per: 'per person',
      features: [
        'Unlimited Momos including Fiery Jhol & Afghani Creamy (10 pcs/person)',
        'Live Chef Station with sizzling wok displays',
        'Molten Belgian Choco-Lava Dessert Momos included',
        'Mango Cardamom Lassi & Himalayan Coolers'
      ]
    }
  ];

  return (
    <div className='w-full flex flex-col items-center justify-center gap-8 md:gap-14 py-8 md:py-16 px-4 md:px-8 max-w-[1280px] mx-auto font-inter'>
      
      {/* 1. HERO SECTION */}
      <div className='w-full text-center max-w-[800px] mx-auto'>
        <div className='inline-flex items-center gap-2 bg-[#ECD8A0] px-4 py-1.5 rounded-full text-brown mb-4 shadow-sm'>
          <BambooSteamer size={26} />
          <span className='text-[13px] md:text-[15px] font-bold tracking-wider uppercase'>MOMO CATERING & LIVE STATIONS</span>
        </div>

        <h1 className='text-[40px] md:text-[76px] leading-[48px] md:leading-[84px] font-[500] text-brown mb-4'>
          Let's cater,<br />
          <span className='font-libre font-medium italic text-[#024535]'>with steamy joy! 🥟</span>
        </h1>

        <div className='w-28 h-1 bg-[#ECD8A0] mx-auto mb-6 rounded-full'></div>

        <p className='text-[18px] md:text-[22px] leading-[28px] md:leading-[34px] text-brown/90 max-w-[720px] mx-auto'>
          Transform your birthday, wedding, or corporate event with hot bamboo steamers, sizzling crunchy kothey, and our legendary chutney bar!
        </p>
      </div>

      {/* 2. VALUE PROPOSITION CARDS (Original 3-card structure preserved with momo upgrade) */}
      <div className='w-full grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 md:mb-12'>
        {/* Simple Process Card */}
        <div className='bg-[#F8F5EC] p-8 rounded-2xl flex flex-col items-center text-center border-2 border-[#ECD8A0] shadow-sm hover:shadow-md transition-shadow'>
          <div className='bg-[#ECD8A0] p-4 rounded-full mb-4'>
            <FaUtensils className='text-brown text-2xl' />
          </div>
          <h3 className='text-[22px] font-bold text-brown mb-2'>Just your</h3>
          <p className='text-[28px] md:text-[32px] font-libre italic text-[#004233] mb-3'>appetite & smiles</p>
          <p className='text-sm text-brown/80 leading-relaxed'>
            We handle everything: live steaming burners, bamboo displays, eco-friendly tableware, and full cleanup.
          </p>
        </div>

        {/* Menu Variety Card */}
        <div className='bg-[#F8F5EC] p-8 rounded-2xl flex flex-col items-center text-center border-2 border-[#ECD8A0] shadow-sm hover:shadow-md transition-shadow'>
          <div className='bg-[#ECD8A0] p-4 rounded-full mb-4'>
            <FaHeart className='text-brown text-2xl' />
          </div>
          <h3 className='text-[22px] font-bold text-brown mb-2'>Tailored</h3>
          <p className='text-[28px] md:text-[32px] font-libre italic text-[#004233] mb-3'>momo platters</p>
          <p className='text-sm text-brown/80 leading-relaxed'>
            Curated menus for vegetarians, vegans, halal, and spice preferences from mild herb dips to fiery red chili.
          </p>
        </div>

        {/* Booking Card */}
        <div className='bg-[#F8F5EC] p-8 rounded-2xl flex flex-col items-center text-center border-2 border-[#ECD8A0] shadow-sm hover:shadow-md transition-shadow'>
          <div className='bg-[#ECD8A0] p-4 rounded-full mb-4'>
            <FaCalendarAlt className='text-brown text-2xl' />
          </div>
          <h3 className='text-[22px] font-bold text-brown mb-2'>Book your</h3>
          <p className='text-[28px] md:text-[32px] font-libre italic text-[#004233] mb-3'>dumpling celebration</p>
          <p className='text-sm text-brown/80 leading-relaxed'>
            Quick online date booking with guaranteed on-time delivery and dedicated event coordinator support.
          </p>
        </div>
      </div>

      {/* 3. CATERING PACKAGES */}
      <div className='w-full mb-8 md:mb-12'>
        <div className='text-center mb-8'>
          <span className='text-xs md:text-sm font-bold bg-[#ECD8A0] px-4 py-1 rounded-full text-brown uppercase tracking-wider'>
            EVENT PACKAGES
          </span>
          <h2 className='text-[30px] md:text-[44px] font-semibold text-brown mt-2'>
            Choose your <span className='font-libre italic text-[#024535]'>momo feast</span>
          </h2>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
          {packages.map((pkg) => (
            <div 
              key={pkg.id} 
              className={`rounded-2xl p-6 md:p-8 flex flex-col justify-between border-2 transition-all ${
                pkg.popular 
                  ? 'bg-[#024535] text-white border-[#ECD8A0] shadow-xl relative scale-102' 
                  : 'bg-[#FFFCED] text-brown border-[#ECD8A0] shadow-sm'
              }`}
            >
              {pkg.popular && (
                <span className='absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#ECD8A0] text-brown text-xs font-bold px-4 py-1 rounded-full shadow'>
                  🌟 Most Popular Choice
                </span>
              )}

              <div>
                <h3 className={`text-2xl font-bold mb-1 ${pkg.popular ? 'text-[#ECD8A0]' : 'text-brown'}`}>
                  {pkg.title}
                </h3>
                <p className={`text-xs mb-4 ${pkg.popular ? 'text-gray-300' : 'text-brown/70'}`}>
                  {pkg.people}
                </p>

                <div className='flex items-baseline gap-1 mb-6'>
                  <span className='text-4xl font-extrabold'>{pkg.price}</span>
                  <span className={`text-xs ${pkg.popular ? 'text-gray-300' : 'text-brown/70'}`}>{pkg.per}</span>
                </div>

                <div className={`space-y-3 pt-4 border-t ${pkg.popular ? 'border-[#174a37]' : 'border-[#ECD8A0]/50'}`}>
                  {pkg.features.map((feat, idx) => (
                    <div key={idx} className='flex items-start gap-2.5 text-xs md:text-sm'>
                      <span className={`mt-0.5 text-sm ${pkg.popular ? 'text-[#ECD8A0]' : 'text-[#024535]'}`}>✓</span>
                      <span className={pkg.popular ? 'text-gray-200' : 'text-brown/90'}>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className='mt-8'>
                <Link to="/contact">
                  <button className={`w-full py-3 rounded-xl font-bold text-sm transition-all ${
                    pkg.popular
                      ? 'bg-[#ECD8A0] text-brown hover:bg-[#F4E6B0]'
                      : 'bg-[#024535] text-[#ECD8A0] hover:bg-[#013529]'
                  }`}>
                    Book This Package
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. CTA BANNER (Original styling preserved with momo context) */}
      <div className='w-full bg-[#004233] text-[#F4FFE3] p-8 md:p-12 rounded-3xl text-center mb-8 md:mb-12 shadow-xl'>
        <div className='flex justify-center mb-3'>
          <CuteDumpling size={52} expression="happy" />
        </div>
        <h2 className='text-[30px] md:text-[42px] font-[500] mb-4 text-[#ECD8A0]'>
          Ready to plan your momo celebration?
        </h2>
        <p className='text-sm md:text-base text-[#F4FFE3]/90 max-w-[620px] mx-auto mb-8'>
          Tell us your event date, estimated guests, and favorite momo styles. Our catering director will contact you within 24 hours with a custom quote!
        </p>
        <div className='flex flex-col sm:flex-row justify-center gap-4'>
          <Link to="/menu">
            <button className='button-variant bg-[#ECD8A0] text-brown hover:bg-[#F4E6B0] px-8 py-3.5 text-[18px] font-bold flex items-center justify-center gap-2'>
              <span>View Catering Menu</span>
              <FaArrowRight />
            </button>
          </Link>
          <Link to="/contact">
            <button className='button-variant bg-transparent border-2 border-[#ECD8A0] text-[#ECD8A0] hover:bg-[#174a37] px-8 py-3.5 text-[18px] font-bold flex items-center justify-center gap-2'>
              <span>Contact Event Specialist</span>
              <FaArrowRight />
            </button>
          </Link>
        </div>
      </div>

      {/* 5. TESTIMONIAL SECTION (Original styling preserved) */}
      <div className='w-full max-w-[850px] bg-[#F8F5EC] p-8 md:p-12 rounded-2xl border-2 border-[#ECD8A0] text-center shadow-sm'>
        <p className='text-[18px] md:text-[24px] font-libre italic leading-[28px] md:leading-[36px] text-brown mb-6'>
          "Momo Magic's live bamboo catering made our company retreat unforgettable! The dumplings were steaming hot, juicy, and our international team couldn't get enough of the spicy sesame jhol dip."
        </p>
        <div className='flex items-center justify-center gap-2'>
          <CuteDumpling size={24} expression="eating" />
          <p className='text-[18px] font-bold text-[#004233]'>
            — Sarah K., Corporate Events Director
          </p>
        </div>
      </div>
    </div>
  );
};

export default Catering;
