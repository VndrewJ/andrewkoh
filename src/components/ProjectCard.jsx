import React from 'react';

const ProjectCard = ({ project }) => {
  return (
    <div className="h-full border border-stone-200/30 rounded-xl overflow-hidden bg-white/30 backdrop-blur-md shadow-lg hover:shadow-xl transition-all">
      <div className="aspect-video w-full overflow-hidden bg-slate-200 border-b border-stone-200/30">
        <img 
          src={project.image} 
          alt={project.title} 
          className="w-full h-full object-cover" 
          onError={(e) => console.error(`Failed to load image at: ${project.image}`)}
        />
      </div>
      <div className="p-5">
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-xs font-bold text-cyan-800 uppercase tracking-widest">
            {project.category}
          </span>
          {project.year && (
            <span className="font-mono text-xs text-slate-500">{project.year}</span>
          )}
        </div>
        <h3 className="text-xl font-bold text-slate-900 mt-1">{project.title}</h3>
        <p className="text-slate-700 text-sm mt-2 line-clamp-2">
          {project.description}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map(tag => (
            <span key={tag} className="px-2 py-1 bg-cyan-10 text-slate-600 text-[10px] font-bold rounded border border-slate-300">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;