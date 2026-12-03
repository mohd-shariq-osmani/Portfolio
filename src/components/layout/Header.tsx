"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { scrollToTarget } from "@/lib/smoothScroll";

const NAV_ITEMS = [
  { label: "Home", href: "#hero" },
  { label: "Projects", href: "#projects" },
  { label: "Build Lab", href: "#build-lab" },
  { label: "Automation", href: "#automation" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    let ticking = false;

    const updateActiveSection = () => {
      const isScrolled = window.scrollY > 40;
      setScrolled((prev) => (prev !== isScrolled ? isScrolled : prev));

      const sections = NAV_ITEMS.map((item) => item.href.substring(1));
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;

      if (atBottom && sections.length > 0) {
        const lastSection = sections[sections.length - 1];
        setActiveSection((prev) => (prev !== lastSection ? lastSection : prev));
        return;
      }

      let current = sections[0] ?? "hero";
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 250) {
            current = section;
          }
        }
      }
      setActiveSection((prev) => (prev !== current ? current : prev));
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateActiveSection();
          ticking = false;
        });
        ticking = true;
      }
    };

    updateActiveSection();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const scrollToSection = (href: string) => {
    setMobileMenuOpen(false);
    const targetId = href.substring(1);
    scrollToTarget(targetId);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-[max(1rem,env(safe-area-inset-top))] sm:pt-6">
      <nav
        aria-label="Primary navigation"
        className={`flex items-center justify-between px-4 sm:px-6 py-2.5 rounded-full border transition-[max-width,background-color,border-color,box-shadow] duration-300 md:backdrop-blur-md ${
          scrolled
            ? "bg-mono-950/95 md:bg-mono-950/90 border-mono-800 shadow-2xl shadow-black w-full max-w-4xl"
            : "bg-mono-950/90 md:bg-mono-900/60 border-mono-800/70 w-full max-w-5xl"
        }`}
      >
        {/* Brand / Logo */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("#hero");
          }}
          aria-label="Mohd Shariq Osmani — Back to top"
          className="flex items-center gap-2.5 text-xs font-mono tracking-widest text-mono-300 hover:text-white transition-colors group cursor-pointer"
        >
          <div className="w-8 h-8 rounded-full bg-mono-900 border border-mono-750 flex items-center justify-center p-1 group-hover:border-mono-400 transition-colors shadow-sm overflow-hidden">
            <Image
              src="/logo.png"
              alt="Mohd Shariq Osmani"
              width={22}
              height={22}
              className="object-contain"
              priority
            />
          </div>
          <span className="font-semibold tracking-wider text-white">MSO</span>
          <span className="hidden sm:inline-block text-mono-500">{"// DEV"}</span>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-1 sm:gap-2">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.href.substring(1);
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.href);
                }}
                aria-current={isActive ? "location" : undefined}
                className={`relative px-3.5 py-1.5 text-xs font-medium tracking-wider uppercase transition-colors rounded-full cursor-pointer ${
                  isActive ? "text-white" : "text-mono-400 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="header-nav-active-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-mono-800"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </div>

        {/* Action Button */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("#contact");
            }}
            className="px-4 py-1.5 text-xs font-semibold tracking-wide text-black bg-white rounded-full hover:bg-mono-200 transition-all duration-200 hover:scale-105 active:scale-95 shadow cursor-pointer"
          >
            Get in Touch
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-mono-300 hover:text-white rounded-full bg-mono-900 border border-mono-800 cursor-pointer"
          aria-label="Toggle Navigation Menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute top-20 left-4 right-4 bg-mono-950 border border-mono-800 rounded-2xl p-6 md:hidden shadow-2xl flex flex-col gap-4 z-50"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.href);
                }}
                className="text-left text-sm font-medium tracking-wider uppercase py-2 text-mono-300 hover:text-white border-b border-mono-900 last:border-0 cursor-pointer select-none"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("#contact");
              }}
              className="w-full mt-2 py-3 text-xs font-semibold tracking-wider text-black bg-white rounded-xl text-center uppercase cursor-pointer select-none"
            >
              Get in Touch
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
