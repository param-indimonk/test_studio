"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import gsap from "gsap";

type Category = "All" | "Rooms" | "Restaurant" | "Drawing Room";

interface Item {
  id: string;
  type: "photo" | "video";
  category: "Rooms" | "Restaurant" | "Drawing Room";
  title: string;
  location: string;
  img: string;
}

const ITEMS: Item[] = [
  // Rooms
  {
    id: "01", type: "photo", category: "Rooms",
    title: "The Amber Suite", location: "Mumbai, India",
    img: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&h=1067&auto=format&fit=crop&q=80",
  },
  {
    id: "02", type: "photo", category: "Rooms",
    title: "Minimalist Retreat", location: "Bangalore, India",
    img: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&h=600&auto=format&fit=crop&q=80",
  },
  {
    id: "03", type: "video", category: "Rooms",
    title: "Golden Hour Walkthrough", location: "Delhi, India",
    img: "https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=800&h=1067&auto=format&fit=crop&q=80",
  },
  {
    id: "04", type: "photo", category: "Rooms",
    title: "The Grey Loft", location: "New York, USA",
    img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&h=533&auto=format&fit=crop&q=80",
  },
  {
    id: "05", type: "photo", category: "Rooms",
    title: "Coastal Bedroom", location: "Goa, India",
    img: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&h=1067&auto=format&fit=crop&q=80",
  },

  // Restaurant
  {
    id: "06", type: "photo", category: "Restaurant",
    title: "Table Twelve", location: "Paris, France",
    img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=533&auto=format&fit=crop&q=80",
  },
  {
    id: "07", type: "video", category: "Restaurant",
    title: "Evening Service", location: "Mumbai, India",
    img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&auto=format&fit=crop&q=80",
  },
  {
    id: "08", type: "photo", category: "Restaurant",
    title: "The Cellar Bar", location: "Barcelona, Spain",
    img: "https://images.unsplash.com/photo-1550966871-3ed3cbe818b5?w=800&h=1067&auto=format&fit=crop&q=80",
  },
  {
    id: "09", type: "photo", category: "Restaurant",
    title: "Al Fresco", location: "Udaipur, India",
    img: "https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=800&h=800&auto=format&fit=crop&q=80",
  },

  // Drawing Room
  {
    id: "10", type: "photo", category: "Drawing Room",
    title: "The Grand Salon", location: "Jaipur, India",
    img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&h=533&auto=format&fit=crop&q=80",
  },
  {
    id: "11", type: "photo", category: "Drawing Room",
    title: "Warm Afternoon", location: "London, UK",
    img: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&h=1067&auto=format&fit=crop&q=80",
  },
  {
    id: "12", type: "video", category: "Drawing Room",
    title: "Living in Style", location: "Singapore",
    img: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=800&h=600&auto=format&fit=crop&q=80",
  },
  {
    id: "13", type: "photo", category: "Drawing Room",
    title: "The Blue Library", location: "Kolkata, India",
    img: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&h=800&auto=format&fit=crop&q=80",
  },
];

const CATS: Category[] = ["All", "Rooms", "Restaurant", "Drawing Room"];

export default function ProjectsGallery() {
  const [active, setActive] = useState<Category>("All");
  const [displayCat, setDisplayCat] = useState<Category>("All");
  const [lightbox, setLightbox] = useState<Item | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const filtered = displayCat === "All" ? ITEMS : ITEMS.filter((i) => i.category === displayCat);

  const handleFilter = useCallback(
    (cat: Category) => {
      if (cat === active) return;
      setActive(cat);
      if (!gridRef.current) { setDisplayCat(cat); return; }
      const nodes = gridRef.current.querySelectorAll<HTMLElement>(".gal-item");
      gsap.to(nodes, {
        opacity: 0, y: 14, duration: 0.22, stagger: 0.025, ease: "power2.in",
        onComplete: () => setDisplayCat(cat),
      });
    },
    [active]
  );

  useEffect(() => {
    if (!gridRef.current) return;
    const nodes = gridRef.current.querySelectorAll<HTMLElement>(".gal-item");
    gsap.fromTo(
      nodes,
      { opacity: 0, y: 22 },
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.065, ease: "power3.out", delay: 0.05 }
    );
  }, [displayCat]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setLightbox(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section
      className="py-16 md:py-24 px-8 md:px-14"
      style={{ background: "var(--parchment)" }}
    >
      <div className="max-w-7xl mx-auto">

        {/* ── Filter bar ── */}
        <div className="flex items-center gap-6 md:gap-10 mb-14 flex-wrap">
          {CATS.map((cat) => (
            <button
              key={cat}
              onClick={() => handleFilter(cat)}
              className="relative text-xs uppercase tracking-[0.22em] pb-1 transition-colors duration-300"
              style={{
                color: active === cat ? "var(--espresso)" : "var(--umber)",
                fontWeight: active === cat ? 400 : 300,
                opacity: active === cat ? 1 : 0.5,
                cursor: "none",
              }}
            >
              {cat}
              <span
                className="absolute bottom-0 left-0 h-px transition-all duration-500"
                style={{
                  width: active === cat ? "100%" : "0%",
                  background: "var(--gold)",
                }}
              />
            </button>
          ))}
          <span
            className="ml-auto text-[10px] uppercase tracking-[0.25em]"
            style={{ color: "var(--umber)", opacity: 0.32 }}
          >
            {filtered.length} {filtered.length === 1 ? "work" : "works"}
          </span>
        </div>

        {/* ── Masonry grid ── */}
        <div
          ref={gridRef}
          className="columns-1 md:columns-2 lg:columns-3"
          style={{ columnGap: "1.25rem" }}
        >
          {filtered.map((item) => (
            <div key={item.id} className="gal-item break-inside-avoid mb-5">
              <MediaCard item={item} onClick={() => setLightbox(item)} />
            </div>
          ))}
        </div>
      </div>

      {lightbox && <Lightbox item={lightbox} onClose={() => setLightbox(null)} />}
    </section>
  );
}

/* ─── Media card ────────────────────────────────────────────── */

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
        className="w-full h-auto block transition-transform duration-[900ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-[1.04]"
        loading="lazy"
      />

      {/* Play icon for video items */}
      {item.type === "video" && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110"
            style={{ background: "rgba(201,169,110,0.9)", backdropFilter: "blur(4px)" }}
          >
            <div
              style={{
                width: 0, height: 0,
                borderTop: "7px solid transparent",
                borderBottom: "7px solid transparent",
                borderLeft: "12px solid var(--espresso)",
                marginLeft: "3px",
              }}
            />
          </div>
        </div>
      )}

      {/* Hover overlay */}
      <div
        className="absolute inset-0 flex flex-col justify-end p-5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: "linear-gradient(to top, rgba(30,23,18,0.88) 0%, transparent 55%)" }}
      >
        <div className="flex items-center gap-2.5 mb-1.5">
          <span className="text-[9px] uppercase tracking-[0.28em]" style={{ color: "var(--gold)" }}>
            {item.category}
          </span>
          {item.type === "video" && (
            <span className="text-[9px] uppercase tracking-[0.2em]" style={{ color: "rgba(201,169,110,0.55)" }}>
              · Reel
            </span>
          )}
        </div>
        <div
          className="font-display"
          style={{ color: "var(--bone)", fontWeight: 300, fontSize: "1.3rem", lineHeight: 1.1 }}
        >
          {item.title}
        </div>
        <div className="text-[10px] mt-1" style={{ color: "rgba(250,247,242,0.45)" }}>
          {item.location}
        </div>
      </div>

      {/* Item number */}
      <div
        className="absolute top-3 left-3 font-display text-[11px]"
        style={{ color: "rgba(250,247,242,0.22)", letterSpacing: "0.1em" }}
      >
        {item.id}
      </div>
    </div>
  );
}

/* ─── Lightbox ───────────────────────────────────────────────── */

function Lightbox({ item, onClose }: { item: Item; onClose: () => void }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline();
    tl.fromTo(wrapRef.current, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power2.out" })
      .fromTo(imgRef.current, { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" }, "-=0.15");
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const close = () => {
    gsap.to(wrapRef.current, {
      opacity: 0, duration: 0.22, ease: "power2.in",
      onComplete: onClose,
    });
  };

  return (
    <div
      ref={wrapRef}
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-12"
      style={{ background: "rgba(30,23,18,0.96)" }}
      onClick={close}
    >
      {/* × button */}
      <button
        onClick={close}
        className="absolute top-5 right-6"
        style={{ color: "rgba(250,247,242,0.45)", fontSize: "1.75rem", fontWeight: 200, cursor: "none", lineHeight: 1 }}
        aria-label="Close"
      >
        ×
      </button>

      <div
        ref={imgRef}
        className="relative max-w-5xl w-full"
        onClick={(e) => e.stopPropagation()}
        style={{ opacity: 0 }}
      >
        {/* Image */}
        <div className="relative overflow-hidden">
          <img
            src={item.img}
            alt={item.title}
            className="w-full h-auto block"
            style={{ maxHeight: "78vh", objectFit: "contain", margin: "0 auto" }}
          />

          {/* Video overlay */}
          {item.type === "video" && (
            <div
              className="absolute inset-0 flex flex-col items-center justify-center gap-4"
              style={{ background: "rgba(30,23,18,0.62)" }}
            >
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center"
                style={{ border: "1px solid var(--gold)", background: "rgba(201,169,110,0.12)" }}
              >
                <div
                  style={{
                    width: 0, height: 0,
                    borderTop: "11px solid transparent",
                    borderBottom: "11px solid transparent",
                    borderLeft: "20px solid var(--gold)",
                    marginLeft: "5px",
                  }}
                />
              </div>
              <span
                className="text-[10px] uppercase tracking-[0.3em]"
                style={{ color: "rgba(201,169,110,0.65)" }}
              >
                Video Preview
              </span>
            </div>
          )}
        </div>

        {/* Caption */}
        <div className="mt-6 flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="divider-gold" />
              <span className="text-[9px] uppercase tracking-[0.3em]" style={{ color: "var(--gold)" }}>
                {item.category}
              </span>
            </div>
            <div
              className="font-display"
              style={{ color: "var(--bone)", fontWeight: 300, fontSize: "clamp(1.5rem,3vw,2.5rem)", lineHeight: 1.05 }}
            >
              {item.title}
            </div>
            <div className="text-xs mt-2" style={{ color: "rgba(250,247,242,0.35)" }}>
              {item.location}
            </div>
          </div>

          <button
            onClick={close}
            className="text-[9px] uppercase tracking-[0.25em] gold-link self-end"
            style={{ color: "rgba(250,247,242,0.4)", cursor: "none" }}
          >
            Close · Esc
          </button>
        </div>
      </div>
    </div>
  );
}
