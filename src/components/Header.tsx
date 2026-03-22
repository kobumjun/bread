"use client";

import Link from "next/link";
import { useState } from "react";
import { SITE_NAME, NAV_ITEMS } from "@/data/dummy";

export default function Header() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isNavOpen, setIsNavOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-cream-100/95 backdrop-blur-sm border-b border-cream-300 shadow-sm">
      <div className="container-narrow">
        <div className="flex items-center justify-between py-4 gap-4">
          <Link href="/" className="shrink-0">
            <h1 className="text-xl sm:text-2xl font-serif font-semibold text-bakery-brown">
              {SITE_NAME}
            </h1>
          </Link>

          <div className="hidden lg:flex flex-1 max-w-md mx-4">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="상품 검색"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2.5 pl-10 rounded-lg border border-cream-300 bg-cream-50 
                         text-bakery-brown placeholder-bakery-brown-light/60
                         focus:outline-none focus:ring-2 focus:ring-bakery-gold/30 focus:border-bakery-gold"
              />
              <svg
                className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-bakery-brown-light"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm text-bakery-brown-light">
            <span>관심고객 12,847명</span>
          </div>

          <button
            onClick={() => setIsNavOpen(!isNavOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-cream-200"
            aria-label="메뉴"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        <nav
          className={`${
            isNavOpen ? "block" : "hidden"
          } lg:block pb-4 lg:pb-0 border-t lg:border-t-0 border-cream-300 pt-4 lg:pt-0`}
        >
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-bakery-brown">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="hover:text-bakery-gold transition-colors py-1 block"
                  onClick={() => setIsNavOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="lg:hidden px-4 pb-4">
        <div className="relative">
          <input
            type="text"
            placeholder="상품 검색"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2.5 pl-10 rounded-lg border border-cream-300 bg-cream-50 text-bakery-brown"
          />
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-bakery-brown-light"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>
    </header>
  );
}
