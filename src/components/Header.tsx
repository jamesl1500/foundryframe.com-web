/**
 * Header Component - Foundry Frame
 * ==================================
 * A slim announcement bar for The Spark (collapses once the page scrolls)
 * above a flat, ink-outlined capsule nav. The nav is kept short on purpose:
 * websites are what we sell, so the links point there first. Everything
 * else (launch bundles, maintenance, marketing, Print Shop, services) is
 * one click away in the footer and on the package pages.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import HideOnAdmin from "@/components/HideOnAdmin";
import { BUILDER_HREF, SPARK_MONTHLY, SPARK_PRICE } from "@/lib/site-facts";

const sparkPrice = `$${SPARK_PRICE.toLocaleString("en-US")}`;

/* --- Navigation Links Data --- */
const navLinks: ReadonlyArray<{ label: string; href: string }> = [
  { label: "Websites", href: "/packages/website" },
  { label: "Services", href: "/services" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
];

/* Lays the label over an invisible bold copy of itself, so the pill is
   always as wide as its bold (active) state and switching weight on hover
   or navigation doesn't shift the rest of the nav. */
function NavLabel({ children }: { children: string }) {
  return (
    <span className="inline-grid">
      <span aria-hidden="true" className="col-start-1 row-start-1 font-semibold invisible">
        {children}
      </span>
      <span className="col-start-1 row-start-1 text-center">{children}</span>
    </span>
  );
}

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname() ?? "";
  /* The announcement bar collapses once the visitor scrolls past the top. */
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  const pillClass = (active: boolean) =>
    active
      ? "bg-ink font-semibold text-white border-ink"
      : "text-ink-soft border-transparent hover:text-ink hover:border-ink";

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* --- Announcement bar: The Spark (left off the admin area) --- */}
      <HideOnAdmin>
        <div
          className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            scrolled || mobileMenuOpen ? "grid-rows-[0fr]" : "grid-rows-[1fr]"
          }`}
        >
          <div className="overflow-hidden">
            <Link
              href="/packages/website/spark"
              inert={scrolled || mobileMenuOpen}
              data-track="Announcement bar: The Spark"
              className="group flex items-center justify-center gap-3 bg-ink px-4 py-2 text-xs sm:text-sm text-white"
            >
              <span className="truncate sm:hidden">
                <span className="font-semibold">The Spark:</span> custom website from {sparkPrice}
              </span>
              <span className="truncate hidden sm:inline">
                <span className="font-semibold">The Spark:</span> a custom 5-page website from {sparkPrice},
                or ${SPARK_MONTHLY.monthly}/mo with $0 down
              </span>
              <span className="hidden md:inline font-semibold text-molten underline-offset-4 group-hover:underline">
                See what&apos;s included &rarr;
              </span>
            </Link>
          </div>
        </div>
      </HideOnAdmin>

      <div className="px-3 sm:px-6 pt-3">
        <div
          className={`glass-nav max-w-[1360px] mx-auto rounded-[1.75rem] lg:rounded-full transition-shadow duration-300 ${
            scrolled ? "shadow-[4px_4px_0_var(--color-ink)]" : ""
          }`}
        >
          <div className="flex items-center justify-between h-14 pl-5 pr-2">
            {/* --- Logo --- */}
            <Link href="/" className="shrink-0" aria-label="Foundry Frame - Home">
              <Image
                src="/FF_Lockup_Horizontal_Color.svg"
                alt="Foundry Frame"
                width={748}
                height={200}
                preload
                className="h-9 w-auto"
              />
            </Link>

            {/* --- Desktop Nav --- */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`px-3.5 py-2 rounded-full border text-sm transition-colors ${pillClass(
                    isActive(link.href)
                  )}`}
                >
                  <NavLabel>{link.label}</NavLabel>
                </Link>
              ))}
            </nav>

            {/* --- Desktop CTA --- */}
            <div className="hidden lg:flex items-center gap-2">
              <Link
                href="/contact"
                aria-current={isActive("/contact") ? "page" : undefined}
                className={`px-3.5 py-2 rounded-full border text-sm transition-colors ${pillClass(
                  isActive("/contact")
                )}`}
              >
                <NavLabel>Contact</NavLabel>
              </Link>
              <Link
                href={BUILDER_HREF}
                data-track="Header: Get a quote"
                className="btn btn-primary min-h-10 px-5 text-sm"
              >
                Get Started
              </Link>
            </div>

            {/* --- Mobile Toggle --- */}
            <button
              type="button"
              className="lg:hidden w-11 h-11 rounded-full flex items-center justify-center text-ink hover:bg-canvas transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              <div className="flex flex-col items-center justify-center gap-1.5">
                <span
                  className={`block w-5 h-0.5 rounded-full bg-ink transition-all duration-200 ${
                    mobileMenuOpen ? "rotate-45 translate-y-1" : ""
                  }`}
                />
                <span
                  className={`block w-5 h-0.5 rounded-full bg-ink transition-all duration-200 ${
                    mobileMenuOpen ? "-rotate-45 -translate-y-1" : ""
                  }`}
                />
              </div>
            </button>
          </div>

          {/* --- Mobile Menu --- */}
          {/* Always rendered so it can transition; `inert` keeps the closed menu
              out of the tab order and accessibility tree. */}
          <div
            id="mobile-menu"
            inert={!mobileMenuOpen}
            className={`lg:hidden grid transition-[grid-template-rows,opacity] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              mobileMenuOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="overflow-hidden">
              <nav className="px-3 pb-3" aria-label="Mobile navigation">
                {[...navLinks, { label: "Contact", href: "/contact" }].map((link, i) => (
                  <div
                    key={link.href}
                    className={`transition-[opacity,translate] duration-250 ${
                      mobileMenuOpen ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-3"
                    }`}
                    style={{ transitionDelay: mobileMenuOpen ? `${i * 40}ms` : "0ms" }}
                  >
                    <Link
                      href={link.href}
                      aria-current={isActive(link.href) ? "page" : undefined}
                      className={`block px-4 py-3 rounded-2xl border text-base transition-colors ${
                        isActive(link.href)
                          ? "bg-ink font-semibold text-white border-ink"
                          : "text-ink-soft border-transparent hover:bg-canvas hover:border-ink/15"
                      }`}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  </div>
                ))}

                <div className="pt-3 grid gap-2">
                  <Link
                    href="/packages/website/spark"
                    className="btn btn-molten w-full"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    The Spark &middot; from {sparkPrice} &rarr;
                  </Link>
                  <Link
                    href={BUILDER_HREF}
                    data-track="Mobile menu: Get a quote"
                    className="btn btn-primary w-full"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Get Started
                  </Link>
                </div>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
