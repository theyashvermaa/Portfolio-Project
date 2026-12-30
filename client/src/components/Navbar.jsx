import React, { useState, useEffect } from 'react';
import { Menu, X, Download } from 'lucide-react';

const Navbar = ({ onDownloadResume }) => {
  const [scrolled, setScrolled] = useState(false);
  const [pastHome, setPastHome] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Show "Open to Work" in navbar only after scrolling past the Hero (#home) section
  useEffect(() => {
    const homeEl = document.getElementById('home');
    if (!homeEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setPastHome(!entry.isIntersecting);
      },
      { threshold: 0.35 }
    );

    observer.observe(homeEl);
    return () => observer.disconnect();
  }, []);

  const navLinks = [
    { name: 'SKILLS', href: '#skills' },
    { name: 'PROJECTS', href: '#projects' },
    { name: 'EDUCATION', href: '#education' },
    { name: 'ACHIEVEMENTS', href: '#achievements' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0B061B]/80 backdrop-blur-md border-b border-[#C4B5FD]/25 py-1.5 shadow-[0_8px_32px_rgba(11,6,27,0.65)]'
          : 'bg-transparent py-2 sm:py-2.5'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-7 flex items-center justify-between">
        {/* Left Group: Brand Emblem + Scroll-Revealed Status Beacon (on right of logo) */}
        <div className="flex items-center gap-2.5 sm:gap-3.5">
          <a href="#home" className="flex items-center group shrink-0" aria-label="Home">
            <img
              src="/favicon.png"
              alt="TYV"
              className="h-14 w-14 sm:h-16 sm:w-16 object-contain drop-shadow-[0_0_12px_rgba(167,139,250,0.55)] transition-transform duration-200 group-hover:scale-105"
            />
          </a>

          <a
            href="#contact"
            className={`group relative inline-flex items-center gap-1.5 sm:gap-2 px-2 sm:px-2.5 py-1 rounded-[2px] border border-emerald-400/75 bg-[#06241B]/80 hover:bg-[#0B3B2B]/90 backdrop-blur-sm shadow-[0_0_12px_rgba(52,211,153,0.3)] hover:shadow-[0_0_18px_rgba(52,211,153,0.55)] transition-all duration-300 ${
              pastHome
                ? 'opacity-100 translate-x-0 scale-100'
                : 'opacity-0 -translate-x-3 scale-95 pointer-events-none'
            }`}
            tabIndex={pastHome ? 0 : -1}
            aria-hidden={!pastHome}
            title="Available for opportunities — Contact me"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400 shadow-[0_0_6px_#34D399]" />
            </span>
            <span className="font-mono font-semibold uppercase tracking-[0.12em] text-[9px] sm:text-[10px] text-emerald-300 group-hover:text-emerald-200 whitespace-nowrap">
              Open to Work
            </span>
          </a>
        </div>

        {/* Minimal Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="font-condensed font-bold uppercase tracking-[0.12em] text-sm text-[#E9D5FF]/85 hover:text-cyan-300 transition-colors"
            >
              {link.name}
            </a>
          ))}

          <button
            type="button"
            onClick={onDownloadResume}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[2px] border border-[#C4B5FD]/60 bg-[#1B0D44]/40 hover:bg-[#2E1065]/80 hover:border-cyan-300 font-condensed font-bold uppercase tracking-[0.12em] text-xs text-[#F5F3FF] transition-all"
          >
            <Download className="w-3.5 h-3.5 text-cyan-300" />
            <span>Resume</span>
          </button>

          <a
            href="#contact"
            className="font-condensed font-extrabold uppercase tracking-[0.1em] text-lg text-white hover:text-cyan-300 transition-colors drop-shadow-[0_0_12px_rgba(196,181,253,0.6)]"
          >
            CONTACT ME
          </a>
        </div>

        {/* Mobile Quick Action */}
        <div className="md:hidden flex items-center gap-3">
          <a
            href="#contact"
            className="font-condensed font-extrabold uppercase tracking-[0.1em] text-base text-white"
          >
            CONTACT ME
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-sm border border-[#C4B5FD]/50 bg-[#140A2E]/70 text-[#E9D5FF]"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0E0726]/95 backdrop-blur-lg border-b border-[#C4B5FD]/30 px-6 py-4 space-y-2.5 hud-open">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 font-condensed font-bold uppercase tracking-[0.14em] text-base text-[#E9D5FF] hover:text-cyan-300 border-b border-[#C4B5FD]/15"
            >
              {link.name}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              onDownloadResume();
              setMobileMenuOpen(false);
            }}
            className="w-full mt-2 inline-flex items-center justify-center gap-2 py-2.5 border border-[#C4B5FD]/70 bg-[#2E1065]/60 font-condensed font-bold uppercase tracking-[0.14em] text-sm text-white"
          >
            <Download className="w-4 h-4 text-cyan-300" />
            Download Resume
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
