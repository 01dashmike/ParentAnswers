"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

type NavItem = {
  label: string;
  href: string;
};

const NAV_ITEMS: NavItem[] = [
  { label: "Questions", href: "/questions" },
  { label: "Guides", href: "/guides" },
];

export default function Header() {
  const pathname = usePathname();
  const currentPath = pathname ?? "/";
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPath]);

  const isActive = (href: string) => {
    if (href === "/") return currentPath === "/";
    return currentPath.startsWith(href);
  };

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 backdrop-blur-sm`}
      style={{
        backgroundColor: scrolled ? "rgba(253, 252, 250, 0.95)" : "var(--color-background)",
        borderBottom: `1px solid var(--color-accent-light)`,
        boxShadow: scrolled ? "0 1px 3px rgba(0,0,0,0.05)" : "none",
      }}
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-2 sm:px-6">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 hover:opacity-90 transition-opacity"
          aria-label="ParentAnswers home"
        >
          <Image
            src="/images/parentanswerslogo.svg"
            alt="ParentAnswers"
            width={40}
            height={40}
            className="h-10 w-10"
            priority
          />
          <span
            className="text-lg font-semibold tracking-tight hidden sm:inline"
            style={{ color: "var(--color-text)" }}
          >
            ParentAnswers
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 md:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm transition-colors rounded-md px-3 py-1.5"
              style={{
                color: isActive(item.href)
                  ? "var(--color-accent-dark)"
                  : "var(--color-text-muted)",
                backgroundColor: isActive(item.href)
                  ? "var(--color-accent-light)"
                  : "transparent",
                fontWeight: isActive(item.href) ? 500 : 400,
              }}
              onMouseEnter={(e) => {
                if (!isActive(item.href)) {
                  e.currentTarget.style.backgroundColor = "var(--color-accent-light)";
                  e.currentTarget.style.color = "var(--color-accent-dark)";
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive(item.href)) {
                  e.currentTarget.style.backgroundColor = "transparent";
                  e.currentTarget.style.color = "var(--color-text-muted)";
                }
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-lg transition-colors md:hidden"
          style={{ color: "var(--color-text-muted)" }}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "var(--color-accent-light)";
            e.currentTarget.style.color = "var(--color-accent-dark)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "transparent";
            e.currentTarget.style.color = "var(--color-text-muted)";
          }}
        >
          {mobileOpen ? (
            <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
              <path
                d="M4 6h16M4 12h16M4 18h16"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <div
          className="md:hidden"
          style={{
            borderTop: "1px solid var(--color-border-light)",
            backgroundColor: "#FDFCFA",
          }}
        >
          <nav className="mx-auto max-w-5xl px-4 py-3">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="block rounded-lg px-3 py-2.5 text-sm transition-colors"
                style={{
                  color: isActive(item.href)
                    ? "var(--color-accent-dark)"
                    : "var(--color-text-muted)",
                  backgroundColor: isActive(item.href)
                    ? "var(--color-accent-light)"
                    : "transparent",
                  fontWeight: isActive(item.href) ? 500 : 400,
                }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
