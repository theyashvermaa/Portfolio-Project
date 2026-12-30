import React from 'react';
import { Github, Linkedin, Mail, Phone, ArrowUp } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import LeetCodeIcon from './LeetCodeIcon';

const Footer = () => {
  const { personal } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#070515] border-t border-[#C4B5FD]/25 py-10 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <img
              src="/favicon.png"
              alt="TYV"
              className="h-14 w-14 object-contain drop-shadow-[0_0_12px_rgba(167,139,250,0.55)]"
            />
            <div>
              <div className="font-condensed font-bold uppercase tracking-[0.14em] text-lg text-white">
                {personal.name}
              </div>
              <div className="text-[11px] font-mono text-[#DDD6FE]/70">
                {personal.role} • Built with React, Vite & Tailwind CSS
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-2.5">
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg bg-[#DDD6FE]/90 hover:bg-cyan-300 text-[#12082E] flex items-center justify-center transition-colors"
              title="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg bg-[#DDD6FE]/90 hover:bg-cyan-300 text-[#12082E] flex items-center justify-center transition-colors"
              title="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={personal.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg bg-[#DDD6FE]/90 hover:bg-cyan-300 text-[#12082E] flex items-center justify-center transition-colors"
              title="LeetCode (550+ Solved)"
            >
              <LeetCodeIcon className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${personal.email}`}
              className="w-9 h-9 rounded-lg bg-[#DDD6FE]/90 hover:bg-cyan-300 text-[#12082E] flex items-center justify-center transition-colors"
              title={`Email: ${personal.email}`}
              aria-label={`Email ${personal.email}`}
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href={`tel:${personal.phone.replace(/\s+/g, '')}`}
              className="w-9 h-9 rounded-lg bg-[#DDD6FE]/90 hover:bg-cyan-300 text-[#12082E] flex items-center justify-center transition-colors"
              title={`Phone: ${personal.phone}`}
              aria-label={`Call ${personal.phone}`}
            >
              <Phone className="w-4 h-4" />
            </a>
          </div>

          {/* Back to Top */}
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-[2px] border border-[#DDD6FE]/50 bg-[#1B0D44]/60 hover:border-cyan-300 hover:bg-[#2E1065]/90 text-xs font-mono uppercase tracking-wider text-white transition-all"
          >
            <ArrowUp className="w-3.5 h-3.5 text-cyan-300" />
            <span>Top</span>
          </button>
        </div>

        <div className="mt-6 pt-5 border-t border-[#C4B5FD]/15 text-center text-[11px] font-mono text-[#DDD6FE]/60">
          © {new Date().getFullYear()} {personal.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
