import React, { useState, useEffect } from 'react';
import { Download } from 'lucide-react';
import { asset } from '../lib/asset';
import { SITE } from '../data/portfolioData';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-3 md:px-6 pt-3">
      <div
        className={`glass max-w-7xl mx-auto rounded-2xl px-5 md:px-8 flex items-center justify-between transition-all duration-300 ${
          scrolled ? 'py-2.5 !bg-[#111113]/80' : 'py-3.5'
        }`}
      >
        <a
          href="/"
          className="text-white text-2xl font-black tracking-tight uppercase group flex items-center"
        >
          <span className="text-red-600 drop-shadow-[0_0_10px_rgba(220,38,38,0.8)]">
            {SITE.name.charAt(0)}
          </span>
          <span className="group-hover:text-red-500 transition-colors duration-300">
            {SITE.name.slice(1)}.
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-6 xl:gap-8">
          {['Projects', 'About', 'Services', 'Skills', 'Contact'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="relative text-xs md:text-sm font-bold text-gray-400 uppercase tracking-[0.15em] transition-colors duration-300 hover:text-white group"
            >
              {item}
              <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-red-600 transition-all duration-300 ease-out group-hover:w-full shadow-[0_0_8px_rgba(220,38,38,0.8)]" />
            </a>
          ))}
        </div>

        {/* Actions: resume (all screens) + Let's Talk */}
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={asset(SITE.resume)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Download resume (PDF)"
            className="inline-flex items-center gap-1.5 whitespace-nowrap px-4 sm:px-5 py-2 rounded-full text-white text-xs font-bold uppercase tracking-wider bg-[#ff2a3b]/20 border-[1.5px] border-[#ff4d5e] shadow-[0_0_14px_rgba(255,42,59,0.55)] hover:bg-[#ff2a3b]/35 hover:shadow-[0_0_20px_rgba(255,42,59,0.8)] transition-all"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Resume</span>
          </a>
          <a
            href="#contact"
            className="glass-red hidden sm:inline-block whitespace-nowrap px-5 py-2 rounded-full text-white text-xs font-bold uppercase tracking-wider"
          >
            Let's Talk
          </a>
        </div>
      </div>
    </nav>
  );
};