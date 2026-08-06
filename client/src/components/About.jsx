import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { User, Target, GraduationCap, Code, Sparkles, MapPin, Mail, Phone } from 'lucide-react';

const About = () => {
  const { personal, education } = portfolioData;

  const quickFacts = [
    { title: "Degree", value: "B.Tech CSE (IoT Specialization)" },
    { title: "Institution", value: "KCCITM, Greater Noida" },
    { title: "CGPA", value: "7.9 / 10" },
    { title: "LeetCode", value: "500+ Solved (80%+ Acceptance)" },
    { title: "Primary Stack", value: "MERN Stack (MongoDB, Express, React, Node)" },
    { title: "AI Integrations", value: "OpenAI GPT-4 & Google Gemini AI" }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-[#09090B] border-t border-[#4A423D]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#181C26] border border-blue-500/60 text-xs font-mono text-[#FDF0D5]">
            <User className="w-3.5 h-3.5 text-blue-400" />
            <span>GET TO KNOW ME</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            About <span className="text-gradient-red">Yash Verma</span>
          </h2>
          <p className="text-slate-400 max-w-2xl text-sm sm:text-base">
            Architecting full-stack web applications, engineering robust REST APIs, and solving complex algorithmic challenges.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Summary & Career Objective Card */}
          <div className="lg:col-span-7 space-y-6">
            <div className="glass-panel p-8 rounded-3xl border border-[#2A3447] hover:border-blue-500/70 hover:shadow-xl hover:shadow-blue-950/40 transition-all space-y-6 relative overflow-hidden">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-[#181C26] border border-blue-500/40 text-blue-400">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Professional Summary</h3>
                  <p className="text-xs font-mono text-blue-400 font-bold">Engineering Excellence & Code Quality</p>
                </div>
              </div>

              <p className="text-slate-300 leading-relaxed text-sm sm:text-base font-light">
                {personal.summary}
              </p>

              <div className="pt-4 border-t border-[#2A3447] space-y-3">
                <h4 className="text-sm font-semibold text-white flex items-center gap-2">
                  <Target className="w-4 h-4 text-blue-400" /> Career Objective
                </h4>
                <p className="text-slate-300 text-sm leading-relaxed font-light">
                  Seeking a challenging Full-Stack Software Engineer role to leverage expertise in MERN stack development, REST API engineering, and AI integrations. Committed to writing maintainable, clean code and delivering scalable digital products.
                </p>
              </div>
            </div>

            {/* Quick Contact & Details Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="glass-panel p-4 rounded-2xl border border-[#2A3447] hover:border-blue-500/60 transition-all flex items-center gap-3">
                <MapPin className="w-5 h-5 text-blue-400 shrink-0" />
                <div>
                  <div className="text-[11px] text-slate-400 font-mono">Location</div>
                  <div className="text-xs font-semibold text-white">{personal.location}</div>
                </div>
              </div>

              <div className="glass-panel p-4 rounded-2xl border border-[#2A3447] hover:border-blue-500/60 transition-all flex items-center gap-3">
                <Mail className="w-5 h-5 text-blue-400 shrink-0" />
                <div>
                  <div className="text-[11px] text-slate-400 font-mono">Email</div>
                  <div className="text-xs font-semibold text-white truncate max-w-[120px]" title={personal.email}>{personal.email}</div>
                </div>
              </div>

              <div className="glass-panel p-4 rounded-2xl border border-[#2A3447] hover:border-blue-500/60 transition-all flex items-center gap-3">
                <Phone className="w-5 h-5 text-blue-400 shrink-0" />
                <div>
                  <div className="text-[11px] text-slate-400 font-mono">Phone</div>
                  <div className="text-xs font-semibold text-white">{personal.phone}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Quick Facts & Education */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Facts Card */}
            <div className="glass-panel p-6 rounded-3xl border border-[#2A3447] hover:border-blue-500/70 hover:shadow-xl hover:shadow-blue-950/40 transition-all space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Code className="w-5 h-5 text-blue-400" /> Quick Facts
              </h3>

              <div className="grid grid-cols-1 gap-3">
                {quickFacts.map((fact, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-[#09090B] border border-[#2A3447] hover:border-blue-500/50 transition-colors flex justify-between items-center"
                  >
                    <span className="text-xs font-medium text-slate-300">{fact.title}</span>
                    <span className="text-xs font-bold text-blue-300 font-mono">{fact.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Education Highlight Card */}
            <div className="glass-panel p-6 rounded-3xl border border-[#2A3447] hover:border-blue-500/70 hover:shadow-xl hover:shadow-blue-950/40 transition-all space-y-3 relative">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-[#181C26] border border-blue-500/40 text-blue-400">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-white">{education.degree}</h4>
                  <p className="text-xs text-slate-400">{education.institution}</p>
                </div>
              </div>

              <div className="flex justify-between items-center pt-2 text-xs font-mono">
                <span className="text-slate-400">{education.period}</span>
                <span className="text-blue-300 font-bold px-3 py-1 rounded-full bg-[#181C26] border border-blue-500/50">
                  CGPA: {education.cgpa}
                </span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default About;
