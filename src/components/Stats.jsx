"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* ------------------------------------------
   STATS DATA
------------------------------------------ */
const stats = [
  { value: 250, suffix: "+", label: "Projects Delivered", description: "Across 30+ industries" },
  { value: 98, suffix: "%", label: "Client Satisfaction", description: "Based on feedback surveys" },
  { value: 15, suffix: "+", label: "Years of Excellence", description: "Crafting digital experiences" },
  { value: 50, suffix: "M+", label: "Users Reached", description: "Through our products" },
];

/* ------------------------------------------
   COUNTER 
------------------------------------------ */
const Counter = ({ target, suffix, trigger }) => {
  const numberRef = useRef(null);

  useEffect(() => {
    ScrollTrigger.create({
      trigger,
      start: "top 80%",
      once: true,
      onEnter: () => {
        gsap.fromTo(
          numberRef.current,
          { innerText: 0 },
          {
            innerText: target,
            duration: 2,
            ease: "power1.out",
            snap: { innerText: 1 },
            onUpdate: function () {
              numberRef.current.innerText = Math.floor(numberRef.current.innerText) + suffix;
            },
          }
        );
      },
    });
  }, []);

  return <span ref={numberRef} className="tabular-nums"></span>;
};

/* ------------------------------------------
   MAIN COMPONENT
------------------------------------------ */
export default function Stats() {
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);
  const lineRefs = useRef([]);

  useEffect(() => {
    /* Fade-in cards */
    cardRefs.current.forEach((card, index) => {
      gsap.from(card, {
        opacity: 0,
        y: 40,
        duration: 0.6,
        delay: index * 0.1,
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
          once: true,
        },
      });
    });

    /* Decorative line animation */
    lineRefs.current.forEach((line, index) => {
      gsap.from(line, {
        scaleX: 0,
        duration: 0.6,
        delay: 0.3 + index * 0.1,
        transformOrigin: "left center",
        scrollTrigger: {
          trigger: line,
          start: "top 85%",
          once: true,
        },
      });
    });
  }, []);

  return (
    <section ref={sectionRef} className="relative py-32 bg-black overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-violet-600/10 via-transparent to-cyan-600/10" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              ref={(el) => (cardRefs.current[index] = el)}
              className="relative text-center group"
            >
              {/* Decorative Line */}
              <div
                ref={(el) => (lineRefs.current[index] = el)}
                className="absolute -top-4 left-1/2 -translate-x-1/2 w-12 h-1 bg-gradient-to-r from-violet-500 to-cyan-500 rounded-full"
              />

              {/* Number */}
              <div className="text-5xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent mb-3">
                <Counter target={stat.value} suffix={stat.suffix} trigger={sectionRef.current} />
              </div>

              {/* Label */}
              <h3 className="text-lg font-semibold text-white mb-2">{stat.label}</h3>

              {/* Description */}
              <p className="text-sm text-gray-500">{stat.description}</p>

              {/* Hover Glow */}
              <div className="absolute inset-0 -z-10 rounded-3xl bg-gradient-to-b from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 scale-110" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
