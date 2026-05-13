"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const quotes = [
  {
    text: "Working with Indimonk transformed how our properties are perceived. Every image carries an atmosphere that words alone could never achieve.",
    author: "Priya Mehta",
    role: "Creative Director, Ahaan Hotels",
  },
  {
    text: "The studio's ability to capture light is uncanny. Our residence series sold out within weeks of the campaign going live.",
    author: "James Alderton",
    role: "Principal Architect, Alderton & Co.",
  },
  {
    text: "Meticulous, patient, and extraordinarily talented. The images they made of our Mumbai penthouse are among the finest interior photographs I have ever seen.",
    author: "Ritu Kapoor",
    role: "Interior Designer",
  },
];

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const quoteRef = useRef<HTMLQuoteElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 1,
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const goTo = (i: number) => {
    gsap.to(quoteRef.current, {
      opacity: 0,
      y: -8,
      duration: 0.3,
      onComplete: () => {
        setActive(i);
        gsap.fromTo(quoteRef.current, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4 });
      },
    });
  };

  const q = quotes[active];

  return (
    <section
      ref={sectionRef}
      className="py-24 md:py-36 px-8 md:px-14"
      style={{ background: "var(--parchment)", opacity: 0 }}
    >
      <div className="max-w-3xl mx-auto text-center">
        <div className="flex justify-center mb-10">
          <div className="divider-gold" />
        </div>

        <blockquote ref={quoteRef}>
          <p
            className="font-display text-[clamp(1.4rem,3vw,2.4rem)] leading-[1.4] mb-8 italic"
            style={{ color: "var(--espresso)", fontWeight: 300 }}
          >
            &ldquo;{q.text}&rdquo;
          </p>
          <footer>
            <div className="text-xs uppercase tracking-[0.2em]" style={{ color: "var(--espresso)" }}>
              {q.author}
            </div>
            <div className="text-[11px] mt-1" style={{ color: "var(--umber)", opacity: 0.6 }}>
              {q.role}
            </div>
          </footer>
        </blockquote>

        {/* Dots */}
        <div className="flex justify-center gap-3 mt-10">
          {quotes.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              style={{ cursor: "none" }}
              className="w-5 h-px transition-all duration-300"
              aria-label={`Quote ${i + 1}`}
              data-cursor
            >
              <div
                className="w-full h-full transition-all duration-300"
                style={{ background: i === active ? "var(--gold)" : "var(--umber)", opacity: i === active ? 1 : 0.3 }}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
