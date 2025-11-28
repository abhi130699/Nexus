"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowRight, Sparkles } from "lucide-react";

gsap.registerPlugin();

export default function Hero() {
  const badgeRef = useRef(null);
  const titleRefs = useRef([]);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);
  const scrollRef = useRef(null);

  const orb1 = useRef(null);
  const orb2 = useRef(null);
  const orb3 = useRef(null);

  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  /** -------------------------------
   *  Mouse Movement Parallax
   * ------------------------------- */
  useEffect(() => {
    const handleMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  /** -------------------------------
   *  GSAP: Floating Orbs
   * ------------------------------- */
  useEffect(() => {
    const animateOrb = (ref, delay) => {
      gsap.to(ref.current, {
        y: -30,
        x: 15,
        scale: 1.1,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
        delay,
      });
    };

    animateOrb(orb1, 0);
    animateOrb(orb2, 2);
    animateOrb(orb3, 4);
  }, []);

  /** -------------------------------
   *  Fade-in Animations
   * ------------------------------- */
  useEffect(() => {
    gsap.from(badgeRef.current, {
      opacity: 0,
      y: 20,
      duration: 0.6,
    });

    gsap.from(titleRefs.current, {
      opacity: 0,
      y: 60,
      rotateX: -90,
      duration: 0.8,
      delay: 0.2,
      stagger: 0.15,
      ease: "power3.out",
    });

    gsap.from(subtitleRef.current, {
      opacity: 0,
      y: 20,
      duration: 0.6,
      delay: 0.8,
    });

    gsap.from(ctaRef.current, {
      opacity: 0,
      y: 20,
      duration: 0.6,
      delay: 1,
    });

    gsap.from(scrollRef.current, {
      opacity: 0,
      duration: 1,
      delay: 1.5,
    });

    // Scroll indicator bounce
    gsap.to(scrollRef.current, {
      y: 8,
      yoyo: true,
      repeat: -1,
      duration: 2,
      ease: "power1.inOut",
    });
  }, []);

  /** -------------------------------
   *  Button hover & tap animations
   * ------------------------------- */
  const scaleUp = (e) => gsap.to(e.currentTarget, { scale: 1.05, duration: 0.2 });
  const scaleDown = (e) => gsap.to(e.currentTarget, { scale: 1, duration: 0.2 });
  const tapDown = (e) => gsap.to(e.currentTarget, { scale: 0.95, duration: 0.1 });

  const titleWords = ["We", "Create", "Digital", "Experiences"];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Floating Orbs */}
      <div className="absolute inset-0">
        <div
          ref={orb1}
          className="absolute w-96 h-96 bg-violet-600 rounded-full blur-3xl opacity-30 top-20 -left-48"
        />
        <div
          ref={orb2}
          className="absolute w-80 h-80 bg-cyan-500 rounded-full blur-3xl opacity-30 bottom-20 right-0"
        />
        <div
          ref={orb3}
          className="absolute w-64 h-64 bg-purple-600 rounded-full blur-3xl opacity-30 top-1/2 left-1/2"
        />
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px]" />

      {/* Radial Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,black_70%)]" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">

        {/* Badge */}
        <div
          ref={badgeRef}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-8"
        >
          <Sparkles className="w-4 h-4 text-violet-400" />
          <span className="text-sm text-gray-300">Award-Winning Digital Agency</span>
        </div>

        {/* MAIN TITLE */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8">
          {titleWords.map((word, i) => (
            <span
              key={word}
              ref={(el) => (titleRefs.current[i] = el)}
              style={{
                display: "inline-block",
                marginRight: "1rem",
                transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)`,
              }}
              className={`${
                word === "Digital" || word === "Experiences"
                  ? "bg-gradient-to-r from-violet-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent"
                  : "text-white"
              }`}
            >
              {word}
            </span>
          ))}
        </h1>

        {/* SUBTITLE */}
        <p
          ref={subtitleRef}
          className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          We transform bold ideas into extraordinary digital products that
          captivate audiences and drive unprecedented growth.
        </p>

        {/* CTA BUTTONS */}
        <div ref={ctaRef} className="flex flex-col sm:flex-row items-center justify-center gap-4">

          <button
            className="group px-8 py-4 bg-gradient-to-r from-violet-600 to-purple-600 rounded-full text-white font-medium flex items-center gap-3 hover:shadow-2xl hover:shadow-violet-500/30 transition-all duration-500"
            onMouseEnter={scaleUp}
            onMouseLeave={scaleDown}
            onMouseDown={tapDown}
            onMouseUp={scaleDown}
          >
            Start Your Project
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            className="px-8 py-4 rounded-full text-white font-medium border border-white/20 hover:bg-white/5 backdrop-blur-sm transition-all duration-300"
            onMouseEnter={scaleUp}
            onMouseLeave={scaleDown}
            onMouseDown={tapDown}
            onMouseUp={scaleDown}
          >
            View Our Work
          </button>
        </div>

        {/* SCROLL INDICATOR */}
        <div
          ref={scrollRef}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 opacity-0"
        >
          <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center">
            <div className="w-1.5 h-3 bg-gradient-to-b from-violet-400 to-cyan-400 rounded-full mt-2" />
          </div>
        </div>
      </div>
    </section>
  );
}
