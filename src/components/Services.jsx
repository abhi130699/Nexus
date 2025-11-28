"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Palette, Code2, Megaphone, Smartphone, Globe, Zap } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: Palette,
    title: "Brand Identity",
    description:
      "Crafting distinctive visual identities that resonate with your audience and stand the test of time.",
    gradient: "from-pink-500 to-rose-500",
  },
  {
    icon: Code2,
    title: "Web Development",
    description:
      "Building high-performance, scalable web applications with cutting-edge technologies.",
    gradient: "from-violet-500 to-purple-500",
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    description:
      "Native and cross-platform mobile experiences that users love and keep coming back to.",
    gradient: "from-cyan-500 to-blue-500",
  },
  {
    icon: Megaphone,
    title: "Digital Marketing",
    description:
      "Data-driven strategies that amplify your brand and convert visitors into loyal customers.",
    gradient: "from-orange-500 to-amber-500",
  },
  {
    icon: Globe,
    title: "UI/UX Design",
    description:
      "Human-centered design that creates intuitive, delightful experiences across all touchpoints.",
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    icon: Zap,
    title: "Performance",
    description:
      "Optimizing every millisecond to deliver lightning-fast experiences that outperform competitors.",
    gradient: "from-yellow-500 to-orange-500",
  },
];

/* -------------------------------------------
   SERVICE CARD 
-------------------------------------------- */
const ServiceCard = ({ service, index }) => {
  const cardRef = useRef(null);
  const iconRef = useRef(null);
  const Icon = service.icon;

  // Scroll reveal
  useEffect(() => {
    gsap.from(cardRef.current, {
      opacity: 0,
      y: 40,
      duration: 0.6,
      delay: index * 0.1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: cardRef.current,
        start: "top 85%",
        toggleActions: "play none none reverse",
      },
    });
  }, []);

  // Icon hover effects
  const handleEnter = () =>
    gsap.to(iconRef.current, { scale: 1.1, rotate: 5, duration: 0.4, ease: "power3.out" });

  const handleLeave = () =>
    gsap.to(iconRef.current, { scale: 1, rotate: 0, duration: 0.4, ease: "power3.out" });

  return (
    <div ref={cardRef} className="group relative">
      <div className="relative h-full p-8 rounded-3xl bg-white/[0.02] border border-white/[0.05] backdrop-blur-sm overflow-hidden transition-all duration-500 hover:bg-white/[0.05] hover:border-white/[0.1]">
        {/* Hover Gradient */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
        />

        {/* Icon */}
        <div
          ref={iconRef}
          onMouseEnter={handleEnter}
          onMouseLeave={handleLeave}
          className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6 shadow-lg`}
        >
          <Icon className="w-7 h-7 text-white" />
        </div>

        {/* Title */}
        <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300 transition-all duration-300">
          {service.title}
        </h3>

        {/* Description */}
        <p className="text-gray-400 leading-relaxed">{service.description}</p>

        {/* Arrow */}
        <div className="absolute bottom-8 right-8 w-10 h-10 rounded-full bg-white/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
          <svg
            className="w-5 h-5 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------
   MAIN SECTION
-------------------------------------------- */
export default function Services() {
  const headerRef = useRef(null);
  const subHeaderRef = useRef(null);
  const descriptionRef = useRef(null);

  useEffect(() => {
    // Header reveal
    gsap.from([headerRef.current, subHeaderRef.current, descriptionRef.current], {
      opacity: 0,
      y: 20,
      duration: 0.6,
      stagger: 0.15,
      scrollTrigger: {
        trigger: headerRef.current,
        start: "top 90%",
      },
    });
  }, []);

  return (
    <section id="services" className="relative py-32 bg-black overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-[128px]" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-600/20 rounded-full blur-[128px]" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* HEADER */}
        <div className="text-center mb-20">
          <span
            ref={headerRef}
            className="inline-block text-sm font-medium text-violet-400 tracking-wider uppercase mb-4"
          >
            What We Do
          </span>

          <h2
            ref={subHeaderRef}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
          >
            Services that
            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              {" "}
              Transform
            </span>
          </h2>

          <p
            ref={descriptionRef}
            className="text-lg text-gray-400 max-w-2xl mx-auto"
          >
            We blend creativity with technology to deliver solutions that exceed
            expectations and drive measurable results.
          </p>
        </div>

        {/* SERVICE CARDS GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
