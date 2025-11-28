"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

/* ------------------------------------------------ */
/* TESTIMONIAL DATA */
/* ------------------------------------------------ */
const testimonials = [
  {
    id: 1,
    quote:
      "Nexus transformed our entire digital presence. Their attention to detail and creative vision exceeded every expectation. The results speak for themselves - 300% increase in engagement.",
    author: "Sarah Chen",
    role: "CEO, TechVentures",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
  },
  {
    id: 2,
    quote:
      "Working with Nexus was an absolute pleasure. They didn't just build us a website - they crafted an experience that truly represents our brand. The team's expertise is unmatched.",
    author: "Michael Roberts",
    role: "Founder, Innovate Labs",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
  },
  {
    id: 3,
    quote:
      "The level of creativity and professionalism Nexus brings is extraordinary. Our app went from concept to 1 million downloads in just 6 months. They're partners, not just vendors.",
    author: "Emily Watson",
    role: "CMO, HealthFirst",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
  },
];

/* ------------------------------------------------ */
/* COMPONENT */
/* ------------------------------------------------ */
export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1); // 1 = right, -1 = left

  const containerRef = useRef(null);
  const slideRef = useRef(null);
  const dotsRef = useRef([]);

  /* ------------------------------
     AUTO ROTATION
  ------------------------------ */
  useEffect(() => {
    const timer = setInterval(() => next(), 6000);
    return () => clearInterval(timer);
  }, [active]);

  /* ------------------------------
     SCROLL FADE-IN HEADER
  ------------------------------ */
  useEffect(() => {
    gsap.from(containerRef.current.querySelectorAll(".t-header"), {
      opacity: 0,
      y: 20,
      duration: 0.6,
      stagger: 0.1,
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 85%",
      },
    });
  }, []);

  /* ------------------------------
     SLIDE TRANSITION
  ------------------------------ */
  const slide = (newIndex, dir) => {
    const tl = gsap.timeline();

    tl.fromTo(
      slideRef.current,
      {
        x: dir > 0 ? 200 : -200,
        opacity: 0,
      },
      {
        x: 0,
        opacity: 1,
        duration: 0.55,
        ease: "power3.out",
      }
    );

    setActive(newIndex);
    setDirection(dir);
  };

  const next = () => slide((active + 1) % testimonials.length, 1);
  const prev = () =>
    slide((active - 1 + testimonials.length) % testimonials.length, -1);

  /* ------------------------------
     BUTTON HOVER SCALE
  ------------------------------ */
  const hoverUp = (e) => gsap.to(e.currentTarget, { scale: 1.05, duration: 0.2 });
  const hoverDown = (e) => gsap.to(e.currentTarget, { scale: 1, duration: 0.2 });
  const tapDown = (e) => gsap.to(e.currentTarget, { scale: 0.95, duration: 0.1 });

  return (
    <section id="about" className="relative py-32 bg-black overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-600/20 rounded-full blur-[150px]" />
      </div>

      <div ref={containerRef} className="relative max-w-5xl mx-auto px-6 lg:px-8">

        {/* HEADER */}
        <div className="text-center mb-16">
          <span className="t-header inline-block text-sm font-medium text-violet-400 tracking-wider uppercase mb-4">
            Testimonials
          </span>

          <h2 className="t-header text-4xl md:text-5xl font-bold text-white">
            Loved by
            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              {" "}
              Industry Leaders
            </span>
          </h2>
        </div>

        {/* SLIDER */}
        <div className="relative">

          {/* Testimonial Card */}
          <div ref={slideRef} key={active} className="relative">
            <div className="bg-white/[0.03] border border-white/[0.08] rounded-3xl p-8 md:p-12 backdrop-blur-sm">
              {/* Quote Icon */}
              <div className="absolute -top-6 left-12 w-12 h-12 bg-gradient-to-br from-violet-600 to-purple-600 rounded-2xl flex items-center justify-center">
                <Quote className="w-6 h-6 text-white" />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-xl md:text-2xl lg:text-3xl text-white leading-relaxed mb-8 font-light">
                "{testimonials[active].quote}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-4">
                <img
                  src={testimonials[active].avatar}
                  alt={testimonials[active].author}
                  className="w-14 h-14 rounded-full object-cover ring-2 ring-white/10"
                />
                <div>
                  <div className="text-lg font-semibold text-white">
                    {testimonials[active].author}
                  </div>
                  <div className="text-gray-400">
                    {testimonials[active].role}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">

            {/* PREV */}
            <button
              onClick={prev}
              onMouseEnter={hoverUp}
              onMouseLeave={hoverDown}
              onMouseDown={tapDown}
              onMouseUp={hoverDown}
              className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* DOTS */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > active ? 1 : -1);
                    slide(i, i > active ? 1 : -1);
                  }}
                  ref={(el) => (dotsRef.current[i] = el)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    active === i
                      ? "w-8 bg-gradient-to-r from-violet-500 to-cyan-500"
                      : "w-2 bg-white/20 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>

            {/* NEXT */}
            <button
              onClick={next}
              onMouseEnter={hoverUp}
              onMouseLeave={hoverDown}
              onMouseDown={tapDown}
              onMouseUp={hoverDown}
              className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
