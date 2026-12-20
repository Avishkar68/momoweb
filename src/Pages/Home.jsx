import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  CuteDumpling, 
  BambooSteamer, 
  CuteChili, 
  ChutneyDip, 
  JuicyBadge, 
  FloatingSticker, 
  MomoMascotGreeting 
} from '../components/MomoStickers';
import { FEATURED_MOMOS, REVIEWS } from '../data/momoData';
import BookingDialog from '../components/BookTableDialogue';

const Home = () => {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedReview, setSelectedReview] = useState(0);

  return (
    <div className='w-full flex flex-col items-center justify-center gap-8 md:gap-14 py-6 md:py-12 px-4 md:px-8 max-w-[1280px] mx-auto'>
      
      {/* 1. HERO SECTION */}
      <div className='w-full flex flex-col lg:flex-row items-center justify-between mb-8 md:mb-16 gap-10'>
        {/* Left text column */}
        <div className='w-full lg:w-[580px] font-inter text-center lg:text-left relative'>
          
          {/* Cute Greeting Pill */}
          <div className='flex items-center justify-center lg:justify-start gap-2 mb-4'>
            <span className='text-[13px] md:text-[15px] font-bold bg-[#ECD8A0] px-4 py-1.5 rounded-full text-brown inline-flex items-center gap-2 shadow-sm'>
              <span>🥟</span> MELBOURNE'S FAVORITE MOMO HAVEN
            </span>
          </div>

          <h1 className='text-[32px] sm:text-[46px] md:text-[76px] leading-[38px] sm:leading-[52px] md:leading-[84px] font-[500] text-brown mb-6'>
            Delicious <span className='font-libre font-medium italic text-[#024535]'>momos,</span><br />
            steamy <span className='font-libre font-medium italic text-[#9B2C2C]'>delights.</span>
          </h1>

          <p className='text-[16px] md:text-[20px] leading-[26px] md:leading-[32px] text-brown/90 mb-8 max-w-[520px] mx-auto lg:mx-0'>
            Handcrafted Himalayan dumplings folded with love, steamed in natural bamboo baskets to juicy perfection, and dipped in our signature firecracker chutneys.
          </p>

          <div className='flex flex-wrap items-center justify-center lg:justify-start gap-4'>
            <Link to="/menu">
              <button className='button-variant flex items-center gap-2 text-lg'>
                <span>Explore Menu</span>
                <span>🥢</span>
              </button>
            </Link>
            <button 
              onClick={() => setIsBookingOpen(true)}
              className='button-variant bg-[#024535] text-[#ECD8A0] hover:bg-[#013529] flex items-center gap-2 text-lg'
            >
              <span>Book a Table</span>
              <span>🥟</span>
            </button>
          </div>

          {/* Cute Feature Badges */}
          <div className='mt-8 pt-6 border-t border-[#ECD8A0]/60 flex flex-wrap items-center justify-center lg:justify-start gap-4'>
            <JuicyBadge text="100% JUICY" subtext="24 PLEAT CRUNCH" />
            <JuicyBadge text="FRESH STEAMED" subtext="EVERY 15 MINS" />
            <span className='text-xs font-semibold text-brown/80 bg-[#FFFCED] px-3 py-1.5 rounded-full border border-[#ECD8A0]'>
              🌶️ 3 House Chutneys
            </span>
          </div>
        </div>

        {/* Right Visual Image with Cute Stickers */}
        <div className='w-full lg:w-[540px] relative flex justify-center items-center'>
          {/* Main Visual Card */}
          <div className='relative w-full max-w-[480px] h-[340px] md:h-[460px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white rotate-1 md:rotate-2 group'>
            <img 
              src="https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=1000&q=80" 
              className='w-full h-full object-cover transition-transform duration-700 group-hover:scale-105' 
              alt="Freshly steamed Himalayan Momos in bamboo basket" 
            />
            {/* Gradient Overlay with tag */}
            <div className='absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-6'>
              <div className='text-white'>
                <p className='text-xs font-bold uppercase tracking-widest text-[#ECD8A0]'>Fresh From The Steamer</p>
                <p className='text-xl font-libre italic'>Bamboo Steamed Chicken & Veg Momos</p>
              </div>
            </div>
          </div>

          {/* Cute Floating Sticker 1: Top-Right Winking Momo */}
          <div className='absolute -top-6 -right-2 md:-right-6 z-20 animate-float-subtle'>
            <div className='bg-white/95 p-3 rounded-2xl shadow-xl border-2 border-[#ECD8A0] flex flex-col items-center rotate-6 hover:rotate-0 transition-transform'>
              <CuteDumpling size={64} expression="wink" />
              <span className='text-[10px] font-bold text-brown mt-1 bg-[#ECD8A0] px-2 py-0.5 rounded-full'>
                Super Juicy!
              </span>
            </div>
          </div>

          {/* Cute Floating Sticker 2: Bottom-Left Spicy Chili */}
          <div className='absolute -bottom-6 -left-2 md:-left-6 z-20 animate-wiggle-cute'>
            <div className='bg-[#FFFCED] p-2.5 rounded-2xl shadow-lg border-2 border-[#ECD8A0] flex items-center gap-2 -rotate-6 hover:rotate-0 transition-transform'>
              <CuteChili size={46} />
              <div className='flex flex-col pr-1'>
                <span className='text-xs font-bold text-[#D32F2F]'>Spicy Dip!</span>
                <span className='text-[10px] text-brown/80 font-medium'>Fiery Chutney</span>
              </div>
            </div>
          </div>

          {/* Cute Floating Sticker 3: Steamer Accent */}
          <div className='absolute top-1/2 -left-8 hidden md:block z-10 opacity-90 hover:opacity-100 transition-opacity'>
            <BambooSteamer size={72} />
          </div>
        </div>
      </div>

      {/* 2. CATERING PROMO CARD (Keeps original layout & styling) */}
      <div className="w-full max-w-[1040px] min-h-[380px] md:h-[480px] mb-8 md:mb-16 bg-[#024535] relative overflow-hidden rounded-3xl shadow-xl border-2 border-[#ECD8A0]/30 transform hover:rotate-0 rotate-1 transition-all duration-300">
        {/* Background Image with overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-overlay"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=1200&q=80')` }}
        ></div>

        <div className='relative z-10 w-full h-full bg-[#024535]/85 p-6 md:p-12 flex flex-col justify-center items-center text-center'>
          <div className='flex items-center gap-2 mb-4'>
            <BambooSteamer size={42} />
            <p className='text-[13px] md:text-[15px] font-bold bg-[#ECD8A0] px-4 py-1.5 rounded-full text-brown tracking-wide'>
              CATERED MOMO EXPERIENCES
            </p>
          </div>

          <h2 className='text-[26px] sm:text-[34px] md:text-[48px] leading-[34px] sm:leading-[42px] md:leading-[56px] text-white font-medium mb-4'>
            We roll,<span className='font-libre font-medium italic text-[#ECD8A0]'> you celebrate!</span>
          </h2>

          <p className='text-[16px] md:text-[19px] leading-[26px] md:leading-[32px] text-white/90 max-w-[700px] mb-8'>
            Bring the sizzle of live steaming bamboo stations and sizzling pan-fried kothey counters directly to your birthdays, corporate gatherings, and weekend parties!
          </p>

          <div className='flex flex-wrap items-center justify-center gap-4'>
            <Link to="/catering">
              <button className='button-variant bg-[#ECD8A0] text-brown font-bold hover:bg-[#F4E6B0] shadow-md'>
                Explore Catering Packages
              </button>
            </Link>
            <Link to="/contact">
              <button className='button-variant bg-transparent border-2 border-[#ECD8A0] text-[#ECD8A0] hover:bg-[#174a37]'>
                Inquire Date
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* 3. MOMO-GRAPHY: ANATOMY OF OUR DELICIOUS MOMOS (New cute section) */}
      <div className='w-full max-w-[1100px] mb-8 md:mb-16 bg-[#FFFCED] border-2 border-[#ECD8A0] p-6 md:p-12 rounded-3xl shadow-sm'>
        <div className='text-center mb-10'>
          <span className='text-xs md:text-sm font-bold bg-[#ECD8A0] px-4 py-1 rounded-full text-brown uppercase tracking-wider'>
            MOMO-GRAPHY • OUR ART
          </span>
          <h2 className='text-[32px] md:text-[46px] font-semibold text-brown mt-3'>
            What makes our momos <span className='font-libre italic text-[#024535]'>unforgettable?</span>
          </h2>
          <p className='text-brown/80 max-w-[600px] mx-auto mt-2 text-sm md:text-base'>
            Every single dumpling is crafted with ancestral precision, balancing delicate wrappers with explosive savory juices.
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-4 gap-6 text-center'>
          {/* Step 1 */}
          <div className='bg-white p-5 rounded-2xl border border-[#ECD8A0]/70 flex flex-col items-center hover:shadow-md transition-shadow'>
            <div className='w-14 h-14 rounded-2xl bg-[#FFFCED] flex items-center justify-center mb-3 text-2xl border border-[#ECD8A0]'>
              🥟
            </div>
            <h3 className='font-bold text-brown text-lg mb-1'>24 Perfect Pleats</h3>
            <p className='text-xs text-brown/80 leading-relaxed'>
              Paper-thin wheat wrapper folded by hand to seal in aromatic savory broth without tearing.
            </p>
          </div>

          {/* Step 2 */}
          <div className='bg-white p-5 rounded-2xl border border-[#ECD8A0]/70 flex flex-col items-center hover:shadow-md transition-shadow'>
            <div className='w-14 h-14 rounded-2xl bg-[#FFFCED] flex items-center justify-center mb-3 text-2xl border border-[#ECD8A0]'>
              🌿
            </div>
            <h3 className='font-bold text-brown text-lg mb-1'>Himalayan Spices</h3>
            <p className='text-xs text-brown/80 leading-relaxed'>
              Tossed with wild Timur pepper, roasted cumin, sweet red onions, and hand-grated ginger.
            </p>
          </div>

          {/* Step 3 */}
          <div className='bg-white p-5 rounded-2xl border border-[#ECD8A0]/70 flex flex-col items-center hover:shadow-md transition-shadow'>
            <div className='w-14 h-14 rounded-2xl bg-[#FFFCED] flex items-center justify-center mb-3 text-2xl border border-[#ECD8A0]'>
              🎋
            </div>
            <h3 className='font-bold text-brown text-lg mb-1'>Bamboo Steamed</h3>
            <p className='text-xs text-brown/80 leading-relaxed'>
              Steamed in authentic bamboo baskets to infuse woodsy herbal aromatics into every bite.
            </p>
          </div>

          {/* Step 4 */}
          <div className='bg-white p-5 rounded-2xl border border-[#ECD8A0]/70 flex flex-col items-center hover:shadow-md transition-shadow'>
            <div className='w-14 h-14 rounded-2xl bg-[#FFFCED] flex items-center justify-center mb-3 text-2xl border border-[#ECD8A0]'>
              🌶️
            </div>
            <h3 className='font-bold text-brown text-lg mb-1'>Fiery Chutneys</h3>
            <p className='text-xs text-brown/80 leading-relaxed'>
              Served with roasted tomato-sesame achar and our famous blistering chili garlic dip.
            </p>
          </div>
        </div>
      </div>

      {/* 4. MENU SHOWCASE SECTION (Sticky left + scrollable right) */}
      <div className='w-full flex flex-col lg:flex-row items-start justify-between mb-8 md:mb-16 gap-8'>
        {/* Left sticky text */}
        <div className='w-full lg:w-[380px] font-inter lg:sticky lg:top-24'>
          <p className='text-[14px] font-semibold bg-[#ECD8A0] w-fit px-4 py-1 rounded-full text-brown mb-4'>
            MOMO MAGIC MENU
          </p>
          <h2 className='text-[34px] md:text-[52px] leading-[40px] md:leading-[58px] font-[500] text-brown mb-4'>
            Devour bliss,<br />
            <span className='font-libre font-medium italic text-[32px] md:text-[48px] text-[#024535]'>guaranteed!</span>
          </h2>
          <p className='text-[16px] md:text-[18px] leading-[26px] text-brown/90 mb-6'>
            From silky steamed classics to crunchy kurkure and rich jhol momo bowls — our menu promises pure euphoria in every bite.
          </p>
          
          <div className='space-y-3 mb-6 hidden lg:block'>
            <div className='flex items-center gap-2 text-sm text-brown font-medium'>
              <span className='text-[#D32F2F]'>🔥</span> Free chutney refills with every platter
            </div>
            <div className='flex items-center gap-2 text-sm text-brown font-medium'>
              <span className='text-[#024535]'>🌱</span> 100% vegetarian & vegan options available
            </div>
          </div>

          <Link to="/menu">
            <button className='button-variant flex items-center gap-2'>
              <span>View Full Menu</span>
              <span>🥟</span>
            </button>
          </Link>
        </div>

        {/* Right scrollable / grid cards */}
        <div className='w-full lg:w-[740px] grid grid-cols-1 sm:grid-cols-2 gap-6'>
          {FEATURED_MOMOS.slice(0, 4).map((momo, idx) => (
            <div 
              key={momo.id} 
              className={`bg-white rounded-2xl overflow-hidden border-2 border-[#ECD8A0] shadow-md hover:shadow-xl transition-all duration-300 flex flex-col ${
                idx === 1 ? 'sm:mt-8' : idx === 2 ? 'sm:-mt-4' : ''
              }`}
            >
              <div className='relative h-[220px] overflow-hidden group'>
                <img 
                  src={momo.image} 
                  alt={momo.name}
                  className='w-full h-full object-cover transition-transform duration-500 group-hover:scale-110'
                />
                <span className='absolute top-3 left-3 bg-[#ECD8A0] text-brown text-xs font-bold px-3 py-1 rounded-full shadow'>
                  {momo.badge}
                </span>
                <span className='absolute top-3 right-3 bg-white/90 text-[#D32F2F] text-xs font-bold px-2.5 py-1 rounded-full shadow'>
                  {momo.spiciness}
                </span>
              </div>
              <div className='p-5 flex-1 flex flex-col justify-between'>
                <div>
                  <div className='flex justify-between items-start mb-2'>
                    <h3 className='font-bold text-lg text-brown leading-tight'>{momo.name}</h3>
                    <span className='text-lg font-bold text-[#024535] ml-2'>{momo.price}</span>
                  </div>
                  <p className='text-xs text-brown/80 mb-3 leading-relaxed'>{momo.description}</p>
                </div>
                <div className='pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-brown/70'>
                  <span className='font-medium text-[#024535]'>{momo.chutney}</span>
                  <span className='font-bold'>{momo.pieces}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 5. EXPERIENCE SECTION (Dark Green signature section) */}
      <div className='w-full rounded-3xl bg-[#004233] text-[#F4FFE3] mb-8 md:mb-16 py-12 md:py-16 px-6 md:px-12 relative overflow-hidden shadow-2xl'>
        {/* Subtle decorative stickers */}
        <div className='absolute -bottom-10 -right-10 opacity-10 pointer-events-none'>
          <CuteDumpling size={220} />
        </div>

        <div className='text-center max-w-[700px] mx-auto mb-12'>
          <p className='text-xs md:text-sm font-bold bg-[#ECD8A0] w-fit px-4 py-1 rounded-full text-brown mb-3 mx-auto'>
            WHY WE'RE SPECIAL
          </p>
          <h2 className='text-[32px] md:text-[52px] leading-[40px] md:leading-[60px] font-[500]'>
            Experience the <span className='font-libre font-medium italic text-[#ECD8A0]'>Momo Magic</span>
          </h2>
          <p className='text-sm md:text-base text-[#F4FFE3]/80 mt-3'>
            We take pride in keeping traditional dumpling making alive while inventing bold, craveable modern flavors.
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
          {/* Card 1 */}
          <div className='bg-[#023327] p-7 rounded-2xl border border-[#ECD8A0]/20 flex flex-col items-start'>
            <div className='mb-4'>
              <CuteDumpling size={48} expression="happy" />
            </div>
            <h3 className='text-[22px] md:text-[26px] font-libre italic text-[#ECD8A0] mb-2'>
              Hand-Folded Daily
            </h3>
            <p className='text-[14px] leading-[22px] text-[#F4FFE3]/90'>
              Zero frozen shortcuts. Our dough is kneaded every morning and rolled paper-thin for the juiciest bite possible.
            </p>
          </div>

          {/* Card 2 */}
          <div className='bg-[#023327] p-7 rounded-2xl border border-[#ECD8A0]/20 flex flex-col items-start'>
            <div className='mb-4'>
              <CuteChili size={48} />
            </div>
            <h3 className='text-[22px] md:text-[26px] font-libre italic text-[#ECD8A0] mb-2'>
              Legendary Chutneys
            </h3>
            <p className='text-[14px] leading-[22px] text-[#F4FFE3]/90'>
              Stone-ground roasted tomato sesame achar, firecracker chili-garlic, and cooling herb yogurts made from scratch.
            </p>
          </div>

          {/* Card 3 */}
          <div className='bg-[#023327] p-7 rounded-2xl border border-[#ECD8A0]/20 flex flex-col items-start'>
            <div className='mb-4'>
              <BambooSteamer size={54} />
            </div>
            <h3 className='text-[22px] md:text-[26px] font-libre italic text-[#ECD8A0] mb-2'>
              Steamy Cute Ambiance
            </h3>
            <p className='text-[14px] leading-[22px] text-[#F4FFE3]/90'>
              A cozy, vibrant shop filled with the heavenly scent of steaming bamboo baskets and friendly smiles.
            </p>
          </div>
        </div>
      </div>

      {/* 6. TESTIMONIAL SECTION */}
      <div className='w-full flex flex-col lg:flex-row items-center justify-between mb-8 md:mb-16 gap-8'>
        <div className='w-full lg:w-[480px] h-[320px] md:h-[460px] relative rounded-3xl overflow-hidden shadow-xl border-2 border-[#ECD8A0] -rotate-1 md:-rotate-2'>
          <img 
            src="https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=800&q=80" 
            className='w-full h-full object-cover' 
            alt="Customer enjoying pan-fried kothey momos" 
          />
          <div className='absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm p-3 rounded-2xl shadow flex items-center gap-2'>
            <CuteDumpling size={38} expression="eating" />
            <span className='text-xs font-bold text-brown'>⭐ 4.9/5 from 1,200+ Reviews</span>
          </div>
        </div>

        <div className='w-full lg:w-[600px] font-inter text-center lg:text-left'>
          <span className='text-[13px] md:text-[15px] font-semibold bg-[#ECD8A0] w-fit px-4 py-1 rounded-full text-brown mb-4 inline-block'>
            WHAT MOMO LOVERS ARE SAYING
          </span>

          <p className='text-[20px] md:text-[26px] font-libre italic leading-[30px] md:leading-[38px] text-brown mb-6'>
            "{REVIEWS[selectedReview].quote}"
          </p>

          <p className='text-[18px] md:text-[20px] font-bold text-brown'>
            — {REVIEWS[selectedReview].author}
          </p>
          <p className='text-xs text-brown/70 mb-6'>
            {REVIEWS[selectedReview].role}
          </p>

          {/* Review Switcher Dots */}
          <div className='flex items-center justify-center lg:justify-start gap-2'>
            {REVIEWS.map((_, i) => (
              <button
                key={i}
                onClick={() => setSelectedReview(i)}
                className={`h-2.5 rounded-full transition-all ${
                  selectedReview === i ? 'w-8 bg-[#024535]' : 'w-2.5 bg-[#ECD8A0]'
                }`}
                aria-label={`Show review ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Booking Dialog Modal */}
      <BookingDialog isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </div>
  );
};

export default Home;
