import { Link } from "@tanstack/react-router";

export function SiteNav() {
  return (
    <nav className="fixed top-0 left-0 z-50 flex w-full items-start justify-between px-6 py-6 mix-blend-difference pointer-events-none">
      <Link
        to="/"
        className="pointer-events-auto font-mono text-[10px] uppercase tracking-[0.25em] text-white hover:text-yellow"
      >
        ◉ Available · 2026
      </Link>
      <div className="pointer-events-auto flex gap-6 font-mono text-[10px] uppercase tracking-[0.25em]">
        <Link to="/" className="text-white hover:text-fuchsia" activeOptions={{ exact: true }} activeProps={{ className: "text-fuchsia" }}>
          Resume
        </Link>
        <Link to="/portfolio" className="text-white hover:text-yellow" activeProps={{ className: "text-yellow" }}>
          Portfolio
        </Link>
        <a href="#contact" className="text-white hover:text-cobalt">
          Contact
        </a>
      </div>
    </nav>
  );
}
