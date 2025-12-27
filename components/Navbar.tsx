
import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setActiveMenu(null);
      }
    };
    window.addEventListener('scroll', handleScroll);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    setActiveMenu(null);
  }, [location]);

  const officeProjectCategories = {
    "OFFICE SIZE": ["Small", "Medium", "Large"],
    "COMPLETION DATE": ["2024", "2023", "2022", "2021", "2020", "2019", "2018", "2017", "2016", "2015", "2014"],
    "INDUSTRY": ["Technology", "Architecture & Design Firms", "Financial & Investments", "Food & Beverage", "Consulting & Business Svcs", "Law & Legal Services", "Advertising & Marketing", "Film, Media & Publishing", "Non-Profit & Government", "Coworking Offices"],
    "OFFICES FEATURING": ["Haworth", "Framery", "Buzzispace", "Davis Furniture", "Herman Miller", "Hightower", "Pedrali", "naughtone", "Nucraft", "RBW"]
  };

  const photoCategories = {
    "WORK SPACES": ["Open Offices", "Private Offices", "Work Lounges"],
    "SUPPORT SPACES": ["Receptions Areas", "Elevator Lobbies", "Cafeterias", "Pantries", "Libraries", "Phone Booths", "Bike Storage", "Games Room", "Restroom", "Locker Area"],
    "ACOUSTICS": ["Acoustic Ceiling Baffle", "Acoustic Ceiling Panel", "Acoustic Wall Panel"],
    "MEETING SPACES": ["Breakout Spaces", "Large Meeting Rooms", "Small Meeting Rooms", "Brainstorm Rooms", "Boardrooms", "Standing Meeting Points", "Small Open Spaces", "Large Open Spaces", "Assembly Rooms"],
    "LIGHTING": ["Linear", "Recessed", "Pendant", "Task Light", "Floor Lamp", "Perimeter"],
    "FEATURES": ["Green Walls", "Stairs", "Glass Walls", "Exposed Duct", "Plants", "Slides", "Chalkboards", "Whiteboards", "Pinboards"],
    "DISPLAYS & TECHNOLOGY": ["Wall-Mounted Displays", "Ceiling-Mounted Displays", "Video Walls", "Video Conferencing", "Projection Screens"],
    "FLOORING": ["Carpet", "Cement Floors", "Wood Floors", "Parquet Floors", "Area Rugs"],
    "ENVIRONMENTAL": ["Branding", "Glass Graphics", "Wall Graphics", "Signs / Wayfinding", "Street Art"],
    "MISCELLANEOUS": ["Photos with People", "Plans & Drawings", "Outdoor Terraces", "Office Exteriors"],
    "SEATING": ["Banquettes", "Benches", "Booths", "Ottomans", "Stools", "Tiered/Stadium Seating"],
    "TABLES": ["Coffee Tables", "Occasional Tables", "Personal/Laptop Tables", "Picnic Tables"],
    "MATERIALS": ["Brick", "Wood", "Plywood", "OSB"]
  };

  const handleFilterClick = (type: 'gallery' | 'photos', filter: string) => {
    setActiveMenu(null);
    navigate(`/${type}?filter=${encodeURIComponent(filter)}`);
  };

  return (
    <div ref={menuRef} className="fixed top-0 left-0 w-full z-50 bg-white">
      {/* Utility Row (Branding & Search) */}
      <div className="border-b border-gray-200 py-4">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 flex-shrink-0 group">
            <div className="relative w-12 h-12 overflow-hidden rounded-full border border-gray-100 shadow-sm transition-transform group-hover:scale-105">
              <img 
                src="https://raw.githubusercontent.com/DevarshiChakrabarti/DC-Studio-Assets/main/logo.jpg" 
                alt="DC Studio Logo" 
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://media.licdn.com/dms/image/v2/C4D0BAQG7D6-9Y7S3-A/company-logo_200_200/company-logo_200_200/0/1630578151811?e=2147483647&v=beta&t=7I0_2pT_9G39Z_v1-2XW_5-7zK_X-Y-zI-E_Y-A-I-E';
                }}
              />
            </div>
            <div className="flex flex-col">
              <span className="text-[24px] font-black tracking-tighter text-[#111] leading-none uppercase">DC STUDIO</span>
              <span className="text-[7px] font-bold tracking-[0.5em] text-gray-400 mt-1 uppercase">Architecture • Interiors</span>
            </div>
          </Link>
          
          <div className="flex-grow max-w-xl mx-12 relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
            </span>
            <input 
              type="text" 
              placeholder="Search Projects, Brands, Firms..."
              className="w-full border border-gray-200 rounded py-2 pl-10 pr-4 text-[14px] focus:outline-none focus:border-black transition-colors"
            />
          </div>

          <div className="hidden lg:flex items-center gap-6">
            <a href="#" className="text-[11px] font-bold uppercase tracking-widest text-black hover:text-[#D35400] transition-colors">Advertise</a>
            <a href="#" className="text-[11px] font-bold uppercase tracking-widest text-black hover:text-[#D35400] transition-colors">Submit</a>
          </div>
        </div>
      </div>

      {/* Main Navigation Row (Tabs & Auth) */}
      <div className="border-b border-gray-200 shadow-sm relative">
        <div className="container mx-auto px-4 flex items-center justify-between py-1.5">
          <div className="flex items-center">
            <button 
              onMouseEnter={() => setActiveMenu('Office Projects')}
              className={`px-5 py-2 text-[14px] font-bold text-[#333] flex items-center gap-1.5 hover:bg-gray-50 transition-colors ${activeMenu === 'Office Projects' ? 'bg-gray-50 text-black border-b-2 border-black' : 'border-b-2 border-transparent'}`}
            >
              Office Projects
              <svg className={`w-3 h-3 transition-transform ${activeMenu === 'Office Projects' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
            </button>
            <button 
              onMouseEnter={() => setActiveMenu('Photos')}
              className={`px-5 py-2 text-[14px] font-bold text-[#333] flex items-center gap-1.5 hover:bg-gray-50 transition-colors ${activeMenu === 'Photos' ? 'bg-gray-50 text-black border-b-2 border-black' : 'border-b-2 border-transparent'}`}
            >
              Photos
              <svg className={`w-3 h-3 transition-transform ${activeMenu === 'Photos' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
            </button>
            <Link to="/services" className="px-5 py-2 text-[14px] font-bold text-[#333] hover:text-black hover:bg-gray-50 transition-colors">Design & Build</Link>
          </div>

          <div className="flex items-center gap-6">
            <Link to="/join" className="text-[13px] font-bold text-[#333] hover:text-[#D35400] transition-colors">Join</Link>
            <Link to="/login" className="text-[13px] font-bold text-[#333] hover:text-[#D35400] transition-colors">Login</Link>
          </div>
        </div>

        {/* Mega Menus */}
        <div 
          className={`absolute top-full left-0 w-full bg-white border-b border-gray-300 shadow-2xl transition-all duration-200 overflow-hidden z-[100] ${activeMenu === 'Office Projects' ? 'max-h-[90vh] opacity-100' : 'max-h-0 opacity-0'}`}
          onMouseLeave={() => setActiveMenu(null)}
        >
          <div className="container mx-auto px-4 py-12 grid grid-cols-2 md:grid-cols-4 gap-12">
            {Object.entries(officeProjectCategories).map(([category, items]) => (
              <div key={category}>
                <h4 className="text-[12px] font-black uppercase tracking-[0.2em] text-black mb-6 pb-2 border-b border-gray-100">{category}</h4>
                <ul className="space-y-2">
                  {items.map(item => (
                    <li key={item}>
                      <button onClick={() => handleFilterClick('gallery', item)} className="text-[13px] text-gray-500 hover:text-black hover:underline text-left">{item}</button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="bg-gray-50 py-4 border-t border-gray-200">
             <div className="container mx-auto px-4 flex justify-center">
                <Link to="/gallery" className="text-[11px] font-black uppercase tracking-[0.3em] text-black hover:text-[#D35400] transition-colors">View All Offices →</Link>
             </div>
          </div>
        </div>

        <div 
          className={`absolute top-full left-0 w-full bg-white border-b border-gray-300 shadow-2xl transition-all duration-200 overflow-hidden z-[100] ${activeMenu === 'Photos' ? 'max-h-[95vh] opacity-100' : 'max-h-0 opacity-0'}`}
          onMouseLeave={() => setActiveMenu(null)}
        >
          <div className="container mx-auto px-4 py-10 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-x-8 gap-y-10">
            {Object.entries(photoCategories).map(([category, items]) => (
              <div key={category}>
                <h4 className="text-[11px] font-black uppercase tracking-[0.15em] text-black mb-4">{category}</h4>
                <ul className="space-y-1">
                  {items.map(item => (
                    <li key={item}>
                      <button onClick={() => handleFilterClick('photos', item)} className="text-[13px] text-gray-500 hover:text-black hover:underline text-left block leading-tight">{item}</button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
