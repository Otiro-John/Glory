import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { label: "About", href: "#about" },
  { label: "Story", href: "#teach" },
  { label: "Work With Me", href: "#program" },
  { label: "Community", href: "#signup" },
  { label: "Contact", href: "#footer" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/95 backdrop-blur shadow-[0_4px_20px_-12px_rgba(28,20,16,0.2)]" : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
        <a href="#top" className="font-display text-2xl font-semibold text-plum tracking-tight">
          Glory<span className="text-terracotta">.</span>
        </a>

        <ul className="hidden md:flex items-center gap-8 font-mono text-[11px] uppercase tracking-[0.2em] text-ink">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-plum transition-colors">{l.label}</a>
            </li>
          ))}
        </ul>

        <a
          href="#signup"
          className="hidden md:inline-flex btn-shimmer items-center bg-plum text-primary-foreground px-5 py-2.5 rounded-full text-sm font-medium hover:bg-plum/90 transition"
        >
          Join The Community
        </a>

        <button className="md:hidden text-ink" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-background border-t border-border px-6 py-6 space-y-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block font-mono text-sm uppercase tracking-widest text-ink hover:text-plum"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#signup"
            onClick={() => setOpen(false)}
            className="block text-center bg-plum text-primary-foreground px-5 py-3 rounded-full text-sm font-medium"
          >
            Join The Community
          </a>
        </div>
      )}
    </header>
  );
}
