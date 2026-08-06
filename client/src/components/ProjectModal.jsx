import React from 'react';
import { X, ExternalLink, Github, CheckCircle2, Cpu, Sparkles } from 'lucide-react';

const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-3xl glass-panel rounded-3xl border border-blue-500/60 shadow-2xl shadow-blue-950/40 p-6 sm:p-8 my-8 max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-xl bg-[#181C26] hover:bg-[#002366] text-slate-400 hover:text-white transition-colors border border-[#2A3447] hover:border-blue-500/60"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="space-y-3 pb-6 border-b border-[#2A3447]">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#181C26] border border-blue-500/50 text-xs font-mono text-blue-300">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span>{project.category}</span>
          </div>
          
          <h3 className="text-2xl sm:text-4xl font-extrabold text-white">
            {project.title}
          </h3>
          
          <p className="text-slate-300 text-sm sm:text-base font-light">
            {project.tagline}
          </p>
        </div>

        {/* Key Metrics Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-6">
          {project.metrics.map((metric, idx) => (
            <div key={idx} className="p-3.5 rounded-xl bg-[#181C26] border border-blue-500/50 flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
              <span className="text-xs font-semibold text-slate-200 font-mono">{metric}</span>
            </div>
          ))}
        </div>

        {/* Deep Architectural Highlights Bullet Points */}
        <div className="space-y-4 my-6">
          <h4 className="text-base font-bold text-white flex items-center gap-2">
            <Cpu className="w-5 h-5 text-blue-400" /> Architectural Breakdown & Highlights
          </h4>
          
          <div className="space-y-3">
            {project.highlights.map((bullet, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-[#09090B] border border-[#2A3447] hover:border-blue-500/50 transition-colors flex items-start gap-3">
                <span className="w-6 h-6 rounded-lg bg-[#002366] text-white font-mono text-xs flex items-center justify-center shrink-0 mt-0.5 font-bold shadow-md shadow-blue-950/40">
                  {idx + 1}
                </span>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                  {bullet}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack Chips */}
        <div className="space-y-3 my-6">
          <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">
            Technologies Used
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#181C26] text-[#FDF0D5] border border-[#2A3447]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Links Footer */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#2A3447]">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#181C26] hover:bg-[#2A3447] text-white font-semibold text-xs border border-[#2A3447] hover:border-blue-500/60 transition-colors"
          >
            <Github className="w-4 h-4 text-blue-400" /> View Source Code
          </a>
          
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#002366] via-[#1D4ED8] to-[#002366] text-white font-extrabold text-xs shadow-lg shadow-blue-950/50 hover:shadow-blue-600/70 transition-all"
          >
            <ExternalLink className="w-4 h-4" /> Live Application Demo
          </a>
        </div>

      </div>
    </div>
  );
};

export default ProjectModal;
