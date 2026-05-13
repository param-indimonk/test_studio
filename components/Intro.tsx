"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const WORD = "INDIMONK";

export default function Intro() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);
  const lettersRef = useRef<(HTMLSpanElement | null)[]>([]);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const letters = lettersRef.current.filter(Boolean) as HTMLSpanElement[];
    if (!letters.length || !wordRef.current || !overlayRef.current) return;

    // Lock scroll while intro plays
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const vw = window.innerWidth;
    const vh = window.innerHeight;

    // Scatter letters across the viewport
    letters.forEach((el) => {
      const x = (Math.random() - 0.5) * vw * 0.9;
      const y = (Math.random() - 0.5) * vh * 0.8;
      const r = (Math.random() - 0.5) * 220;
      const s = 0.4 + Math.random() * 1.2;
      gsap.set(el, { x, y, rotation: r, scale: s, opacity: 0 });
    });

    const tl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = prevOverflow;
        // Tell the Nav its logo can fade in
        window.dispatchEvent(new CustomEvent("intro:done"));
        setDone(true);
      },
    });

    // 1. Fade scattered letters in
    tl.to(letters, {
      opacity: 1,
      duration: 0.5,
      ease: "power2.out",
      stagger: { each: 0.04, from: "random" },
    })
      // 2. Gather to form the word at center
      .to(
        letters,
        {
          x: 0,
          y: 0,
          rotation: 0,
          scale: 1,
          duration: 1.3,
          ease: "power3.inOut",
          stagger: { each: 0.05, from: "random" },
        },
        "-=0.15"
      )
      // 3. Brief hold
      .to({}, { duration: 0.45 })
      // 4. Shrink + move to the nav logo position
      .to(wordRef.current, {
        duration: 1.1,
        ease: "power3.inOut",
        scale: () => {
          const target = document.querySelector<HTMLElement>("[data-nav-logo]");
          if (!target || !wordRef.current) return 0.2;
          const t = target.getBoundingClientRect();
          const w = wordRef.current.getBoundingClientRect();
          return t.width / w.width;
        },
        x: () => {
          const target = document.querySelector<HTMLElement>("[data-nav-logo]");
          if (!target || !wordRef.current) return 0;
          const t = target.getBoundingClientRect();
          const w = wordRef.current.getBoundingClientRect();
          return t.left + t.width / 2 - (w.left + w.width / 2);
        },
        y: () => {
          const target = document.querySelector<HTMLElement>("[data-nav-logo]");
          if (!target || !wordRef.current) return 0;
          const t = target.getBoundingClientRect();
          const w = wordRef.current.getBoundingClientRect();
          return t.top + t.height / 2 - (w.top + w.height / 2);
        },
      })
      // 5. Fade overlay out as the real nav logo takes over
      .to(overlayRef.current, { opacity: 0, duration: 0.45, ease: "power2.out" }, "-=0.25");

    return () => {
      tl.kill();
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] flex items-center justify-center pointer-events-none"
      style={{ background: "var(--parchment, #f5efe6)" }}
    >
      <div
        ref={wordRef}
        className="font-display whitespace-nowrap"
        style={{
          color: "var(--espresso, #1e1712)",
          fontWeight: 300,
          fontSize: "clamp(2.5rem, 9vw, 8rem)",
          letterSpacing: "0.25em",
          textTransform: "uppercase",
        }}
      >
        {WORD.split("").map((ch, i) => (
          <span
            key={i}
            ref={(el) => {
              lettersRef.current[i] = el;
            }}
            className="inline-block"
          >
            {ch}
          </span>
        ))}
      </div>
    </div>
  );
}
