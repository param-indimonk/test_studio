"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgRef.current,
        { x: -40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.3,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
        }
      );
      gsap.fromTo(
        textRef.current?.children ?? [],
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.1,
          ease: "power3.out",
          stagger: 0.15,
          scrollTrigger: { trigger: sectionRef.current, start: "top 65%" },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-24 md:py-36 px-8 md:px-14"
      style={{ background: "var(--parchment)" }}
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 md:gap-24 items-center">
        {/* Image */}
        <div ref={imgRef} className="img-hover aspect-[3/4] relative">
          <img
            src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=900&auto=format&fit=crop&q=80"
            alt="Interior detail"
            className="w-full h-full object-cover"
          />
          {/* Number accent */}
          <div
            className="absolute -bottom-6 -right-6 w-24 h-24 flex items-center justify-center"
            style={{ background: "var(--slate)" }}
          >
            <span className="font-display text-3xl" style={{ color: "var(--gold)", fontWeight: 300 }}>
              12
            </span>
          </div>
        </div>

        {/* Text */}
        <div ref={textRef}>
          <div className="flex items-center gap-4 mb-8">
            <div className="divider-gold" />
            <span className="text-[10px] uppercase tracking-[0.3em]" style={{ color: "var(--gold)" }}>
              The Studio
            </span>
          </div>

          <h2 className="font-display text-[clamp(2.4rem,4.5vw,4rem)] mb-8 leading-[1.05]">
            Every room
            <br />
            <em>tells a story.</em>
          </h2>

          <p className="mb-6 leading-[2]" style={{ color: "var(--umber)" }}>
            We are a quiet studio obsessed with the way light enters a room at 7am. With the
            texture of raw plaster. With silence between objects. Our work exists at the
            intersection of photography and architecture — capturing what words cannot.
          </p>

          <p className="mb-10 leading-[2]" style={{ color: "var(--umber)" }}>
            Over twelve years, we have worked with some of the world&apos;s most celebrated
            interior designers, luxury hospitality brands, and private collectors.
          </p>

          <div className="flex gap-12">
            {[["12+", "Years"], ["340+", "Projects"], ["28", "Countries"]].map(([num, label]) => (
              <div key={label}>
                <div className="font-display text-3xl" style={{ color: "var(--espresso)", fontWeight: 300 }}>
                  {num}
                </div>
                <div className="text-[10px] uppercase tracking-[0.2em] mt-1" style={{ color: "var(--umber)", opacity: 0.6 }}>
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
