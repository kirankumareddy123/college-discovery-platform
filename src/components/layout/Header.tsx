"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui";

const navItems = [
  { href: "/colleges", label: "Browse Colleges" },
  { href: "/compare", label: "Compare" },
  { href: "/saved", label: "Saved" },
];

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 border-b border-gray-200 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2 font-bold text-lg text-gray-950">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-xs font-black text-white">
              CF
            </div>
            <span className="hidden sm:inline">College Finder</span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100 hover:text-gray-950"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <Link href="/auth/login">
              <Button variant="outline" size="sm">
                Login
              </Button>
            </Link>
            <Link href="/auth/signup">
              <Button size="sm">Sign Up</Button>
            </Link>
          </div>

          <button
            className="rounded-lg p-2 text-gray-700 hover:bg-gray-100 md:hidden"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            <span className="block h-5 w-5 text-center text-xl leading-5">
              {mobileMenuOpen ? "x" : "="}
            </span>
          </button>
        </div>

        {mobileMenuOpen && (
          <nav className="space-y-2 border-t border-gray-100 pb-4 pt-3 md:hidden">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="space-y-2 border-t border-gray-200 pt-3">
              <Link href="/auth/login" className="block">
                <Button variant="outline" className="w-full">
                  Login
                </Button>
              </Link>
              <Link href="/auth/signup" className="block">
                <Button className="w-full">Sign Up</Button>
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};
