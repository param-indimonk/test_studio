export default function Footer() {
  return (
    <footer
      className="px-8 md:px-14 py-12"
      style={{ background: "var(--slate)" }}
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <div
            className="font-display text-lg tracking-widest uppercase mb-2"
            style={{ color: "var(--bone)", fontWeight: 300, letterSpacing: "0.25em" }}
          >
            Indimonk Studio
          </div>
          <div className="text-[11px]" style={{ color: "rgba(250,247,242,0.3)" }}>
            Interior Photography · Est. 2012
          </div>
        </div>

        <div className="flex gap-10">
          {["Instagram", "Behance", "Pinterest"].map((s) => (
            <a
              key={s}
              href="#"
              className="gold-link text-[11px] uppercase tracking-[0.2em]"
              style={{ color: "rgba(250,247,242,0.45)" }}
            >
              {s}
            </a>
          ))}
        </div>

        <div className="text-[10px] uppercase tracking-[0.15em]" style={{ color: "rgba(250,247,242,0.2)" }}>
          © 2026 Indimonk Studio
        </div>
      </div>
    </footer>
  );
}
