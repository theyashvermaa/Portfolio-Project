import React from 'react';
import { Download, MapPin, Mail, Phone, Github, Linkedin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import LeetCodeIcon from './LeetCodeIcon';
import { HeroSpaceBg } from './space/SpaceBackgrounds';
import RotatingEarth, { EARTH_DOME_CLASS } from './space/RotatingEarth';
import { AstronautLaptop } from './space/Astronauts';
import { FramedHeading, CornerBracketButton, HudFrame, SocialDock, BottomHints } from './space/SpaceHUD';

const Hero = ({ onDownloadResume, isOpen, onToggle, enterActive }) => {
  const { personal, stats } = portfolioData;

  return (
    <section
      id="home"
      data-space-section="home"
      className="relative min-h-fit sm:min-h-screen w-full overflow-hidden flex flex-col justify-start sm:justify-between gap-6 sm:gap-0 pt-24 sm:pt-28 pb-0"
    >
      <HeroSpaceBg />
      <SocialDock />

      {/* Top Centered Space Title */}
      <FramedHeading
        title="HELLO FELLOW GALAXY MEMBER"
        topLabelLeft="A MESSAGE FROM EARTH"
        bottomLabelRight="A MESSAGE FROM EARTH"
        subtitle={
          <div className="space-y-1.5">
            <h1 className="neon-outline-text text-2xl sm:text-4xl lg:text-[42px] font-extrabold uppercase tracking-[0.12em]">
              I AM {personal.name.toUpperCase()}
            </h1>
            <p className="font-condensed uppercase tracking-[0.2em] text-xs sm:text-sm text-[#DDD6FE]/90">
              {personal.role} • {personal.location}
            </p>
            {/* Mobile Social & Direct Contact Icons (desktop uses left SocialDock) */}
            <div className="flex md:hidden items-center justify-center gap-2.5 pt-2">
              <a href={personal.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub" className="w-8 h-8 rounded-lg bg-[#DDD6FE]/90 text-[#1E0B4A] flex items-center justify-center">
                <Github className="w-4 h-4" />
              </a>
              <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn" className="w-8 h-8 rounded-lg bg-[#DDD6FE]/90 text-[#1E0B4A] flex items-center justify-center">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href={personal.leetcode} target="_blank" rel="noopener noreferrer" aria-label="LeetCode (550+ Solved)" title="LeetCode (550+ Solved)" className="w-8 h-8 rounded-lg bg-[#DDD6FE]/90 text-[#1E0B4A] flex items-center justify-center">
                <LeetCodeIcon className="w-4 h-4" />
              </a>
              <a href={`mailto:${personal.email}`} aria-label={personal.email} title={personal.email} className="w-8 h-8 rounded-lg bg-[#DDD6FE]/90 text-[#1E0B4A] flex items-center justify-center">
                <Mail className="w-4 h-4" />
              </a>
              <a href={`tel:${personal.phone.replace(/\s+/g, '')}`} aria-label={personal.phone} title={personal.phone} className="w-8 h-8 rounded-lg bg-[#DDD6FE]/90 text-[#1E0B4A] flex items-center justify-center">
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>
        }
      />

      {/* Stage Area: Rotating Earth rising at bottom center + Sitting Astronaut + Open/Close HUD */}
      <div className="relative sm:flex-1 flex flex-col items-center justify-end mt-2 sm:mt-6">
        {/* Astronaut Sitting on top edge of Earth + "Open to Work!" Laptop Message */}
        <div className="relative z-40 flex flex-col items-center w-full px-4 mb-[-28px] sm:mb-[-34px] pointer-events-none">
          <div className="relative translate-y-4 sm:translate-y-5">
            {/* Message Bubble Emitting from Astronaut's Laptop */}
            <a
              href="#contact"
              className="pointer-events-auto group absolute right-[72%] sm:right-[84%] bottom-[64%] sm:bottom-[58%] z-30 inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-[4px] border border-emerald-400/85 bg-[#06241B]/90 hover:bg-[#0B3B2B] backdrop-blur-md shadow-[0_0_16px_rgba(52,211,153,0.45)] hover:shadow-[0_0_22px_rgba(52,211,153,0.75)] transition-all astro-float whitespace-nowrap"
              style={{ animationDuration: '3.6s', animationDelay: '0.4s' }}
              title="Available for opportunities — Contact me"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400 shadow-[0_0_6px_#34D399]" />
              </span>
              <span className="font-mono font-bold text-[10px] sm:text-xs text-emerald-300 group-hover:text-emerald-200 tracking-wide">
                Open to Work!
              </span>
              {/* Speech tail pointing down-right toward the laptop screen */}
              <span className="absolute -bottom-1.5 right-2.5 w-2.5 h-2.5 rotate-45 bg-[#06241B]/95 border-r border-b border-emerald-400/85" />
            </a>

            <AstronautLaptop className="w-28 h-28 sm:w-32 sm:h-32" />
          </div>
        </div>

        {/* Rotating Earth Anchor */}
        <div className={EARTH_DOME_CLASS}>
          <div className="relative shrink-0">
            <RotatingEarth speedSec={34} />
          </div>

          {/* Interactive HUD centered right on top of Earth */}
          <div className="absolute inset-0 z-30 flex items-start sm:items-center justify-center px-5 sm:px-8 pt-6 pb-8 overflow-y-auto">
            {!isOpen ? (
              <div className="my-auto">
                <CornerBracketButton onClick={onToggle} label="Open bio and stats" />
              </div>
            ) : (
              <HudFrame onClose={onToggle} className="max-w-3xl my-auto">
                <p className="text-[12px] sm:text-sm md:text-[15px] text-[#F5F3FF] leading-relaxed font-normal max-w-2xl mx-auto">
                  {personal.summary}
                </p>

                {/* Quick Stats Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5 mt-3.5 sm:mt-4">
                  {stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="px-2.5 py-2 rounded-[2px] border border-[#DDD6FE]/45 bg-[#0F0A2E]/60"
                    >
                      <div className="font-display font-bold text-base sm:text-lg text-cyan-300">
                        {stat.value}
                      </div>
                      <div className="font-condensed uppercase tracking-wider text-[11px] text-[#E9D5FF]">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Contact Meta + Resume CTA */}
                <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 mt-4 pt-3 border-t border-[#DDD6FE]/25 text-[11px] font-mono text-[#DDD6FE]">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-cyan-300" /> {personal.location}
                  </span>
                  <a href={`mailto:${personal.email}`} className="inline-flex items-center gap-1 hover:text-cyan-300 transition-colors">
                    <Mail className="w-3 h-3 text-cyan-300" /> {personal.email}
                  </a>
                  <a href={`tel:${personal.phone.replace(/\s+/g, '')}`} className="inline-flex items-center gap-1 hover:text-cyan-300 transition-colors">
                    <Phone className="w-3 h-3 text-cyan-300" /> {personal.phone}
                  </a>
                  <button
                    type="button"
                    onClick={onDownloadResume}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[2px] border border-cyan-300/80 bg-cyan-400/15 hover:bg-cyan-400/30 text-white font-bold transition-colors"
                  >
                    <Download className="w-3 h-3 text-cyan-300" /> Resume PDF
                  </button>
                </div>
              </HudFrame>
            )}
          </div>
        </div>
      </div>

      <BottomHints
        onPressEnter={onToggle}
        nextSectionId="skills"
        enterActive={enterActive}
      />
    </section>
  );
};

export default Hero;
