
import React from 'react';
import { PROJECTS, TESTIMONIALS } from '../constants';
import ProjectCard from '../components/ProjectCard';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  const featuredProject = PROJECTS[0];
  const recentOffices = PROJECTS.slice(1, 5);

  return (
    <div className="w-full pt-[132px]">
      {/* Featured Header Section */}
      <section className="bg-[#111] text-white overflow-hidden relative group">
        <div className="container mx-auto flex flex-col lg:flex-row min-h-[600px]">
          <div className="lg:w-7/12 p-8 lg:p-20 flex flex-col justify-center">
            <span className="text-[#D35400] text-[10px] font-black uppercase tracking-[0.5em] mb-6">Principal Project</span>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-8 leading-tight">
              {featuredProject.title}
            </h1>
            <p className="text-gray-400 text-xl mb-10 max-w-xl font-medium leading-relaxed">
              Where innovation meets precision. A workspace designed for the high-growth enterprise, delivered with our hallmark attention to detail.
            </p>
            <Link 
              to={`/project/${featuredProject.slug}`}
              className="inline-flex items-center gap-4 w-fit px-10 py-5 bg-[#D35400] text-xs font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all"
            >
              Explore Project Details →
            </Link>
          </div>
          <div className="lg:w-5/12 relative overflow-hidden">
            <img 
              src={featuredProject.thumbnail} 
              className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000" 
              alt={featuredProject.title}
            />
          </div>
        </div>
      </section>

      {/* Philosophy Section - New Informational Content */}
      <section className="py-24 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-start gap-20">
            <div className="lg:w-1/2">
              <h3 className="text-[10px] font-black uppercase tracking-[0.6em] text-[#D35400] mb-8">Studio Philosophy</h3>
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-10 leading-[1.1]">
                Integrated Design for the <br/><span className="text-gray-300">Human Connection.</span>
              </h2>
              <div className="space-y-6 text-gray-600 text-lg leading-relaxed font-medium">
                <p>
                  DC Studio is a premier architectural and interior design firm specializing in transforming spaces into captivating experiences. We believe that a well-designed space is not just about aesthetics, but about how it makes people feel and interact.
                </p>
                <p>
                  Our "integrated approach" means we handle every aspect of a project—from initial workspace strategy to final execution—ensuring that the original vision is never diluted.
                </p>
              </div>
              <div className="mt-12 grid grid-cols-2 gap-8">
                <div>
                  <h4 className="text-2xl font-black mb-2">15+</h4>
                  <p className="text-xs uppercase tracking-widest text-gray-400 font-bold">Years Experience</p>
                </div>
                <div>
                  <h4 className="text-2xl font-black mb-2">250+</h4>
                  <p className="text-xs uppercase tracking-widest text-gray-400 font-bold">Completed Projects</p>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2 bg-gray-50 p-12 lg:p-20 relative overflow-hidden rounded-sm">
               <h3 className="text-2xl font-serif italic mb-8">"The designs, aesthetics, functionality, and execution with super attention to detail were incredible."</h3>
               <div className="flex items-center gap-4">
                 <div className="w-10 h-10 bg-[#111] rounded-full flex items-center justify-center text-white font-bold text-xs">DMI</div>
                 <div>
                   <p className="text-sm font-bold uppercase tracking-widest">Rajnish Kapur</p>
                   <p className="text-[10px] text-gray-400 uppercase font-bold">Client Project Lead, DMI</p>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="py-24 bg-[#f9f9f9]">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between mb-16 border-b border-gray-200 pb-10">
            <div>
              <h2 className="text-[32px] font-black uppercase tracking-tighter text-[#111]">Workplace Excellence</h2>
              <p className="text-gray-500 text-sm font-medium mt-2 uppercase tracking-[0.2em]">Latest Portfolio Additions</p>
            </div>
            <Link to="/gallery" className="text-[12px] font-bold uppercase tracking-widest text-[#D35400] hover:text-black transition-colors flex items-center gap-2">
              Browse Entire Database <span className="text-lg">→</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {recentOffices.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Client Roster - New Informational Content */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-[10px] font-black uppercase tracking-[0.5em] text-[#D35400]">Trusted Partners</span>
            <h2 className="text-3xl font-black uppercase tracking-tighter mt-4">Selected Client Roster</h2>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-30 grayscale transition-all hover:grayscale-0">
             {['AON', 'PUBLICIS SAPIENT', 'DMI', 'NIIT', 'HUAWEI', 'SAMSUNG', 'ADOBE'].map(client => (
               <span key={client} className="text-xl md:text-2xl font-black tracking-tighter hover:text-black transition-colors cursor-default">{client}</span>
             ))}
          </div>
        </div>
      </section>

      {/* Visual Inspiration Feed */}
      <section className="py-24 bg-[#111] text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
             <h2 className="text-[48px] font-black uppercase tracking-tighter mb-4 leading-none">Architectural Details</h2>
             <p className="text-gray-500 max-w-2xl mx-auto font-medium leading-relaxed">A curated collection of workplace interior configurations and structural innovations.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {PROJECTS[1].images.concat(PROJECTS[2].images).slice(0, 6).map((img, i) => (
              <div key={i} className="aspect-square relative overflow-hidden group cursor-pointer">
                <img src={img} className="w-full h-full object-cover opacity-60 transition-all duration-700 group-hover:scale-110 group-hover:opacity-100" alt="Inspiration" />
                <div className="absolute inset-0 border-2 border-white/0 group-hover:border-white/10 transition-all"></div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-16">
            <Link to="/photos" className="inline-block px-12 py-5 border border-white/20 text-white text-xs font-bold uppercase tracking-[0.3em] hover:bg-white hover:text-black transition-all">
              Launch Gallery Viewer
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
