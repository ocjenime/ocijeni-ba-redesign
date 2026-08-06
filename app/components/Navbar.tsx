"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/app/lib/utils";

const navLinks = [
  { label: "Kategorije", href: "#kategorije" },
  { label: "Prednosti", href: "#prednosti" },
  { label: "Paketi", href: "#paketi" },
  { label: "Priče", href: "#testimonials" },
  { label: "Kontakt", href: "#kontakt" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0.1 }
    );

    navLinks.forEach((link) => {
      const id = link.href.replace("#", "");
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-background/70 backdrop-blur-xl border-b border-white/5"
            : "bg-transparent"
        )}
        role="banner"
      >
        <nav
          className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8"
          aria-label="Glavna navigacija"
        >
          <a
            href="#"
            className="group flex items-center gap-1 text-xl font-semibold tracking-tight"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <span className="text-white font-[family-name:var(--font-space-grotesk)]">
              ocijeni
            </span>
            <span className="gradient-text font-[family-name:var(--font-space-grotesk)]">
              .ba
            </span>
          </a>

          {/* Desktop nav */}
          <ul className="hidden items-center gap-1 rounded-full border border-white/5 bg-white/[0.02] px-2 py-1 backdrop-blur-md md:flex">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className={cn(
                      "relative rounded-full px-4 py-2 text-sm font-medium transition-colors",
                      isActive
                        ? "text-foreground"
                        : "text-foreground/60 hover:text-foreground"
                    )}
                    aria-current={isActive ? "true" : undefined}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-full bg-white/10"
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="hidden md:block">
            <a
              href="#kontakt"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("#kontakt");
              }}
              className="animated-border group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-gradient-to-r from-emerald-400 via-green-500 to-teal-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-green-500/20 transition-transform hover:scale-105"
            >
              <span className="relative z-10">Dodaj tvrtku</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-foreground md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label="Otvori ili zatvori navigacijski meni"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              {mobileOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </nav>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden border-b border-white/5 bg-background/95 backdrop-blur-xl md:hidden"
            >
              <ul className="flex flex-col gap-1 px-6 py-4">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(link.href);
                      }}
                      className="block rounded-lg px-4 py-3 text-base font-medium text-foreground/80 transition-colors hover:bg-white/5 hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                <li className="pt-2">
                  <a
                    href="#kontakt"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick("#kontakt");
                    }}
                    className="block rounded-full bg-gradient-to-r from-emerald-400 via-green-500 to-teal-500 px-4 py-3 text-center text-base font-semibold text-white"
                  >
                    Dodaj tvrtku
                  </a>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Floating mobile CTA */}
      <a
        href="#kontakt"
        onClick={(e) => {
          e.preventDefault();
          handleNavClick("#kontakt");
        }}
        className="fixed bottom-6 left-1/2 z-40 -translate-x-1/2 rounded-full bg-gradient-to-r from-emerald-400 via-green-500 to-teal-500 px-6 py-3 text-sm font-semibold text-white shadow-2xl shadow-green-500/30 transition-transform hover:scale-105 md:hidden"
        aria-label="Dodaj tvrtku"
      >
        Dodaj tvrtku
      </a>
    </>
  );
}
