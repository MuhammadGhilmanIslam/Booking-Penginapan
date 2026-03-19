"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { label: "All Hotels", href: "/properties" },
    { label: "Tentang Kami", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Hubungi Kami", href: "/contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#FAFAF8]/95 backdrop-blur-md shadow-[0_1px_0_0_rgba(180,165,145,0.2)]"
          : "bg-[#1C1C1A]/80 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="group flex items-center gap-2.5">
            <div className="relative flex items-center gap-2">
              <div className="w-8 h-8 flex items-center justify-center relative">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className={scrolled ? "text-[#B8975A]" : "text-white"}>
                  <path d="M12 2L4 12L12 22L20 12L12 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M12 6L8 12L12 18L16 12L12 6Z" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <span className={`font-['Cormorant_Garamond'] text-[24px] tracking-[0.15em] font-medium transition-colors duration-300 ${
                scrolled ? "text-[#1C1C1A]" : "text-white"
              }`}>
                ARAVELA
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`text-[11px] tracking-[0.22em] uppercase font-medium transition-colors duration-300 ${
                  scrolled
                    ? "text-[#7A7267] hover:text-[#1C1C1A]"
                    : "text-white/70 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/properties"
              className={`text-[10px] tracking-[0.22em] uppercase px-5 py-2.5 border font-medium transition-all duration-300 ${
                scrolled
                  ? "border-[#B8975A]/50 text-[#B8975A] hover:bg-[#B8975A] hover:text-white"
                  : "border-white/30 text-white hover:bg-white hover:text-[#1C1C1A]"
              }`}
            >
              Pesan Sekarang
            </Link>
          </nav>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
          >
            <span
              className={`block h-px w-6 transition-all duration-300 ${
                scrolled ? "bg-[#1C1C1A]" : "bg-white"
              } ${menuOpen ? "rotate-45 translate-y-[7px]" : ""}`}
            />
            <span
              className={`block h-px w-4 ml-auto transition-all duration-300 ${
                scrolled ? "bg-[#1C1C1A]" : "bg-white"
              } ${menuOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`block h-px w-6 transition-all duration-300 ${
                scrolled ? "bg-[#1C1C1A]" : "bg-white"
              } ${menuOpen ? "-rotate-45 -translate-y-[7px]" : ""}`}
            />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ${
          scrolled ? "bg-[#FAFAF8]" : "bg-[#1C1C1A]"
        } ${menuOpen ? "max-h-72 opacity-100" : "max-h-0 opacity-0"}`}
      >
        <nav className="flex flex-col px-6 py-6 gap-6 border-t border-[#E8E4DD]/20">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className={`text-[11px] tracking-[0.22em] uppercase font-medium transition-colors duration-300 ${
                scrolled
                  ? "text-[#7A7267] hover:text-[#1C1C1A]"
                  : "text-white/70 hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
