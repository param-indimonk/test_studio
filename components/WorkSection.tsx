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
      <div className="w-16 h-px" style={{ background: "var(--gold)", opacity: 0.5 }} />
      <span
        className="mx-6 text-[9px] uppercase tracking-[0.5em]"
        style={{ color: "var(--gold)" }}
      >
        ·
      </span>
      <div className="w-16 h-px" style={{ background: "var(--gold)", opacity: 0.5 }} />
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
    <div className="px-6 md:px-14">
      <div className="max-w-7xl mx-auto pt-24 md:pt-36">
        <div
          ref={headerRef}
          className="flex items-end justify-between mb-20 md:mb-28 gap-8 flex-wrap"
        >
          <div>
            <div data-anim className="flex items-center gap-4 mb-6">
              <div className="divider-gold" />
              <span
                className="text-[10px] uppercase tracking-[0.4em]"
                style={{ color: "var(--gold)" }}
              >
                {eyebrow} · Chapter {chapter}
              </span>
            </div>
            <h2
              data-anim
              className="font-display"
              style={{
                fontSize: "clamp(2.6rem, 6.2vw, 5.4rem)",
                lineHeight: 0.98,
                fontWeight: 300,
              }}
            >
              {heading[0]}
              <br />
              <em style={{ color: "var(--umber)" }}>{heading[1]}.</em>
            </h2>
          </div>
          <div
            data-anim
            className="text-[10px] uppercase tracking-[0.3em] self-end"
            style={{ color: "var(--umber)", opacity: 0.55 }}
          >
            {projects.length} works · 2023 — 2025
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto">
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
  const stageRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  const idleRX = flipped ? 5 : -5;
  const idleRY = flipped ? -8 : 8;

  useEffect(() => {
    if (!stageRef.current) return;
    stageRef.current.style.setProperty("--rx", `${idleRX}deg`);
    stageRef.current.style.setProperty("--ry", `${idleRY}deg`);
  }, [idleRX, idleRY]);

  useEffect(() => {
    if (!slideRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(slideRef.current!.querySelectorAll("[data-reveal]"), {
        y: 90,
        opacity: 0,
        duration: 1.35,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: slideRef.current, start: "top 70%" },
      });
    });
    return () => ctx.revert();
  }, []);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - y) * 20;
    const ry = (x - 0.5) * 24;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      stageRef.current?.style.setProperty("--rx", `${rx}deg`);
      stageRef.current?.style.setProperty("--ry", `${ry}deg`);
    });
  };

  const handleLeave = () => {
    if (!stageRef.current) return;
    stageRef.current.style.setProperty("--rx", `${idleRX}deg`);
    stageRef.current.style.setProperty("--ry", `${idleRY}deg`);
  };

  return (
    <div
      ref={slideRef}
      className="min-h-screen flex items-center py-16 md:py-20"
    >
      <div
        ref={stageRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className="w-full"
        style={
          {
            perspective: "1700px",
            ["--rx" as never]: `${idleRX}deg`,
            ["--ry" as never]: `${idleRY}deg`,
          } as React.CSSProperties
        }
      >
        <div
          className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-20 items-center"
          style={{
            transformStyle: "preserve-3d",
            transform: "rotateX(var(--rx)) rotateY(var(--ry))",
            transition: "transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1)",
          }}
        >
          <div
            className={`md:col-span-5 relative ${flipped ? "md:order-2" : ""}`}
            style={{
              transform: "translateZ(40px)",
              transformStyle: "preserve-3d",
            }}
          >
            <div
              data-reveal
              className="absolute font-display select-none pointer-events-none"
              style={{
                top: "-9rem",
                left: "-1rem",
                fontSize: "clamp(9rem, 17vw, 17rem)",
                lineHeight: 1,
                color: "var(--parchment)",
                fontWeight: 300,
                transform: "translateZ(-130px)",
                opacity: 0.9,
                zIndex: 0,
              }}
            >
              {project.id}
            </div>

            <div className="relative" style={{ zIndex: 1 }}>
              <div data-reveal className="flex items-center gap-3 mb-5">
                <div className="divider-gold" />
                <span
                  className="text-[10px] uppercase tracking-[0.35em]"
                  style={{ color: "var(--gold)" }}
                >
                  {project.year} · {project.location.split(",")[1]?.trim() ?? project.location}
                </span>
              </div>

              <h3
                data-reveal
                className="font-display"
                style={{
                  fontSize: "clamp(2.4rem, 5.4vw, 4.6rem)",
                  lineHeight: 0.95,
                  color: "var(--espresso)",
                  fontWeight: 300,
                  transform: "translateZ(70px)",
                }}
              >
                {project.title}
                <br />
                <em style={{ color: "var(--umber)" }}>{project.italicWord}</em>
              </h3>

              <p
                data-reveal
                className="mt-7 max-w-md text-sm"
                style={{
                  color: "var(--umber)",
                  lineHeight: 1.85,
                  transform: "translateZ(25px)",
                }}
              >
                {project.description}
              </p>

              <div
                data-reveal
                className="mt-8 space-y-2"
                style={{ transform: "translateZ(15px)" }}
              >
                <div
                  className="text-[10px] uppercase tracking-[0.3em]"
                  style={{ color: "var(--umber)", opacity: 0.55 }}
                >
                  Materials
                </div>
                <div
                  className="text-xs"
                  style={{ color: "var(--espresso)", lineHeight: 1.7 }}
                >
                  {project.materials}
                </div>
              </div>

              <div
                data-reveal
                className="mt-10"
                style={{ transform: "translateZ(40px)" }}
              >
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
          </div>

          <div
            className={`md:col-span-7 ${flipped ? "md:order-1" : ""}`}
            data-reveal
            data-cursor
            style={{ transform: "translateZ(60px)" }}
          >
            <ProjectImage project={project} indexInPage={indexInPage} total={total} />
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectImage({
  project,
  indexInPage,
  total,
}: {
  project: Project;
  indexInPage: number;
  total: number;
}) {
  return (
    <div
      className="relative group overflow-hidden work-tile"
      style={{
        aspectRatio: "4/5",
        boxShadow:
          "0 40px 90px -30px rgba(30,23,18,0.45), 0 10px 30px -12px rgba(30,23,18,0.25)",
      }}
    >
      <img
        src={project.img}
        alt={project.title}
        className="w-full h-full object-cover transition-transform duration-[1300ms] ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-[1.07]"
        loading="lazy"
      />

      <span className="gold-sweep" />

      <span
        className="pointer-events-none absolute inset-0 transition-opacity duration-500 opacity-0 group-hover:opacity-100"
        style={{ boxShadow: "inset 0 0 0 1px rgba(201,169,110,0.55)" }}
      />

      <div
        className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 md:p-8 opacity-0 translate-y-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0"
        style={{
          background: "linear-gradient(to top, rgba(30,23,18,0.88), transparent 80%)",
        }}
      >
        <div>
          <div
            className="text-[10px] uppercase tracking-[0.35em] mb-1.5"
            style={{ color: "var(--gold)" }}
          >
            {project.location}
          </div>
          <div
            className="font-display"
            style={{ color: "var(--bone)", fontSize: "1.15rem", fontWeight: 300 }}
          >
            View the project
          </div>
        </div>
        <div
          className="font-display text-xs"
          style={{ color: "rgba(250,247,242,0.55)", letterSpacing: "0.2em" }}
        >
          {String(indexInPage).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </div>
      </div>

      <div
        className="absolute top-4 left-4 font-display text-xs"
        style={{ color: "rgba(250,247,242,0.35)", letterSpacing: "0.15em" }}
      >
        {project.id}
      </div>
    </div>
  );
}
