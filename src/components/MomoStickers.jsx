import React from 'react';

// 1. Cute Smiling Dumpling with rosy cheeks and steam
export const CuteDumpling = ({ size = 64, className = '', expression = 'happy', hat = false }) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 120 120" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block drop-shadow-md select-none transition-transform hover:scale-110 ${className}`}
    >
      <defs>
        <radialGradient id="dumplingBody" cx="50%" cy="55%" r="50%">
          <stop offset="0%" stopColor="#FFFDF7" />
          <stop offset="70%" stopColor="#FDECC8" />
          <stop offset="100%" stopColor="#F5D491" />
        </radialGradient>
        <linearGradient id="foldGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#E5B25D" />
          <stop offset="100%" stopColor="#FDECC8" />
        </linearGradient>
        <linearGradient id="steamGradient" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#ECD8A0" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#ECD8A0" stopOpacity="0" />
        </linearGradient>
        <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="4" stdDeviation="3" floodColor="#634C00" floodOpacity="0.15"/>
        </filter>
      </defs>

      {/* Steam Wisps */}
      <g className="animate-pulse opacity-80">
        <path d="M48 20 C46 14 52 10 50 4" stroke="url(#steamGradient)" strokeWidth="3" strokeLinecap="round" />
        <path d="M60 22 C58 13 65 9 62 2" stroke="url(#steamGradient)" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M72 20 C70 14 76 10 74 4" stroke="url(#steamGradient)" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Dumpling Base Shadow */}
      <ellipse cx="60" cy="110" rx="42" ry="7" fill="#634C00" fillOpacity="0.12" />

      {/* Dumpling Main Body */}
      <path 
        d="M20 78 C16 96 34 108 60 108 C86 108 104 96 100 78 C96 52 82 36 60 36 C38 36 24 52 20 78 Z" 
        fill="url(#dumplingBody)"
        stroke="#E2AF5B"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />

      {/* Top Pleats / Folds */}
      <path d="M60 36 C57 30 50 32 46 36 C52 42 58 45 60 52 C62 45 68 42 74 36 C70 32 63 30 60 36 Z" fill="#F8DE9F" stroke="#DF9E3C" strokeWidth="2.5" />
      <path d="M36 46 C32 42 28 48 30 52 C38 56 46 58 52 62" stroke="#DF9E3C" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M84 46 C88 42 92 48 90 52 C82 56 74 58 68 62" stroke="#DF9E3C" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M60 36 L60 58" stroke="#DF9E3C" strokeWidth="2.5" strokeLinecap="round" />

      {/* Little Chef Hat */}
      {hat && (
        <g transform="translate(18, 0)">
          <path d="M32 28 C24 24 22 10 34 8 C38 2 52 2 56 8 C66 6 70 20 64 28 Z" fill="#FFFFFF" stroke="#634C00" strokeWidth="2.5" />
          <rect x="33" y="27" width="30" height="7" rx="3" fill="#D32F2F" stroke="#634C00" strokeWidth="1.5" />
        </g>
      )}

      {/* Eyes and Mouth */}
      {expression === 'wink' ? (
        <>
          {/* Left Eye: Wink */}
          <path d="M42 75 Q48 70 54 75" stroke="#634C00" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          {/* Right Eye: Big Shiny Eye */}
          <circle cx="70" cy="74" r="5" fill="#634C00" />
          <circle cx="68" cy="72" r="1.8" fill="#FFFFFF" />
        </>
      ) : expression === 'eating' ? (
        <>
          {/* Happy Arched Eyes */}
          <path d="M40 73 Q46 67 52 73" stroke="#634C00" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <path d="M68 73 Q74 67 80 73" stroke="#634C00" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          {/* Open Mouth with Tongue */}
          <path d="M54 79 Q60 89 66 79 Z" fill="#D32F2F" stroke="#634C00" strokeWidth="2" />
          <path d="M57 84 Q60 82 63 84" fill="#FF8A80" />
        </>
      ) : (
        <>
          {/* Happy Shiny Eyes */}
          <circle cx="46" cy="73" r="4.5" fill="#634C00" />
          <circle cx="44.5" cy="71.5" r="1.6" fill="#FFFFFF" />
          <circle cx="74" cy="73" r="4.5" fill="#634C00" />
          <circle cx="72.5" cy="71.5" r="1.6" fill="#FFFFFF" />
          {/* Sweet Smile */}
          <path d="M54 80 Q60 86 66 80" stroke="#634C00" strokeWidth="3" strokeLinecap="round" fill="none" />
        </>
      )}

      {/* Rosy Cheeks */}
      <ellipse cx="36" cy="79" rx="6" ry="3.5" fill="#FF8A80" fillOpacity="0.75" />
      <ellipse cx="84" cy="79" rx="6" ry="3.5" fill="#FF8A80" fillOpacity="0.75" />

      {/* Sparkles / Highlights on body */}
      <circle cx="34" cy="62" r="2" fill="#FFFFFF" fillOpacity="0.9" />
      <circle cx="86" cy="62" r="1.5" fill="#FFFFFF" fillOpacity="0.9" />
    </svg>
  );
};

// 2. Bamboo Steamer with Mini Dumplings Peeking Out
export const BambooSteamer = ({ size = 80, className = '' }) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 140 140" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block drop-shadow-md transition-transform hover:rotate-3 ${className}`}
    >
      <defs>
        <linearGradient id="steamerWood" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#DFB26E" />
          <stop offset="100%" stopColor="#B88636" />
        </linearGradient>
        <linearGradient id="innerBamboo" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#8F621D" />
          <stop offset="100%" stopColor="#C99849" />
        </linearGradient>
      </defs>

      {/* Rising Steam */}
      <g className="opacity-70">
        <path d="M50 35 C45 25 55 18 50 8" stroke="#ECD8A0" strokeWidth="3" strokeLinecap="round" />
        <path d="M70 32 C65 20 75 12 70 4" stroke="#ECD8A0" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M90 35 C85 25 95 18 90 8" stroke="#ECD8A0" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Back rim of steamer */}
      <ellipse cx="70" cy="62" rx="56" ry="18" fill="url(#innerBamboo)" stroke="#634C00" strokeWidth="2.5" />

      {/* Mini Dumplings Inside */}
      {/* Dumpling 1 (Left) */}
      <g transform="translate(26, 42) scale(0.38)">
        <CuteDumpling size={100} />
      </g>
      {/* Dumpling 2 (Center - peeking higher) */}
      <g transform="translate(50, 36) scale(0.42)">
        <CuteDumpling size={100} expression="eating" />
      </g>
      {/* Dumpling 3 (Right) */}
      <g transform="translate(76, 42) scale(0.38)">
        <CuteDumpling size={100} expression="wink" />
      </g>

      {/* Steamer Body Outer Wall */}
      <path 
        d="M14 62 C14 74 39 82 70 82 C101 82 126 74 126 62 L126 98 C126 112 101 122 70 122 C39 122 14 112 14 98 Z" 
        fill="url(#steamerWood)"
        stroke="#634C00"
        strokeWidth="3"
        strokeLinejoin="round"
      />

      {/* Bamboo slats / bands */}
      <path d="M14 78 C25 87 60 92 70 92 C80 92 115 87 126 78" stroke="#634C00" strokeWidth="2.5" fill="none" />
      <path d="M14 98 C25 107 60 112 70 112 C80 112 115 107 126 98" stroke="#634C00" strokeWidth="2.5" fill="none" />

      {/* Steamer vertical binding cords */}
      <line x1="38" y1="68" x2="38" y2="108" stroke="#483300" strokeWidth="2" strokeDasharray="3 3" />
      <line x1="70" y1="72" x2="70" y2="114" stroke="#483300" strokeWidth="2" strokeDasharray="3 3" />
      <line x1="102" y1="68" x2="102" y2="108" stroke="#483300" strokeWidth="2" strokeDasharray="3 3" />

      {/* Front rim highlight */}
      <path d="M16 64 C30 76 65 80 70 80 C75 80 110 76 124 64" stroke="#FDECC8" strokeWidth="2" fill="none" />
    </svg>
  );
};

// 3. Cute Spicy Chili Pepper Sticker
export const CuteChili = ({ size = 56, className = '' }) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block drop-shadow-md transition-transform hover:scale-110 ${className}`}
    >
      <defs>
        <linearGradient id="chiliRed" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF5252" />
          <stop offset="70%" stopColor="#D32F2F" />
          <stop offset="100%" stopColor="#B71C1C" />
        </linearGradient>
      </defs>

      {/* Green Stem and Leaf */}
      <path d="M52 24 C52 14 62 10 68 8 C66 14 60 18 56 22" stroke="#2E7D32" strokeWidth="3" fill="#4CAF50" strokeLinecap="round" />
      <path d="M42 22 C48 20 54 20 60 22 C60 26 52 28 42 26 Z" fill="#2E7D32" />

      {/* Chili Body Curve */}
      <path 
        d="M58 24 C72 38 78 62 64 82 C56 94 42 96 36 94 C34 92 40 82 42 74 C46 58 46 40 44 24 Z" 
        fill="url(#chiliRed)"
        stroke="#634C00"
        strokeWidth="2.5"
      />

      {/* Cute Face on Chili */}
      <circle cx="50" cy="50" r="3" fill="#FFFFFF" />
      <circle cx="51" cy="51" r="1.5" fill="#634C00" />
      <circle cx="62" cy="53" r="3" fill="#FFFFFF" />
      <circle cx="63" cy="54" r="1.5" fill="#634C00" />

      {/* Cute Chili Smile */}
      <path d="M54 60 Q57 65 62 62" stroke="#634C00" strokeWidth="2" strokeLinecap="round" fill="none" />
      
      {/* Blush */}
      <circle cx="46" cy="56" r="3" fill="#FF8A80" />
      <circle cx="68" cy="59" r="3" fill="#FF8A80" />

      {/* Highlight Shine */}
      <path d="M46 34 C48 42 48 56 46 64" stroke="#FFA4A2" strokeWidth="2" strokeLinecap="round" fill="none" />
      
      {/* Little Fire Spark */}
      <path d="M72 38 Q78 34 76 30 Q82 32 80 40 Z" fill="#FFA000" />
    </svg>
  );
};

// 4. Cute Chutney / Sauce Bowl with dipping spoon
export const ChutneyDip = ({ size = 64, className = '', sauceColor = '#D32F2F' }) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block drop-shadow-md transition-transform hover:scale-105 ${className}`}
    >
      {/* Bowl Outer */}
      <ellipse cx="50" cy="74" rx="36" ry="8" fill="#634C00" fillOpacity="0.1" />
      <path 
        d="M18 48 C18 72 32 84 50 84 C68 84 82 72 82 48 Z" 
        fill="#024535" 
        stroke="#634C00" 
        strokeWidth="2.5" 
      />
      
      {/* Bowl Inner / Rim */}
      <ellipse cx="50" cy="48" rx="32" ry="12" fill="#035B47" stroke="#634C00" strokeWidth="2" />
      
      {/* Spicy Red Sauce */}
      <ellipse cx="50" cy="50" rx="28" ry="9" fill={sauceColor} />
      <ellipse cx="52" cy="51" rx="16" ry="4" fill="#FF5252" fillOpacity="0.6" />
      
      {/* Cilantro garnish specks */}
      <circle cx="44" cy="50" r="1.5" fill="#4CAF50" />
      <circle cx="56" cy="48" r="2" fill="#388E3C" />
      <circle cx="52" cy="53" r="1.5" fill="#81C784" />

      {/* Dipping Spoon */}
      <path d="M60 22 L72 46 C70 50 64 50 62 46 L54 26 Z" fill="#ECD8A0" stroke="#634C00" strokeWidth="1.5" />
      
      {/* Sparkle */}
      <path d="M30 38 L32 32 L34 38 L40 40 L34 42 L32 48 L30 42 L24 40 Z" fill="#ECD8A0" />
    </svg>
  );
};

// 5. Authentic "100% Handcrafted & Juicy" Cute Badge
export const JuicyBadge = ({ text = "100% JUICY", subtext = "HANDCRAFTED", className = "" }) => {
  return (
    <div className={`inline-flex items-center gap-2 bg-[#ECD8A0] border-2 border-brown px-3 py-1.5 rounded-full shadow-sm text-brown font-inter ${className}`}>
      <span className="text-lg">🥟</span>
      <div className="flex flex-col text-left leading-tight">
        <span className="text-[11px] font-bold tracking-wider uppercase text-brown">{text}</span>
        {subtext && <span className="text-[9px] font-medium text-brown/80 tracking-wide">{subtext}</span>}
      </div>
    </div>
  );
};

// 6. Floating Sticker Wrapper with playful tilt & bounce
export const FloatingSticker = ({ children, className = '', delay = '0s', rotation = 'rotate-3' }) => {
  return (
    <div 
      className={`relative inline-block transition-transform duration-300 hover:scale-110 cursor-pointer ${rotation} ${className}`}
      style={{ animationDelay: delay }}
    >
      {children}
    </div>
  );
};

// 7. Momo Mascot with Speech Bubble
export const MomoMascotGreeting = ({ message = "Freshly Steamed & Hot!", className = "" }) => {
  return (
    <div className={`flex items-center gap-3 bg-[#FFFCED] p-3 rounded-2xl border-2 border-[#ECD8A0] shadow-md ${className}`}>
      <CuteDumpling size={52} expression="happy" />
      <div className="relative bg-[#024535] text-[#F4FFE2] px-3.5 py-1.5 rounded-xl text-xs md:text-sm font-medium">
        <div className="absolute -left-1.5 top-1/2 -translate-y-1/2 w-3 h-3 bg-[#024535] rotate-45"></div>
        <p className="relative z-10 font-medium">{message}</p>
      </div>
    </div>
  );
};
