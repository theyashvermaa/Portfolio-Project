import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { Cpu, Server, Database, Sparkles, Terminal, Wrench, Layers, CheckCircle2, Star, Zap, Code2, Bot } from 'lucide-react';

const Skills = () => {
  const { skillsCategory } = portfolioData;
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', ...skillsCategory.map(c => c.category)];

  const categoryIcons = {
    'Frontend Engineering': <Layers className="w-4 h-4 text-blue-400" />,
    'Backend & API Engineering': <Server className="w-4 h-4 text-blue-400" />,
    'Databases & Storage': <Database className="w-4 h-4 text-blue-400" />,
    'AI & Integrations': <Sparkles className="w-4 h-4 text-blue-400" />,
    'Languages & Core CS': <Terminal className="w-4 h-4 text-blue-400" />,
    'Tools & DevOps': <Wrench className="w-4 h-4 text-blue-400" />,
    'AI Developer Tools': <Bot className="w-4 h-4 text-blue-400" />
  };

  const filteredCategories = activeCategory === 'All'
    ? skillsCategory
    : skillsCategory.filter(c => c.category === activeCategory);

  const coreStackHighlights = [
    { name: "React.js & Next.js", tag: "Frontend Frameworks", icon: <Layers className="w-5 h-5 text-blue-400" /> },
    { name: "Node.js & Express", tag: "Backend Engine", icon: <Server className="w-5 h-5 text-blue-400" /> },
    { name: "MongoDB & Mongoose", tag: "NoSQL Database", icon: <Database className="w-5 h-5 text-blue-400" /> },
    { name: "C++ (DSA 550+ Solved)", tag: "Algorithmic Mastery", icon: <Terminal className="w-5 h-5 text-blue-400" /> },
    { name: "OpenAI & Gemini AI", tag: "AI Integrations", icon: <Sparkles className="w-5 h-5 text-blue-400" /> },
    { name: "REST APIs & JWT", tag: "API & Security", icon: <Zap className="w-5 h-5 text-blue-400" /> }
  ];

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-[#09090B] border-t border-[#2A3447]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#181C26] border border-blue-500/50 text-xs font-mono text-[#FDF0D5]">
            <Cpu className="w-3.5 h-3.5 text-blue-400" />
            <span>TECHNICAL CAPABILITIES</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Skills & <span className="text-gradient-red">Tech Architecture</span>
          </h2>
          <p className="text-slate-400 max-w-2xl text-sm sm:text-base">
            Categorized technologies, backend REST APIs, databases, AI models, and computer science fundamentals.
          </p>
        </div>

        {/* Featured Core Stack Hero Card */}
        <div className="mb-14 glass-panel p-6 sm:p-8 rounded-3xl border border-[#2A3447] hover:border-blue-500/60 transition-all shadow-xl">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-[#2A3447]">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-[#181C26] border border-blue-500/50 text-blue-400">
                <Star className="w-6 h-6 fill-blue-500 text-blue-500" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Primary Software Stack</h3>
                <p className="text-xs font-mono text-blue-400 font-bold">Full-Stack Web Engineering & System Architecture</p>
              </div>
            </div>
            <span className="px-3.5 py-1.5 rounded-full bg-[#002366]/40 border border-blue-500 text-xs font-mono text-white font-bold shadow-md shadow-blue-950/40">
              MERN Stack Specialist
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-6">
            {coreStackHighlights.map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-[#09090B] border border-[#2A3447] hover:border-blue-500/60 transition-all flex items-center gap-3.5 group"
              >
                <div className="p-2.5 rounded-xl bg-[#181C26] border border-[#2A3447] group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <div>
                  <div className="text-xs font-mono text-blue-400 font-semibold">{item.tag}</div>
                  <div className="text-sm font-bold text-white group-hover:text-blue-300 transition-colors">{item.name}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all flex items-center gap-2 ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-[#002366] via-[#1D4ED8] to-[#002366] text-white shadow-lg shadow-blue-950/50'
                  : 'bg-[#181C26] text-slate-300 hover:text-blue-400 hover:bg-[#2A3447]/60 border border-[#2A3447] hover:border-blue-500/50'
              }`}
            >
              {categoryIcons[cat]}
              <span>{cat}</span>
            </button>
          ))}
        </div>

        {/* Categorized Equal-Height Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {filteredCategories.map((group, idx) => (
            <div
              key={idx}
              className="glass-panel p-6 rounded-3xl border border-[#2A3447] hover:border-blue-500/80 hover:shadow-xl hover:shadow-blue-950/40 transition-all flex flex-col justify-between h-full"
            >
              <div className="space-y-4">
                {/* Category Header */}
                <div className="flex items-center gap-3 pb-3 border-b border-[#2A3447]">
                  <div className="p-2.5 rounded-xl bg-[#181C26] border border-blue-500/40 text-blue-400">
                    {categoryIcons[group.category] || <Code2 className="w-5 h-5" />}
                  </div>
                  <h3 className="text-base font-bold text-white tracking-tight">
                    {group.category}
                  </h3>
                </div>

                {/* Uniform Skill Item Cards */}
                <div className="space-y-3 pt-1">
                  {group.skills.map((skill, sIdx) => (
                    <div
                      key={sIdx}
                      className="p-3.5 rounded-2xl bg-[#09090B] border border-[#2A3447] hover:border-blue-500/60 transition-all space-y-1 group"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                          <span className="text-xs font-bold text-white group-hover:text-blue-300 transition-colors">
                            {skill.name}
                          </span>
                        </div>
                        <span className="px-2 py-0.5 rounded-md bg-[#181C26] border border-blue-500/40 text-[10px] font-mono text-blue-300 font-semibold">
                          {skill.tag}
                        </span>
                      </div>
                      
                      {/* Skill Description */}
                      <p className="text-[11px] text-slate-400 font-light leading-relaxed pl-5">
                        {skill.desc}
                      </p>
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

export default Skills;
