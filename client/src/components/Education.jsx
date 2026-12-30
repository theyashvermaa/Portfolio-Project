import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { GraduationCap, MapPin, Calendar } from 'lucide-react';

const Education = () => {
  const { education } = portfolioData;

  return (
    <section id="education" className="py-24 relative overflow-hidden bg-[#09090B] border-t border-[#4A423D]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#181C26] border border-blue-500/50 text-xs font-mono text-[#FDF0D5]">
            <GraduationCap className="w-3.5 h-3.5 text-blue-400" />
            <span>ACADEMIC BACKGROUND</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Academic <span className="text-gradient-red">Education</span>
          </h2>
          <p className="text-slate-400 max-w-2xl text-sm sm:text-base">
            Formal Computer Science engineering degree and academic achievements.
          </p>
        </div>

        {/* Main Education Card */}
        <div className="max-w-4xl mx-auto">
          <div className="glass-panel p-8 rounded-3xl border border-[#2A3447] hover:border-blue-500/70 hover:shadow-xl hover:shadow-blue-950/40 transition-all space-y-6 relative overflow-hidden">
            
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-1">
                <span className="text-xs font-mono text-blue-400 font-bold tracking-wider">UNDERGRADUATE DEGREE</span>
                <h3 className="text-xl sm:text-3xl font-extrabold text-white">
                  {education.degree}
                </h3>
                <p className="text-sm font-semibold text-slate-200 flex items-center gap-2 pt-1">
                  <MapPin className="w-4 h-4 text-blue-400" /> {education.institution}, {education.location}
                </p>
              </div>

              <div className="flex flex-col items-end gap-2">
                <span className="px-3.5 py-1 rounded-full bg-[#181C26] border border-blue-500/40 text-xs font-mono text-blue-300 flex items-center gap-1.5 font-semibold">
                  <Calendar className="w-3.5 h-3.5 text-blue-400" /> {education.period}
                </span>
                <span className="px-4 py-1.5 rounded-xl bg-[#181C26] border border-blue-500/60 text-blue-300 font-mono font-bold text-sm shadow-md">
                  CGPA: {education.cgpa}
                </span>
              </div>
            </div>

            {education.coursework?.length > 0 && (
              <div className="pt-5 border-t border-[#2A3447] space-y-3">
                <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                  Relevant Coursework
                </span>
                <div className="flex flex-wrap gap-2">
                  {education.coursework.map((course) => (
                    <span
                      key={course}
                      className="px-3 py-1 rounded-full bg-[#09090B] border border-[#2A3447] text-xs font-mono text-slate-200"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            )}

          </div>
        </div>

      </div>
    </section>
  );
};

export default Education;
