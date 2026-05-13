"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";

export default function Nav() {
  const navRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const overDark = pathname === "/";
  const isHome = pathname === "/";

  useEffect(() => {
    gsap.fromTo(
      navRef.current,
      { y: -20, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: "power3.out", delay: isHome ? 0 : 0.3 }
    );

    let removeIntroListener: (() => void) | undefined;

    // On the home page the logo is "handed off" from the Intro animation,
    // so keep it hidden until the intro finishes and then fade it in.
    if (isHome && logoRef.current) {
      gsap.set(logoRef.current, { opacity: 0 });
      const reveal = () => {
        gsap.to(logoRef.current, { opacity: 1, duration: 0.5, ease: "power2.out" });
      };
      window.addEventListener("intro:done", reveal, { once: true });
      const fallback = window.setTimeout(reveal, 6000);
      removeIntroListener = () => {
        window.removeEventListener("intro:done", reveal);
        window.clearTimeout(fallback);
      };
    }

    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      removeIntroListener?.();
    };
  }, [isHome]);

  const links = [
    { label: "Work", href: "/#work" },
    { label: "Projects", href: "/projects" },
    { label: "About", href: "/#about" },
    { label: "Services", href: "/#services" },
    { label: "Contact", href: "/#contact" },
  ];

  return (
    <>
      <nav
        ref={navRef}
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5 md:px-14 transition-all duration-700"
        style={{
          backgroundColor: scrolled ? "var(--slate)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
        }}
      >
        {/* Logo */}
        <a
          ref={logoRef}
          href="/"
          data-nav-logo
          className="font-display text-xl tracking-widest uppercase"
          style={{
            color: scrolled ? "var(--bone)" : overDark ? "var(--bone)" : "var(--espresso)",
            fontWeight: 300,
            letterSpacing: "0.25em",
          }}
        >
          Indimonk
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex gap-10 list-none">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                className="gold-link text-xs uppercase tracking-widest"
                style={{
                  color: scrolled ? "var(--bone)" : overDark ? "var(--bone)" : "var(--umber)",
                  fontWeight: 300,
                  letterSpacing: "0.2em",
                }}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 w-6"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          style={{ cursor: "none" }}
        >
          <span
            className="block h-px w-full transition-all duration-300"
            style={{
              background: scrolled ? "var(--bone)" : overDark ? "var(--bone)" : "var(--espresso)",
              transform: menuOpen ? "rotate(45deg) translateY(8px)" : "none",
            }}
          />
          <span
            className="block h-px w-full transition-all duration-300"
            style={{
              background: scrolled ? "var(--bone)" : overDark ? "var(--bone)" : "var(--espresso)",
              opacity: menuOpen ? 0 : 1,
            }}
          />
          <span
            className="block h-px w-full transition-all duration-300"
            style={{
              background: scrolled ? "var(--bone)" : overDark ? "var(--bone)" : "var(--espresso)",
              transform: menuOpen ? "rotate(-45deg) translateY(-8px)" : "none",
            }}
          />
        </button>
      </nav>

      {/* Mobile menu overlay */}
      <div
        className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-10 md:hidden transition-all duration-500"
        style={{
          background: "var(--slate)",
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "all" : "none",
        }}
      >
        {links.map((l) => (
          <a
            key={l.label}
            href={l.href}
            onClick={() => setMenuOpen(false)}
            className="font-display text-5xl"
            style={{ color: "var(--bone)", fontWeight: 300 }}
          >
            {l.label}
          </a>
        ))}
      </div>
    </>
  );
}
