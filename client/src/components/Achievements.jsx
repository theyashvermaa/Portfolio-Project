import React from 'react';
import { Trophy, Award, Sparkles, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import LeetCodeIcon from './LeetCodeIcon';
import { ExperienceSpaceBg } from './space/SpaceBackgrounds';
import { FramedHeading, BottomHints } from './space/SpaceHUD';
import ScrollPopOut from './space/ScrollPopOut';

const Achievements = () => {
  const { achievements } = portfolioData;

  const icons = {
    'LeetCode': <LeetCodeIcon className="w-5 h-5 text-cyan-300" />,
    'LeetCode Contest': <LeetCodeIcon className="w-5 h-5 text-cyan-300" />,
    'Love Babbar': <Award className="w-5 h-5 text-cyan-300" />,
    'GUVI-HCL': <Sparkles className="w-5 h-5 text-cyan-300" />,
    'Hackathon Finalist': <Trophy className="w-5 h-5 text-cyan-300" />,
    'KCCITM Voyagers': <Sparkles className="w-5 h-5 text-cyan-300" />
  };

  return (
    <section
      id="achievements"
      data-space-section="achievements"
      className="relative min-h-screen w-full overflow-hidden flex flex-col justify-center py-24 sm:py-28"
    >
      <ExperienceSpaceBg />

      <div className="relative z-20 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <FramedHeading
          title="ACHIEVEMENTS"
          subtitle={
            <p className="neon-solid-text font-extrabold uppercase text-base sm:text-xl tracking-[0.08em]">
              COMPETITIVE CODING, CERTIFICATIONS & HACKATHONS
            </p>
          }
          compact
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {achievements.map((item, idx) => (
            <ScrollPopOut key={idx} delay={idx * 90} className="h-full">
              <div
                className="space-hud-panel h-full rounded-[2px] p-5 flex flex-col justify-between gap-4 hover:border-cyan-300 transition-all hover:-translate-y-1 group"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="w-10 h-10 rounded-[2px] border border-[#DDD6FE]/50 bg-[#1B0D44]/70 flex items-center justify-center shrink-0">
                      {icons[item.badge] || <Trophy className="w-5 h-5 text-cyan-300" />}
                    </div>
                    <span className="px-2 py-0.5 rounded-[2px] border border-[#DDD6FE]/40 bg-[#0B061B]/60 text-[10px] font-mono uppercase tracking-wider text-[#E9D5FF]">
                      {item.category}
                    </span>
                  </div>

                  <h3 className="font-condensed font-bold uppercase tracking-wide text-lg sm:text-xl text-white group-hover:text-cyan-200 transition-colors leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-[13px] text-[#EDE9FE]/90 leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#DDD6FE]/20 flex items-center justify-between text-[11px] font-mono">
                  {item.link ? (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-cyan-300 hover:text-white transition-colors font-semibold"
                    >
                      <span>Profile</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="text-[#DDD6FE]/60">{item.badge}</span>
                  )}
                  <span className="inline-flex items-center gap-1 text-[#DDD6FE]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-300" /> Verified
                  </span>
                </div>
              </div>
            </ScrollPopOut>
          ))}
        </div>
      </div>

      <BottomHints nextSectionId="contact" />
    </section>
  );
};

export default Achievements;
