"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function ProjectsHero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".ph-animate",
        { y: 36, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.1, ease: "power3.out", stagger: 0.14, delay: 0.35 }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="pt-44 md:pt-52 pb-20 md:pb-24 px-8 md:px-14 overflow-hidden"
      style={{ background: "var(--bone)" }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="ph-animate flex items-center gap-4 mb-10" style={{ opacity: 0 }}>
          <div className="divider-gold" />
          <span className="text-[10px] uppercase tracking-[0.3em]" style={{ color: "var(--gold)" }}>
            Our Projects
          </span>
        </div>

        <h1
          className="ph-animate font-display text-[clamp(2.8rem,7vw,7rem)] leading-[1.02]"
          style={{ opacity: 0 }}
        >
          Spaces Worth
          <br />
          <em>Remembering.</em>
        </h1>

        <p
          className="ph-animate mt-8 max-w-sm text-xs uppercase tracking-[0.18em]"
          style={{ color: "var(--umber)", opacity: 0, lineHeight: 2.1 }}
        >
          A curated selection of interior photography
          <br />
          across rooms, restaurants &amp; living spaces.
        </p>
      </div>

      {/* Thin gold rule */}
      <div
        className="ph-animate max-w-6xl mx-auto mt-16"
        style={{ opacity: 0 }}
      >
        <div style={{ height: "1px", background: "linear-gradient(to right, var(--gold), transparent)" }} />
      </div>
    </section>
  );
}
