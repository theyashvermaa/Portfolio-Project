import React from 'react';
import { X, ExternalLink, Github, CheckCircle2, Cpu, Sparkles } from 'lucide-react';

const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#070415]/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-3xl my-8 max-h-[90vh] overflow-y-auto hud-open">
        {/* Corner Brackets */}
        <span className="pointer-events-none absolute -top-2 -left-2 w-8 h-8 border-t-2 border-l-2 border-[#E9D5FF] z-10" />
        <span className="pointer-events-none absolute -bottom-2 -right-2 w-8 h-8 border-b-2 border-r-2 border-[#E9D5FF] z-10" />

        <div className="space-hud-panel rounded-[2px] p-6 sm:p-8 relative">
          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-[2px] border border-[#DDD6FE]/50 bg-[#1B0D44]/70 hover:border-cyan-300 text-[#E9D5FF] hover:text-cyan-300 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Header */}
          <div className="space-y-2.5 pb-5 border-b border-[#DDD6FE]/25 pr-10">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[2px] border border-cyan-300/60 bg-cyan-400/10 text-[11px] font-mono uppercase tracking-wider text-cyan-200">
              <Sparkles className="w-3 h-3" />
              <span>{project.category}</span>
            </div>

            <h3 className="neon-solid-text font-extrabold uppercase text-3xl sm:text-4xl">
              {project.title}
            </h3>

            <p className="text-[#EDE9FE] text-xs sm:text-sm leading-relaxed">
              {project.tagline}
            </p>
          </div>

          {/* Metrics Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 my-5">
            {project.metrics.map((metric, idx) => (
              <div
                key={idx}
                className="p-3 rounded-[2px] bg-[#0B061B]/65 border border-cyan-300/45 flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4 text-cyan-300 shrink-0" />
                <span className="text-xs font-mono text-[#F5F3FF] font-semibold">{metric}</span>
              </div>
            ))}
          </div>

          {/* Architectural Highlights */}
          <div className="space-y-3 my-5">
            <h4 className="font-condensed font-bold uppercase tracking-[0.12em] text-lg text-white flex items-center gap-2">
              <Cpu className="w-4 h-4 text-cyan-300" /> Architecture Breakdown & Highlights
            </h4>

            <div className="space-y-2.5">
              {project.highlights.map((bullet, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-[2px] bg-[#0B061B]/60 border border-[#DDD6FE]/25 flex items-start gap-3"
                >
                  <span className="w-6 h-6 rounded-[2px] border border-[#DDD6FE]/60 bg-[#2E1065]/70 text-cyan-200 font-mono text-xs flex items-center justify-center shrink-0 mt-0.5 font-bold">
                    {idx + 1}
                  </span>
                  <p className="text-xs sm:text-sm text-[#EDE9FE] leading-relaxed">
                    {bullet}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack Chips */}
          <div className="space-y-2.5 my-5">
            <h4 className="text-[11px] font-mono uppercase tracking-widest text-[#DDD6FE]/75">
              Technologies Used
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-[2px] text-[11px] font-mono bg-[#1B0D44]/70 text-[#F5F3FF] border border-[#DDD6FE]/35"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Links Footer */}
          <div className="flex flex-col sm:flex-row gap-3 pt-5 border-t border-[#DDD6FE]/25">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 px-5 py-2.5 rounded-[2px] border border-[#DDD6FE]/60 bg-[#1B0D44]/70 hover:bg-[#2E1065] hover:border-cyan-300 text-white font-condensed font-bold uppercase tracking-[0.12em] text-sm transition-colors"
            >
              <Github className="w-4 h-4 text-cyan-300" /> View Source Code
            </a>

            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 px-5 py-2.5 rounded-[2px] border border-cyan-300 bg-cyan-400/20 hover:bg-cyan-400/35 text-white font-condensed font-bold uppercase tracking-[0.12em] text-sm transition-all"
            >
              <ExternalLink className="w-4 h-4 text-cyan-300" /> Live Application Demo
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
