import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { SkillsSpaceBg } from './space/SpaceBackgrounds';
import RotatingEarth, { EARTH_DOME_CLASS } from './space/RotatingEarth';
import { AstronautWave } from './space/Astronauts';
import { FramedHeading, BottomHints } from './space/SpaceHUD';

const Skills = () => {
  const { skillsCategory } = portfolioData;
  const [selectedCategory, setSelectedCategory] = useState(skillsCategory[0].category);
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const categories = ['All (Core 16)', ...skillsCategory.map((c) => c.category)];

  const core16 = [
    'React.js', 'Next.js', 'Node.js', 'Express.js',
    'MongoDB', 'PostgreSQL', 'MySQL', 'JavaScript (ES6+)',
    'TypeScript', 'C++ (DSA)', 'Python', 'Tailwind CSS',
    'Socket.io', 'OpenAI GPT-4', 'Google Gemini AI', 'Git & GitHub'
  ];

  const allSkillsFlat = skillsCategory.flatMap((group) =>
    group.skills.map((s) => ({ ...s, group: group.category }))
  );

  const visibleSkills =
    selectedCategory === 'All (Core 16)'
      ? core16.map((name) => allSkillsFlat.find((s) => s.name === name)).filter(Boolean)
      : skillsCategory.find((c) => c.category === selectedCategory)?.skills || [];

  return (
    <section
      id="skills"
      data-space-section="skills"
      className="relative min-h-fit sm:min-h-screen w-full overflow-hidden flex flex-col justify-start sm:justify-between gap-4 sm:gap-0 pt-24 sm:pt-28 pb-0"
    >
      <SkillsSpaceBg />

      {/* Header */}
      <FramedHeading
        title="MY SKILLS"
        subtitle={
          <p className="neon-solid-text font-extrabold uppercase text-base sm:text-xl lg:text-2xl tracking-[0.06em]">
            HERE IS A LIST OF SOME OF MY SKILLS
          </p>
        }
      />

      {/* Category Filter Tabs */}
      <div className="relative z-30 flex flex-wrap justify-center gap-1.5 sm:gap-2 px-4 mt-4 max-w-4xl mx-auto">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat;
          const shortLabel = cat
            .replace(' Engineering', '')
            .replace(' & Storage', '')
            .replace(' & Core CS', '');
          return (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setSelectedCategory(cat);
                setHoveredSkill(null);
              }}
              className={`px-3 py-1 rounded-[2px] text-[10px] sm:text-[11px] font-mono uppercase tracking-wider border transition-all ${
                isActive
                  ? 'border-cyan-300 bg-cyan-400/20 text-white shadow-[0_0_12px_rgba(34,211,238,0.45)] font-bold'
                  : 'border-[#DDD6FE]/45 bg-[#120A2A]/45 text-[#E9D5FF]/85 hover:border-[#DDD6FE] hover:text-white'
              }`}
            >
              {shortLabel}
            </button>
          );
        })}
      </div>

      {/* Earth Stage with Waving Astronaut & Translucent 4x4 Wireframe Skill Grid */}
      <div className="relative sm:flex-1 flex flex-col items-center justify-end mt-2 sm:mt-5">
        {/* Astronaut standing at top crest of the rotating Earth */}
        <div className="relative z-20 flex justify-center w-full mb-[-26px] sm:mb-[-30px]">
          <AstronautWave className="w-24 h-24 sm:w-28 sm:h-28 translate-y-2 sm:translate-y-3" />
        </div>

        {/* Rotating Earth + Overlaid Wireframe Skill Grid */}
        <div className={EARTH_DOME_CLASS}>
          <div className="relative shrink-0">
            <RotatingEarth speedSec={38} />
          </div>

          {/* 4x4 Wireframe Skill Grid overlaid cleanly on Earth */}
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-start sm:justify-center px-4 sm:px-8 pt-5 pb-6 overflow-y-auto">
            <div className="w-full max-w-3xl grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5">
              {visibleSkills.map((skill) => (
                <button
                  key={skill.name}
                  type="button"
                  onMouseEnter={() => setHoveredSkill(skill)}
                  onMouseLeave={() => setHoveredSkill(null)}
                  onFocus={() => setHoveredSkill(skill)}
                  onClick={() => setHoveredSkill(hoveredSkill?.name === skill.name ? null : skill)}
                  className="space-skill-tile rounded-[1px] px-2 py-2.5 sm:py-3.5 text-center flex flex-col items-center justify-center gap-0.5 focus:outline-none"
                >
                  <span className="font-sans font-semibold text-[11px] sm:text-sm text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.65)] leading-tight">
                    {skill.name}
                  </span>
                  <span className="font-mono text-[8px] sm:text-[10px] text-cyan-200/90 uppercase tracking-wider">
                    {skill.tag}
                  </span>
                </button>
              ))}
            </div>

            {/* Subtle Hover/Tap Description Bar */}
            <div className="mt-3 min-h-[32px] max-w-2xl w-full flex items-center justify-center">
              {hoveredSkill ? (
                <div className="space-hud-panel rounded-[2px] px-4 py-1.5 text-center hud-open">
                  <span className="font-mono text-[11px] sm:text-xs text-cyan-200 font-bold mr-2">
                    {hoveredSkill.name}:
                  </span>
                  <span className="text-[11px] sm:text-xs text-[#F5F3FF]">
                    {hoveredSkill.desc}
                  </span>
                </div>
              ) : (
                <p className="font-mono text-[10px] sm:text-[11px] text-[#E9D5FF]/80 tracking-wider bg-[#0B061B]/45 px-3 py-1 rounded-[2px]">
                  HOVER OR TAP ANY SKILL TILE TO VIEW DETAILS
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      <BottomHints nextSectionId="projects" />
    </section>
  );
};

export default Skills;
