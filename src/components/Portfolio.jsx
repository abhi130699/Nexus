"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, ExternalLink } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

/* -------------------------------------------------- */
/* PROJECT DATA */
/* -------------------------------------------------- */
const projects = [
  {
    id: 1,
    title: "Luminary Finance",
    category: "Fintech",
    description: "Revolutionary banking app with AI-powered insights",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
    color: "from-violet-600 to-purple-600",
    tags: ["Mobile App", "UI/UX", "Branding"],
  },
  {
    id: 2,
    title: "Ethereal Fashion",
    category: "E-commerce",
    description: "Luxury fashion platform with immersive 3D experiences",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop",
    color: "from-pink-600 to-rose-600",
    tags: ["Web Design", "Development", "E-commerce"],
  },
  {
    id: 3,
    title: "Zenith Wellness",
    category: "Health & Wellness",
    description: "Mindfulness app connecting users with expert therapists",
    image:
      "https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=800&h=600&fit=crop",
    color: "from-emerald-600 to-teal-600",
    tags: ["Mobile App", "UX Research", "AI Integration"],
  },
  {
    id: 4,
    title: "Nova Architecture",
    category: "Real Estate",
    description: "Virtual property tours with stunning visualizations",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
    color: "from-cyan-600 to-blue-600",
    tags: ["3D/VR", "Web Platform", "Interactive"],
  },
];

/* --------------------- */
/* CHILD CARD 
/* --------------------- */
const ProjectCard = ({ project, index }) => {
  const cardRef = useRef(null);
  const imageRef = useRef(null);
  const contentRef = useRef(null);
  const btnRef = useRef(null);
  const cornerRef = useRef(null);

  const [hover, setHover] = useState(false);

  /* Scroll entrance animation */
  useEffect(() => {
    gsap.from(cardRef.current, {
      opacity: 0,
      y: 60,
      duration: 0.7,
      delay: index * 0.15,
      ease: "power2.out",
      scrollTrigger: {
        trigger: cardRef.current,
        start: "top 85%",
      },
    });
  }, []);

  /* Hover animations */
  useEffect(() => {
    if (!imageRef.current) return;

    // Image Zoom
    gsap.to(imageRef.current, {
      scale: hover ? 1.1 : 1,
      duration: 0.7,
      ease: "power3.out",
    });

    // Text slide
    gsap.to(contentRef.current, {
      y: hover ? 0 : 10,
      opacity: hover ? 1 : 0.8,
      duration: 0.3,
    });

    // Button fade in
    gsap.to(btnRef.current, {
      y: hover ? 0 : 20,
      opacity: hover ? 1 : 0,
      duration: 0.3,
    });

    // Corner icon
    gsap.to(cornerRef.current, {
      scale: hover ? 1 : 0.8,
      opacity: hover ? 1 : 0,
      duration: 0.3,
    });
  }, [hover]);

  return (
    <div
      ref={cardRef}
      className={`relative group cursor-pointer ${
        index === 0 ? "md:col-span-2 md:row-span-2" : ""
      }`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div
        className={`relative overflow-hidden rounded-3xl ${
          index === 0 ? "h-[600px]" : "h-[350px]"
        }`}
      >
        {/* IMAGE */}
        <img
          ref={imageRef}
          src={project.image}
          alt={project.title}
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* OVERLAYS */}
        <div
          className={`absolute inset-0 bg-gradient-to-t ${project.color} mix-blend-multiply opacity-60`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* TEXT CONTENT */}
        <div className="absolute inset-0 p-8 flex flex-col justify-end">
          <div ref={contentRef}>
            <span className="text-sm font-medium text-white/70 tracking-wider uppercase">
              {project.category}
            </span>
            <h3
              className={`${
                index === 0 ? "text-4xl" : "text-2xl"
              } font-bold text-white mt-2 mb-3`}
            >
              {project.title}
            </h3>
            <p
              className={`text-gray-300 ${
                index === 0 ? "text-lg" : "text-sm"
              } mb-4 max-w-md`}
            >
              {project.description}
            </p>

            {/* TAGS */}
            <div className="flex flex-wrap gap-2 mb-6">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs font-medium text-white/80 bg-white/10 backdrop-blur-sm rounded-full border border-white/10"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* BUTTON */}
          <div ref={btnRef} className="opacity-0 translate-y-4">
            <button className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black font-medium rounded-full hover:bg-gray-100 transition-colors">
              View Project
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* CORNER ARROW */}
        <div
          ref={cornerRef}
          className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center opacity-0 scale-75"
        >
          <ExternalLink className="w-5 h-5 text-white" />
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------- */
/* MAIN PORTFOLIO SECTION */
/* -------------------------------------------------- */
export default function Portfolio() {
  const headerRef = useRef(null);
  const titleRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    gsap.from([headerRef.current, titleRef.current, buttonRef.current], {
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
    <section id="work" className="relative py-32 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
          <div>
            <span
              ref={headerRef}
              className="inline-block text-sm font-medium text-violet-400 tracking-wider uppercase mb-4"
            >
              Selected Work
            </span>

            <h2
              ref={titleRef}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white"
            >
              Projects that
              <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                {" "}
                Speak
              </span>
            </h2>
          </div>

          {/* VIEW ALL BUTTON */}
          <button
            ref={buttonRef}
            className="mt-6 md:mt-0 inline-flex items-center gap-2 text-white hover:text-violet-400 transition-colors group"
          >
            View All Projects
            <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>

        {/* PROJECT GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
