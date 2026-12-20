import React from 'react';
import { CuteDumpling, BambooSteamer, CuteChili, JuicyBadge } from '../components/MomoStickers';

const About = () => {
  return (
    <div className='w-full flex flex-col items-center justify-center gap-8 md:gap-14 py-8 md:py-16 px-4 md:px-8 max-w-[1280px] mx-auto font-inter'>
      
      {/* 1. HERO SECTION */}
      <div className='w-full flex flex-col lg:flex-row items-center justify-between mb-8 md:mb-16 gap-10'>
        <div className='w-full lg:w-[580px] text-center lg:text-left'>
          <div className='inline-flex items-center gap-2 bg-[#ECD8A0] px-4 py-1.5 rounded-full text-brown mb-4 shadow-sm'>
            <CuteDumpling size={24} expression="happy" />
            <span className='text-[13px] md:text-[15px] font-bold tracking-wider uppercase'>OUR HIMALAYAN STORY</span>
          </div>

          <h1 className='text-[40px] md:text-[76px] leading-[48px] md:leading-[84px] font-[500] text-brown mb-6'>
            More than just<br />
            <span className='font-libre font-medium italic text-[#024535]'>a dumpling shop</span>
          </h1>

          <p className='text-[16px] md:text-[20px] leading-[26px] md:leading-[32px] text-brown/90 mb-6 max-w-[520px] mx-auto lg:mx-0'>
            Founded in 2018, Momo Magic started with a single bamboo steamer and our grandmother’s secret spice blend in Melbourne. Today, we're a beloved local haven celebrated for steamy authenticity, fiery chutneys, and heartwarming hospitality.
          </p>

          <div className='flex items-center justify-center lg:justify-start gap-4'>
            <JuicyBadge text="100% ARTISANAL" subtext="PLEATED DAILY" />
            <JuicyBadge text="HERITAGE SPICES" subtext="ZERO MSG" />
          </div>
        </div>

        {/* Hero Image */}
        <div className='w-full lg:w-[520px] relative flex justify-center items-center'>
          <div className='w-full max-w-[480px] h-[340px] md:h-[480px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white rotate-2'>
            <img 
              src="https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=1000&q=80" 
              className='w-full h-full object-cover' 
              alt="Artisanal momo dumplings being hand folded" 
            />
          </div>
          {/* Floating Sticker */}
          <div className='absolute -bottom-6 -left-4 bg-white/95 p-3 rounded-2xl shadow-xl border-2 border-[#ECD8A0] flex items-center gap-3 animate-float-subtle'>
            <BambooSteamer size={52} />
            <div>
              <p className='text-xs font-bold text-brown'>Bamboo Steamed</p>
              <p className='text-[10px] text-brown/70'>Natural Wood Infusion</p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. OUR PHILOSOPHY SECTION (Dark green background) */}
      <div className='w-full rounded-3xl bg-[#004233] text-[#F4FFE3] mb-8 md:mb-16 py-12 md:py-16 px-6 md:px-12 relative overflow-hidden shadow-2xl'>
        <div className='container mx-auto flex flex-col lg:flex-row items-center justify-between gap-10'>
          <div className='w-full lg:w-[540px] text-center lg:text-left'>
            <span className='text-[13px] md:text-[15px] font-bold bg-[#ECD8A0] px-4 py-1.5 rounded-full text-brown mb-4 inline-block'>
              OUR CULINARY PHILOSOPHY
            </span>

            <h2 className='text-[32px] md:text-[52px] leading-[40px] md:leading-[60px] font-[500] text-[#F4FFE3] mb-4'>
              Dumplings with<br />
              <span className='font-libre font-medium italic text-[30px] md:text-[50px] text-[#ECD8A0]'>heart & conscience</span>
            </h2>

            <p className='text-[16px] md:text-[19px] leading-[26px] md:leading-[32px] text-[#F4FFE3]/90 mb-6'>
              We believe great food starts with respect: respect for ancestral recipes, respect for the farmers who grow our ingredients, and respect for every guest who sits at our tables.
            </p>
          </div>

          <div className='w-full lg:w-[520px] grid grid-cols-1 sm:grid-cols-2 gap-4'>
            <div className='bg-[#174a37] p-5 rounded-2xl border border-[#ECD8A0]/20'>
              <div className='text-3xl mb-2'>🥟</div>
              <h3 className='font-bold mb-1 text-[#ECD8A0]'>Artisan 24-Pleat Fold</h3>
              <p className='text-xs text-[#F4FFE3]/80 leading-relaxed'>
                Every dumpling is sealed with exactly 24 delicate pleats to lock in savory juices without tearing.
              </p>
            </div>

            <div className='bg-[#174a37] p-5 rounded-2xl border border-[#ECD8A0]/20'>
              <div className='text-3xl mb-2'>🌿</div>
              <h3 className='font-bold mb-1 text-[#ECD8A0]'>100% Clean Ingredients</h3>
              <p className='text-xs text-[#F4FFE3]/80 leading-relaxed'>
                Free-range poultry, crisp farm veggies, cold-pressed sesame oil, and no artificial colorings or preservatives.
              </p>
            </div>

            <div className='bg-[#174a37] p-5 rounded-2xl border border-[#ECD8A0]/20 sm:col-span-2'>
              <h3 className='font-bold mb-1 text-[#ECD8A0] flex items-center gap-2'>
                <span>🎋 Sustainability & Bamboo Steam</span>
              </h3>
              <p className='text-xs text-[#F4FFE3]/80 leading-relaxed'>
                All our momos are steamed in 100% renewable natural bamboo. Our takeaway packaging is 100% plastic-free and biodegradable, keeping our planet as happy as our bellies!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 3. MEET THE CHEFS & TEAM */}
      <div className='w-full mb-8 md:mb-16'>
        <div className='text-center mb-12'>
          <span className='text-[13px] md:text-[15px] font-bold bg-[#ECD8A0] px-4 py-1.5 rounded-full text-brown uppercase tracking-wider'>
            MEET THE ARTISANS
          </span>
          <h2 className='text-[32px] md:text-[50px] leading-[40px] md:leading-[58px] font-[500] text-brown mt-3'>
            The faces behind <span className='font-libre font-medium italic text-[#024535]'>the magic</span>
          </h2>
        </div>
        
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
          {/* Member 1 */}
          <div className='bg-white p-6 rounded-2xl border-2 border-[#ECD8A0] shadow-sm flex flex-col items-center text-center'>
            <div className='w-full h-[280px] rounded-xl overflow-hidden mb-4 relative'>
              <img 
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=600&q=80" 
                className='w-full h-full object-cover' 
                alt="Head Dumpling Chef Tenzin Dorjee" 
              />
              <span className='absolute bottom-3 right-3 bg-[#024535] text-[#ECD8A0] text-xs font-bold px-2.5 py-1 rounded-full'>
                Head Chef
              </span>
            </div>
            <h3 className='text-[22px] font-bold text-brown'>Tenzin Dorjee</h3>
            <p className='text-sm text-[#024535] font-semibold mb-2'>Master Dumpling Craftsman & Co-Founder</p>
            <p className='text-xs text-brown/80 leading-relaxed italic'>
              "Dumpling craft is a meditation. Folded with care, each momo carries warmth, memories, and ancestral Himalayan soul."
            </p>
          </div>

          {/* Member 2 */}
          <div className='bg-white p-6 rounded-2xl border-2 border-[#ECD8A0] shadow-sm flex flex-col items-center text-center'>
            <div className='w-full h-[280px] rounded-xl overflow-hidden mb-4 relative'>
              <img 
                src="https://images.unsplash.com/photo-1583394293214-28ded15ee548?auto=format&fit=crop&w=600&q=80" 
                className='w-full h-full object-cover' 
                alt="Chutney Alchemist Maya Shrestha" 
              />
              <span className='absolute bottom-3 right-3 bg-[#D32F2F] text-white text-xs font-bold px-2.5 py-1 rounded-full'>
                Chutney Lead
              </span>
            </div>
            <h3 className='text-[22px] font-bold text-brown'>Maya Shrestha</h3>
            <p className='text-sm text-[#024535] font-semibold mb-2'>Chutney Alchemist & Spice Specialist</p>
            <p className='text-xs text-brown/80 leading-relaxed italic'>
              "A momo without great chutney is like a story without words. Our slow-roasted firecracker red dip is my love letter to spice!"
            </p>
          </div>

          {/* Member 3 */}
          <div className='bg-white p-6 rounded-2xl border-2 border-[#ECD8A0] shadow-sm flex flex-col items-center text-center'>
            <div className='w-full h-[280px] rounded-xl overflow-hidden mb-4 relative'>
              <img 
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80" 
                className='w-full h-full object-cover' 
                alt="General Manager Liam Nguyen" 
              />
              <span className='absolute bottom-3 right-3 bg-[#ECD8A0] text-brown text-xs font-bold px-2.5 py-1 rounded-full'>
                Store Lead
              </span>
            </div>
            <h3 className='text-[22px] font-bold text-brown'>Liam Nguyen</h3>
            <p className='text-sm text-[#024535] font-semibold mb-2'>Hospitality & Customer Experience Director</p>
            <p className='text-xs text-brown/80 leading-relaxed italic'>
              "The moment someone bites into their first jhol momo and smiles with delight — that's why we open our doors every single day."
            </p>
          </div>
        </div>
      </div>

      {/* 4. MILESTONES & JOURNEY */}
      <div className='w-full flex flex-col lg:flex-row items-center justify-between mb-8 md:mb-16 gap-10'>
        <div className='w-full lg:w-[580px]'>
          <span className='text-[13px] md:text-[15px] font-semibold bg-[#ECD8A0] w-fit px-4 py-1 rounded-full text-brown mb-4 inline-block'>
            OUR EVOLUTION
          </span>
          <h2 className='text-[32px] md:text-[50px] leading-[40px] md:leading-[58px] font-[500] text-brown mb-6'>
            Milestones & <span className='font-libre font-medium italic text-[#024535]'>steamy memories</span>
          </h2>
          
          <div className='space-y-4'>
            <div className='border-l-4 border-[#024535] pl-4 py-1.5 bg-[#FFFCED] rounded-r-lg'>
              <p className='font-bold text-brown text-base'>2018 — The Wooden Cart</p>
              <p className='text-xs md:text-sm text-brown/80'>Started with one bamboo steamer basket at Melbourne's Queen Victoria Night Market.</p>
            </div>
            <div className='border-l-4 border-[#ECD8A0] pl-4 py-1.5 bg-[#FFFCED] rounded-r-lg'>
              <p className='font-bold text-brown text-base'>2020 — Flagship Momo Parlor</p>
              <p className='text-xs md:text-sm text-brown/80'>Opened our permanent cozy home on Dumpling Lane in Melbourne CBD.</p>
            </div>
            <div className='border-l-4 border-[#024535] pl-4 py-1.5 bg-[#FFFCED] rounded-r-lg'>
              <p className='font-bold text-brown text-base'>2022 — Best Dumpling Award</p>
              <p className='text-xs md:text-sm text-brown/80'>Voted "Best Street-Style Dumplings in Victoria" with over 150,000 momos devoured!</p>
            </div>
            <div className='border-l-4 border-[#ECD8A0] pl-4 py-1.5 bg-[#FFFCED] rounded-r-lg'>
              <p className='font-bold text-brown text-base'>Today — Live Event Catering</p>
              <p className='text-xs md:text-sm text-brown/80'>Bringing live steaming stations, kurkure crunch bars, and party platters across Victoria.</p>
            </div>
          </div>
        </div>
        
        {/* Join our team CTA box */}
        <div className='w-full lg:w-[480px] bg-[#004233] text-[#F4FFE3] p-8 md:p-10 rounded-3xl shadow-xl flex flex-col justify-between'>
          <div>
            <div className='flex items-center gap-3 mb-4'>
              <CuteDumpling size={48} expression="happy" />
              <h3 className='text-[26px] md:text-[32px] font-libre italic text-[#ECD8A0]'>Join Our Family</h3>
            </div>
            <p className='text-sm md:text-base leading-relaxed text-[#F4FFE3]/90 mb-6'>
              Passionate about great food, vibrant hospitality, and spreading the joy of authentic Himalayan dumplings? We're always welcoming passionate cooks and floor hosts!
            </p>
          </div>
          <button className='button-variant bg-[#ECD8A0] text-brown font-bold hover:bg-[#F4E6B0] w-full'>
            Careers at Momo Magic 🥟
          </button>
        </div>
      </div>
    </div>
  );
};

export default About;
