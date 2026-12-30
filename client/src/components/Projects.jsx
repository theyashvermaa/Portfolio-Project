import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import ProjectModal from './ProjectModal';
import { FolderGit2, ExternalLink, Github, Info, CheckCircle2 } from 'lucide-react';

const Projects = () => {
  const { projects } = portfolioData;
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeModalProject, setActiveModalProject] = useState(null);

  const categories = ['All', ...new Set(projects.map(p => p.category))];

  const filteredProjects = selectedCategory === 'All'
    ? projects
    : projects.filter(p => p.category === selectedCategory);

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-[#09090B] border-t border-[#4A423D]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#181C26] border border-blue-500/50 text-xs font-mono text-[#FDF0D5]">
            <FolderGit2 className="w-3.5 h-3.5 text-blue-400" />
            <span>FEATURED WORK</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Full-Stack <span className="text-gradient-red">Projects</span>
          </h2>
          <p className="text-slate-400 max-w-2xl text-sm sm:text-base">
            Architected and shipped production-ready web applications with real-time capabilities, AI matching engines, and cryptographic security.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-[#002366] via-[#1D4ED8] to-[#002366] text-white shadow-lg shadow-blue-950/50'
                  : 'bg-[#181C26] text-slate-300 hover:text-blue-400 border border-[#2A3447] hover:border-blue-500/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="glass-panel rounded-3xl border border-[#2A3447] hover:border-blue-500/70 hover:shadow-xl hover:shadow-blue-950/40 transition-all flex flex-col justify-between overflow-hidden group hover:-translate-y-1.5 duration-300"
            >
              <div className="p-6 space-y-4">
                
                {/* Header */}
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-[#181C26] border border-blue-500/50 text-[11px] font-mono text-blue-300 font-bold flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                    {project.category}
                  </span>
                  <div className="flex items-center gap-2">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-[#09090B] hover:bg-[#002366] text-slate-400 hover:text-white transition-colors border border-[#2A3447] hover:border-blue-500/60"
                      title="GitHub Repository"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-[#09090B] hover:bg-[#002366] text-slate-400 hover:text-white transition-colors border border-[#2A3447] hover:border-blue-500/60"
                      title="Live Demo"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                {/* Title & Tagline */}
                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-slate-300 line-clamp-2 font-light leading-relaxed">
                    {project.tagline}
                  </p>
                </div>

                {/* Metrics Pill Grid */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.metrics.map((metric, mIdx) => (
                    <span
                      key={mIdx}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#09090B] border border-blue-500/40 text-[10px] font-mono text-blue-300 font-semibold"
                    >
                      <CheckCircle2 className="w-3 h-3 text-blue-400" />
                      {metric}
                    </span>
                  ))}
                </div>

                {/* Tech Stack Chips */}
                <div className="pt-2 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded-md text-[10px] font-mono font-medium bg-[#181C26] text-slate-300 border border-[#2A3447]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

              </div>

              {/* View Details Action Button */}
              <div className="p-4 bg-[#181C26]/60 border-t border-[#2A3447]">
                <button
                  onClick={() => setActiveModalProject(project)}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#002366]/40 hover:bg-[#002366] text-white text-xs font-bold border border-blue-500/50 transition-all shadow-md"
                >
                  <Info className="w-3.5 h-3.5 text-blue-400 group-hover:text-white" /> View Architecture Details
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Details Modal */}
      {activeModalProject && (
        <ProjectModal
          project={activeModalProject}
          onClose={() => setActiveModalProject(null)}
        />
      )}
    </section>
  );
};

export default Projects;
