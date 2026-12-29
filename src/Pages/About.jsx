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
            <span className='text-[13px] md:text-[15px] font-bold tracking-wider uppercase'>OUR STORY</span>
          </div>

          <h1 className='text-[40px] md:text-[76px] leading-[48px] md:leading-[84px] font-[500] text-brown mb-6'>
            More than just<br />
            <span className='font-libre font-medium italic text-[#024535]'>a momo shop</span>
          </h1>

          <p className='text-[16px] md:text-[20px] leading-[26px] md:leading-[32px] text-brown/90 mb-6 max-w-[520px] mx-auto lg:mx-0'>
            Started in 2018 with a single steamer cart and a family recipe near Dadar, Momo Magic is now a favorite hangout in Bandra West for soft, hot momos and spicy chutney.
          </p>

          <div className='flex items-center justify-center lg:justify-start gap-4'>
            <JuicyBadge text="FRESH DAILY" subtext="MADE BY HAND" />
            <JuicyBadge text="REAL SPICES" subtext="NO MSG" />
          </div>
        </div>

        {/* Hero Image */}
        <div className='w-full lg:w-[520px] relative flex justify-center items-center'>
          <div className='w-full max-w-[480px] h-[340px] md:h-[480px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white rotate-2'>
            <img 
              src="https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=1000&q=80" 
              className='w-full h-full object-cover' 
              alt="Fresh momos being folded by hand" 
            />
          </div>
          {/* Floating Sticker */}
          <div className='absolute -bottom-6 -left-4 bg-white/95 p-3 rounded-2xl shadow-xl border-2 border-[#ECD8A0] flex items-center gap-3 animate-float-subtle'>
            <BambooSteamer size={52} />
            <div>
              <p className='text-xs font-bold text-brown'>Bamboo Steamed</p>
              <p className='text-[10px] text-brown/70'>Soft, Hot & Fresh</p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. OUR PHILOSOPHY SECTION (Dark green background) */}
      <div className='w-full rounded-3xl bg-[#004233] text-[#F4FFE3] mb-8 md:mb-16 py-12 md:py-16 px-6 md:px-12 relative overflow-hidden shadow-2xl'>
        <div className='container mx-auto flex flex-col lg:flex-row items-center justify-between gap-10'>
          <div className='w-full lg:w-[540px] text-center lg:text-left'>
            <span className='text-[13px] md:text-[15px] font-bold bg-[#ECD8A0] px-4 py-1.5 rounded-full text-brown mb-4 inline-block'>
              WHAT WE BELIEVE
            </span>

            <h2 className='text-[32px] md:text-[52px] leading-[40px] md:leading-[60px] font-[500] text-[#F4FFE3] mb-4'>
              Good food made<br />
              <span className='font-libre font-medium italic text-[30px] md:text-[50px] text-[#ECD8A0]'>with love & care</span>
            </h2>

            <p className='text-[16px] md:text-[19px] leading-[26px] md:leading-[32px] text-[#F4FFE3]/90 mb-6'>
              We keep things honest and simple: fresh veggies and chicken, clean kitchen habits, and a warm smile for every customer who walks in.
            </p>
          </div>

          <div className='w-full lg:w-[520px] grid grid-cols-1 sm:grid-cols-2 gap-4'>
            <div className='bg-[#174a37] p-5 rounded-2xl border border-[#ECD8A0]/20'>
              <div className='text-3xl mb-2'>🥟</div>
              <h3 className='font-bold mb-1 text-[#ECD8A0]'>Folded by Hand</h3>
              <p className='text-xs text-[#F4FFE3]/80 leading-relaxed'>
                Every momo is folded carefully by hand so it stays juicy and soft when steamed.
              </p>
            </div>

            <div className='bg-[#174a37] p-5 rounded-2xl border border-[#ECD8A0]/20'>
              <div className='text-3xl mb-2'>🌿</div>
              <h3 className='font-bold mb-1 text-[#ECD8A0]'>Clean, Fresh Food</h3>
              <p className='text-xs text-[#F4FFE3]/80 leading-relaxed'>
                Fresh veggies, quality chicken, and no artificial colors or preservatives.
              </p>
            </div>

            <div className='bg-[#174a37] p-5 rounded-2xl border border-[#ECD8A0]/20 sm:col-span-2'>
              <h3 className='font-bold mb-1 text-[#ECD8A0] flex items-center gap-2'>
                <span>🎋 Eco-Friendly Packing</span>
              </h3>
              <p className='text-xs text-[#F4FFE3]/80 leading-relaxed'>
                We steam in natural bamboo baskets and pack takeaway orders in neat, plastic-free boxes that keep momos hot.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 3. MEET THE CHEFS & TEAM */}
      <div className='w-full mb-8 md:mb-16'>
        <div className='text-center mb-12'>
          <span className='text-[13px] md:text-[15px] font-bold bg-[#ECD8A0] px-4 py-1.5 rounded-full text-brown uppercase tracking-wider'>
            MEET OUR TEAM
          </span>
          <h2 className='text-[32px] md:text-[50px] leading-[40px] md:leading-[58px] font-[500] text-brown mt-3'>
            The people behind <span className='font-libre font-medium italic text-[#024535]'>the taste</span>
          </h2>
        </div>
        
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
          {/* Member 1 */}
          <div className='bg-white p-6 rounded-2xl border-2 border-[#ECD8A0] shadow-sm flex flex-col items-center text-center'>
            <div className='w-full h-[280px] rounded-xl overflow-hidden mb-4 relative'>
              <img 
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=600&q=80" 
                className='w-full h-full object-cover' 
                alt="Head Chef Tenzin Dorjee" 
              />
              <span className='absolute bottom-3 right-3 bg-[#024535] text-[#ECD8A0] text-xs font-bold px-2.5 py-1 rounded-full'>
                Head Chef
              </span>
            </div>
            <h3 className='text-[22px] font-bold text-brown'>Tenzin Dorjee</h3>
            <p className='text-sm text-[#024535] font-semibold mb-2'>Head Chef & Co-Founder</p>
            <p className='text-xs text-brown/80 leading-relaxed italic'>
              "Making good momos takes patience. Every piece should feel soft, warm, and full of taste."
            </p>
          </div>

          {/* Member 2 */}
          <div className='bg-white p-6 rounded-2xl border-2 border-[#ECD8A0] shadow-sm flex flex-col items-center text-center'>
            <div className='w-full h-[280px] rounded-xl overflow-hidden mb-4 relative'>
              <img 
                src="https://images.unsplash.com/photo-1583394293214-28ded15ee548?auto=format&fit=crop&w=600&q=80" 
                className='w-full h-full object-cover' 
                alt="Chutney Specialist Maya Shrestha" 
              />
              <span className='absolute bottom-3 right-3 bg-[#D32F2F] text-white text-xs font-bold px-2.5 py-1 rounded-full'>
                Chutney Lead
              </span>
            </div>
            <h3 className='text-[22px] font-bold text-brown'>Maya Shrestha</h3>
            <p className='text-sm text-[#024535] font-semibold mb-2'>Chutney & Masala Head</p>
            <p className='text-xs text-brown/80 leading-relaxed italic'>
              "Momos are incomplete without great chutney. Our spicy red dip is made fresh every single day!"
            </p>
          </div>

          {/* Member 3 */}
          <div className='bg-white p-6 rounded-2xl border-2 border-[#ECD8A0] shadow-sm flex flex-col items-center text-center'>
            <div className='w-full h-[280px] rounded-xl overflow-hidden mb-4 relative'>
              <img 
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80" 
                className='w-full h-full object-cover' 
                alt="Store Manager Rohan Kulkarni" 
              />
              <span className='absolute bottom-3 right-3 bg-[#ECD8A0] text-brown text-xs font-bold px-2.5 py-1 rounded-full'>
                Store Lead
              </span>
            </div>
            <h3 className='text-[22px] font-bold text-brown'>Rohan Kulkarni</h3>
            <p className='text-sm text-[#024535] font-semibold mb-2'>Store Manager</p>
            <p className='text-xs text-brown/80 leading-relaxed italic'>
              "Seeing people smile after their first bite of hot jhol momo is what makes our day."
            </p>
          </div>
        </div>
      </div>

      {/* 4. MILESTONES & JOURNEY */}
      <div className='w-full flex flex-col lg:flex-row items-center justify-between mb-8 md:mb-16 gap-10'>
        <div className='w-full lg:w-[580px]'>
          <span className='text-[13px] md:text-[15px] font-semibold bg-[#ECD8A0] w-fit px-4 py-1 rounded-full text-brown mb-4 inline-block'>
            OUR JOURNEY
          </span>
          <h2 className='text-[32px] md:text-[50px] leading-[40px] md:leading-[58px] font-[500] text-brown mb-6'>
            How we <span className='font-libre font-medium italic text-[#024535]'>grew</span>
          </h2>
          
          <div className='space-y-4'>
            <div className='border-l-4 border-[#024535] pl-4 py-1.5 bg-[#FFFCED] rounded-r-lg'>
              <p className='font-bold text-brown text-base'>2018 — Our First Small Cart</p>
              <p className='text-xs md:text-sm text-brown/80'>Started with one steamer basket at a busy evening lane in Dadar.</p>
            </div>
            <div className='border-l-4 border-[#ECD8A0] pl-4 py-1.5 bg-[#FFFCED] rounded-r-lg'>
              <p className='font-bold text-brown text-base'>2020 — First Shop in Bandra</p>
              <p className='text-xs md:text-sm text-brown/80'>Opened our cozy shop on Hill Road, Bandra West, Mumbai.</p>
            </div>
            <div className='border-l-4 border-[#024535] pl-4 py-1.5 bg-[#FFFCED] rounded-r-lg'>
              <p className='font-bold text-brown text-base'>2022 — Local Favorite</p>
              <p className='text-xs md:text-sm text-brown/80'>Loved by foodies from Andheri, Bandra, and Dadar — over 1,50,000 plates served!</p>
            </div>
            <div className='border-l-4 border-[#ECD8A0] pl-4 py-1.5 bg-[#FFFCED] rounded-r-lg'>
              <p className='font-bold text-brown text-base'>Today — Live Party Catering</p>
              <p className='text-xs md:text-sm text-brown/80'>Setting up hot momo stalls for parties across Mumbai, Thane, and Navi Mumbai.</p>
            </div>
          </div>
        </div>
        
        {/* Join our team CTA box */}
        <div className='w-full lg:w-[480px] bg-[#004233] text-[#F4FFE3] p-8 md:p-10 rounded-3xl shadow-xl flex flex-col justify-between'>
          <div>
            <div className='flex items-center gap-3 mb-4'>
              <CuteDumpling size={48} expression="happy" />
              <h3 className='text-[26px] md:text-[32px] font-libre italic text-[#ECD8A0]'>Work With Us</h3>
            </div>
            <p className='text-sm md:text-base leading-relaxed text-[#F4FFE3]/90 mb-6'>
              Love good food and friendly people? We're always looking for hardworking cooks and helpers for our Bandra shop.
            </p>
          </div>
          <button className='button-variant bg-[#ECD8A0] text-brown font-bold hover:bg-[#F4E6B0] w-full'>
            Join Momo Magic 🥟
          </button>
        </div>
      </div>
    </div>
  );
};

export default About;
