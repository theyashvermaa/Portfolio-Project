import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { Github, Linkedin, Mail, Phone, ArrowUp, Heart } from 'lucide-react';
import tyvOuterCircle from '../assets/TYV_Outer_Circle.png';
import tyvInnerLetters from '../assets/TYV_Inner_Letters.png';
import LeetCodeIcon from './LeetCodeIcon';

const Footer = () => {
  const { personal } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#09090B] border-t border-[#2A3447] py-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-[#2A3447]">
          
          {/* Logo & Tagline */}
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-xl bg-[#09090B] border border-blue-500/50 p-1 shadow-lg shadow-blue-950/40 group-hover:shadow-blue-600/60 transition-all overflow-hidden flex items-center justify-center">
              <img
                src={tyvOuterCircle}
                alt="TYV Outer Ring"
                className="w-full h-full object-contain animate-spin-slow"
              />
              <img
                src={tyvInnerLetters}
                alt="TYV Inner Letters"
                className="absolute inset-0 m-auto w-6 h-6 object-contain filter drop-shadow-[0_0_8px_rgba(37,99,235,0.8)] animate-pulse"
              />
            </div>
            <div>
              <span className="font-bold text-lg text-white tracking-tight">Yash Verma</span>
              <p className="text-xs text-blue-400 font-mono font-bold">Full Stack Engineer</p>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-[#181C26] hover:bg-[#002366] text-slate-300 hover:text-white border border-[#2A3447] hover:border-blue-500/60 transition-colors"
              title="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-[#181C26] hover:bg-[#002366] text-slate-300 hover:text-white border border-[#2A3447] hover:border-blue-500/60 transition-colors"
              title="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={personal.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-[#181C26] hover:bg-[#002366] text-slate-300 hover:text-white border border-[#2A3447] hover:border-blue-500/60 transition-colors"
              title="LeetCode (550+ Solved)"
            >
              <LeetCodeIcon className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${personal.email}`}
              className="p-2.5 rounded-xl bg-[#181C26] hover:bg-[#002366] text-slate-300 hover:text-white border border-[#2A3447] hover:border-blue-500/60 transition-colors"
              title="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href={`tel:${personal.phone}`}
              className="p-2.5 rounded-xl bg-[#181C26] hover:bg-[#002366] text-slate-300 hover:text-white border border-[#2A3447] hover:border-blue-500/60 transition-colors"
              title="Call"
            >
              <Phone className="w-4 h-4" />
            </a>
          </div>

          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#181C26] hover:bg-[#002366] text-slate-200 hover:text-white text-xs font-mono border border-[#2A3447] hover:border-blue-500/60 transition-all shadow-md"
          >
            <span>Back to top</span>
            <ArrowUp className="w-4 h-4 text-blue-400 group-hover:text-white" />
          </button>
        </div>

        {/* Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 font-mono gap-2">
          <div>
            © {new Date().getFullYear()} Yash Verma. All rights reserved.
          </div>
          <div className="flex items-center gap-1">
            Built with <Heart className="w-3.5 h-3.5 text-blue-500 fill-blue-500 mx-0.5 animate-pulse" /> using MERN Stack & Tailwind CSS
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
