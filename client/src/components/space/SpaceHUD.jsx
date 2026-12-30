import React from 'react';
import { ChevronLeft, ChevronRight, Github, Linkedin, Mail, Phone, CornerDownLeft, ArrowUpDown } from 'lucide-react';
import LeetCodeIcon from '../LeetCodeIcon';
import { portfolioData } from '../../data/portfolioData';

/**
 * Framed sci-fi section heading matching the Figma screenshots:
 * Outlined glowing Orbitron text flanked by thin hollow lavender bars.
 */
export const FramedHeading = ({
  title,
  topLabelLeft,
  bottomLabelRight,
  subtitle,
  compact = false
}) => (
  <div className="w-full max-w-5xl mx-auto flex flex-col items-center text-center relative z-20 px-4">
    {/* Top Bar Row */}
    <div className="w-full max-w-2xl flex items-center gap-3 mb-2">
      <div className="neon-bar flex-1 rounded-[1px]" />
      {topLabelLeft && (
        <span className="font-condensed font-bold uppercase tracking-[0.14em] text-[11px] sm:text-xs text-[#F5F3FF] whitespace-nowrap drop-shadow-[0_0_8px_rgba(196,181,253,0.75)]">
          {topLabelLeft}
        </span>
      )}
    </div>

    {/* Main Outlined Neon Display Title */}
    <h2
      className={`neon-outline-text font-extrabold uppercase leading-[1.08] select-none ${
        compact
          ? 'text-2xl sm:text-4xl lg:text-[42px]'
          : 'text-[26px] sm:text-4xl lg:text-[48px]'
      }`}
    >
      {title}
    </h2>

    {/* Bottom Bar Row */}
    <div className="w-full max-w-2xl flex items-center gap-3 mt-2">
      {bottomLabelRight && (
        <span className="font-condensed font-bold uppercase tracking-[0.14em] text-[11px] sm:text-xs text-[#F5F3FF] whitespace-nowrap drop-shadow-[0_0_8px_rgba(196,181,253,0.75)]">
          {bottomLabelRight}
        </span>
      )}
      <div className="neon-bar flex-1 rounded-[1px]" />
    </div>

    {/* Bold Condensed Subtitle */}
    {subtitle && (
      <div className="mt-4 sm:mt-5">
        {subtitle}
      </div>
    )}
  </div>
);

/**
 * Corner-bracketed "CLICK TO OPEN" trigger floating over the rotating Earth.
 */
export const CornerBracketButton = ({ onClick, label = 'CLICK TO OPEN' }) => (
  <button
    type="button"
    onClick={onClick}
    className="group relative px-7 py-5 sm:px-9 sm:py-6 flex flex-col items-center justify-center transition-transform duration-200 hover:scale-105 active:scale-95 focus:outline-none"
    aria-label={label}
  >
    {/* Top-left bracket */}
    <span className="absolute top-0 left-0 w-7 h-7 border-t-[3px] border-l-[3px] border-[#E9D5FF] shadow-[0_0_10px_rgba(192,132,252,0.75)] transition-all group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
    {/* Bottom-right bracket */}
    <span className="absolute bottom-0 right-0 w-7 h-7 border-b-[3px] border-r-[3px] border-[#E9D5FF] shadow-[0_0_10px_rgba(192,132,252,0.75)] transition-all group-hover:translate-x-0.5 group-hover:translate-y-0.5" />

    <span className="neon-outline-text text-lg sm:text-2xl font-bold uppercase tracking-[0.12em] leading-tight text-center group-hover:text-[#F5F3FF]/30 transition-colors">
      CLICK
      <br />
      TO OPEN
    </span>
  </button>
);

/**
 * Open translucent HUD panel with offset L-corner brackets over the Earth.
 */
export const HudFrame = ({ children, onClose, className = '' }) => (
  <div className={`relative w-full max-w-2xl mx-auto hud-open ${className}`}>
    {/* Offset Top-Left L Bracket */}
    <span className="pointer-events-none absolute -top-2.5 -left-2.5 w-8 h-8 border-t-[2.5px] border-l-[2.5px] border-[#E9D5FF]" />
    {/* Offset Bottom-Right L Bracket */}
    <span className="pointer-events-none absolute -bottom-2.5 -right-2.5 w-8 h-8 border-b-[2.5px] border-r-[2.5px] border-[#E9D5FF]" />

    <div className={`space-hud-panel rounded-[2px] px-4 sm:px-7 pb-5 sm:pb-7 text-center relative ${onClose ? 'pt-9 sm:pt-7' : 'pt-5 sm:pt-7'}`}>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          className="absolute top-2.5 right-3 text-[11px] font-mono uppercase tracking-wider text-[#DDD6FE]/80 hover:text-cyan-300 transition-colors"
          aria-label="Close panel"
        >
          [ESC / ×]
        </button>
      )}
      {children}
    </div>
  </div>
);

/**
 * Left / Right translucent triangle arrows matching Experience & Projects slides.
 */
export const SideArrows = ({ onPrev, onNext, prevLabel = 'Previous', nextLabel = 'Next' }) => (
  <>
    <button
      type="button"
      onClick={onPrev}
      aria-label={prevLabel}
      className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-30 p-2 sm:p-3 text-[#DDD6FE] hover:text-cyan-300 transition-all hover:scale-110 active:scale-95 drop-shadow-[0_0_12px_rgba(167,139,250,0.75)]"
    >
      <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-sm bg-[#2E1065]/40 hover:bg-[#2E1065]/80 border border-[#DDD6FE]/70">
        <ChevronLeft className="w-7 h-7 sm:w-8 sm:h-8 stroke-[2.2]" />
      </div>
    </button>
    <button
      type="button"
      onClick={onNext}
      aria-label={nextLabel}
      className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-30 p-2 sm:p-3 text-[#DDD6FE] hover:text-cyan-300 transition-all hover:scale-110 active:scale-95 drop-shadow-[0_0_12px_rgba(167,139,250,0.75)]"
    >
      <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-sm bg-[#2E1065]/40 hover:bg-[#2E1065]/80 border border-[#DDD6FE]/70">
        <ChevronRight className="w-7 h-7 sm:w-8 sm:h-8 stroke-[2.2]" />
      </div>
    </button>
  </>
);

/**
 * Left vertical social icon dock matching Hero & Skills screenshots.
 */
export const SocialDock = () => {
  const { personal } = portfolioData;
  const telHref = `tel:${personal.phone.replace(/\s+/g, '')}`;
  const items = [
    { href: personal.github, label: 'GitHub', icon: <Github className="w-4 h-4 sm:w-5 sm:h-5" /> },
    { href: personal.linkedin, label: 'LinkedIn', icon: <Linkedin className="w-4 h-4 sm:w-5 sm:h-5" /> },
    { href: personal.leetcode, label: 'LeetCode (550+ Solved)', icon: <LeetCodeIcon className="w-4 h-4 sm:w-5 sm:h-5" /> },
    { href: `mailto:${personal.email}`, label: personal.email, icon: <Mail className="w-4 h-4 sm:w-5 sm:h-5" />, external: false },
    { href: telHref, label: personal.phone, icon: <Phone className="w-4 h-4 sm:w-5 sm:h-5" />, external: false }
  ];

  return (
    <div className="hidden md:flex flex-col gap-3.5 absolute left-5 lg:left-7 top-1/2 -translate-y-1/2 z-40">
      {items.map((item) => (
        <a
          key={item.label}
          href={item.href}
          target={item.external === false ? undefined : '_blank'}
          rel={item.external === false ? undefined : 'noopener noreferrer'}
          title={item.label}
          aria-label={item.label}
          className="group relative w-9 h-9 rounded-lg bg-[#DDD6FE]/90 hover:bg-cyan-300 text-[#1E0B4A] flex items-center justify-center shadow-[0_0_12px_rgba(196,181,253,0.45)] hover:shadow-[0_0_16px_rgba(34,211,238,0.8)] transition-all hover:scale-110"
        >
          {item.icon}
          <span className="pointer-events-none absolute left-11 px-2.5 py-1 rounded-[2px] border border-cyan-300/60 bg-[#0B061B]/95 font-mono text-[11px] text-[#F5F3FF] whitespace-nowrap opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all shadow-[0_0_12px_rgba(34,211,238,0.25)]">
            {item.label}
          </span>
        </a>
      ))}
    </div>
  );
};

/**
 * Bottom corner hints: "PRESS ↵" (triggers toggle if provided) & "SCROLL ↕" (scrolls to next section).
 */
export const BottomHints = ({ onPressEnter, nextSectionId, enterActive = false }) => {
  const scrollToNext = () => {
    if (!nextSectionId) return;
    const el = document.getElementById(nextSectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {onPressEnter && (
        <button
          type="button"
          onClick={onPressEnter}
          className={`hidden sm:flex flex-col items-center gap-1 absolute bottom-5 left-5 lg:left-7 z-30 group focus:outline-none transition-transform ${
            enterActive ? 'scale-90' : 'hover:scale-105'
          }`}
          title="Press Enter to open / close details"
        >
          <span className="font-condensed font-bold text-sm tracking-widest text-[#E9D5FF] group-hover:text-cyan-300 transition-colors drop-shadow-[0_0_8px_rgba(196,181,253,0.7)]">
            PRESS
          </span>
          <div className="w-11 h-11 rounded-md border-2 border-[#E9D5FF] group-hover:border-cyan-300 bg-[#140A2E]/40 flex items-center justify-center text-[#E9D5FF] group-hover:text-cyan-300 shadow-[0_0_12px_rgba(167,139,250,0.4)] transition-colors">
            <CornerDownLeft className="w-5 h-5" />
          </div>
        </button>
      )}

      {nextSectionId && (
        <button
          type="button"
          onClick={scrollToNext}
          className="hidden sm:flex flex-col items-center gap-1 absolute bottom-5 right-5 lg:right-7 z-30 group focus:outline-none hover:scale-105 transition-transform"
          title={`Scroll to ${nextSectionId}`}
        >
          <span className="font-condensed font-bold text-sm tracking-widest text-[#E9D5FF] group-hover:text-cyan-300 transition-colors drop-shadow-[0_0_8px_rgba(196,181,253,0.7)]">
            SCROLL
          </span>
          <div className="w-9 h-12 rounded-full border-2 border-[#E9D5FF] group-hover:border-cyan-300 bg-[#140A2E]/40 flex items-center justify-center text-[#E9D5FF] group-hover:text-cyan-300 shadow-[0_0_12px_rgba(167,139,250,0.4)] transition-colors">
            <ArrowUpDown className="w-4 h-4 animate-bounce" />
          </div>
        </button>
      )}
    </>
  );
};
