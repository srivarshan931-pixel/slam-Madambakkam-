"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const aboutElement = document.getElementById("about");
      if (aboutElement) {
        const rect = aboutElement.getBoundingClientRect();
        // Fade out when the top of the About section is at or above the navbar height
        if (rect.top <= 96) {
          setIsVisible(false);
        } else {
          setIsVisible(true);
        }
      } else {
        if (window.scrollY > 500) {
          setIsVisible(false);
        } else {
          setIsVisible(true);
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-900/50 transition-all duration-500 ${
      isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          {/* Logo with custom SLAM typography */}
          <div className="flex-shrink-0 py-2">
            <Link href="/" className="flex flex-col items-start leading-none group">
              <span className="text-3xl font-black tracking-tight text-zinc-100 font-heading leading-none">
                S<span className="text-brand-red transition-colors duration-300 group-hover:text-brand-lightRed">L</span>AM
              </span>
              <span className="text-[7px] tracking-[0.19em] font-semibold text-zinc-400 uppercase mt-1 leading-none font-sans">
                LIFESTYLE AND FITNESS STUDIO
              </span>
              <span className="text-[9px] tracking-[0.38em] font-bold text-zinc-300 uppercase mt-1 leading-none font-sans">
                MADAMBAKKAM
              </span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="#hero" className="text-xs font-semibold uppercase tracking-wider text-zinc-400 hover:text-brand-platinum transition-colors duration-200">
              Home
            </Link>
            <Link href="#about" className="text-xs font-semibold uppercase tracking-wider text-zinc-400 hover:text-brand-platinum transition-colors duration-200">
              About
            </Link>
            <Link href="#programs" className="text-xs font-semibold uppercase tracking-wider text-zinc-400 hover:text-brand-platinum transition-colors duration-200">
              Programs
            </Link>
            <Link href="#gallery" className="text-xs font-semibold uppercase tracking-wider text-zinc-400 hover:text-brand-platinum transition-colors duration-200">
              Gallery
            </Link>
            <Link href="#testimonials" className="text-xs font-semibold uppercase tracking-wider text-zinc-400 hover:text-brand-platinum transition-colors duration-200">
              Reviews
            </Link>
            <Link href="#contact" className="text-xs font-semibold uppercase tracking-wider text-zinc-400 hover:text-brand-platinum transition-colors duration-200">
              Contact
            </Link>
            <Link
              href="#contact"
              className="inline-flex items-center justify-center px-6 py-3 border border-zinc-700 text-xs font-bold uppercase tracking-widest rounded-none text-zinc-100 bg-zinc-900 hover:bg-brand-red hover:border-brand-red hover:text-white transition-all duration-300 font-heading"
            >
              Get Free Trial
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 focus:outline-none"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {!isOpen ? (
                <svg className="block h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-zinc-950 border-b border-zinc-900">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link
              href="#hero"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 rounded-md text-sm font-medium text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900"
            >
              Home
            </Link>
            <Link
              href="#about"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 rounded-md text-sm font-medium text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900"
            >
              About
            </Link>
            <Link
              href="#programs"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 rounded-md text-sm font-medium text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900"
            >
              Programs
            </Link>
            <Link
              href="#gallery"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 rounded-md text-sm font-medium text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900"
            >
              Gallery
            </Link>
            <Link
              href="#testimonials"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 rounded-md text-sm font-medium text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900"
            >
              Reviews
            </Link>
            <Link
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 rounded-md text-sm font-medium text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900"
            >
              Contact
            </Link>
            <Link
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center px-4 py-3 border border-zinc-800 text-xs font-bold uppercase tracking-wider rounded-none text-zinc-100 bg-zinc-900 font-heading"
            >
              Get Free Trial
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
