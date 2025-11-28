"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Twitter, Linkedin, Instagram, Dribbble, ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const footerLinks = {
  Services: ["Web Development", "Mobile Apps", "Brand Identity", "Digital Marketing"],
  Company: ["About Us", "Our Work", "Careers", "Contact"],
  Resources: ["Blog", "Case Studies", "Newsletter", "Privacy Policy"],
};

const socialLinks = [
  { icon: Twitter, href: "#" },
  { icon: Linkedin, href: "#" },
  { icon: Instagram, href: "#" },
  { icon: Dribbble, href: "#" },
];

export default function Footer() {
  const ctaRef = useRef(null);
  const mainRef = useRef(null);

  useEffect(() => {
    // CTA reveal (scroll)
    if (ctaRef.current) {
      gsap.from(ctaRef.current, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ctaRef.current,
          start: "top 85%",
          once: true,
        },
      });
    }

    // Main footer reveal (subtle)
    if (mainRef.current) {
      gsap.from(mainRef.current, {
        y: 20,
        opacity: 0,
        duration: 0.8,
        delay: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: mainRef.current,
          start: "top 90%",
          once: true,
        },
      });
    }
  }, []);

  // small helper for hover scale
  const handleHoverIn = (el) => gsap.to(el, { scale: 1.08, duration: 0.18, ease: "power2.out" });
  const handleHoverOut = (el) => gsap.to(el, { scale: 1, duration: 0.18, ease: "power2.out" });
  const handleTap = (el) => gsap.to(el, { scale: 0.95, duration: 0.08 });

  return (
    <footer className="relative bg-black border-t border-white/5">
      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div
          ref={ctaRef}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-600 via-purple-600 to-violet-700 p-12 md:p-16 text-center"
        >
          {/* Decorative Elements */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-cyan-400/20 rounded-full blur-3xl" />

          <div className="relative">
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
              Ready to Start Your Project?
            </h3>
            <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
              Let's collaborate and create something extraordinary together. Your vision, our expertise.
            </p>

            <button
              onMouseEnter={(e) => handleHoverIn(e.currentTarget)}
              onMouseLeave={(e) => handleHoverOut(e.currentTarget)}
              onMouseDown={(e) => handleTap(e.currentTarget)}
              onMouseUp={(e) => handleHoverIn(e.currentTarget)}
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-violet-700 font-semibold rounded-full hover:bg-gray-100 transition-colors"
            >
              Schedule a Call
              <ArrowUpRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div ref={mainRef} className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <a href="#" className="text-3xl font-bold tracking-tight inline-block mb-6">
              <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                NEXUS
              </span>
              <span className="text-white">.</span>
            </a>
            <p className="text-gray-400 mb-8 max-w-sm leading-relaxed">
              We're a digital agency passionate about crafting exceptional experiences that drive results and inspire audiences.
            </p>

            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    onMouseEnter={(e) => handleHoverIn(e.currentTarget)}
                    onMouseLeave={(e) => handleHoverOut(e.currentTarget)}
                    onMouseDown={(e) => handleTap(e.currentTarget)}
                    onMouseUp={(e) => handleHoverIn(e.currentTarget)}
                    className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 transition-all duration-300"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white font-semibold mb-6">{title}</h4>
              <ul className="space-y-4">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      onMouseEnter={(e) => handleHoverIn(e.currentTarget)}
                      onMouseLeave={(e) => handleHoverOut(e.currentTarget)}
                      onMouseDown={(e) => handleTap(e.currentTarget)}
                      onMouseUp={(e) => handleHoverIn(e.currentTarget)}
                      className="text-gray-400 hover:text-white transition-colors inline-flex items-center gap-1 group"
                    >
                      {link}
                      <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm">© 2025 Nexus Agency. All rights reserved.</p>
            <div className="flex items-center gap-6 text-sm text-gray-500">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
