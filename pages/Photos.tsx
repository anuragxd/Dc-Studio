
import React, { useMemo, useEffect, useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { PROJECTS } from '../constants';

const Photos: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(location.search);
  const filterParam = searchParams.get('filter');

  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [filterParam]);

  // Categories based on Office Snapshots structure
  const categories = {
    "Work Spaces": ["Open Offices", "Private Offices", "Work Lounges"],
    "Meeting Spaces": ["Breakout Spaces", "Large Meeting Rooms", "Small Meeting Rooms", "Boardrooms"],
    "Support Spaces": ["Receptions Areas", "Cafeterias", "Phone Booths", "Games Room"],
    "Lighting": ["Linear", "Recessed", "Pendant", "Task Light"],
    "Flooring": ["Carpet", "Cement Floors", "Wood Floors"],
  };

  const allPhotos = useMemo(() => {
    const flattened = PROJECTS.flatMap(project => 
      project.images.map((img, idx) => ({
        id: `${project.id}-${idx}`,
        url: img,
        projectTitle: project.title,
        projectSlug: project.slug,
        location: project.location,
        sector: project.sector,
        architect: project.architect,
        tags: [project.sector, project.location, ...project.brands] // In a real app, these would be specific photo tags
      }))
    );

    return flattened.filter(photo => {
      const matchesFilter = !filterParam || 
                           photo.location.toLowerCase().includes(filterParam.toLowerCase()) || 
                           photo.projectTitle.toLowerCase().includes(filterParam.toLowerCase()) ||
                           photo.sector.toLowerCase().includes(filterParam.toLowerCase()) ||
                           photo.tags.some(t => t.toLowerCase().includes(filterParam.toLowerCase()));
      
      const matchesSearch = !searchQuery || 
                           photo.projectTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           photo.architect.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesFilter && matchesSearch;
    });
  }, [filterParam, searchQuery]);

  return (
    <div className="pt-[144px] pb-24 bg-white min-h-screen">
      <div className="container mx-auto px-4">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-8">
          <Link to="/" className="hover:text-black transition-colors">Home</Link>
          <span className="text-gray-200">/</span>
          <Link to="/gallery" className="hover:text-black transition-colors">Offices</Link>
          <span className="text-gray-200">/</span>
          <span className="text-black">Photos</span>
        </nav>

        {/* Header Section */}
        <div className="mb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-10">
            <div>
              <h1 className="text-[48px] font-black tracking-tighter text-[#111] uppercase leading-[0.9] mb-4">
                {filterParam ? filterParam : 'Office Design Photos'}
              </h1>
              <p className="text-gray-500 font-medium text-lg max-w-2xl leading-relaxed">
                Browse our curated collection of architectural details, interior finishes, and innovative workplace layouts.
              </p>
            </div>
            
            <div className="relative w-full md:w-80">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
              </span>
              <input 
                type="text" 
                placeholder="Search photos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-gray-50 border border-gray-100 rounded py-3 pl-10 pr-4 text-[13px] font-medium focus:outline-none focus:border-black transition-all"
              />
            </div>
          </div>

          {/* Quick Filter Tags */}
          <div className="flex flex-wrap gap-2 border-y border-gray-100 py-6">
            <button 
              onClick={() => navigate('/photos')}
              className={`px-5 py-2 text-[11px] font-black uppercase tracking-widest border transition-all ${!filterParam ? 'bg-black text-white border-black' : 'border-gray-200 text-gray-400 hover:border-black hover:text-black'}`}
            >
              All Photos
            </button>
            {Object.entries(categories).map(([group, items]) => (
              <div key={group} className="relative group">
                <button className={`px-5 py-2 text-[11px] font-black uppercase tracking-widest border border-gray-200 text-gray-400 hover:border-black hover:text-black transition-all flex items-center gap-2`}>
                  {group}
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/></svg>
                </button>
                <div className="absolute top-full left-0 mt-1 w-48 bg-white border border-gray-100 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-20">
                  {items.map(item => (
                    <button 
                      key={item}
                      onClick={() => navigate(`/photos?filter=${encodeURIComponent(item)}`)}
                      className="w-full text-left px-4 py-3 text-[12px] font-bold text-gray-500 hover:bg-gray-50 hover:text-black transition-colors border-b border-gray-50 last:border-0"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Results Info */}
        <div className="flex items-center justify-between mb-8">
          <div className="text-[11px] font-black uppercase tracking-[0.3em] text-[#D35400]">
            {allPhotos.length} IMAGES FOUND
          </div>
          {filterParam && (
            <button 
              onClick={() => navigate('/photos')}
              className="text-[11px] font-black uppercase tracking-widest text-gray-400 hover:text-black flex items-center gap-2"
            >
              Clear Filter <span className="text-lg">×</span>
            </button>
          )}
        </div>

        {/* Photo Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-1.5">
          {allPhotos.map((photo) => (
            <Link 
              key={photo.id}
              to={`/project/${photo.projectSlug}`}
              className="group relative aspect-square overflow-hidden bg-gray-100"
            >
              <img 
                src={photo.url} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                alt={photo.projectTitle}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-5">
                <span className="text-[#D35400] text-[9px] font-black uppercase tracking-[0.2em] mb-1">{photo.location}</span>
                <h3 className="text-white text-[13px] font-bold uppercase tracking-tight leading-tight mb-1">{photo.projectTitle}</h3>
                <p className="text-white/60 text-[10px] font-bold uppercase tracking-widest">{photo.architect}</p>
              </div>
            </Link>
          ))}
        </div>

        {allPhotos.length === 0 && (
          <div className="py-48 text-center bg-gray-50 border border-dashed border-gray-200">
            <h2 className="text-gray-400 text-[64px] font-black tracking-tighter uppercase mb-4">Empty</h2>
            <p className="text-gray-500 font-bold uppercase tracking-widest">No photos matching your criteria.</p>
            <button 
              onClick={() => {navigate('/photos'); setSearchQuery('');}} 
              className="mt-8 px-12 py-5 bg-black text-white text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-[#D35400] transition-all"
            >
              Browse All Collections
            </button>
          </div>
        )}

        {/* Infinite Scroll Mockup */}
        {allPhotos.length > 0 && (
          <div className="mt-24 text-center">
            <button className="px-16 py-6 border-2 border-black text-black text-[12px] font-black uppercase tracking-[0.4em] hover:bg-black hover:text-white transition-all">
              Load More Inspiration
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Photos;
