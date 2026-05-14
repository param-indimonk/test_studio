"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Project = {
  id: string;
  title: string;
  italicWord: string;
  location: string;
  year: string;
  materials: string;
  description: string;
  img: string;
};

const INTERIOR: Project[] = [
  {
    id: "01",
    title: "The Amber",
    italicWord: "Residence",
    location: "Mumbai, India",
    year: "2024",
    materials: "Travertine · Burnished brass · Indian rosewood",
    description:
      "A pied-à-terre carved from a single floor of a colonial-era building, where afternoon light is the principal material.",
    img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1400&auto=format&fit=crop&q=85",
  },
  {
    id: "02",
    title: "Studio",
    italicWord: "Verandah",
    location: "Bangalore, India",
    year: "2023",
    materials: "Lime plaster · Teak · Cane",
    description:
      "A working studio for a textile atelier — long verandahs, deep shade, and rooms that breathe with the season.",
    img: "https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=1400&auto=format&fit=crop&q=85",
  },
  {
    id: "03",
    title: "Penthouse",
    italicWord: "Greys",
    location: "New York, USA",
    year: "2024",
    materials: "Honed limestone · Oak · Smoked oak",
    description:
      "Twenty floors above the city — a restrained palette, monastic proportions, and a quiet that surprises the visitor.",
    img: "https://images.unsplash.com/photo-1616137422495-1e9e46e2aa77?w=1400&auto=format&fit=crop&q=85",
  },
];

const EXTERIOR: Project[] = [
  {
    id: "04",
    title: "Maison",
    italicWord: "Dune",
    location: "Amalfi Coast, Italy",
    year: "2025",
    materials: "Lime-washed stone · Olive · Linen",
    description:
      "A cliffside guesthouse shaped to the rock — terraces that read as continuations of the landscape, never additions.",
    img: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1400&auto=format&fit=crop&q=85",
  },
  {
    id: "05",
    title: "The White",
    italicWord: "Pavilion",
    location: "Udaipur, India",
    year: "2023",
    materials: "Hand-trowelled lime · Marble · Brass",
    description:
      "A retreat poised at the edge of a lake — long colonnades, water on three sides, a sentence said softly.",
    img: "https://images.unsplash.com/photo-1629079447777-1e605162dc8d?w=1400&auto=format&fit=crop&q=85",
  },
  {
    id: "06",
    title: "Glass",
    italicWord: "Court",
    location: "Lisbon, Portugal",
    year: "2024",
    materials: "Steel · Glass · Stone",
    description:
      "A courtyard house framed in steel and glass, sited around an old olive tree the clients refused to cut.",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1400&auto=format&fit=crop&q=85",
  },
];

export default function WorkSection() {
  return (
    <section id="work" style={{ background: "var(--bone)" }}>
      <ShowcaseStrip
        eyebrow="Interior"
        chapter="I"
        heading={["A decade of", "quiet rooms"]}
        projects={INTERIOR}
        startIndex={0}
        total={INTERIOR.length + EXTERIOR.length}
      />
      <ChapterDivider />
      <ShowcaseStrip
        eyebrow="Exterior"
        chapter="II"
        heading={["Where light meets", "open air"]}
        projects={EXTERIOR}
        startIndex={INTERIOR.length}
        total={INTERIOR.length + EXTERIOR.length}
      />
    </section>
  );
}

function ChapterDivider() {
  return (
    <div className="flex items-center justify-center py-20 md:py-28">
      <div className="w-16 h-px" style={{ background: "var(--gold)", opacity: 0.45 }} />
      <span className="mx-6 text-[9px] uppercase tracking-[0.5em]" style={{ color: "var(--gold)" }}>
        ·
      </span>
      <div className="w-16 h-px" style={{ background: "var(--gold)", opacity: 0.45 }} />
    </div>
  );
}

function ShowcaseStrip({
  eyebrow,
  chapter,
  heading,
  projects,
  startIndex,
  total,
}: {
  eyebrow: string;
  chapter: string;
  heading: [string, string];
  projects: Project[];
  startIndex: number;
  total: number;
}) {
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!headerRef.current) return;
      gsap.from(headerRef.current.querySelectorAll("[data-anim]"), {
        y: 50,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        stagger: 0.14,
        scrollTrigger: { trigger: headerRef.current, start: "top 75%" },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div>
      {/* Section header — padded */}
      <div className="px-8 md:px-14">
        <div className="max-w-7xl mx-auto pt-24 md:pt-36">
          <div
            ref={headerRef}
            className="flex items-end justify-between mb-20 md:mb-28 gap-8 flex-wrap"
          >
            <div>
              <div data-anim className="flex items-center gap-4 mb-6">
                <div className="divider-gold" />
                <span className="text-[10px] uppercase tracking-[0.4em]" style={{ color: "var(--gold)" }}>
                  {eyebrow} · Chapter {chapter}
                </span>
              </div>
              <h2
                data-anim
                className="font-display"
                style={{ fontSize: "clamp(2.6rem, 6.2vw, 5.4rem)", lineHeight: 0.98, fontWeight: 300 }}
              >
                {heading[0]}
                <br />
                <em style={{ color: "var(--umber)" }}>{heading[1]}.</em>
              </h2>
            </div>
            <div
              data-anim
              className="text-[10px] uppercase tracking-[0.3em] self-end"
              style={{ color: "var(--umber)", opacity: 0.5 }}
            >
              {projects.length} works · 2023 — 2025
            </div>
          </div>
        </div>
      </div>

      {/* Slides — full viewport width so image bleeds to edge */}
      <div>
        {projects.map((p, i) => (
          <ProjectSlide
            key={p.id}
            project={p}
            flipped={i % 2 === 1}
            indexInPage={startIndex + i + 1}
            total={total}
          />
        ))}
      </div>
    </div>
  );
}

function ProjectSlide({
  project,
  flipped,
  indexInPage,
  total,
}: {
  project: Project;
  flipped: boolean;
  indexInPage: number;
  total: number;
}) {
  const slideRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(slideRef.current!.querySelectorAll("[data-reveal]"), {
        y: 70,
        opacity: 0,
        duration: 1.25,
        ease: "power3.out",
        stagger: 0.09,
        scrollTrigger: { trigger: slideRef.current, start: "top 72%" },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={slideRef}
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: "var(--bone)" }}
    >
      {/* Ghost project number — absolutely behind everything */}
      <div
        className="absolute inset-y-0 flex items-center select-none pointer-events-none"
        style={{
          [flipped ? "right" : "left"]: "3rem",
          zIndex: 0,
        }}
      >
        <span
          className="font-display"
          style={{
            fontSize: "clamp(16rem, 26vw, 30rem)",
            lineHeight: 1,
            fontWeight: 300,
            color: "var(--parchment)",
            letterSpacing: "-0.04em",
          }}
        >
          {project.id}
        </span>
      </div>

      {/* Layout: text + image side by side, image bleeds to edge */}
      <div
        className={`relative w-full flex items-center ${flipped ? "flex-row-reverse" : ""} gap-0`}
        style={{ zIndex: 1 }}
      >
        {/* Text column */}
        <div
          className={`flex-shrink-0 w-full md:w-[44%] px-8 md:px-16 py-20 relative`}
          style={{ zIndex: 10 }}
        >
          <div data-reveal className="flex items-center gap-3 mb-6">
            <div className="divider-gold" />
            <span className="text-[10px] uppercase tracking-[0.35em]" style={{ color: "var(--gold)" }}>
              {project.year} · {project.location.split(",")[1]?.trim() ?? project.location}
            </span>
          </div>

          {/* Title — large, bleeds right into image on desktop */}
          <h3
            data-reveal
            className="font-display"
            style={{
              fontSize: "clamp(2.8rem, 5.8vw, 5.2rem)",
              lineHeight: 0.93,
              color: "var(--espresso)",
              fontWeight: 300,
              whiteSpace: "nowrap",
            }}
          >
            {project.title}
            <br />
            <em style={{ color: "var(--umber)" }}>{project.italicWord}</em>
          </h3>

          <p
            data-reveal
            className="mt-7 text-sm max-w-sm"
            style={{ color: "var(--umber)", lineHeight: 1.85 }}
          >
            {project.description}
          </p>

          <div data-reveal className="mt-7 space-y-1.5">
            <div
              className="text-[10px] uppercase tracking-[0.3em]"
              style={{ color: "var(--umber)", opacity: 0.5 }}
            >
              Materials
            </div>
            <div className="text-xs" style={{ color: "var(--espresso)", lineHeight: 1.7 }}>
              {project.materials}
            </div>
          </div>

          <div data-reveal className="mt-9">
            <a
              href="#"
              className="gold-link text-xs uppercase tracking-[0.25em] inline-flex items-center gap-3"
              style={{ color: "var(--espresso)" }}
            >
              <span>Read the case study</span>
              <span style={{ color: "var(--gold)" }}>→</span>
            </a>
          </div>
        </div>

        {/* Image column — bleeds to page edge, overlaps text column via negative margin */}
        <div
          data-reveal
          data-cursor
          className={`hidden md:block flex-shrink-0 relative group overflow-hidden`}
          style={{
            width: "62%",
            aspectRatio: "16/11",
            marginLeft: flipped ? 0 : "-6%",
            marginRight: flipped ? "-6%" : 0,
            zIndex: 5,
          }}
        >
          <img
            src={project.img}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-[1300ms] ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-[1.07]"
            loading="lazy"
          />

          {/* Gradient fade on inner edge — blends image into text/bg */}
          <div
            className="absolute inset-y-0 pointer-events-none"
            style={{
              [flipped ? "right" : "left"]: 0,
              width: "160px",
              background: `linear-gradient(to ${flipped ? "left" : "right"}, var(--bone), transparent)`,
              zIndex: 2,
            }}
          />

          {/* Gold sweep on hover */}
          <span className="gold-sweep" style={{ zIndex: 3 }} />

          {/* Gold border trace on hover */}
          <span
            className="pointer-events-none absolute inset-0 transition-opacity duration-500 opacity-0 group-hover:opacity-100"
            style={{ boxShadow: "inset 0 0 0 1px rgba(201,169,110,0.5)", zIndex: 3 }}
          />

          {/* Bottom label — rises on hover */}
          <div
            className="absolute inset-x-0 bottom-0 flex items-end justify-between px-7 py-6 translate-y-2 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
            style={{
              background: "linear-gradient(to top, rgba(30,23,18,0.82), transparent 80%)",
              zIndex: 3,
            }}
          >
            <div>
              <div
                className="text-[10px] uppercase tracking-[0.35em] mb-1"
                style={{ color: "var(--gold)" }}
              >
                {project.location}
              </div>
              <div className="font-display" style={{ color: "var(--bone)", fontSize: "1.1rem", fontWeight: 300 }}>
                View the project
              </div>
            </div>
            <div
              className="font-display text-xs"
              style={{ color: "rgba(250,247,242,0.5)", letterSpacing: "0.2em" }}
            >
              {String(indexInPage).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </div>
          </div>

          {/* Top-left project id */}
          <div
            className="absolute top-5 left-5 font-display text-xs pointer-events-none"
            style={{ color: "rgba(250,247,242,0.35)", letterSpacing: "0.15em", zIndex: 3 }}
          >
            {project.id}
          </div>
        </div>

        {/* Mobile image — full width, no overlap */}
        <div
          data-reveal
          data-cursor
          className="md:hidden w-full relative group overflow-hidden mx-8"
          style={{ aspectRatio: "4/3", marginTop: "2rem" }}
        >
          <img
            src={project.img}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-[1300ms] ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-[1.06]"
            loading="lazy"
          />
          <span className="gold-sweep" />
        </div>
      </div>

      {/* Thin bottom rule — visual slide separator */}
      <div
        className="absolute bottom-0 left-8 right-8 h-px"
        style={{ background: "var(--parchment)" }}
      />
    </div>
  );
}
