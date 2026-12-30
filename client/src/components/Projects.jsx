import React, { useState } from 'react';
import { Github, ExternalLink, Info } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import ProjectModal from './ProjectModal';
import { ProjectsSpaceBg } from './space/SpaceBackgrounds';
import RotatingEarth, { EARTH_DOME_CLASS } from './space/RotatingEarth';
import { AstronautThumbsUp } from './space/Astronauts';
import { FramedHeading, CornerBracketButton, HudFrame, SideArrows, BottomHints } from './space/SpaceHUD';

const Projects = ({ isOpen, onToggle, enterActive }) => {
  const { projects } = portfolioData;
  const [index, setIndex] = useState(0);
  const [activeModalProject, setActiveModalProject] = useState(null);

  const project = projects[index];

  const handlePrev = () => setIndex((prev) => (prev - 1 + projects.length) % projects.length);
  const handleNext = () => setIndex((prev) => (prev + 1) % projects.length);

  return (
    <section
      id="projects"
      data-space-section="projects"
      className="relative min-h-fit sm:min-h-screen w-full overflow-hidden flex flex-col justify-start sm:justify-between gap-4 sm:gap-0 pt-24 sm:pt-28 pb-0"
    >
      <ProjectsSpaceBg />

      <SideArrows
        onPrev={handlePrev}
        onNext={handleNext}
        prevLabel="Previous project"
        nextLabel="Next project"
      />

      {/* Heading + Current Project Title */}
      <FramedHeading
        title="MY PROJECTS"
        subtitle={
          <div className="space-y-1.5 px-8">
            <h3 className="neon-solid-text font-extrabold uppercase text-2xl sm:text-4xl lg:text-[42px] leading-tight">
              PROJECT {index + 1} : {project.title.toUpperCase()}
            </h3>
            <p className="font-mono uppercase tracking-[0.16em] text-[11px] sm:text-xs text-cyan-200/95">
              {project.category}
            </p>
          </div>
        }
      />

      {/* Quick Project Switcher Pills */}
      <div className="relative z-30 flex flex-wrap justify-center gap-2 px-4 mt-3">
        {projects.map((p, i) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setIndex(i)}
            className={`px-3 py-1 rounded-[2px] text-[10px] sm:text-[11px] font-mono uppercase tracking-wider border transition-all ${
              i === index
                ? 'border-cyan-300 bg-cyan-400/20 text-white shadow-[0_0_12px_rgba(34,211,238,0.45)] font-bold'
                : 'border-[#DDD6FE]/40 bg-[#090E24]/50 text-[#E9D5FF]/80 hover:border-[#DDD6FE] hover:text-white'
            }`}
          >
            {i + 1}. {p.title}
          </button>
        ))}
      </div>

      {/* Earth Stage with Thumbs-Up Astronaut & Open/Close HUD */}
      <div className="relative sm:flex-1 flex flex-col items-center justify-end mt-2 sm:mt-5">
        <div className="relative z-20 flex justify-center w-full mb-[-26px] sm:mb-[-30px]">
          <AstronautThumbsUp className="w-28 h-28 sm:w-32 sm:h-32 translate-y-2 sm:translate-y-3" />
        </div>

        <div className={EARTH_DOME_CLASS}>
          <div className="relative shrink-0">
            <RotatingEarth speedSec={32} />
          </div>

          <div className="absolute inset-0 z-30 flex items-start sm:items-center justify-center px-6 sm:px-14 pt-6 pb-8 overflow-y-auto">
            {!isOpen ? (
              <div className="my-auto">
                <CornerBracketButton onClick={onToggle} label={`Open ${project.title} details`} />
              </div>
            ) : (
              <HudFrame onClose={onToggle} className="max-w-2xl my-auto">
                {/* GitHub & Live Demo Icons centered like screenshot */}
                <div className="flex items-center justify-center gap-3 mb-3">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="View GitHub Repository"
                    className="w-9 h-9 rounded-full bg-[#DDD6FE] hover:bg-cyan-300 text-[#12082E] flex items-center justify-center shadow-[0_0_12px_rgba(196,181,253,0.65)] transition-all hover:scale-110"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Open Live Demo"
                    className="w-9 h-9 rounded-full bg-cyan-300 hover:bg-white text-[#0B122C] flex items-center justify-center shadow-[0_0_12px_rgba(34,211,238,0.65)] transition-all hover:scale-110"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>

                {/* Tagline */}
                <p className="text-xs sm:text-sm md:text-[15px] text-[#F5F3FF] leading-relaxed">
                  {project.tagline}
                </p>

                {/* Metrics */}
                <div className="flex flex-wrap justify-center gap-1.5 mt-3.5">
                  {project.metrics.map((m) => (
                    <span
                      key={m}
                      className="px-2.5 py-0.5 rounded-[2px] border border-cyan-300/60 bg-cyan-400/10 text-[10px] sm:text-[11px] font-mono text-cyan-200 font-semibold"
                    >
                      {m}
                    </span>
                  ))}
                </div>

                {/* Tech Stack Chips */}
                <div className="flex flex-wrap justify-center gap-1.5 mt-3">
                  {project.techStack.slice(0, 8).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded-[2px] border border-[#DDD6FE]/35 bg-[#0F0A2E]/50 text-[10px] font-mono text-[#E9D5FF]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Architecture Breakdown Trigger */}
                <div className="mt-4 pt-3 border-t border-[#DDD6FE]/25 flex flex-wrap items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setActiveModalProject(project)}
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-[2px] border border-[#E9D5FF] bg-[#4C1D95]/60 hover:bg-cyan-400/25 hover:border-cyan-300 text-xs font-mono uppercase tracking-wider text-white font-bold transition-all"
                  >
                    <Info className="w-3.5 h-3.5 text-cyan-300" />
                    View Architecture Details
                  </button>
                </div>
              </HudFrame>
            )}
          </div>
        </div>
      </div>

      <BottomHints
        onPressEnter={onToggle}
        nextSectionId="education"
        enterActive={enterActive}
      />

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
