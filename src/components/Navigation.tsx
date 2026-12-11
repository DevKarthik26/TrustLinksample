"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const navItems = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#products", label: "Products & Services" },
  { href: "#whyus", label: "Why Choose Us" },
  { href: "#contact", label: "Contact" },
];

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const scrollPos = window.scrollY + 120;
      const sections = document.querySelectorAll("section[id]");
      let current = "home";

      sections.forEach((section) => {
        const htmlSection = section as HTMLElement;
        const sectionTop = htmlSection.offsetTop;
        const sectionHeight = htmlSection.offsetHeight;
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
          current = section.getAttribute("id") || "home";
        }
      });

      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-primary-dark/95 backdrop-blur-sm shadow-[0_10px_25px_-5px_rgba(0,0,0,0.1)]"
          : "bg-primary-dark"
      }`}
      role="banner"
    >
      <div className="container flex items-center justify-between py-4 sm:py-5">
        <Link
          href="#home"
          className="flex-shrink-0 focus:outline-none focus:ring-2 focus:ring-accent-orange focus:ring-offset-2 focus:ring-offset-primary-dark rounded"
          aria-label="Trust Link - Home"
        >
          <img
            src="/images/Brand_Logo.png"
            alt="Trust Link Logo - Heavy Equipment Spare Parts Trading"
            width={180}
            height={80}
            className="max-w-[180px] sm:max-w-[200px] h-auto"
            loading="eager"
          />
        </Link>

        <nav className="hidden md:flex items-center gap-8" role="navigation" aria-label="Main navigation">
          <ul className="flex items-center gap-6 list-none">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`font-semibold text-sm transition-colors duration-300 ${
                    activeSection === item.href.replace("#", "")
                      ? "text-accent-orange"
                      : "text-slate-200 hover:text-accent-orange"
                  }`}
                  onClick={closeMenu}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="#contact"
            className="btn-primary ml-2 hidden sm:inline-flex"
            onClick={closeMenu}
          >
            Contact Us
          </Link>
        </nav>

        <div className="flex items-center gap-4 md:hidden">
          <Link
            href="#contact"
            className="btn-primary text-sm px-5 py-2"
            onClick={closeMenu}
          >
            Contact
          </Link>
          <button
            type="button"
            className="p-2 text-slate-200 hover:text-accent-orange transition-colors"
            onClick={toggleMenu}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMenuOpen ? (
              <svg
                className="w-7 h-7"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="w-7 h-7"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out bg-primary-dark ${
          isMenuOpen ? "max-h-96 opacity-100 pb-6" : "max-h-0 opacity-0"
        }`}
        role="navigation"
        aria-label="Mobile navigation"
      >
        <ul className="flex flex-col items-center gap-4 list-none px-4">
          {navItems.map((item) => (
            <li key={item.href} className="w-full text-center">
              <Link
                href={item.href}
                className={`block py-3 font-semibold text-base transition-colors ${
                  activeSection === item.href.replace("#", "")
                    ? "text-accent-orange"
                    : "text-slate-200 hover:text-accent-orange"
                }`}
                onClick={closeMenu}
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li className="w-full px-4 pt-2">
            <Link
              href="#contact"
              className="btn-primary w-full justify-center"
              onClick={closeMenu}
            >
              Contact Us
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}