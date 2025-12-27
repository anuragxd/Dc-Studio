
import React from 'react';
import { JOURNAL } from '../constants';

const Journal: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-[#F5F5F7] min-h-screen">
      <div className="container mx-auto px-6">
        <header className="mb-20 text-center">
          <h1 className="text-6xl md:text-8xl font-serif mb-8 italic">Journal.</h1>
          <p className="max-w-xl mx-auto text-[#1A1A1A]/60 font-light tracking-wide">
            Perspectives on the intersection of architecture, technology, and the human condition.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
          {JOURNAL.map(entry => (
            <article key={entry.id} className="group">
              <div className="overflow-hidden aspect-video bg-[#1A1A1A] mb-8">
                <img 
                  src={entry.image} 
                  className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0" 
                  alt={entry.title} 
                />
              </div>
              <div className="flex items-center gap-4 mb-4">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#B88E2F]">{entry.category}</span>
                <span className="h-[1px] w-8 bg-[#1A1A1A]/10"></span>
                <span className="text-[10px] uppercase tracking-widest text-[#1A1A1A]/40">{entry.date}</span>
              </div>
              <h2 className="text-3xl font-serif mb-6 group-hover:text-[#B88E2F] transition-colors cursor-pointer">{entry.title}</h2>
              <p className="text-[#1A1A1A]/70 font-light leading-loose mb-8">
                {entry.excerpt}
              </p>
              <button className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-[#1A1A1A] group/btn">
                Read Article
                <span className="h-[1px] w-8 bg-[#1A1A1A] transition-all group-hover/btn:w-16"></span>
              </button>
            </article>
          ))}
        </div>

        <div className="mt-32 p-12 bg-[#1A1A1A] text-white flex flex-col md:flex-row items-center justify-between">
          <div className="mb-8 md:mb-0">
            <h3 className="text-2xl font-serif mb-2">Join our newsletter</h3>
            <p className="text-white/40 font-light text-sm">Monthly insights on architectural trends and studio updates.</p>
          </div>
          <div className="flex w-full md:w-auto gap-4">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="bg-transparent border-b border-white/20 py-2 px-4 focus:outline-none focus:border-[#B88E2F] w-full md:w-64 transition-colors"
            />
            <button className="text-[10px] uppercase tracking-widest font-bold text-[#B88E2F] hover:text-white transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Journal;
