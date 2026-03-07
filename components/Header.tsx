"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/podcasts", label: "Podcasts" },
  { href: "/ebooks", label: "Bookshop" },
  { href: "/discovery", label: "Discovery Session" },
  { href: "/contact", label: "Contact Us" },
  {
    href: "https://open.spotify.com/user/31gy327g4va3p4yzaitzua3hkloq",
    label: "Spotify",
    isExternal: true,
    isButton: true,
  },
];

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-[var(--border)]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="text-xl font-bold tracking-tight text-[var(--foreground)] transition hover:text-[var(--accent)]"
        >
          coachseunopoola
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              {...(link.isExternal
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className={
                link.isButton
                  ? "flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2 text-sm font-semibold text-[var(--background)] transition glow-hover"
                  : `text-sm font-medium transition ${
                      pathname === link.href
                        ? "text-[var(--accent)]"
                        : "text-[var(--foreground)]/80 hover:text-[var(--accent)]"
                    }`
              }
            >
              {link.isButton && (
                <img
                  src="/spotify-logo.png"
                  alt=""
                  className="h-4 w-4 brightness-0"
                />
              )}
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-lg md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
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
      </div>

      {mobileOpen && (
        <div className="border-t border-[var(--border)] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                {...(link.isExternal
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                onClick={() => setMobileOpen(false)}
                className={
                  link.isButton
                    ? "mt-2 flex items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2 text-center text-sm font-semibold text-[var(--background)] transition"
                    : `rounded-lg px-3 py-2 text-sm font-medium ${
                        pathname === link.href
                          ? "bg-[var(--accent)]/10 text-[var(--accent)]"
                          : "text-[var(--foreground)]/80 hover:bg-[var(--surface)]"
                      }`
                }
              >
                {link.isButton && (
                  <img
                    src="/spotify-logo.png"
                    alt=""
                    className="h-4 w-4 brightness-0"
                  />
                )}
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
