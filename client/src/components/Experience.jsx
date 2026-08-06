import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { Briefcase, Trophy, Code2, GitCommit, Calendar } from 'lucide-react';

const Experience = () => {
  const { experience } = portfolioData;

  const typeIcons = {
    'Hackathon': <Trophy className="w-4 h-4 text-blue-400" />,
    'Activity': <Code2 className="w-4 h-4 text-blue-400" />,
    'Open Source': <GitCommit className="w-4 h-4 text-blue-400" />
  };

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-[#09090B] border-t border-[#2A3447]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#181C26] border border-blue-500/50 text-xs font-mono text-[#FDF0D5]">
            <Briefcase className="w-3.5 h-3.5 text-blue-400" />
            <span>PRACTICAL EXPERIENCES</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Experience & <span className="text-gradient-red">Hackathons</span>
          </h2>
          <p className="text-slate-400 max-w-2xl text-sm sm:text-base">
            Hands-on hackathon build sprints, competitive coding, and software engineering.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="max-w-4xl mx-auto relative pl-6 sm:pl-8 border-l border-[#2A3447] space-y-12">
          {experience.map((item, idx) => (
            <div key={idx} className="relative group">
              
              {/* Timeline Marker */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-[#09090B] border-2 border-blue-500 flex items-center justify-center shadow-lg shadow-blue-950/40 group-hover:scale-110 transition-transform">
                {typeIcons[item.type] || <Briefcase className="w-3.5 h-3.5 text-blue-400" />}
              </div>

              {/* Experience Card */}
              <div className="glass-panel p-6 rounded-3xl border border-[#2A3447] hover:border-blue-500/70 hover:shadow-xl hover:shadow-blue-950/40 transition-all space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                      {item.role}
                    </h3>
                    <p className="text-xs font-mono text-blue-400 font-semibold">
                      {item.organization}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#181C26] border border-blue-500/40 text-xs font-mono text-blue-300 flex items-center gap-1.5 font-semibold">
                      <Calendar className="w-3 h-3 text-blue-400" /> {item.period}
                    </span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  {item.description}
                </p>

                {/* Bullets */}
                <div className="space-y-2 pt-2">
                  {item.bullets.map((b, bIdx) => (
                    <div key={bIdx} className="flex items-start gap-2 text-xs text-slate-300">
                      <span className="text-blue-400 font-bold font-mono mt-0.5">•</span>
                      <span className="font-light">{b}</span>
                    </div>
                  ))}
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Experience;
