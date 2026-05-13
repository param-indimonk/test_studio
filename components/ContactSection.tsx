"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headRef.current?.children ?? [],
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="py-24 md:py-40 px-8 md:px-14 text-center"
      style={{ background: "var(--bone)" }}
    >
      <div className="max-w-2xl mx-auto" ref={headRef}>
        <div className="flex justify-center items-center gap-4 mb-10">
          <div className="divider-gold" />
          <span className="text-[10px] uppercase tracking-[0.3em]" style={{ color: "var(--gold)" }}>
            Commission
          </span>
          <div className="divider-gold" />
        </div>

        <h2 className="font-display text-[clamp(2.8rem,7vw,6rem)] leading-[1] mb-8">
          Let&apos;s make
          <br />
          <em>something timeless.</em>
        </h2>

        <p className="mb-12 leading-[2]" style={{ color: "var(--umber)", maxWidth: "32rem", margin: "0 auto 3rem" }}>
          We take on a limited number of projects each year to ensure every commission
          receives our full attention. Reach out to begin a conversation.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="mailto:hello@indimonk.studio"
            className="px-10 py-4 text-xs uppercase tracking-[0.25em] transition-all duration-400"
            style={{ background: "var(--espresso)", color: "var(--bone)", letterSpacing: "0.2em" }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = "var(--gold)";
              (e.currentTarget as HTMLElement).style.color = "var(--espresso)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "var(--espresso)";
              (e.currentTarget as HTMLElement).style.color = "var(--bone)";
            }}
          >
            hello@indimonk.studio
          </a>
          <a
            href="tel:+919900000000"
            className="px-10 py-4 text-xs uppercase tracking-[0.25em] border transition-all duration-400"
            style={{ borderColor: "var(--espresso)", color: "var(--espresso)", letterSpacing: "0.2em" }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "var(--gold)";
              (e.currentTarget as HTMLElement).style.color = "var(--gold)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "var(--espresso)";
              (e.currentTarget as HTMLElement).style.color = "var(--espresso)";
            }}
          >
            +91 99000 00000
          </a>
        </div>
      </div>
    </section>
  );
}
