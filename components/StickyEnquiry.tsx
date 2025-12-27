
import React from 'react';

const StickyEnquiry: React.FC = () => {
  return (
    <div className="fixed bottom-10 right-10 z-[40]">
      <button className="group relative flex items-center justify-center p-4 bg-[#1A1A1A] text-white rounded-full shadow-2xl overflow-hidden transition-all duration-500 hover:pr-32 hover:rounded-3xl">
        <div className="absolute inset-0 bg-[#B88E2F] translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
        <span className="relative z-10 flex items-center gap-3">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
          <span className="opacity-0 group-hover:opacity-100 absolute left-12 whitespace-nowrap font-bold uppercase tracking-widest text-xs transition-opacity duration-300 delay-100">
            Start a Project
          </span>
        </span>
      </button>
    </div>
  );
};

export default StickyEnquiry;
