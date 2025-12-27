
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import CustomCursor from './components/CustomCursor';
import StickyEnquiry from './components/StickyEnquiry';
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import Photos from './pages/Photos';
import ProjectDetail from './pages/ProjectDetail';
import Services from './pages/Services';
import Journal from './pages/Journal';
import Login from './pages/Login';
import Join from './pages/Join';

const App: React.FC = () => {
  return (
    <Router>
      <div className="relative min-h-screen selection:bg-[#D35400] selection:text-white font-['Inter']">
        <CustomCursor />
        <Navbar />
        
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/photos" element={<Photos />} />
            <Route path="/project/:slug" element={<ProjectDetail />} />
            <Route path="/services" element={<Services />} />
            <Route path="/journal" element={<Journal />} />
            <Route path="/login" element={<Login />} />
            <Route path="/join" element={<Join />} />
          </Routes>
        </main>

        <footer className="bg-white py-24 border-t border-gray-100">
          <div className="container mx-auto px-6">
            <div className="flex flex-col lg:flex-row justify-between items-start gap-16 mb-20">
              <div className="max-w-xs">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-full overflow-hidden border border-gray-100 shadow-sm">
                    <img 
                      src="https://media.licdn.com/dms/image/v2/C4D0BAQG7D6-9Y7S3-A/company-logo_200_200/company-logo_200_200/0/1630578151811?e=2147483647&v=beta&t=7I0_2pT_9G39Z_v1-2XW_5-7zK_X-Y-zI-E_Y-A-I-E" 
                      alt="DC Studio Logo" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="text-2xl font-black tracking-tighter text-black uppercase">DC STUDIO</span>
                </div>
                <p className="text-gray-500 font-medium text-sm leading-relaxed mb-8">
                  The world's leading database of office design. Part of the DC Network. Specialized in high-growth enterprise workplace strategies.
                </p>
                <div className="flex gap-6">
                  <a 
                    href="https://www.instagram.com/dcstudio7/" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-[11px] uppercase tracking-widest font-bold text-gray-400 hover:text-[#D35400] transition-colors"
                  >
                    Instagram
                  </a>
                  <a 
                    href="https://www.linkedin.com/company/dcstudio07/?originalSubdomain=in" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-[11px] uppercase tracking-widest font-bold text-gray-400 hover:text-[#D35400] transition-colors"
                  >
                    LinkedIn
                  </a>
                  <a href="#" className="text-[11px] uppercase tracking-widest font-bold text-gray-400 hover:text-[#D35400] transition-colors">Facebook</a>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-12 flex-grow">
                <div>
                  <h4 className="text-[11px] font-black uppercase tracking-widest mb-8 text-black">Offices</h4>
                  <p className="text-xs font-medium text-gray-500 leading-relaxed">
                    Noida • Gurugram<br/>
                    Bhopal • Bangalore
                  </p>
                </div>
                <div>
                  <h4 className="text-[11px] font-black uppercase tracking-widest mb-8 text-black">Company</h4>
                  <ul className="text-xs font-medium text-gray-500 space-y-2">
                    <li><a href="#" className="hover:text-black">About</a></li>
                    <li><a href="#" className="hover:text-black">Advertise</a></li>
                    <li><a href="#" className="hover:text-black">Submit</a></li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-[11px] font-black uppercase tracking-widest mb-8 text-black">Support</h4>
                  <ul className="text-xs font-medium text-gray-500 space-y-2">
                    <li><a href="#" className="hover:text-black">Privacy</a></li>
                    <li><a href="#" className="hover:text-black">Terms</a></li>
                    <li><a href="#" className="hover:text-black">Cookies</a></li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-[11px] font-black uppercase tracking-widest mb-8 text-black">Network</h4>
                  <p className="text-xs font-medium text-gray-500 leading-relaxed italic">
                    DC Interiors<br/>
                    DC Home<br/>
                    DC Labs
                  </p>
                </div>
              </div>
            </div>
            
            <div className="pt-10 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-8">
              <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">© 2024 DC STUDIO. ALL RIGHTS RESERVED.</span>
            </div>
          </div>
        </footer>

        <StickyEnquiry />
      </div>
    </Router>
  );
};

export default App;
