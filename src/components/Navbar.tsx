import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { LoomLogo } from "./LoomLogo";

const GITHUB = "https://github.com/toshalkumbhar8979-design/loomcode";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const linkClass =
    "text-sm text-brand-dark tracking-wide uppercase hover:opacity-70 transition-opacity";

  return (
    <nav
      className={`nav fixed top-0 left-0 right-0 z-50 transition duration-300 ${
        scrolled ? "bg-brand-cream/90 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="relative flex items-center h-16 md:h-20">
          <div className="hidden md:flex items-center gap-8 animate-fade-down stagger-1">
            <Link to="/#loop" className={`${linkClass} flex items-center gap-1`}>
              Loop
              <ChevronDown className="w-3.5 h-3.5" />
            </Link>
            <Link to="/#modes" className={linkClass}>
              Modes
            </Link>
            <NavLink to="/docs" className={linkClass}>
              Docs
            </NavLink>
            <NavLink
              to="/beta"
              className={`${linkClass} inline-flex items-center gap-1.5`}
            >
              Beta
              <span className="rounded-full border border-brand-green/40 bg-brand-green/10 px-1.5 py-px text-[0.55rem] font-semibold tracking-[0.12em] text-brand-green normal-case">
                new
              </span>
            </NavLink>
          </div>

          <Link
            to="/"
            className="logo-ascii absolute left-1/2 -translate-x-1/2 animate-fade-down stagger-2"
          >
            <LoomLogo />
          </Link>

          <a
            href={GITHUB}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center ml-auto px-5 py-2.5 bg-brand-dark text-white text-sm tracking-wide uppercase rounded-full hover:bg-brand-green transition-colors animate-fade-down stagger-3"
          >
            GitHub
          </a>

          <button
            type="button"
            className="relative md:hidden ml-auto z-50 w-10 h-10"
            aria-label="Toggle menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span
              className={`absolute left-2 top-[6px] w-6 h-[2px] bg-brand-dark rounded transition-all duration-300 ease-[cubic-bezier(0.68,-0.55,0.27,1.55)] ${
                open ? "rotate-45 translate-y-[5px]" : ""
              }`}
            />
            <span
              className={`absolute left-2 top-[13px] w-6 h-[2px] bg-brand-dark rounded transition-all duration-300 ease-[cubic-bezier(0.68,-0.55,0.27,1.55)] ${
                open ? "-rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>

      <div
        className={`md:hidden fixed inset-0 bg-brand-cream z-40 transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className={`flex flex-col items-center justify-center h-full gap-8 transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] delay-100 ${
            open ? "translate-y-0 opacity-100" : "-translate-y-8 opacity-0"
          }`}
        >
          <Link to="/#loop" className="text-3xl text-brand-dark tracking-tight">
            Loop
          </Link>
          <Link to="/#modes" className="text-3xl text-brand-dark tracking-tight">
            Modes
          </Link>
          <Link to="/docs" className="text-3xl text-brand-dark tracking-tight">
            Docs
          </Link>
          <Link
            to="/beta"
            className="inline-flex items-center gap-2 text-3xl text-brand-dark tracking-tight"
          >
            Beta
            <span className="rounded-full border border-brand-green/40 bg-brand-green/10 px-2.5 py-0.5 text-xs font-semibold tracking-[0.12em] text-brand-green normal-case">
              new
            </span>
          </Link>
          <a
            href={GITHUB}
            className="mt-4 inline-flex items-center px-8 py-3.5 bg-brand-dark text-white text-lg tracking-wide rounded-full"
          >
            GitHub
          </a>
        </div>
      </div>
    </nav>
  );
}
