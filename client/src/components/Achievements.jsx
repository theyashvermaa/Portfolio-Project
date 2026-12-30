import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { Trophy, Award, Sparkles, CheckCircle2, ArrowUpRight } from 'lucide-react';
import LeetCodeIcon from './LeetCodeIcon';

const Achievements = () => {
  const { achievements } = portfolioData;

  const icons = {
    'LeetCode': <LeetCodeIcon className="w-5 h-5 text-blue-400" />,
    'LeetCode Contest': <LeetCodeIcon className="w-5 h-5 text-blue-400" />,
    'Love Babbar': <Award className="w-5 h-5 text-blue-400" />,
    'GUVI-HCL': <Sparkles className="w-5 h-5 text-blue-400" />,
    'Hackathon Finalist': <Trophy className="w-5 h-5 text-blue-400" />,
    'KCCITM Voyagers': <Sparkles className="w-5 h-5 text-blue-400" />
  };

  return (
    <section id="achievements" className="py-24 relative overflow-hidden bg-[#09090B] border-t border-[#2A3447]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#181C26] border border-blue-500/50 text-xs font-mono text-[#FDF0D5]">
            <Trophy className="w-3.5 h-3.5 text-blue-400" />
            <span>HONORS & CERTIFICATIONS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Achievements & <span className="text-gradient-red">Certifications</span>
          </h2>
          <p className="text-slate-400 max-w-2xl text-sm sm:text-base">
            Verified algorithmic milestones, hackathon awards, and industry coursework completion.
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievements.map((item, idx) => (
            <div
              key={idx}
              className="glass-panel p-6 sm:p-8 rounded-3xl border border-[#2A3447] hover:border-blue-500/70 hover:shadow-xl hover:shadow-blue-950/40 transition-all flex flex-col justify-between group space-y-4 shadow-lg"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-[#181C26] border border-blue-500/40 shrink-0 group-hover:scale-110 transition-transform text-blue-400">
                  {icons[item.badge] || <Trophy className="w-5 h-5 text-blue-400" />}
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#09090B] border border-blue-500/40 text-[10px] font-mono text-blue-300 font-semibold">
                      {item.category}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                    {item.title}
                  </h3>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                {item.description}
              </p>

              <div className="pt-3 border-t border-[#2A3447] flex items-center justify-between text-xs font-mono">
                {item.link ? (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#002366]/40 hover:bg-[#002366] text-white font-bold border border-blue-500/50 transition-all text-[11px] shadow-sm group/link"
                  >
                    <span>View LeetCode Profile</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-blue-400 group-hover/link:text-white group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                  </a>
                ) : (
                  <span className="text-slate-400">Status</span>
                )}

                <span className="text-blue-300 font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" /> Verified Milestone
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Achievements;
