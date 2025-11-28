"use client";

import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { Menu, X } from "lucide-react";

gsap.registerPlugin();

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navRef = useRef(null);
  const logoRef = useRef(null);
  const navItemsRef = useRef([]);
  const mobileMenuRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /** ---------------------------------------
   *  NAVBAR LOAD ANIMATION 
   * --------------------------------------- */
  useEffect(() => {
    gsap.from(navRef.current, {
      y: -100,
      duration: 0.6,
      ease: "easeOut",
    });

    gsap.from(logoRef.current, {
      opacity: 0,
      scale: 0.9,
      duration: 0.5,
      delay: 0.1,
    });

    gsap.from(navItemsRef.current, {
      opacity: 0,
      y: -20,
      duration: 0.5,
      delay: 0.2,
      stagger: 0.1,
      ease: "power2.out",
    });
  }, []);

  /** ---------------------------------------
   *  MOBILE MENU ANIMATION 
   * --------------------------------------- */
  useEffect(() => {
    if (mobileOpen) {
      gsap.to(mobileMenuRef.current, {
        height: "auto",
        opacity: 1,
        duration: 0.4,
        ease: "power2.out",
      });
    } else {
      gsap.to(mobileMenuRef.current, {
        height: 0,
        opacity: 0,
        duration: 0.3,
        ease: "power2.inOut",
      });
    }
  }, [mobileOpen]);


  const navItems = ["Services", "Work", "About", "Contact"];

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-black/80 backdrop-blur-xl border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* LOGO */}
          <a
            ref={logoRef}
            href="#"
            className="text-2xl font-bold tracking-tight inline-block"
          >
            <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              NEXUS
            </span>
            <span className="text-white">.</span>
          </a>

          {/* DESKTOP NAV */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item, i) => (
              <a
                key={item}
                ref={(el) => (navItemsRef.current[i] = el)}
                href={`#${item.toLowerCase()}`}
                className="text-sm text-gray-300 hover:text-white transition-colors relative group"
              >
                {item}

                {/* Hover underline */}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-gradient-to-r from-violet-400 to-cyan-400 group-hover:w-full transition-all duration-300" />
              </a>
            ))}

            <button
              className="px-5 py-2.5 bg-gradient-to-r from-violet-600 to-purple-600 rounded-full text-sm font-medium text-white hover:shadow-lg hover:shadow-violet-500/25 transition-all duration-300"
              onMouseEnter={(e) => gsap.to(e.currentTarget, { scale: 1.05 })}
              onMouseLeave={(e) => gsap.to(e.currentTarget, { scale: 1 })}
              onMouseDown={(e) => gsap.to(e.currentTarget, { scale: 0.95 })}
              onMouseUp={(e) => gsap.to(e.currentTarget, { scale: 1 })}
            >
              Let’s Talk
            </button>
          </div>

          {/* MOBILE BUTTON */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU (GSAP controlled) */}
      <div
        ref={mobileMenuRef}
        className="md:hidden bg-black/95 backdrop-blur-xl border-t border-white/5 overflow-hidden h-0 opacity-0"
      >
        <div className="px-6 py-6 space-y-4">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="block text-lg text-gray-300 hover:text-white py-2"
              onClick={() => setMobileOpen(false)}
            >
              {item}
            </a>
          ))}

          <button className="w-full mt-4 px-5 py-3 bg-gradient-to-r from-violet-600 to-purple-600 rounded-full text-sm font-medium text-white">
            Let’s Talk
          </button>
        </div>
      </div>
    </nav>
  );
}
