import React, { useState } from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';
import { CuteDumpling, BambooSteamer, CuteChili, JuicyBadge } from '../components/MomoStickers';

const Contact = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    topic: 'general',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ firstName: '', lastName: '', email: '', topic: 'general', message: '' });
    }, 3500);
  };

  return (
    <div className='w-full flex flex-col items-center justify-center gap-8 md:gap-14 py-8 md:py-16 px-4 md:px-8 max-w-[1280px] mx-auto font-inter'>
      
      {/* 1. HERO SECTION */}
      <div className='w-full text-center max-w-[750px] mx-auto'>
        <div className='inline-flex items-center gap-2 bg-[#ECD8A0] px-4 py-1.5 rounded-full text-brown mb-4 shadow-sm'>
          <CuteDumpling size={24} expression="happy" />
          <span className='text-[13px] md:text-[15px] font-bold tracking-wider uppercase'>CONNECT WITH OUR TEAM</span>
        </div>

        <h1 className='text-[40px] md:text-[76px] leading-[48px] md:leading-[84px] font-[500] text-brown mb-4'>
          Contact, connect,<br />
          <span className='font-libre font-medium italic text-[#024535]'>and feast! 🥟</span>
        </h1>

        <div className='w-28 h-1 bg-[#ECD8A0] mx-auto mb-6 rounded-full'></div>

        <p className='text-[18px] md:text-[22px] leading-[28px] md:leading-[34px] text-brown/90 max-w-[680px] mx-auto'>
          Got questions about our ingredients, want to book a large celebration, or crave catering details? We're here for you!
        </p>
      </div>

      {/* 2. CONTACT INFO CARDS (Preserved 3-card layout & styling) */}
      <div className='w-full grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 md:mb-12'>
        {/* Email Card */}
        <div className='bg-[#F8F5EC] p-8 rounded-2xl flex flex-col items-center text-center border-2 border-[#ECD8A0] shadow-sm hover:shadow-md transition-shadow'>
          <div className='bg-[#ECD8A0] p-4 rounded-full mb-4'>
            <FaEnvelope className='text-brown text-2xl' />
          </div>
          <h3 className='text-[22px] font-bold text-brown mb-2'>Email us</h3>
          <p className='text-xs text-brown/70 mb-2'>Questions & Catering quotes</p>
          <a href='mailto:hello@momomagic.com.au' className='text-[18px] font-semibold text-[#004233] hover:underline'>
            hello@momomagic.com.au
          </a>
        </div>

        {/* Phone Card */}
        <div className='bg-[#F8F5EC] p-8 rounded-2xl flex flex-col items-center text-center border-2 border-[#ECD8A0] shadow-sm hover:shadow-md transition-shadow'>
          <div className='bg-[#ECD8A0] p-4 rounded-full mb-4'>
            <FaPhone className='text-brown text-2xl' />
          </div>
          <h3 className='text-[22px] font-bold text-brown mb-2'>Call us</h3>
          <p className='text-xs text-brown/70 mb-2'>Hot pickup & reservations</p>
          <a href='tel:+61398765432' className='text-[18px] font-semibold text-[#004233] hover:underline'>
            +61 3 9876 5432
          </a>
        </div>

        {/* Location Card */}
        <div className='bg-[#F8F5EC] p-8 rounded-2xl flex flex-col items-center text-center border-2 border-[#ECD8A0] shadow-sm hover:shadow-md transition-shadow'>
          <div className='bg-[#ECD8A0] p-4 rounded-full mb-4'>
            <FaMapMarkerAlt className='text-brown text-2xl' />
          </div>
          <h3 className='text-[22px] font-bold text-brown mb-2'>Find our shop</h3>
          <p className='text-xs text-brown/70 mb-2'>Open 7 Days • 11:30 AM – 10:30 PM</p>
          <p className='text-[16px] font-semibold text-brown'>
            42 Dumpling Lane, CBD<br />
            Melbourne, VIC 3000
          </p>
        </div>
      </div>

      {/* 3. CONTACT FORM SECTION */}
      <div className='w-full max-w-[850px] bg-[#F8F5EC] p-8 md:p-12 rounded-3xl mb-8 md:mb-12 border-2 border-[#ECD8A0] shadow-md'>
        <div className='text-center mb-8'>
          <div className='flex justify-center mb-2'>
            <CuteDumpling size={48} expression="wink" />
          </div>
          <h2 className='text-[30px] md:text-[38px] font-[500] text-brown'>
            Send us a message
          </h2>
          <p className='text-sm text-brown/80 mt-1'>
            We typically respond within 2 to 4 business hours with steaming hot solutions!
          </p>
        </div>
        
        {formSubmitted ? (
          <div className='p-8 bg-white rounded-2xl border-2 border-[#024535] text-center flex flex-col items-center'>
            <CuteDumpling size={64} expression="happy" className="animate-bounce" />
            <h3 className='text-2xl font-bold text-[#024535] mt-4'>Message Received! 🥟🎉</h3>
            <p className='text-sm text-brown/80 mt-2 max-w-[450px]'>
              Thank you for reaching out to Momo Magic! Our team is reviewing your note and will get back to you shortly.
            </p>
          </div>
        ) : (
          <form className='space-y-6' onSubmit={handleSubmit}>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
              <div>
                <label htmlFor='firstName' className='block text-brown mb-2 font-semibold text-sm'>
                  First Name <span className='text-[#D32F2F]'>*</span>
                </label>
                <input
                  type='text'
                  id='firstName'
                  required
                  value={formData.firstName}
                  onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                  className='w-full px-4 py-3 border border-[#E0D8C0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#004233] bg-white text-brown'
                  placeholder='e.g. Maya'
                />
              </div>
              
              <div>
                <label htmlFor='lastName' className='block text-brown mb-2 font-semibold text-sm'>
                  Last Name <span className='text-[#D32F2F]'>*</span>
                </label>
                <input
                  type='text'
                  id='lastName'
                  required
                  value={formData.lastName}
                  onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                  className='w-full px-4 py-3 border border-[#E0D8C0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#004233] bg-white text-brown'
                  placeholder='e.g. Shrestha'
                />
              </div>
            </div>
            
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
              <div>
                <label htmlFor='email' className='block text-brown mb-2 font-semibold text-sm'>
                  Email Address <span className='text-[#D32F2F]'>*</span>
                </label>
                <input
                  type='email'
                  id='email'
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className='w-full px-4 py-3 border border-[#E0D8C0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#004233] bg-white text-brown'
                  placeholder='maya@example.com'
                />
              </div>

              <div>
                <label htmlFor='topic' className='block text-brown mb-2 font-semibold text-sm'>
                  What can we help you with?
                </label>
                <select
                  id='topic'
                  value={formData.topic}
                  onChange={(e) => setFormData({...formData, topic: e.target.value})}
                  className='w-full px-4 py-3 border border-[#E0D8C0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#004233] bg-white text-brown'
                >
                  <option value='general'>General Questions</option>
                  <option value='catering'>Party Catering & Live Station</option>
                  <option value='table'>Table Reservation</option>
                  <option value='dietary'>Dietary / Allergen Questions</option>
                  <option value='feedback'>Love & Feedback ❤️</option>
                </select>
              </div>
            </div>
            
            <div>
              <label htmlFor='message' className='block text-brown mb-2 font-semibold text-sm'>
                Your Message <span className='text-[#D32F2F]'>*</span>
              </label>
              <textarea
                id='message'
                rows='5'
                required
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className='w-full px-4 py-3 border border-[#E0D8C0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#004233] bg-white text-brown'
                placeholder='Tell us your requirements, event date, guest count, or any special cravings...'
              ></textarea>
            </div>
            
            <div className='flex justify-center pt-2'>
              <button
                type='submit'
                className='button-variant bg-[#004233] text-[#ECD8A0] hover:bg-[#003325] px-10 py-3.5 text-[18px] font-bold flex items-center gap-3 shadow-md'
              >
                <FaPaperPlane />
                <span>Send Message</span>
                <span>🥟</span>
              </button>
            </div>
          </form>
        )}
      </div>

      {/* 4. CTA BANNER (Replaced template promo with Store visit / Hotline banner) */}
      <div className='w-full max-w-[850px] bg-[#004233] text-[#F4FFE3] p-8 md:p-12 rounded-3xl text-center border-2 border-[#ECD8A0] shadow-xl'>
        <div className='flex items-center justify-center gap-2 mb-3'>
          <CuteChili size={36} />
          <span className='text-xs font-bold text-[#ECD8A0] uppercase tracking-wider'>HOT & STEAMY PICKUP</span>
        </div>
        <h2 className='text-[30px] md:text-[38px] font-[500] mb-3 text-white'>
          Craving momos right now?
        </h2>
        <p className='text-sm md:text-base mb-6 max-w-[580px] mx-auto text-[#F4FFE3]/90'>
          Walk into our Melbourne CBD shop or call ahead for 15-minute express pickup in hot bamboo insulated boxes!
        </p>
        <a href='tel:+61398765432'>
          <button className='button-variant bg-[#ECD8A0] text-brown hover:bg-[#F4E6B0] px-8 py-3 text-[18px] font-bold shadow-md'>
            Call for Takeaway: +61 3 9876 5432
          </button>
        </a>
      </div>
    </div>
  );
};

export default Contact;
