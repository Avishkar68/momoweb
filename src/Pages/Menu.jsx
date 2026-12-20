import React, { useState } from 'react';
import { FaFire, FaLeaf, FaArrowRight, FaWineBottle } from 'react-icons/fa';
import { CuteDumpling, BambooSteamer, CuteChili, ChutneyDip, JuicyBadge } from '../components/MomoStickers';
import { BEVERAGES, CHUTNEYS } from '../data/momoData';
import { Link } from 'react-router-dom';

const Menu = () => {
  const [activeTab, setActiveTab] = useState('all');

  const steamedItems = [
    {
      id: 's1',
      name: 'Classic Steamed Veg Momos',
      price: '$12.90',
      pieces: '8 pcs',
      category: 'steamed',
      spice: 'Mild 🌿',
      type: 'veg',
      image: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=600&q=80',
      description: 'Hand-pleated dumplings stuffed with finely minced cabbage, carrots, spring onions, paneer, and Himalayan aromatics.',
      dip: 'Firecracker Red Chili & Sesame Achar'
    },
    {
      id: 's2',
      name: 'Juicy Chicken Broth Momos',
      price: '$14.90',
      pieces: '8 pcs',
      category: 'steamed',
      spice: 'Medium 🌶️',
      type: 'non-veg',
      image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80',
      description: 'Farm-fresh tender minced chicken infused with roasted garlic, ginger, and our secret Himalayan mountain broth that bursts with every bite.',
      dip: 'Signature Himalayan Spicy Tomato Dip'
    },
    {
      id: 's3',
      name: 'Spiced Paneer Tikka Momos',
      price: '$13.90',
      pieces: '8 pcs',
      category: 'steamed',
      spice: 'Medium 🌶️',
      type: 'veg',
      image: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=600&q=80',
      description: 'Crumpled artisanal cottage cheese marinated in roasted gram flour, crushed coriander seeds, and fenugreek leaves.',
      dip: 'Cooling Mint & Garlic Yogurt Dip'
    },
    {
      id: 's4',
      name: 'Wild Mushroom & Truffle Momos',
      price: '$16.50',
      pieces: '8 pcs',
      category: 'steamed',
      spice: 'Mild 🌿',
      type: 'veg',
      image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=600&q=80',
      description: 'Finely diced shiitake and button mushrooms slow-sautéed with black pepper, roasted shallots, and a delicate white truffle oil drizzle.',
      dip: 'Sweet Garlic Soy Sesame Dip'
    }
  ];

  const friedKotheyItems = [
    {
      id: 'f1',
      name: 'Crispy Bottom Kothey Momos',
      price: '$15.50',
      pieces: '8 pcs',
      category: 'crispy',
      spice: 'Medium 🌶️',
      type: 'choice',
      image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=600&q=80',
      description: 'Half-steamed then pan-seared to golden crackling perfection on a flat griddle with sesame oil. Super juicy top, crunchy bottom!',
      dip: 'Spicy Schezwan Garlic Sauce'
    },
    {
      id: 'f2',
      name: 'Super Crunchy Kurkure Momos',
      price: '$15.90',
      pieces: '6 pcs',
      category: 'crispy',
      spice: 'Fiery 🌶️🔥',
      type: 'choice',
      image: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&w=600&q=80',
      description: 'Double-crusted with spiced cornflake crumb, flash-fried until shatteringly crispy, and dusted with smoky peri-peri seasoning.',
      dip: 'Tandoori Smoked Mayo & Mint Chutney'
    },
    {
      id: 'f3',
      name: 'Golden Fried Classic Wontons',
      price: '$13.90',
      pieces: '8 pcs',
      category: 'crispy',
      spice: 'Mild 🌿',
      type: 'choice',
      image: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&w=600&q=80',
      description: 'Golden deep-fried momos with a bubbly golden wrapper that crunches effortlessly into savory spiced stuffing.',
      dip: 'Sweet Sweet Chili Plum Dip'
    },
    {
      id: 'f4',
      name: 'Cheesy Corn Crispy Puffs',
      price: '$14.90',
      pieces: '6 pcs',
      category: 'crispy',
      spice: 'Mild 🧀',
      type: 'veg',
      image: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=600&q=80',
      description: 'Stuffed with mozzarella cheese, sweet golden corn, and crushed oregano, fried until molten and gooey.',
      dip: 'Spicy Herb Mayo'
    }
  ];

  const gravySpecialItems = [
    {
      id: 'g1',
      name: 'Fiery Kathmandu Jhol Momos',
      price: '$16.90',
      pieces: '8 pcs',
      category: 'gravy',
      spice: 'Fiery Hot 🔥🔥',
      type: 'choice',
      image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80',
      description: 'Steaming momos served submerged in a bowl of warm, nutty, tart broth prepared with roasted soybeans, sesame, fresh tomatoes, and Timur.',
      dip: 'Submerged in Rich Jhol Soup'
    },
    {
      id: 'g2',
      name: 'Royal Afghani Creamy Momos',
      price: '$16.50',
      pieces: '8 pcs',
      category: 'gravy',
      spice: 'Rich & Mild 🧀',
      type: 'choice',
      image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80',
      description: 'Pan-tossed momos smothered in rich cashew-cream sauce, crushed peppercorns, melted garlic butter, and roasted aromatic herbs.',
      dip: 'Pickled Onion Rings & Green Herb Dip'
    },
    {
      id: 'g3',
      name: 'Wok-Tossed Schezwan Chili Momos',
      price: '$15.90',
      pieces: '8 pcs',
      category: 'gravy',
      spice: 'Extra Hot 🔥🔥🔥',
      type: 'choice',
      image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80',
      description: 'Crispy dumplings wok-tossed with dark soy, burnt garlic, fiery dried red chilies, bell peppers, and scallions in a sizzling gravy glaze.',
      dip: 'Glazed directly in Schezwan Sauce'
    },
    {
      id: 'g4',
      name: 'Smoky Tandoori Char-Grilled Momos',
      price: '$16.90',
      pieces: '8 pcs',
      category: 'gravy',
      spice: 'Spicy 🔥',
      type: 'choice',
      image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80',
      description: 'Marinated in Kashmiri red chili yogurt, char-grilled with smoke, and tossed with lemon wedges and chaat masala.',
      dip: 'Mint Chutney & Butter Dip'
    }
  ];

  const dessertItems = [
    {
      id: 'd1',
      name: 'Molten Belgian Choco-Lava Momos',
      price: '$11.90',
      pieces: '4 pcs',
      category: 'sweet',
      spice: 'Sweet 🍫',
      type: 'dessert',
      image: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=600&q=80',
      description: 'Steamed dumplings bursting with molten warm dark Belgian chocolate, dusted with icing sugar and crushed roasted hazelnuts.',
      dip: 'Warm Chocolate Fudge Dip'
    }
  ];

  return (
    <div className='w-full flex flex-col items-center justify-center gap-8 md:gap-14 py-8 md:py-16 px-4 md:px-8 max-w-[1280px] mx-auto font-inter'>
      
      {/* 1. HERO HEADER */}
      <div className='w-full text-center max-w-[700px] mx-auto px-2'>
        <div className='flex items-center justify-center gap-2 mb-3'>
          <CuteDumpling size={36} expression="happy" />
          <span className='text-[12px] sm:text-[14px] md:text-[15px] font-bold bg-[#ECD8A0] px-3.5 py-1 rounded-full text-brown uppercase tracking-wider'>
            HANDCRAFTED STEAMED & CRISPY
          </span>
        </div>

        <h1 className='text-[34px] sm:text-[50px] md:text-[76px] leading-[40px] sm:leading-[58px] md:leading-[84px] font-[500] text-brown mb-3 sm:mb-4'>
          Our Momo <span className='font-libre font-medium italic text-[#024535]'>Menu</span>
        </h1>

        <p className='text-[15px] sm:text-[17px] md:text-[19px] text-brown/90 leading-relaxed max-w-[580px] mx-auto mb-5 sm:mb-6'>
          Every single momo is rolled fresh daily, packed with farm-picked ingredients, and served with our three signature house chutneys.
        </p>

        <div className='w-24 sm:w-28 h-1 bg-[#ECD8A0] mx-auto rounded-full'></div>
      </div>

      {/* 2. CATEGORY FILTER TABS (Mobile horizontal swipe, desktop centered) */}
      <div className='w-full max-w-[1050px] overflow-x-auto no-scrollbar py-2 px-1 flex justify-start sm:justify-center'>
        <div className='inline-flex items-center gap-1.5 sm:gap-2 md:gap-3 bg-[#FFFCED] p-1.5 md:p-2 rounded-2xl border-2 border-[#ECD8A0] shadow-sm shrink-0 sm:shrink sm:flex-wrap sm:justify-center'>
          <button
            onClick={() => setActiveTab('all')}
            className={`whitespace-nowrap px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm md:text-base font-semibold transition-all cursor-pointer shrink-0 ${
              activeTab === 'all' 
                ? 'bg-[#024535] text-[#ECD8A0] shadow-md' 
                : 'text-brown hover:bg-[#ECD8A0]/40'
            }`}
          >
            All Delights (13)
          </button>
          <button
            onClick={() => setActiveTab('steamed')}
            className={`whitespace-nowrap px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm md:text-base font-semibold transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
              activeTab === 'steamed' 
                ? 'bg-[#024535] text-[#ECD8A0] shadow-md' 
                : 'text-brown hover:bg-[#ECD8A0]/40'
            }`}
          >
            <span>🎋 Bamboo Steamed</span>
          </button>
          <button
            onClick={() => setActiveTab('crispy')}
            className={`whitespace-nowrap px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm md:text-base font-semibold transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
              activeTab === 'crispy' 
                ? 'bg-[#024535] text-[#ECD8A0] shadow-md' 
                : 'text-brown hover:bg-[#ECD8A0]/40'
            }`}
          >
            <span>🥟 Crispy & Kothey</span>
          </button>
          <button
            onClick={() => setActiveTab('gravy')}
            className={`whitespace-nowrap px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm md:text-base font-semibold transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
              activeTab === 'gravy' 
                ? 'bg-[#024535] text-[#ECD8A0] shadow-md' 
                : 'text-brown hover:bg-[#ECD8A0]/40'
            }`}
          >
            <span>🔥 Jhol & Sizzler Gravy</span>
          </button>
          <button
            onClick={() => setActiveTab('chutneys')}
            className={`whitespace-nowrap px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm md:text-base font-semibold transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
              activeTab === 'chutneys' 
                ? 'bg-[#024535] text-[#ECD8A0] shadow-md' 
                : 'text-brown hover:bg-[#ECD8A0]/40'
            }`}
          >
            <span>🌶️ Chutneys & Drinks</span>
          </button>
        </div>
      </div>

      {/* 3. STEAMED MOMOS SECTION */}
      {(activeTab === 'all' || activeTab === 'steamed') && (
        <div className='w-full max-w-[1050px] mb-8'>
          <div className='flex items-center justify-between mb-6 md:mb-8 pb-3 border-b-2 border-[#ECD8A0] gap-2'>
            <h2 className='text-[18px] sm:text-[26px] md:text-[38px] leading-snug font-[500] text-brown flex items-center gap-2 sm:gap-3 min-w-0'>
              <BambooSteamer size={30} className="shrink-0" />
              <span className='break-words leading-tight'>Classic Bamboo Steamed Momos</span>
            </h2>
            <span className='hidden sm:inline-block text-xs font-bold text-[#024535] bg-[#E8F5E9] px-3 py-1 rounded-full shrink-0 ml-2'>
              Piping Hot • 8 Pcs
            </span>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8'>
            {steamedItems.map((item) => (
              <div 
                key={item.id}
                className='flex flex-col sm:flex-row gap-4 sm:gap-5 bg-[#F8F5EC] p-4 sm:p-5 rounded-2xl border-2 border-[#ECD8A0] shadow-sm hover:shadow-md transition-shadow'
              >
                <div className='w-full sm:w-[170px] h-[160px] sm:h-[170px] rounded-xl overflow-hidden flex-shrink-0 relative group'>
                  <img src={item.image} alt={item.name} className='w-full h-full object-cover transition-transform group-hover:scale-105' />
                  <span className='absolute bottom-2 left-2 bg-[#024535] text-white text-[10px] font-bold px-2 py-0.5 rounded'>
                    {item.pieces}
                  </span>
                </div>
                <div className='flex-1 flex flex-col justify-between'>
                  <div>
                    <div className='flex justify-between items-start mb-1.5'>
                      <h3 className='text-[18px] sm:text-[20px] font-bold text-brown leading-snug'>{item.name}</h3>
                      <span className='text-[17px] sm:text-[18px] font-bold text-[#004233] ml-2'>{item.price}</span>
                    </div>
                    <span className='inline-block text-[11px] sm:text-xs font-semibold text-[#D32F2F] bg-white px-2 py-0.5 rounded-full border border-[#ECD8A0] mb-2'>
                      {item.spice}
                    </span>
                    <p className='text-xs md:text-sm text-brown/80 leading-relaxed mb-3'>
                      {item.description}
                    </p>
                  </div>
                  <div className='text-[11px] text-[#024535] font-semibold bg-[#FFFCED] px-2.5 py-1 rounded border border-[#ECD8A0]/60'>
                    🥢 {item.dip}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. CRISPY & KOTHEY SECTION */}
      {(activeTab === 'all' || activeTab === 'crispy') && (
        <div className='w-full max-w-[1050px] mb-8'>
          <div className='flex items-center justify-between mb-6 md:mb-8 pb-3 border-b-2 border-[#ECD8A0] gap-2'>
            <h2 className='text-[18px] sm:text-[26px] md:text-[38px] leading-snug font-[500] text-brown flex items-center gap-2 sm:gap-3 min-w-0'>
              <CuteDumpling size={30} expression="wink" className="shrink-0" />
              <span className='break-words leading-tight'>Crispy Bottom Kothey & Kurkure</span>
            </h2>
            <span className='hidden sm:inline-block text-xs font-bold text-[#E65100] bg-[#FFF3E0] px-3 py-1 rounded-full shrink-0 ml-2'>
              Golden Crunch
            </span>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8'>
            {friedKotheyItems.map((item) => (
              <div 
                key={item.id}
                className='flex flex-col sm:flex-row gap-4 sm:gap-5 bg-[#F8F5EC] p-4 sm:p-5 rounded-2xl border-2 border-[#ECD8A0] shadow-sm hover:shadow-md transition-shadow'
              >
                <div className='w-full sm:w-[170px] h-[160px] sm:h-[170px] rounded-xl overflow-hidden flex-shrink-0 relative group'>
                  <img src={item.image} alt={item.name} className='w-full h-full object-cover transition-transform group-hover:scale-105' />
                  <span className='absolute bottom-2 left-2 bg-[#024535] text-white text-[10px] font-bold px-2 py-0.5 rounded'>
                    {item.pieces}
                  </span>
                </div>
                <div className='flex-1 flex flex-col justify-between'>
                  <div>
                    <div className='flex justify-between items-start mb-1.5'>
                      <h3 className='text-[18px] sm:text-[20px] font-bold text-brown leading-snug'>{item.name}</h3>
                      <span className='text-[17px] sm:text-[18px] font-bold text-[#004233] ml-2'>{item.price}</span>
                    </div>
                    <span className='inline-block text-[11px] sm:text-xs font-semibold text-[#D32F2F] bg-white px-2 py-0.5 rounded-full border border-[#ECD8A0] mb-2'>
                      {item.spice}
                    </span>
                    <p className='text-xs md:text-sm text-brown/80 leading-relaxed mb-3'>
                      {item.description}
                    </p>
                  </div>
                  <div className='text-[11px] text-[#024535] font-semibold bg-[#FFFCED] px-2.5 py-1 rounded border border-[#ECD8A0]/60'>
                    🥢 {item.dip}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. JHOL & SIZZLER GRAVY SECTION */}
      {(activeTab === 'all' || activeTab === 'gravy') && (
        <div className='w-full max-w-[1050px] mb-8'>
          <div className='flex items-center justify-between mb-6 md:mb-8 pb-3 border-b-2 border-[#ECD8A0] gap-2'>
            <h2 className='text-[18px] sm:text-[26px] md:text-[38px] leading-snug font-[500] text-brown flex items-center gap-2 sm:gap-3 min-w-0'>
              <CuteChili size={30} className="shrink-0" />
              <span className='break-words leading-tight'>Fiery Jhol & Royal Sizzlers</span>
            </h2>
            <span className='hidden sm:inline-block text-xs font-bold text-[#D32F2F] bg-[#FFEBEE] px-3 py-1 rounded-full shrink-0 ml-2'>
              Signature Specialty
            </span>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8'>
            {gravySpecialItems.map((item) => (
              <div 
                key={item.id}
                className='flex flex-col sm:flex-row gap-4 sm:gap-5 bg-[#F8F5EC] p-4 sm:p-5 rounded-2xl border-2 border-[#ECD8A0] shadow-sm hover:shadow-md transition-shadow'
              >
                <div className='w-full sm:w-[170px] h-[160px] sm:h-[170px] rounded-xl overflow-hidden flex-shrink-0 relative group'>
                  <img src={item.image} alt={item.name} className='w-full h-full object-cover transition-transform group-hover:scale-105' />
                  <span className='absolute bottom-2 left-2 bg-[#024535] text-white text-[10px] font-bold px-2 py-0.5 rounded'>
                    {item.pieces}
                  </span>
                </div>
                <div className='flex-1 flex flex-col justify-between'>
                  <div>
                    <div className='flex justify-between items-start mb-1.5'>
                      <h3 className='text-[18px] sm:text-[20px] font-bold text-brown leading-snug'>{item.name}</h3>
                      <span className='text-[17px] sm:text-[18px] font-bold text-[#004233] ml-2'>{item.price}</span>
                    </div>
                    <span className='inline-block text-[11px] sm:text-xs font-semibold text-[#D32F2F] bg-white px-2 py-0.5 rounded-full border border-[#ECD8A0] mb-2'>
                      {item.spice}
                    </span>
                    <p className='text-xs md:text-sm text-brown/80 leading-relaxed mb-3'>
                      {item.description}
                    </p>
                  </div>
                  <div className='text-[11px] text-[#024535] font-semibold bg-[#FFFCED] px-2.5 py-1 rounded border border-[#ECD8A0]/60'>
                    🥢 {item.dip}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6. CHUTNEYS & DRINKS SECTION */}
      {(activeTab === 'all' || activeTab === 'chutneys') && (
        <div className='w-full max-w-[1050px] mb-8'>
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8'>
            {/* Chutneys Box */}
            <div className='bg-[#FFFCED] p-5 sm:p-6 md:p-8 rounded-2xl border-2 border-[#ECD8A0] shadow-sm'>
              <div className='flex items-center gap-3 mb-5'>
                <ChutneyDip size={38} className="flex-shrink-0" />
                <div>
                  <h3 className='text-xl sm:text-2xl font-bold text-brown'>House Chutney Bar</h3>
                  <p className='text-xs text-brown/80'>Crafted fresh every morning in stone mortars</p>
                </div>
              </div>

              <div className='space-y-3.5'>
                {CHUTNEYS.map((c, i) => (
                  <div key={i} className='bg-white p-3.5 sm:p-4 rounded-xl border border-[#ECD8A0]'>
                    <div className='flex justify-between items-center mb-1'>
                      <span className='font-bold text-brown text-sm sm:text-base'>{c.name}</span>
                      <span className='text-xs sm:text-sm'>{c.spice}</span>
                    </div>
                    <p className='text-xs text-brown/80'>{c.notes}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Himalayan Coolers & Drinks */}
            <div className='bg-[#FFFCED] p-5 sm:p-6 md:p-8 rounded-2xl border-2 border-[#ECD8A0] shadow-sm'>
              <div className='flex items-center gap-3 mb-5'>
                <div className='w-10 h-10 rounded-full bg-[#ECD8A0] flex items-center justify-center text-xl flex-shrink-0'>
                  🧋
                </div>
                <div>
                  <h3 className='text-xl sm:text-2xl font-bold text-brown'>Himalayan Coolers</h3>
                  <p className='text-xs text-brown/80'>Refreshing sips to balance the spice!</p>
                </div>
              </div>

              <div className='space-y-3.5'>
                {BEVERAGES.map((b, i) => (
                  <div key={i} className='bg-white p-3.5 sm:p-4 rounded-xl border border-[#ECD8A0] flex justify-between items-start gap-2'>
                    <div className='pr-2'>
                      <h4 className='font-bold text-brown text-sm sm:text-base'>{b.name}</h4>
                      <p className='text-xs text-brown/80 mt-0.5'>{b.description}</p>
                    </div>
                    <span className='font-bold text-[#024535] text-sm sm:text-base whitespace-nowrap'>{b.price}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 7. DESSERT SECTION */}
      {(activeTab === 'all' || activeTab === 'sweet') && (
        <div className='w-full max-w-[1050px] mb-8'>
          <div className='bg-gradient-to-r from-[#FFFCED] to-[#FFF3E0] p-5 sm:p-6 md:p-8 rounded-2xl border-2 border-[#ECD8A0] shadow-sm flex flex-col md:flex-row items-center justify-between gap-5 text-center md:text-left'>
            <div className='flex flex-col sm:flex-row items-center gap-4'>
              <CuteDumpling size={46} expression="eating" className="flex-shrink-0" />
              <div>
                <span className='text-[10px] sm:text-xs font-bold text-[#D32F2F] uppercase tracking-wider bg-white/80 px-2 py-0.5 rounded-full'>
                  SWEET INDULGENCE
                </span>
                <h3 className='text-xl sm:text-2xl md:text-3xl font-bold text-brown mt-1'>
                  Molten Belgian Choco-Lava Momos
                </h3>
                <p className='text-xs sm:text-sm text-brown/80 mt-1 max-w-[500px]'>
                  Steamed dumplings bursting with molten warm dark Belgian chocolate, dusted with icing sugar. Pure magic!
                </p>
              </div>
            </div>
            <div className='text-center md:text-right flex-shrink-0 mt-2 md:mt-0'>
              <span className='text-xl sm:text-2xl font-bold text-[#024535] block mb-2'>
                $11.90 <span className='text-xs text-brown/70 font-normal'>/ 4 pcs</span>
              </span>
              <button className='button-variant bg-[#024535] text-[#ECD8A0] text-sm py-2 px-5'>
                Add to Feast 🍫
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 8. CTA SECTION */}
      <div className='w-full max-w-[1050px] bg-[#004233] text-[#F4FFE3] p-6 sm:p-8 md:p-12 rounded-3xl text-center relative overflow-hidden shadow-xl'>
        <div className='relative z-10'>
          <CuteDumpling size={50} expression="happy" className="mx-auto mb-3" />
          <h2 className='text-[26px] sm:text-[34px] md:text-[42px] leading-tight font-[500] mb-3 text-[#ECD8A0]'>
            Hosting a Party or Gathering?
          </h2>
          <p className='text-[14px] sm:text-[16px] md:text-[19px] mb-6 sm:mb-8 max-w-[680px] mx-auto text-[#F4FFE3]/90 leading-relaxed'>
            We deliver steaming hot bamboo boxes and crispy party platters directly to your event with all 3 dipping sauces included!
          </p>
          <div className='flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4'>
            <Link to="/catering" className="w-full sm:w-auto">
              <button className='button-variant bg-[#ECD8A0] text-brown hover:bg-[#F4E6B0] w-full sm:w-auto px-6 sm:px-8 py-3 text-[16px] sm:text-[18px] font-bold flex items-center justify-center gap-2'>
                <span>View Catering Packages</span>
                <FaArrowRight />
              </button>
            </Link>
            <Link to="/contact" className="w-full sm:w-auto">
              <button className='button-variant bg-transparent border-2 border-[#ECD8A0] text-[#ECD8A0] hover:bg-[#174a37] w-full sm:w-auto px-6 py-3 text-[16px] sm:text-[18px]'>
                Contact Our Team
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Menu;
