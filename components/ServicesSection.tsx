"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    num: "01",
    title: "Architectural Photography",
    body: "Full-day sessions capturing the soul of a space — its volumes, light, and material honesty. Delivered as a curated edit of 40–60 images.",
  },
  {
    num: "02",
    title: "Hospitality & Hotel",
    body: "Complete property campaigns for boutique hotels, resorts, and restaurants. Shot over multiple days across natural and artificial light.",
  },
  {
    num: "03",
    title: "Editorial & Press",
    body: "Story-led shoots for design publications, books, and online journals. Styled, art-directed, and delivered publication-ready.",
  },
  {
    num: "04",
    title: "Private Collection",
    body: "Discreet documentation of private residences and art collections for personal archiving, insurance, or legacy portfolios.",
  },
];

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = listRef.current?.querySelectorAll("li");
      if (!items) return;
      items.forEach((item) => {
        gsap.fromTo(
          item,
          { x: -24, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: item, start: "top 82%" },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="py-24 md:py-36 px-8 md:px-14"
      style={{ background: "var(--slate)" }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <div className="divider-gold" />
          <span className="text-[10px] uppercase tracking-[0.3em]" style={{ color: "var(--gold)" }}>
            What We Do
          </span>
        </div>

        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-start">
          <h2 className="font-display text-[clamp(2.4rem,5vw,4.5rem)] leading-[1.05]" style={{ color: "var(--bone)" }}>
            Precision in
            <br />
            <em>every frame.</em>
          </h2>

          <ul ref={listRef} className="divide-y list-none" style={{ borderColor: "rgba(250,247,242,0.08)" }}>
            {services.map((s) => (
              <li
                key={s.num}
                className="py-8 grid grid-cols-[3rem_1fr] gap-4 group"
                style={{ borderColor: "rgba(250,247,242,0.08)" }}
              >
                <span
                  className="font-display text-sm pt-1"
                  style={{ color: "var(--gold)", opacity: 0.7, fontWeight: 300 }}
                >
                  {s.num}
                </span>
                <div>
                  <h3
                    className="font-display text-xl mb-3 transition-colors duration-300 group-hover:text-[var(--gold)]"
                    style={{ color: "var(--bone)", fontWeight: 300 }}
                  >
                    {s.title}
                  </h3>
                  <p style={{ color: "rgba(250,247,242,0.45)", fontSize: "0.82rem", lineHeight: 1.95 }}>
                    {s.body}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
