
import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PROJECTS } from '../constants';

const ProjectDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = PROJECTS.find(p => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!project) return <div className="p-20 text-center">Project not found.</div>;

  return (
    <div className="bg-[#fcfcfc] min-h-screen pt-[132px]">
      {/* Hero Header */}
      <section className="relative h-[70vh] w-full overflow-hidden bg-black">
        <img 
          src={project.images[0]} 
          alt={project.title} 
          className="w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="container mx-auto px-6 text-center text-white">
            <span className="text-[10px] uppercase tracking-[0.6em] font-black mb-6 block text-[#D35400]">Portfolio Selection</span>
            <h1 className="text-5xl md:text-8xl font-black tracking-tighter uppercase">{project.title}</h1>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="container mx-auto px-6 py-24">
        <div className="flex flex-col lg:flex-row gap-20">
          {/* Main Narrative */}
          <div className="lg:w-2/3">
            <Link to="/gallery" className="inline-flex items-center gap-2 text-[10px] uppercase tracking-widest font-black text-gray-400 hover:text-black mb-12 transition-colors">
              <span className="text-lg">←</span> Back to Collections
            </Link>
            
            <h2 className="text-4xl font-black tracking-tighter mb-12 uppercase leading-tight">
              Design Intent & <br/><span className="text-gray-300">Spatial Strategy.</span>
            </h2>
            
            <div className="prose prose-lg max-w-none text-gray-600 font-medium leading-[1.8]">
              <p className="mb-8">{project.narrative}</p>
              <p>DC Studio's intervention focuses on the "Human-Scale" interaction within corporate environments. We utilized a palette of honest materials—raw concrete, warm walnut, and acoustic felt—to create a dialogue between institutional stability and modern agility.</p>
            </div>

            {/* Additional Project Images */}
            <div className="grid grid-cols-1 gap-12 mt-20">
              {project.images.slice(1).map((img, idx) => (
                <div key={idx} className="relative overflow-hidden aspect-video bg-gray-100">
                  <img src={img} className="w-full h-full object-cover" alt={`${project.title} detail ${idx + 1}`} />
                </div>
              ))}
            </div>
          </div>

          {/* Specs Sidebar */}
          <div className="lg:w-1/3 bg-white border border-gray-100 p-12 h-fit sticky top-48 shadow-sm">
            <h3 className="text-[11px] font-black uppercase tracking-[0.4em] mb-12 text-[#D35400] pb-4 border-b border-gray-50">Technical Specs</h3>
            
            <div className="space-y-10">
              <div className="flex justify-between items-baseline gap-4">
                <div className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Location</div>
                <div className="text-[13px] font-bold text-black uppercase">{project.location}</div>
              </div>
              <div className="flex justify-between items-baseline gap-4">
                <div className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Architect</div>
                <div className="text-[13px] font-bold text-black uppercase">{project.architect}</div>
              </div>
              <div className="flex justify-between items-baseline gap-4">
                <div className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Scale</div>
                <div className="text-[13px] font-bold text-black uppercase">{project.size.toLocaleString()} Sq. Ft.</div>
              </div>
              <div className="flex justify-between items-baseline gap-4">
                <div className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Year</div>
                <div className="text-[13px] font-bold text-black uppercase">{project.year}</div>
              </div>
              
              <div className="pt-6 border-t border-gray-50">
                <div className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-6">Brands & Partners</div>
                <div className="flex flex-wrap gap-2">
                  {project.brands.map(brand => (
                    <span key={brand} className="text-[10px] font-bold uppercase tracking-widest border border-gray-200 px-3 py-1.5 hover:bg-black hover:text-white transition-all cursor-default">
                      {brand}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <button className="w-full mt-12 py-5 bg-[#111] text-white text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-[#D35400] transition-all">
              Request Project Brief
            </button>
            <p className="mt-4 text-center text-[9px] text-gray-400 uppercase tracking-widest font-bold">Confidential Case Study Available on Request</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProjectDetail;
