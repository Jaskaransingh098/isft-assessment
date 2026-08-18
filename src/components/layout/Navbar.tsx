"use client";

import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import Container from "./Container";
import { PROGRAMMES } from "@/data/programmes";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setDropdownOpen(false);
    }, 150);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 px-2 sm:px-4 lg:px-6 pt-3 pb-1 transition-all duration-300">
      <div
        className={`mx-auto max-w-7xl rounded-2xl border transition-all duration-300 ${
          scrolled
            ? "border-navy/15 bg-cream/90 backdrop-blur-xl shadow-lg"
            : "border-navy/10 bg-cream/80 backdrop-blur-md shadow-xs"
        }`}
      >
        <div className="flex h-[68px] items-center justify-between px-5 sm:px-7">
          {/* Brand Logo with Modern Symbol */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy text-cream shadow-sm transition-transform duration-300 group-hover:scale-105">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 18L10 12L14 16L20 6" stroke="#0D9488" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="20" cy="6" r="2.5" fill="#0284C7"/>
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-display text-[19px] font-bold tracking-tight text-navy">TAPEREAD</span>
              <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-teal-dark -mt-1">ACADEMY</span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {/* Programmes Dropdown Trigger */}
            <div
              className="relative"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                onClick={() => setDropdownOpen((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13.5px] font-medium transition-all duration-200 cursor-pointer ${
                  dropdownOpen ? "bg-navy/8 text-navy" : "text-navy/80 hover:bg-navy/5 hover:text-navy"
                }`}
              >
                <span>Programmes</span>
                <span className="inline-flex items-center justify-center rounded-full bg-teal/15 px-1.5 py-0.5 text-[10px] font-mono text-teal-dark font-semibold">3</span>
                <svg
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    dropdownOpen ? "rotate-180 text-teal-dark" : "text-navy/50"
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Mega Dropdown Bento Box */}
              <div
                className={`absolute left-1/2 top-full -translate-x-1/2 pt-3 transition-all duration-200 ease-out ${
                  dropdownOpen
                    ? "pointer-events-auto opacity-100 translate-y-0"
                    : "pointer-events-none opacity-0 -translate-y-2"
                }`}
              >
                <div className="w-[620px] rounded-3xl border border-navy/12 bg-cream/95 p-5 shadow-2xl backdrop-blur-2xl ring-1 ring-black/5">
                  <div className="flex items-center justify-between border-b border-navy/10 pb-3 px-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-slate-light font-semibold">
                      Flagship Academic Tracks
                    </span>
                    <Link
                      href="/#programmes"
                      onClick={() => setDropdownOpen(false)}
                      className="font-mono text-[11px] text-teal-dark font-medium hover:underline flex items-center gap-1"
                    >
                      Compare All 3 Tracks ↗
                    </Link>
                  </div>

                  <div className="mt-3 grid grid-cols-1 gap-2.5">
                    {PROGRAMMES.map((prog, i) => (
                      <Link
                        key={prog.slug}
                        href={`/programmes/${prog.slug}`}
                        onClick={() => setDropdownOpen(false)}
                        className="group flex items-center justify-between rounded-2xl border border-transparent p-3.5 transition-all duration-200 hover:border-navy/10 hover:bg-cream-dim/80 hover:shadow-xs"
                      >
                        <div className="flex items-center gap-3.5">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy text-[13px] font-mono font-bold text-teal shadow-xs">
                            0{i + 1}
                          </div>
                          <div className="flex flex-col">
                            <div className="flex items-center gap-2">
                              <span className="font-display text-[15px] font-semibold text-navy group-hover:text-teal-dark">
                                {prog.title}
                              </span>
                              <span className="rounded-full bg-navy/5 px-2 py-0.5 font-mono text-[10px] text-slate font-medium">
                                {prog.duration}
                              </span>
                            </div>
                            <p className="line-clamp-1 text-[12.5px] text-slate mt-0.5">
                              {prog.tagline}
                            </p>
                          </div>
                        </div>
                        <span className="text-slate-light transition-transform duration-200 group-hover:translate-x-1 group-hover:text-teal">
                          ↗
                        </span>
                      </Link>
                    ))}
                  </div>

                  <div className="mt-3 flex items-center justify-between rounded-xl border border-teal/20 bg-teal/5 px-4 py-2.5">
                    <span className="text-[12.5px] text-navy font-medium">
                      Unsure which track fits your career goals?
                    </span>
                    <Link
                      href="/contact"
                      onClick={() => setDropdownOpen(false)}
                      className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-teal-dark hover:underline"
                    >
                      Speak with Admissions ↗
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <Link
              href="/#faculty"
              className="rounded-full px-4 py-2 text-[13.5px] font-medium text-navy/80 transition-all hover:bg-navy/5 hover:text-navy"
            >
              Faculty
            </Link>
            <Link
              href="/#infrastructure"
              className="rounded-full px-4 py-2 text-[13.5px] font-medium text-navy/80 transition-all hover:bg-navy/5 hover:text-navy"
            >
              Lab Stack
            </Link>
            <Link
              href="/#outcomes"
              className="rounded-full px-4 py-2 text-[13.5px] font-medium text-navy/80 transition-all hover:bg-navy/5 hover:text-navy"
            >
              Outcomes
            </Link>
            <Link
              href="/contact"
              className="rounded-full px-4 py-2 text-[13.5px] font-medium text-navy/80 transition-all hover:bg-navy/5 hover:text-navy"
            >
              Contact
            </Link>
          </nav>

          {/* Right Action Capsule Buttons */}
          <div className="hidden lg:flex items-center gap-2.5">
            <Link
              href="/contact"
              className="rounded-full border border-navy/20 px-4 py-2 text-[13px] font-medium text-navy transition-all hover:border-navy hover:bg-navy/5"
            >
              Book Call
            </Link>
            <Link
              href="/#programmes"
              className="inline-flex items-center gap-1.5 rounded-full bg-navy px-5 py-2.5 text-[13px] font-medium text-cream shadow-sm transition-all hover:bg-teal-dark hover:shadow-md cursor-pointer"
            >
              <span>Explore Tracks</span>
              <span className="text-[12px]">↗</span>
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-xl border border-navy/10 bg-cream-dim/60 lg:hidden cursor-pointer"
          >
            <span
              className={`h-[1.5px] w-5 bg-navy transition-transform duration-300 ${
                open ? "translate-y-[3.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-[1.5px] w-5 bg-navy transition-transform duration-300 ${
                open ? "-translate-y-[3.5px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {open && (
          <div className="border-t border-navy/10 px-5 py-6 lg:hidden flex flex-col gap-4 animate-in fade-in">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-slate font-semibold">
                Academic Tracks
              </span>
              {PROGRAMMES.map((prog) => (
                <Link
                  key={prog.slug}
                  href={`/programmes/${prog.slug}`}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-xl border border-navy/10 bg-cream-dim/60 p-3.5 text-navy"
                >
                  <div>
                    <div className="font-display text-[15px] font-semibold">{prog.title}</div>
                    <div className="text-[12px] text-slate mt-0.5">{prog.duration} • {prog.badge}</div>
                  </div>
                  <span className="text-teal font-bold">↗</span>
                </Link>
              ))}
            </div>

            <div className="flex flex-col gap-1 border-t border-navy/10 pt-3">
              <Link
                href="/#faculty"
                onClick={() => setOpen(false)}
                className="py-2.5 text-[15px] font-medium text-navy"
              >
                Practitioner Faculty
              </Link>
              <Link
                href="/#infrastructure"
                onClick={() => setOpen(false)}
                className="py-2.5 text-[15px] font-medium text-navy"
              >
                Lab Infrastructure
              </Link>
              <Link
                href="/#outcomes"
                onClick={() => setOpen(false)}
                className="py-2.5 text-[15px] font-medium text-navy"
              >
                Verified Outcomes
              </Link>
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="py-2.5 text-[15px] font-medium text-navy"
              >
                Contact & Admissions
              </Link>
            </div>

            <div className="pt-2">
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="flex w-full items-center justify-center rounded-xl bg-navy py-3.5 text-[14px] font-medium text-cream"
              >
                Book 1-on-1 Consultation ↗
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
