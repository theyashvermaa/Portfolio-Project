import React, { useState, useEffect } from 'react';
import { Menu, X, Download } from 'lucide-react';
import tyvOuterCircle from '../assets/TYV_Outer_Circle.png';
import tyvInnerLetters from '../assets/TYV_Inner_Letters.png';

const Navbar = ({ onDownloadResume }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Education', href: '#education' },
    { name: 'Achievements', href: '#achievements' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = navLinks.map(link => link.href.substring(1));
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
          ? 'bg-[#09090B]/90 backdrop-blur-md border-b border-[#4A423D]/60 py-3 shadow-lg shadow-black/60'
          : 'bg-transparent py-5'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#hero"
            className="flex items-center gap-2.5 group cursor-pointer focus:outline-none"
          >
            <div className="relative w-10 h-10 rounded-xl bg-[#09090B] border border-blue-500/50 p-1 shadow-lg shadow-blue-950/40 group-hover:shadow-blue-600/60 transition-all overflow-hidden flex items-center justify-center">
              {/* Outer Ring rotating on hover */}
              <img
                src={tyvOuterCircle}
                alt="TYV Outer Ring"
                className="w-full h-full object-contain group-hover:animate-spin-slow transition-transform"
              />
              {/* Inner Letters pulsing */}
              <img
                src={tyvInnerLetters}
                alt="TYV Inner Letters"
                className="absolute inset-0 m-auto w-6 h-6 object-contain filter drop-shadow-[0_0_8px_rgba(37,99,235,0.8)] group-hover:scale-110 transition-transform"
              />
            </div>
            <div className="flex items-center gap-2.5">
              <div className="flex flex-col">
                <span className="font-bold text-lg text-white tracking-tight leading-none group-hover:text-blue-400 transition-colors">
                  Yash Verma
                </span>
                <span className="text-[10px] text-blue-400 font-mono tracking-wider font-semibold">
                  FULL STACK ENGINEER
                </span>
              </div>

              {/* Dynamic Emerald Green 'Open To Work' Badge when scrolled past Hero status */}
              {scrolled && (
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 sm:py-1 rounded-full bg-[#181C26]/90 border border-emerald-500/70 text-[9px] sm:text-[10px] font-mono text-emerald-400 font-bold backdrop-blur-md shadow-md shadow-emerald-950/50 animate-fade-in whitespace-nowrap">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  <span>Open To Work</span>
                </div>
              )}
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 bg-[#181C26]/80 p-1.5 rounded-full border border-[#2A3447]/80 backdrop-blur-md">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${isActive
                      ? 'bg-gradient-to-r from-[#002366] via-[#1D4ED8] to-[#002366] text-white shadow-md shadow-blue-950/50'
                      : 'text-slate-300 hover:text-blue-400 hover:bg-[#2A3447]/40'
                    }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={onDownloadResume}
              className="flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-xl bg-[#181C26] hover:bg-[#002366] text-slate-200 hover:text-white border border-[#2A3447] hover:border-blue-500/60 transition-all shadow-sm"
              title="Download Yash Verma's Resume"
            >
              <Download className="w-3.5 h-3.5 text-blue-400 group-hover:text-white" />
              Resume
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-[#181C26] border border-[#2A3447] text-slate-300 hover:text-blue-400 focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#09090B]/95 border-b border-[#2A3447] backdrop-blur-xl px-4 pt-3 pb-6 animate-fade-in">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:text-blue-400 hover:bg-[#181C26] transition-colors"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-2 border-t border-[#2A3447] flex items-center gap-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onDownloadResume();
                }}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r from-[#002366] via-[#1D4ED8] to-[#002366] text-white font-extrabold text-xs shadow-lg shadow-blue-950/50"
              >
                <Download className="w-4 h-4" /> Download Resume
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
