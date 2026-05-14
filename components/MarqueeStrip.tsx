"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const words = [
  "Residential",
  "·",
  "Hospitality",
  "·",
  "Retail",
  "·",
  "Commercial",
  "·",
  "Luxury Estates",
  "·",
  "Boutique Hotels",
  "·",
];

export default function MarqueeStrip() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const totalWidth = track.scrollWidth / 2;
    gsap.to(track, {
      x: -totalWidth,
      duration: 28,
      ease: "none",
      repeat: -1,
    });
  }, []);

  const items = [...words, ...words];

  return (
    <div
      className="overflow-hidden py-4 border-y"
      style={{
        borderColor: "rgba(201,169,110,0.2)",
        background: "var(--bone)",
      }}
    >
      <div
        ref={trackRef}
        className="flex whitespace-nowrap will-change-transform"
      >
        {items.map((w, i) => (
          <span
            key={i}
            className="inline-block px-6 text-xs uppercase tracking-[0.3em]"
            style={{
              color: w === "·" ? "var(--gold)" : "var(--umber)",
              fontWeight: 300,
            }}
          >
            {w}
          </span>
        ))}
      </div>
    </div>
  );
}
