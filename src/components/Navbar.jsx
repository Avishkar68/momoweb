import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import BookingDialog from './BookTableDialogue';
import { CuteDumpling, JuicyBadge } from './MomoStickers';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isBookingOpen, setIsBookingOpen] = useState(false);
    const navigate = useNavigate();

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    const handleLogoClick = () => {
        navigate('/');
        closeMenu();
    };

    const openBookingDialog = () => {
        setIsBookingOpen(true);
        closeMenu();
    };

    const closeBookingDialog = () => {
        setIsBookingOpen(false);
    };

    return (
        <>
            <div className='w-full h-[80px] md:h-[100px] bg-white flex justify-center items-center z-50 shadow-sm md:shadow-none border-b border-[#ECD8A0]/30'>
                <div className='w-full px-4 md:w-[1200px] flex justify-between items-center'>
                    {/* Cute Momo Brand Logo */}
                    <div 
                        className='flex items-center gap-3 cursor-pointer group'
                        onClick={handleLogoClick}
                    >
                        <div className='relative transition-transform group-hover:scale-110'>
                            <CuteDumpling size={42} expression="happy" />
                            <span className='absolute -top-1 -right-1 text-xs'>✨</span>
                        </div>
                        <div className='flex flex-col'>
                            <div className='flex items-center gap-2'>
                                <p className='text-brown font-bold tracking-tight text-[22px] md:text-[24px]'>MOMO MAGIC</p>
                                <span className='hidden sm:inline-block text-[11px] bg-[#ECD8A0] text-brown font-semibold px-2 py-0.5 rounded-full'>
                                    🥟 Steamy & Hot
                                </span>
                            </div>
                            <span className='text-[11px] text-brown/70 tracking-widest font-mono uppercase'>Himalayan Momo House</span>
                        </div>
                    </div>
                    
                    {/* Desktop Navigation */}
                    <div className='hidden md:flex items-center text-[16px] font-medium gap-10 text-brown'>
                        <Link to="/about" className='hover:text-[#024535] transition-colors cursor-pointer' onClick={closeMenu}>
                            About Us
                        </Link>
                        <Link to="/menu" className='hover:text-[#024535] transition-colors cursor-pointer flex items-center gap-1.5' onClick={closeMenu}>
                            Menu
                            <span className='w-2 h-2 rounded-full bg-[#D32F2F] animate-ping'></span>
                        </Link>
                        <Link to="/catering" className='hover:text-[#024535] transition-colors cursor-pointer' onClick={closeMenu}>
                            Catering & Events
                        </Link>
                        <Link to="/contact" className='hover:text-[#024535] transition-colors cursor-pointer' onClick={closeMenu}>
                            Contact
                        </Link>
                    </div>
                    
                    <div className='hidden md:flex items-center gap-3'>
                        <button 
                            className='button-variant flex items-center gap-2'
                            onClick={openBookingDialog}
                        >
                            <span>Book a Table</span>
                            <span className='text-sm'>🥟</span>
                        </button>
                    </div>
                    
                    {/* Mobile Hamburger Menu */}
                    <button 
                        className='md:hidden text-brown focus:outline-none p-2 rounded-lg hover:bg-[#FFFCED]'
                        onClick={toggleMenu}
                        aria-label="Toggle navigation menu"
                    >
                        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            {isMenuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>
                
                {/* Mobile Menu Dropdown */}
                {isMenuOpen && (
                    <div className='md:hidden fixed top-[80px] left-0 w-full bg-white shadow-xl py-8 z-50 h-[calc(100vh-80px)] px-6 flex flex-col items-center gap-6 overflow-y-auto'>
                        <div className='my-2 flex items-center gap-2'>
                            <CuteDumpling size={48} expression="eating" />
                            <JuicyBadge text="FRESH STEAMED" subtext="EVERY 15 MINS" />
                        </div>
                        <Link to="/" className='text-brown text-[20px] font-medium hover:text-[#024535] cursor-pointer' onClick={closeMenu}>
                            Home
                        </Link>
                        <Link to="/about" className='text-brown text-[20px] font-medium hover:text-[#024535] cursor-pointer' onClick={closeMenu}>
                            About Us
                        </Link>
                        <Link to="/menu" className='text-brown text-[20px] font-medium hover:text-[#024535] cursor-pointer' onClick={closeMenu}>
                            Momos Menu 🥟
                        </Link>
                        <Link to="/catering" className='text-brown text-[20px] font-medium hover:text-[#024535] cursor-pointer' onClick={closeMenu}>
                            Catering & Parties
                        </Link>
                        <Link to="/contact" className='text-brown text-[20px] font-medium hover:text-[#024535] cursor-pointer' onClick={closeMenu}>
                            Contact Us
                        </Link>
                        <button 
                            className='button-variant w-full max-w-[240px] mt-4 flex items-center justify-center gap-2'
                            onClick={openBookingDialog}
                        >
                            <span>Book a Table</span>
                            <span>🥟</span>
                        </button>
                    </div>
                )}
            </div>

            {/* Booking Dialog */}
            <BookingDialog isOpen={isBookingOpen} onClose={closeBookingDialog} />
        </>
    );
};

export default Navbar;
