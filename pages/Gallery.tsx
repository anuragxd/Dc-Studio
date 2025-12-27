
import React, { useState, useMemo, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { PROJECTS } from '../constants';
import ProjectCard from '../components/ProjectCard';

const Gallery: React.FC = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const filterParam = searchParams.get('filter');

  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState<string | null>(filterParam);

  useEffect(() => {
    setActiveFilter(filterParam);
    window.scrollTo(0, 0);
  }, [filterParam]);

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter(project => {
      const searchMatch = project.title.toLowerCase().includes(search.toLowerCase()) || 
                          project.location.toLowerCase().includes(search.toLowerCase()) ||
                          project.architect.toLowerCase().includes(search.toLowerCase());
      
      const filterMatch = !activeFilter || 
                          project.sector.includes(activeFilter) || 
                          project.style.includes(activeFilter) ||
                          project.location.includes(activeFilter) ||
                          project.year.toString() === activeFilter ||
                          project.brands.some(b => b.includes(activeFilter)) ||
                          (activeFilter === "Small" && project.size < 20000) ||
                          (activeFilter === "Medium" && project.size >= 20000 && project.size < 60000) ||
                          (activeFilter === "Large" && project.size >= 60000);

      return searchMatch && filterMatch;
    });
  }, [search, activeFilter]);

  const industryTags = ["Technology", "Architecture & Design Firms", "Financial & Investments", "Food & Beverage", "Consulting & Business Svcs"];

  return (
    <div className="pt-[144px] pb-24 bg-white min-h-screen">
      <div className="container mx-auto px-4">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-6">
          <a href="/" className="hover:text-black transition-colors">Home</a>
          <span>/</span>
          <span className="text-black">Offices</span>
        </div>

        {/* Page Header */}
        <div className="mb-12">
          <h1 className="text-[42px] font-black tracking-tighter text-[#111] uppercase leading-none mb-4">
            {activeFilter ? `${activeFilter} Offices` : 'Browse All Offices'}
          </h1>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-y border-gray-100 py-6">
            <div className="flex flex-wrap gap-4">
              {industryTags.map(tag => (
                <button 
                  key={tag}
                  onClick={() => setActiveFilter(tag)}
                  className={`text-[12px] font-bold uppercase tracking-widest px-4 py-2 border rounded transition-all ${activeFilter === tag ? 'bg-black text-white border-black' : 'border-gray-200 text-gray-500 hover:border-black hover:text-black'}`}
                >
                  {tag}
                </button>
              ))}
            </div>
            
            <div className="relative min-w-[300px]">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
              </span>
              <input 
                type="text" 
                placeholder="Search firm, project, or location..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded py-2.5 pl-10 pr-4 text-[13px] font-medium focus:outline-none focus:border-black transition-all"
              />
            </div>
          </div>
        </div>

        {/* Active Filter Info */}
        <div className="flex items-center justify-between mb-8">
           <div className="text-[13px] font-bold uppercase tracking-widest text-gray-400">
              Showing {filteredProjects.length} results
           </div>
           {activeFilter && (
             <button 
               onClick={() => setActiveFilter(null)}
               className="text-[11px] font-black uppercase tracking-[0.2em] text-[#D35400] hover:underline"
             >
               Clear All Filters ×
             </button>
           )}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12">
          {filteredProjects.length > 0 ? (
            filteredProjects.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))
          ) : (
            <div className="col-span-full py-40 text-center bg-gray-50 border border-dashed border-gray-200 rounded-lg">
              <span className="text-gray-300 text-[64px] block mb-4 font-black tracking-tighter">EMPTY</span>
              <p className="text-gray-500 font-bold uppercase tracking-widest">No projects found matching your selection.</p>
              <button 
                onClick={() => {setActiveFilter(null); setSearch('');}} 
                className="mt-8 px-10 py-4 bg-black text-white text-[10px] font-bold uppercase tracking-widest hover:bg-[#D35400] transition-all"
              >
                Reset Search & Filters
              </button>
            </div>
          )}
        </div>

        {/* Load More Mockup */}
        {filteredProjects.length > 0 && (
          <div className="mt-24 text-center border-t border-gray-100 pt-16">
            <button className="px-16 py-5 border-2 border-black text-black text-[12px] font-black uppercase tracking-[0.3em] hover:bg-black hover:text-white transition-all">
              Load More Projects
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Gallery;
