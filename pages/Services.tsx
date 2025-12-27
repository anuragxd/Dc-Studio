
import React from 'react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-[#F5F5F7] min-h-screen">
      <div className="container mx-auto px-6">
        <header className="mb-32 max-w-4xl">
          <h1 className="text-6xl md:text-8xl font-serif mb-12 italic">Precision.</h1>
          <p className="text-xl md:text-2xl font-light leading-relaxed text-[#1A1A1A]/80">
            Our approach is integrated. We don't just design; we strategize, procure, and execute with an unwavering commitment to the end goal.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES.map((service, idx) => (
            <div key={service.id} className="group relative h-[600px] overflow-hidden bg-[#1A1A1A]">
              <img 
                src={service.image} 
                className="w-full h-full object-cover opacity-60 grayscale transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0 group-hover:opacity-100" 
                alt={service.title}
              />
              <div className="absolute inset-0 p-12 flex flex-col justify-end">
                <span className="text-[#B88E2F] text-4xl font-serif italic mb-6">0{idx + 1}</span>
                <h3 className="text-white text-3xl font-serif mb-6">{service.title}</h3>
                <div className="h-[1px] w-0 bg-[#B88E2F] transition-all duration-500 group-hover:w-full mb-6"></div>
                <p className="text-white/70 text-sm leading-relaxed opacity-0 transform translate-y-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
                  {service.description}
                </p>
                <button className="mt-8 text-white text-[10px] uppercase tracking-[0.3em] font-bold opacity-0 transition-opacity duration-700 group-hover:opacity-100 flex items-center gap-2">
                  Learn More 
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        <section className="mt-40 bg-white p-12 md:p-24 border border-[#1A1A1A]/5 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="max-w-xl">
            <h2 className="text-4xl font-serif mb-6">Ready to create <br/> something timeless?</h2>
            <p className="text-[#1A1A1A]/60 font-light leading-relaxed">
              We are currently accepting new commissions for 2025. Let's discuss how we can bring your architectural vision to life.
            </p>
          </div>
          <button className="px-12 py-5 bg-[#B88E2F] text-white text-sm font-bold uppercase tracking-widest hover:bg-[#1A1A1A] transition-colors shadow-xl">
            Start a Conversation
          </button>
        </section>
      </div>
    </div>
  );
};

export default Services;
