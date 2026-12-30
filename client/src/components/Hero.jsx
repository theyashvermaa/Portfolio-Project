import React, { useState, useEffect } from 'react';
import { portfolioData } from '../data/portfolioData';
import { Github, Linkedin, Mail, Phone, ArrowRight, Download, Terminal, Sparkles, Code, Laptop } from 'lucide-react';
import developerVector from '../assets/developer_vector.png';
import tyvOuterCircle from '../assets/TYV_Outer_Circle.png';
import tyvInnerLetters from '../assets/TYV_Inner_Letters.png';
import LeetCodeIcon from './LeetCodeIcon';

const Hero = ({ onDownloadResume }) => {
  const { personal, stats } = portfolioData;
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [isCodePopped, setIsCodePopped] = useState(false);

  // Typewriter effect logic
  useEffect(() => {
    const targetRole = personal.rolesList[currentRoleIndex];
    const typingSpeed = isDeleting ? 40 : 80;
    const pauseTime = 2000;

    const timeout = setTimeout(() => {
      if (!isDeleting && displayedText === targetRole) {
        setTimeout(() => setIsDeleting(true), pauseTime);
      } else if (isDeleting && displayedText === '') {
        setIsDeleting(false);
        setCurrentRoleIndex((prev) => (prev + 1) % personal.rolesList.length);
      } else {
        setDisplayedText(
          targetRole.substring(0, displayedText.length + (isDeleting ? -1 : 1))
        );
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, currentRoleIndex, personal.rolesList]);

  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-44 md:pb-32 overflow-hidden bg-[#09090B]">
      {/* Background Animated Light Gold & Royal Blue Blobs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#FDF0D5]/10 rounded-full blur-[140px] pointer-events-none animate-blob-pulse" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-[#002366]/40 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-2/3 left-10 w-[450px] h-[450px] bg-[#E6D3A7]/10 rounded-full blur-[130px] pointer-events-none" />

      {/* Premium Rotating TYV Outer Circle Ring (⭕) Background & Separately Animated TYV Letters */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] sm:w-[750px] lg:w-[850px] h-[550px] sm:h-[750px] lg:h-[850px] pointer-events-none opacity-20 sm:opacity-25 z-0 flex items-center justify-center">
        {/* Ambient Royal Blue Aura Glow */}
        <div className="absolute inset-0 bg-[#002366]/30 rounded-full blur-[110px] animate-pulse" />
        
        {/* Rotating Outer Ornamental Circle Ring (⭕) */}
        <img 
          src={tyvOuterCircle} 
          alt="TYV Emblem Outer Ring" 
          className="w-full h-full object-contain animate-spin-slow filter drop-shadow-[0_0_45px_rgba(0,35,102,0.8)]"
        />

        {/* Separately Animated TYV Inner Letters */}
        <div className="absolute w-[50%] h-[50%] flex items-center justify-center animate-float">
          <img 
            src={tyvInnerLetters} 
            alt="TYV Animated Letters" 
            className="w-full h-full object-contain animate-pulse-glow filter drop-shadow-[0_0_30px_rgba(37,99,235,0.8)]"
          />
        </div>
      </div>

      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4A423D15_1px,transparent_1px),linear-gradient(to_bottom,#4A423D15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
            
            {/* Status Pill with Emerald Green Live Pulse */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#181C26] border border-emerald-500/60 text-xs font-mono text-emerald-400 font-semibold backdrop-blur-md shadow-md shadow-emerald-950/40">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Available for Software Engineering & Full-Stack Roles</span>
            </div>

            {/* Main Heading */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
                Hi, I'm <span className="text-gradient-red">{personal.name}</span>
              </h1>
              
              {/* Typewriter Role */}
              <div className="h-12 sm:h-14 flex items-center">
                <h2 className="text-xl sm:text-3xl font-bold font-mono text-slate-300 flex items-center">
                  <span className="text-blue-400 mr-2">&gt;</span>
                  <span className="text-blue-400 font-semibold">{displayedText}</span>
                  <span className="w-2.5 h-7 sm:h-8 bg-blue-500 ml-1 inline-block animate-pulse" />
                </h2>
              </div>
            </div>

            {/* Recruiter Focused Summary */}
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl font-light">
              Computer Science undergraduate who has <strong className="text-white font-semibold">Architected and Shipped Full-Stack Web Applications</strong> using the <span className="text-blue-400 font-semibold">MERN Stack</span> and <span className="text-blue-400 font-semibold">Next.js</span>. Backed by <strong className="text-white font-semibold">550+ LeetCode problems</strong>, two hackathon deployments, and strong REST API & AI integration skills.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#contact"
                className="group relative inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#002366] via-[#1D4ED8] to-[#002366] text-white font-extrabold text-sm shadow-xl shadow-blue-950/60 hover:shadow-blue-600/80 hover:scale-[1.02] transition-all"
              >
                <span>Get In Touch</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <button
                onClick={onDownloadResume}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#181C26] hover:bg-[#2A3447]/60 text-slate-200 hover:text-white border border-[#2A3447] hover:border-blue-500/60 font-bold text-sm transition-all shadow-md backdrop-blur-md"
              >
                <Download className="w-4 h-4 text-blue-400" />
                <span>Download Resume</span>
              </button>
            </div>

            {/* Quick Links */}
            <div className="flex items-center gap-5 pt-4 border-t border-[#2A3447]/60 w-full">
              <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">Connect:</span>
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-[#181C26] hover:bg-[#002366] text-slate-300 hover:text-white border border-[#2A3447] hover:border-blue-500/60 transition-colors"
                title="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-[#181C26] hover:bg-[#002366] text-slate-300 hover:text-white border border-[#2A3447] hover:border-blue-500/60 transition-colors"
                title="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={personal.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-[#181C26] hover:bg-[#002366] text-slate-300 hover:text-white border border-[#2A3447] hover:border-blue-500/60 transition-colors"
                title="LeetCode Profile (550+ Solved)"
              >
                <LeetCodeIcon className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${personal.email}`}
                className="p-2.5 rounded-xl bg-[#181C26] hover:bg-[#002366] text-slate-300 hover:text-white border border-[#2A3447] hover:border-blue-500/60 transition-colors"
                title="Send Email"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={`tel:${personal.phone}`}
                className="p-2.5 rounded-xl bg-[#181C26] hover:bg-[#002366] text-slate-300 hover:text-white border border-[#2A3447] hover:border-blue-500/60 transition-colors"
                title="Call Direct"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>

          </div>

          {/* Right Visual Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md">
              
              {/* Decorative Frame */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-[#002366] via-[#1D4ED8] to-[#002366] opacity-40 blur-xl animate-pulse" />

              <div className="relative rounded-2xl glass-panel p-6 border border-[#2A3447] hover:border-blue-500/60 shadow-2xl space-y-6 transition-colors">
                
                {/* Code Terminal Visual Header */}
                <div className="flex items-center justify-between border-b border-[#2A3447] pb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-blue-500" />
                    <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  </div>
                  <div className="text-xs font-mono text-blue-400 font-bold flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-blue-400" /> theyashvermaa.js
                  </div>
                </div>

                {/* Developer Vector Illustration with Interactive Laptop Screen */}
                <div 
                  onClick={() => setIsCodePopped((prev) => !prev)}
                  className="relative rounded-2xl overflow-hidden border border-[#2A3447] hover:border-blue-500/80 shadow-2xl group bg-[#09090B] cursor-pointer transition-all duration-300 select-none"
                  title="Click laptop screen to pop out code snippet"
                >
                  <img
                    src={developerVector}
                    alt="Software Developer Working on Laptop"
                    className="w-full h-[210px] sm:h-[240px] object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  <div className="absolute bottom-2 left-2 right-2 px-3 py-1.5 rounded-xl bg-[#09090B]/90 backdrop-blur-md border border-blue-500/40 flex items-center justify-between">
                    <span className="text-[11px] font-mono font-bold text-white flex items-center gap-1">
                      <Laptop className="w-3.5 h-3.5 text-blue-400" /> YASH VERMA
                    </span>
                    <span className="text-[10px] font-mono text-blue-400 font-extrabold tracking-tight">
                      {isCodePopped ? 'Quick JSON' : 'Click on laptop screen'}
                    </span>
                  </div>
                </div>

                {/* Laptop Code Pop-up Output Card */}
                <div className={`transition-all duration-500 transform origin-top ${
                  isCodePopped 
                    ? 'opacity-100 scale-100 max-h-[350px] translate-y-0 shadow-2xl shadow-blue-950/60' 
                    : 'opacity-0 scale-95 max-h-0 -translate-y-4 overflow-hidden pointer-events-none'
                }`}>
                  <div className="bg-[#09090B] rounded-xl p-4 border border-blue-500/60 font-mono text-xs text-slate-300 space-y-1.5 relative overflow-hidden group shadow-xl">
                    {/* Pop-up Origin Arrow Indicator */}
                    <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#2A3447]/80 text-[10px]">
                      <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                        </span>
                        EMITTED FROM LAPTOP SCREEN
                      </span>
                      <span className="text-blue-400 font-bold flex items-center gap-1">
                        <Code className="w-3 h-3 text-blue-400" /> theyashvermaa.js
                      </span>
                    </div>

                    {/* Code Snippet Lines */}
                    <div><span className="text-blue-400 font-semibold">const</span> <span className="text-white font-bold">engineer</span> = &#123;</div>
                    <div className="pl-4"><span className="text-slate-400">name:</span> <span className="text-[#FDF0D5]">"Yash Verma"</span>,</div>
                    <div className="pl-4"><span className="text-slate-400">stack:</span> [<span className="text-[#FDF0D5]">"MongoDB"</span>, <span className="text-[#FDF0D5]">"Express"</span>, <span className="text-[#FDF0D5]">"React"</span>, <span className="text-[#FDF0D5]">"Node"</span>],</div>
                    <div className="pl-4"><span className="text-slate-400">leetcode:</span> <span className="text-blue-400 font-bold">"550+"</span>,</div>
                    <div className="pl-4"><span className="text-slate-400">status:</span> <span className="text-emerald-400 font-bold">"Ready for Hire"</span></div>
                    <div>&#125;;</div>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>

        {/* Stats Row */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="glass-panel p-5 rounded-2xl border border-[#2A3447] hover:border-blue-500/60 transition-all flex flex-col items-start justify-center group"
            >
              <div className="text-3xl sm:text-4xl font-extrabold text-white group-hover:text-blue-400 transition-all">
                {stat.value}
              </div>
              <div className="text-sm font-semibold text-slate-200 mt-1">
                {stat.label}
              </div>
              <div className="text-xs text-blue-400 font-mono mt-0.5 font-semibold">
                {stat.subtext}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Hero;
