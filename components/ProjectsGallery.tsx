"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import gsap from "gsap";

type Category = "All" | "Interior" | "Exterior";

interface Item {
  id: string;
  type: "photo" | "video";
  category: "Interior" | "Exterior";
  title: string;
  location: string;
  img: string;
}

const ITEMS: Item[] = [
  // Interior
  {
    id: "01",
    type: "photo",
    category: "Interior",
    title: "The Amber Suite",
    location: "Mumbai, India",
    img: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=900&h=1200&auto=format&fit=crop&q=85",
  },
  {
    id: "02",
    type: "photo",
    category: "Interior",
    title: "Minimalist Retreat",
    location: "Bangalore, India",
    img: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900&h=675&auto=format&fit=crop&q=85",
  },
  {
    id: "03",
    type: "video",
    category: "Interior",
    title: "Golden Hour Walkthrough",
    location: "Delhi, India",
    img: "https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=900&h=1200&auto=format&fit=crop&q=85",
  },
  {
    id: "04",
    type: "photo",
    category: "Interior",
    title: "The Grey Loft",
    location: "New York, USA",
    img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900&h=600&auto=format&fit=crop&q=85",
  },
  {
    id: "05",
    type: "photo",
    category: "Interior",
    title: "Coastal Bedroom",
    location: "Goa, India",
    img: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=900&h=1200&auto=format&fit=crop&q=85",
  },
  {
    id: "06",
    type: "photo",
    category: "Interior",
    title: "The Grand Salon",
    location: "Jaipur, India",
    img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900&h=600&auto=format&fit=crop&q=85",
  },
  {
    id: "07",
    type: "video",
    category: "Interior",
    title: "Living in Style",
    location: "Singapore",
    img: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=900&h=675&auto=format&fit=crop&q=85",
  },
  {
    id: "08",
    type: "photo",
    category: "Interior",
    title: "The Blue Library",
    location: "Kolkata, India",
    img: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=900&h=900&auto=format&fit=crop&q=85",
  },
  {
    id: "09",
    type: "photo",
    category: "Interior",
    title: "Warm Afternoon",
    location: "London, UK",
    img: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=900&h=1200&auto=format&fit=crop&q=85",
  },

  // Exterior
  {
    id: "10",
    type: "photo",
    category: "Exterior",
    title: "Table Twelve Terrace",
    location: "Paris, France",
    img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&h=600&auto=format&fit=crop&q=85",
  },
  {
    id: "11",
    type: "video",
    category: "Exterior",
    title: "Evening Courtyard",
    location: "Mumbai, India",
    img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900&h=675&auto=format&fit=crop&q=85",
  },
  {
    id: "12",
    type: "photo",
    category: "Exterior",
    title: "Stone Façade",
    location: "Barcelona, Spain",
    img: "https://images.unsplash.com/photo-1550966871-3ed3cbe818b5?w=900&h=1200&auto=format&fit=crop&q=85",
  },
  {
    id: "13",
    type: "photo",
    category: "Exterior",
    title: "Al Fresco",
    location: "Udaipur, India",
    img: "https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=900&h=900&auto=format&fit=crop&q=85",
  },
  {
    id: "14",
    type: "photo",
    category: "Exterior",
    title: "Poolside Pavilion",
    location: "Bali, Indonesia",
    img: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=900&h=600&auto=format&fit=crop&q=85",
  },
];

const CATS: Category[] = ["All", "Interior", "Exterior"];

function getAspect(url: string): number {
  const w = url.match(/[?&]w=(\d+)/);
  const h = url.match(/[?&]h=(\d+)/);
  if (w && h) return parseInt(h[1]) / parseInt(w[1]);
  return 1;
}

function distribute(items: Item[], columnCount: number): Item[][] {
  const cols: Item[][] = Array.from({ length: columnCount }, () => []);
  const heights = new Array(columnCount).fill(0);
  for (const item of items) {
    let minIdx = 0;
    for (let i = 1; i < columnCount; i++) {
      if (heights[i] < heights[minIdx]) minIdx = i;
    }
    cols[minIdx].push(item);
    heights[minIdx] += getAspect(item.img);
  }
  return cols;
}

export default function ProjectsGallery() {
  const [active, setActive] = useState<Category>("All");
  const [displayCat, setDisplayCat] = useState<Category>("All");
  const [lightbox, setLightbox] = useState<Item | null>(null);
  const [columnCount, setColumnCount] = useState(3);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      if (w < 640) setColumnCount(1);
      else if (w < 1024) setColumnCount(2);
      else setColumnCount(3);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const filtered =
    displayCat === "All"
      ? ITEMS
      : ITEMS.filter((i) => i.category === displayCat);
  const columns = distribute(filtered, columnCount);

  const handleFilter = useCallback(
    (cat: Category) => {
      if (cat === active) return;
      setActive(cat);
      if (!gridRef.current) {
        setDisplayCat(cat);
        return;
      }
      const nodes = gridRef.current.querySelectorAll<HTMLElement>(".gal-item");
      gsap.to(nodes, {
        opacity: 0,
        y: 16,
        duration: 0.22,
        stagger: 0.02,
        ease: "power2.in",
        onComplete: () => setDisplayCat(cat),
      });
    },
    [active],
  );

  useEffect(() => {
    if (!gridRef.current) return;
    const nodes = gridRef.current.querySelectorAll<HTMLElement>(".gal-item");
    gsap.fromTo(
      nodes,
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        duration: 0.65,
        stagger: 0.07,
        ease: "power3.out",
        delay: 0.05,
      },
    );
  }, [displayCat]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section
      className="py-20 md:py-32 px-6 md:px-12 lg:px-16"
      style={{ background: "var(--parchment)" }}
    >
      {/* ── Header row ── */}
      <div className="flex items-end justify-between mb-24 md:mb-28 flex-wrap gap-6">
        <div>
          <p
            className="text-[9px] uppercase tracking-[0.35em] mb-3"
            style={{ color: "var(--gold)", opacity: 0.8 }}
          >
            Selected Works
          </p>
          <h2
            className="font-display"
            style={{
              color: "var(--espresso)",
              fontWeight: 300,
              fontSize: "clamp(2rem, 4vw, 3.25rem)",
              lineHeight: 1.05,
              letterSpacing: "-0.01em",
            }}
          >
            Our Portfolio
          </h2>
        </div>

        {/* ── Filter pills ── */}
        <div className="flex items-center gap-2">
          {CATS.map((cat) => (
            <button
              key={cat}
              onClick={() => handleFilter(cat)}
              className="relative px-5 py-2 text-[10px] uppercase tracking-[0.22em] transition-all duration-400 rounded-full"
              style={{
                color: active === cat ? "var(--parchment)" : "var(--umber)",
                background: active === cat ? "var(--espresso)" : "transparent",
                border: `1px solid ${active === cat ? "var(--espresso)" : "rgba(90,70,55,0.2)"}`,
                fontWeight: 400,
                cursor: "none",
              }}
            >
              {cat}
            </button>
          ))}
          <span
            className="ml-4 text-[9px] uppercase tracking-[0.25em]"
            style={{ color: "var(--umber)", opacity: 0.35 }}
          >
            {filtered.length} {filtered.length === 1 ? "work" : "works"}
          </span>
        </div>
      </div>

      {/* ── Grid ── */}
      <div ref={gridRef} className="flex gap-4 items-start">
        {columns.map((col, i) => (
          <div key={i} className="flex-1 min-w-0 flex flex-col gap-4">
            {col.map((item) => (
              <div key={item.id} className="gal-item">
                <MediaCard item={item} onClick={() => setLightbox(item)} />
              </div>
            ))}
          </div>
        ))}
      </div>

      {lightbox && (
        <Lightbox item={lightbox} onClose={() => setLightbox(null)} />
      )}
    </section>
  );
}

/* ─── Media card ─────────────────────────────────────────────── */

function MediaCard({ item, onClick }: { item: Item; onClick: () => void }) {
  return (
    <div
      className="relative group overflow-hidden"
      onClick={onClick}
      data-cursor
      style={{ cursor: "none" }}
    >
      <img
        src={item.img}
        alt={item.title}
        className="w-full h-auto block transition-transform duration-[1000ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-[1.05]"
        loading="lazy"
      />

      {/* Play icon for video */}
      {item.type === "video" && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center transition-all duration-400 group-hover:scale-110"
            style={{
              background: "rgba(201,169,110,0.88)",
              backdropFilter: "blur(6px)",
            }}
          >
            <div
              style={{
                width: 0,
                height: 0,
                borderTop: "8px solid transparent",
                borderBottom: "8px solid transparent",
                borderLeft: "14px solid var(--espresso)",
                marginLeft: "4px",
              }}
            />
          </div>
        </div>
      )}

      {/* Hover overlay */}
      <div
        className="absolute inset-0 flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background:
            "linear-gradient(to top, rgba(28,20,14,0.9) 0%, rgba(28,20,14,0.2) 45%, transparent 70%)",
        }}
      >
        <div className="flex items-center gap-2 mb-2">
          <span
            className="text-[8px] uppercase tracking-[0.32em]"
            style={{ color: "var(--gold)" }}
          >
            {item.category}
          </span>
          {item.type === "video" && (
            <span
              className="text-[8px] uppercase tracking-[0.22em]"
              style={{ color: "rgba(201,169,110,0.5)" }}
            >
              · Reel
            </span>
          )}
        </div>
        <div
          className="font-display"
          style={{
            color: "var(--bone)",
            fontWeight: 300,
            fontSize: "1.35rem",
            lineHeight: 1.1,
          }}
        >
          {item.title}
        </div>
        <div
          className="text-[10px] mt-1.5 tracking-wide"
          style={{ color: "rgba(250,247,242,0.4)" }}
        >
          {item.location}
        </div>
      </div>

      {/* Item number */}
      <div
        className="absolute top-4 left-4 font-display text-[11px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ color: "rgba(250,247,242,0.3)", letterSpacing: "0.12em" }}
      >
        {item.id}
      </div>
    </div>
  );
}

/* ─── Lightbox ──────────────────────────────────────────────── */

function Lightbox({ item, onClose }: { item: Item; onClose: () => void }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline();
    tl.fromTo(
      wrapRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.35, ease: "power2.out" },
    ).fromTo(
      imgRef.current,
      { y: 32, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.55, ease: "power3.out" },
      "-=0.15",
    );
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const close = () => {
    gsap.to(wrapRef.current, {
      opacity: 0,
      duration: 0.22,
      ease: "power2.in",
      onComplete: onClose,
    });
  };

  return (
    <div
      ref={wrapRef}
      className="fixed inset-0 z-[200] flex items-center justify-center p-6 md:p-16"
      style={{ background: "rgba(28,20,14,0.97)" }}
      onClick={close}
    >
      {/* × button */}
      <button
        onClick={close}
        className="absolute top-6 right-8"
        style={{
          color: "rgba(250,247,242,0.4)",
          fontSize: "2rem",
          fontWeight: 200,
          cursor: "none",
          lineHeight: 1,
        }}
        aria-label="Close"
      >
        ×
      </button>

      <div
        ref={imgRef}
        className="relative w-full"
        style={{ maxWidth: "min(1100px, 90vw)", opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative overflow-hidden">
          <img
            src={item.img}
            alt={item.title}
            className="w-full h-auto block mx-auto"
            style={{ maxHeight: "76vh", objectFit: "contain" }}
          />

          {item.type === "video" && (
            <div
              className="absolute inset-0 flex flex-col items-center justify-center gap-5"
              style={{ background: "rgba(28,20,14,0.58)" }}
            >
              <div
                className="w-24 h-24 rounded-full flex items-center justify-center"
                style={{
                  border: "1px solid var(--gold)",
                  background: "rgba(201,169,110,0.1)",
                }}
              >
                <div
                  style={{
                    width: 0,
                    height: 0,
                    borderTop: "13px solid transparent",
                    borderBottom: "13px solid transparent",
                    borderLeft: "23px solid var(--gold)",
                    marginLeft: "6px",
                  }}
                />
              </div>
              <span
                className="text-[9px] uppercase tracking-[0.35em]"
                style={{ color: "rgba(201,169,110,0.6)" }}
              >
                Video Preview
              </span>
            </div>
          )}
        </div>

        {/* Caption */}
        <div className="mt-8 flex items-start justify-between gap-8">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="divider-gold" />
              <span
                className="text-[8px] uppercase tracking-[0.35em]"
                style={{ color: "var(--gold)" }}
              >
                {item.category}
              </span>
            </div>
            <div
              className="font-display"
              style={{
                color: "var(--bone)",
                fontWeight: 300,
                fontSize: "clamp(1.6rem, 3vw, 2.75rem)",
                lineHeight: 1.05,
              }}
            >
              {item.title}
            </div>
            <div
              className="text-xs mt-2.5 tracking-wider"
              style={{ color: "rgba(250,247,242,0.3)" }}
            >
              {item.location}
            </div>
          </div>

          <button
            onClick={close}
            className="text-[9px] uppercase tracking-[0.28em] gold-link self-end whitespace-nowrap"
            style={{ color: "rgba(250,247,242,0.35)", cursor: "none" }}
          >
            Close · Esc
          </button>
        </div>
      </div>
    </div>
  );
}
