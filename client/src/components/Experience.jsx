import React from 'react';
import { GraduationCap, MapPin, Calendar } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { ExperienceSpaceBg } from './space/SpaceBackgrounds';
import RotatingEarth, { EARTH_DOME_CLASS } from './space/RotatingEarth';
import { AstronautDab } from './space/Astronauts';
import { FramedHeading, CornerBracketButton, HudFrame, BottomHints } from './space/SpaceHUD';

const Experience = ({ isOpen, onToggle, enterActive }) => {
  const { education } = portfolioData;

  return (
    <section
      id="education"
      data-space-section="education"
      className="relative min-h-fit sm:min-h-screen w-full overflow-hidden flex flex-col justify-start sm:justify-between gap-6 sm:gap-0 pt-24 sm:pt-28 pb-0"
    >
      <ExperienceSpaceBg />

      {/* Heading + Education Title */}
      <FramedHeading
        title="MY EDUCATION"
        subtitle={
          <div className="space-y-1.5 px-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-[2px] border border-[#DDD6FE]/50 bg-[#1B0D44]/55 text-[10px] font-mono uppercase tracking-[0.16em] text-cyan-200 mb-1">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>UNDERGRADUATE DEGREE</span>
            </div>
            <h3 className="neon-solid-text font-extrabold uppercase text-2xl sm:text-4xl lg:text-[42px] leading-tight">
              {education.institution.toUpperCase()}
            </h3>
            <p className="font-condensed font-bold uppercase tracking-[0.1em] text-sm sm:text-lg text-[#F5F3FF]/95">
              {education.period} • CGPA: {education.cgpa}
            </p>
          </div>
        }
      />

      {/* Earth Stage with Dabbing Astronaut & Open/Close HUD */}
      <div className="relative sm:flex-1 flex flex-col items-center justify-end mt-2 sm:mt-5">
        <div className="relative z-20 flex justify-center w-full mb-[-26px] sm:mb-[-30px]">
          <AstronautDab className="w-24 h-24 sm:w-28 sm:h-28 translate-y-2 sm:translate-y-3" />
        </div>

        <div className={EARTH_DOME_CLASS}>
          <div className="relative shrink-0">
            <RotatingEarth speedSec={36} />
          </div>

          <div className="absolute inset-0 z-30 flex items-start sm:items-center justify-center px-6 sm:px-14 pt-6 pb-8 overflow-y-auto">
            {!isOpen ? (
              <div className="my-auto">
                <CornerBracketButton onClick={onToggle} label="Open education details" />
              </div>
            ) : (
              <HudFrame onClose={onToggle} className="max-w-2xl my-auto">
                <h4 className="font-condensed font-bold uppercase tracking-wide text-xl sm:text-2xl text-white">
                  {education.degree}
                </h4>

                <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 mt-2 text-xs font-mono text-[#DDD6FE]">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-cyan-300" /> {education.location}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-cyan-300" /> {education.period}
                  </span>
                  <span className="px-2 py-0.5 rounded-[2px] border border-cyan-300/60 bg-cyan-400/10 text-cyan-200 font-bold">
                    CGPA: {education.cgpa}
                  </span>
                </div>

                {education.coursework && education.coursework.length > 0 && (
                  <div className="mt-4 pt-3.5 border-t border-[#DDD6FE]/25">
                    <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-200 mb-2.5">
                      Relevant Coursework
                    </div>
                    <div className="flex flex-wrap justify-center gap-1.5">
                      {education.coursework.map((course) => (
                        <span
                          key={course}
                          className="px-2.5 py-1 rounded-[2px] border border-[#DDD6FE]/50 bg-[#0F0A2E]/55 text-[11px] font-mono text-[#F5F3FF]"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </HudFrame>
            )}
          </div>
        </div>
      </div>

      <BottomHints
        onPressEnter={onToggle}
        nextSectionId="achievements"
        enterActive={enterActive}
      />
    </section>
  );
};

export default Experience;
