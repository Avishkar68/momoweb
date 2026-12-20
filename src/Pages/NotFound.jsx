import React from 'react';
import { Link } from 'react-router-dom';
import { CuteDumpling } from '../components/MomoStickers';

const NotFound = () => {
  return (
    <div className='min-h-[70vh] flex flex-col items-center justify-center text-center p-6 bg-mainbg font-inter'>
      <div className='mb-4 animate-bounce'>
        <CuteDumpling size={96} expression="happy" />
      </div>
      <span className='text-xs font-bold bg-[#ECD8A0] px-4 py-1.5 rounded-full text-brown mb-3 uppercase tracking-wider'>
        404 • DUMPLING MISSING IN ACTION
      </span>
      <h1 className='text-4xl md:text-6xl font-bold text-brown mb-4'>
        Oops! This page got eaten.
      </h1>
      <p className='text-brown/80 max-w-[450px] mb-8 text-base'>
        Looks like this momo rolled off the plate! Don't worry, there are plenty more hot dumplings waiting for you.
      </p>
      <Link to="/">
        <button className='button-variant flex items-center gap-2'>
          <span>Return to Momo Magic</span>
          <span>🥟</span>
        </button>
      </Link>
    </div>
  );
};

export default NotFound;
