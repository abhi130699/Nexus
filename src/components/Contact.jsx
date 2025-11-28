"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { Send, Mail, MapPin, Phone, CheckCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef(null);
  const infoRef = useRef([]);
  const headerRef = useRef([]);
  const successRef = useRef(null);
  const buttonRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  /* -----------------------------
     SUBMIT HANDLER 
  ------------------------------ */
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    gsap.fromTo(
      successRef.current,
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1, duration: 0.5, ease: "power3.out" }
    );

    setTimeout(() => {
      setSubmitted(false);
    }, 3000);
  };

  /* -----------------------------
     HEADER REVEAL ANIMATION
  ------------------------------ */
  useEffect(() => {
    gsap.from(headerRef.current, {
      opacity: 0,
      y: 20,
      duration: 0.6,
      stagger: 0.15,
      scrollTrigger: {
        trigger: formRef.current,
        start: "top 85%",
      },
    });
  }, []);

  /* -----------------------------
     CONTACT INFO REVEAL
  ------------------------------ */
  useEffect(() => {
    gsap.from(infoRef.current, {
      opacity: 0,
      x: -20,
      duration: 0.6,
      stagger: 0.15,
      scrollTrigger: {
        trigger: formRef.current,
        start: "top 85%",
      },
    });
  }, []);

  /* -----------------------------
     FORM CONTAINER REVEAL
  ------------------------------ */
  useEffect(() => {
    gsap.from(formRef.current, {
      opacity: 0,
      y: 40,
      duration: 0.7,
      delay: 0.2,
      scrollTrigger: {
        trigger: formRef.current,
        start: "top 90%",
      },
    });
  }, []);

  /* -----------------------------
     BUTTON HOVER + TAP ANIMATIONS
  ------------------------------ */
  const hoverUp = () => gsap.to(buttonRef.current, { scale: 1.02, duration: 0.2 });
  const hoverDown = () => gsap.to(buttonRef.current, { scale: 1.0, duration: 0.2 });
  const tapDown = () => gsap.to(buttonRef.current, { scale: 0.98, duration: 0.1 });

  return (
    <section id="contact" className="relative py-32 bg-black overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-violet-600/20 rounded-full blur-[150px]" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-600/20 rounded-full blur-[150px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* LEFT COLUMN */}
          <div>
            <span
              ref={(el) => (headerRef.current[0] = el)}
              className="inline-block text-sm font-medium text-violet-400 tracking-wider uppercase mb-4"
            >
              Get in Touch
            </span>

            <h2
              ref={(el) => (headerRef.current[1] = el)}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
            >
              Let's Create
              <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                {" "}
                Something Amazing
              </span>
            </h2>

            <p
              ref={(el) => (headerRef.current[2] = el)}
              className="text-lg text-gray-400 mb-12"
            >
              Ready to transform your digital presence? Let's discuss your
              project and explore how we can help you achieve your goals.
            </p>

            {/* CONTACT INFO */}
            <div className="space-y-6">
              {[
                { icon: Mail, label: "Email", value: "hello@nexus.agency" },
                { icon: Phone, label: "Phone", value: "+1 (555) 123-4567" },
                { icon: MapPin, label: "Location", value: "San Francisco, CA" },
              ].map((item, index) => (
                <div
                  key={item.label}
                  ref={(el) => (infoRef.current[index] = el)}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-violet-600/20 group-hover:border-violet-500/30 transition-all duration-300">
                    <item.icon className="w-5 h-5 text-gray-400 group-hover:text-violet-400 transition-colors" />
                  </div>

                  <div>
                    <div className="text-sm text-gray-500">{item.label}</div>
                    <div className="text-white font-medium">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN - FORM */}
          <div ref={formRef} className="bg-white/[0.03] border border-white/[0.08] rounded-3xl p-8 md:p-10 backdrop-blur-sm">
            {/* SUCCESS MESSAGE */}
            {submitted ? (
              <div
                ref={successRef}
                className="h-full flex flex-col items-center justify-center text-center py-12"
              >
                <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mb-6">
                  <CheckCircle className="w-8 h-8 text-green-400" />
                </div>

                <h3 className="text-2xl font-bold text-white mb-2">
                  Message Sent!
                </h3>

                <p className="text-gray-400">
                  We'll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* NAME + EMAIL */}
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Your Name
                    </label>

                    <Input
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 h-12"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Email Address
                    </label>

                    <Input
                      type="email"
                      placeholder="john@company.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 h-12"
                      required
                    />
                  </div>
                </div>

                {/* COMPANY */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Company (Optional)
                  </label>

                  <Input
                    placeholder="Your Company"
                    value={formData.company}
                    onChange={(e) =>
                      setFormData({ ...formData, company: e.target.value })
                    }
                    className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 h-12"
                  />
                </div>

                {/* MESSAGE */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Project Details
                  </label>

                  <Textarea
                    placeholder="Tell us about your project..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 min-h-[140px] resize-none"
                    required
                  />
                </div>

                {/* SUBMIT BUTTON */}
                <button
                  ref={buttonRef}
                  type="submit"
                  onMouseEnter={hoverUp}
                  onMouseLeave={hoverDown}
                  onMouseDown={tapDown}
                  onMouseUp={hoverUp}
                  className="w-full h-14 bg-gradient-to-r from-violet-600 to-purple-600 rounded-xl text-white font-medium flex items-center justify-center gap-2"
                >
                  Send Message
                  <Send className="w-5 h-5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
