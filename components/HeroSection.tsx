"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const line1Ref = useRef<HTMLDivElement>(null);
  const line2Ref = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const torchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = containerRef.current;
    const torch = torchRef.current;
    if (!section || !torch) return;
    torch.style.setProperty("--mx", `${section.offsetWidth / 2}px`);
    torch.style.setProperty("--my", `${section.offsetHeight / 2}px`);

    let raf: number | null = null;
    const onMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        torch.style.setProperty("--mx", `${x}px`);
        torch.style.setProperty("--my", `${y}px`);
      });
    };
    section.addEventListener("mousemove", onMove);
    return () => {
      section.removeEventListener("mousemove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 });

      tl.fromTo(
        overlayRef.current,
        { scaleX: 1, transformOrigin: "right center" },
        { scaleX: 0, duration: 1.4, ease: "power4.inOut" }
      )
        .fromTo(
          [line1Ref.current, line2Ref.current],
          { y: 60, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.2, ease: "power3.out", stagger: 0.12 },
          "-=0.6"
        )
        .fromTo(
          subtitleRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 1, ease: "power3.out" },
          "-=0.7"
        )
        .fromTo(
          ctaRef.current,
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, ease: "power3.out" },
          "-=0.6"
        )
        .fromTo(
          scrollHintRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 1 },
          "-=0.2"
        );

      // Parallax on scroll
      gsap.to(".hero-bg", {
        yPercent: 25,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative h-screen flex items-end overflow-hidden"
      style={{ background: "var(--espresso)" }}
    >
      {/* Background image with parallax */}
      <div
        className="hero-bg absolute inset-0 w-full h-[115%] -top-[8%]"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1800&auto=format&fit=crop&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center 30%",
        }}
      >
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to top, rgba(30,23,18,0.5) 0%, rgba(30,23,18,0.12) 55%, transparent 100%)" }}
        />
      </div>

      {/* Torch veil — sits above image and text, mask cuts a soft hole around cursor */}
      <div
        ref={torchRef}
        className="hero-torch absolute inset-0 z-20 pointer-events-none"
        style={{
          background: "rgba(20, 15, 11, 0.7)",
          WebkitMaskImage:
            "radial-gradient(circle 240px at var(--mx, 50%) var(--my, 50%), transparent 0%, transparent 12%, rgba(0,0,0,0.55) 55%, black 100%)",
          maskImage:
            "radial-gradient(circle 240px at var(--mx, 50%) var(--my, 50%), transparent 0%, transparent 12%, rgba(0,0,0,0.55) 55%, black 100%)",
        }}
      />

      {/* Wipe overlay (intro) */}
      <div
        ref={overlayRef}
        className="absolute inset-0 z-40"
        style={{ background: "var(--parchment)" }}
      />

      {/* Content (sits under torch veil) */}
      <div className="relative z-10 w-full px-8 md:px-14 pb-20 md:pb-28">
        <div className="max-w-6xl">
          <div
            ref={line1Ref}
            className="font-display text-[clamp(3.5rem,9vw,8.5rem)] leading-[0.92] tracking-tight"
            style={{ color: "var(--bone)", fontWeight: 300 }}
          >
            Where Light
          </div>
          <div
            ref={line2Ref}
            className="font-display text-[clamp(3.5rem,9vw,8.5rem)] leading-[0.92] tracking-tight italic"
            style={{ color: "var(--gold)", fontWeight: 300 }}
          >
            Meets Architecture.
          </div>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between mt-8 gap-8">
            <p
              ref={subtitleRef}
              className="max-w-xs text-xs uppercase tracking-[0.2em]"
              style={{ color: "var(--bone)", opacity: 0.65, lineHeight: 2 }}
            >
              Editorial interior photography
              <br />
              for architects & designers
            </p>

            <div ref={ctaRef} className="flex items-center gap-6">
              <a
                href="#work"
                className="text-xs uppercase tracking-[0.2em] pb-px border-b transition-colors duration-300"
                style={{
                  color: "var(--bone)",
                  borderColor: "var(--gold)",
                  letterSpacing: "0.2em",
                }}
              >
                View Work
              </a>
              <a
                href="#contact"
                className="text-xs uppercase tracking-[0.2em] px-7 py-3 transition-all duration-300 hover:bg-transparent"
                style={{
                  color: "var(--espresso)",
                  background: "var(--gold)",
                  letterSpacing: "0.2em",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.color = "var(--gold)";
                  (e.currentTarget as HTMLElement).style.background = "transparent";
                  (e.currentTarget as HTMLElement).style.outline = "1px solid var(--gold)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.color = "var(--espresso)";
                  (e.currentTarget as HTMLElement).style.background = "var(--gold)";
                  (e.currentTarget as HTMLElement).style.outline = "none";
                }}
              >
                Commission a Shoot
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div
        ref={scrollHintRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2"
        style={{ opacity: 0 }}
      >
        <span className="text-[10px] uppercase tracking-[0.25em]" style={{ color: "var(--bone)", opacity: 0.4 }}>
          Scroll
        </span>
        <div className="w-px h-12 overflow-hidden" style={{ background: "rgba(250,247,242,0.15)" }}>
          <div
            className="w-full h-full"
            style={{
              background: "var(--gold)",
              animation: "scrollLine 1.8s ease-in-out infinite",
              transformOrigin: "top",
            }}
          />
        </div>
        <style>{`
          @keyframes scrollLine {
            0% { transform: scaleY(0); transform-origin: top; }
            50% { transform: scaleY(1); transform-origin: top; }
            51% { transform-origin: bottom; }
            100% { transform: scaleY(0); transform-origin: bottom; }
          }
        `}</style>
      </div>
    </section>
  );
}
