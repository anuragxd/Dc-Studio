
import React from 'react';
import { Link } from 'react-router-dom';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <Link 
      to={`/project/${project.slug}`}
      className="block group bg-white overflow-hidden"
      data-cursor-project
    >
      <div className="aspect-[3/2] overflow-hidden mb-4 bg-gray-100">
        <img 
          src={project.thumbnail} 
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      
      <div className="px-1">
        <div className="text-[11px] font-black uppercase tracking-[0.2em] text-[#D35400] mb-1">
          {project.architect}
        </div>
        <h3 className="text-[18px] font-black tracking-tight text-[#111] mb-1 group-hover:text-[#D35400] transition-colors leading-tight">
          {project.title}
        </h3>
        <div className="text-[13px] text-gray-500 font-medium">
          {project.location} <span className="mx-1.5 opacity-30">|</span> {project.sector}
        </div>
      </div>
    </Link>
  );
};

export default ProjectCard;
