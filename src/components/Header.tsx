/**
 * Header Component - Foundry Frame
 * ==================================
 * A slim announcement bar for The Spark (collapses once the page scrolls)
 * above a full-width, studio-style nav bar: logo, text links with a molten
 * underline, a "Services" menu listing every offer (from lib/home-content),
 * and a single "Start a project" call to action.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import HideOnAdmin from "@/components/HideOnAdmin";
import { SERVICE_MENU } from "@/lib/home-content";
import { BUILDER_HREF, SPARK_MONTHLY, SPARK_PRICE } from "@/lib/site-facts";

const sparkPrice = `$${SPARK_PRICE.toLocaleString("en-US")}`;

/* --- Navigation Links Data --- */
const navLinks: ReadonlyArray<{ label: string; href: string }> = [
  { label: "Websites", href: "/packages/website" },
  { label: "Work", href: "/case-studies" },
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

/* Text-link nav with a molten underline that grows in on hover and stays
   under the current page. */
const navLinkClass = (active: boolean) =>
  `relative py-2 text-sm transition-colors after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-[2px] after:origin-left after:bg-molten after:transition-transform after:duration-300 ${
    active
      ? "font-semibold text-ink after:scale-x-100"
      : "text-ink-soft hover:text-ink after:scale-x-0 hover:after:scale-x-100"
  }`;

/* "Services" dropdown: opens on hover or click, closes on Escape, on
   clicking elsewhere, and when focus leaves it. */
function ServicesMenu({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const active = SERVICE_MENU.some(
    (item) => pathname === item.href || pathname.startsWith(`${item.href}/`)
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls="services-menu"
        onClick={() => setOpen((v) => !v)}
        className={`${navLinkClass(active)} inline-flex items-center gap-1.5 cursor-pointer`}
      >
        <NavLabel>Services</NavLabel>
        <svg
          aria-hidden="true"
          viewBox="0 0 12 12"
          className={`h-2.5 w-2.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        >
          <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </button>
      <div
        id="services-menu"
        inert={!open}
        className={`absolute left-1/2 top-full -translate-x-1/2 pt-4 transition-[opacity,translate] duration-200 ${
          open ? "opacity-100 translate-y-0" : "pointer-events-none opacity-0 -translate-y-1"
        }`}
      >
        <ul className="grid w-[34rem] grid-cols-2 gap-px overflow-hidden rounded-card border border-ink bg-line shadow-[6px_6px_0_var(--color-ink)]">
          {SERVICE_MENU.map((item) => (
            <li key={item.href} className="bg-paper last:odd:col-span-2">
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className="group block h-full px-5 py-4 transition-colors hover:bg-canvas"
              >
                <span className="flex items-center justify-between font-heading font-semibold text-ink">
                  {item.label}
                  <span
                    aria-hidden="true"
                    className="text-molten-deep opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0"
                  >
                    &rarr;
                  </span>
                </span>
                <span className="mt-0.5 block text-xs text-muted">{item.note}</span>
              </Link>
            </li>
          ))}
          <li className="col-span-2 bg-ink">
            <Link
              href="/services"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between px-5 py-3 text-sm font-semibold text-white hover:text-molten"
            >
              See every service
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </li>
        </ul>
      </div>
    </div>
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

      <div
        className={`border-b bg-paper transition-colors duration-300 ${
          scrolled ? "border-ink" : "border-line"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-5 lg:px-10">
          <div className="flex items-center justify-between h-16 gap-6">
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
            <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
              <ServicesMenu pathname={pathname} />
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={navLinkClass(isActive(link.href))}
                >
                  <NavLabel>{link.label}</NavLabel>
                </Link>
              ))}
            </nav>

            {/* --- Desktop CTA --- */}
            <div className="hidden lg:flex items-center gap-6">
              <Link
                href="/contact"
                aria-current={isActive("/contact") ? "page" : undefined}
                className={navLinkClass(isActive("/contact"))}
              >
                <NavLabel>Contact</NavLabel>
              </Link>
              <Link
                href={BUILDER_HREF}
                data-track="Header: Get a quote"
                className="btn btn-primary min-h-10 px-5 text-sm"
              >
                Start a project
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>

            {/* --- Mobile Toggle --- */}
            <button
              type="button"
              className="lg:hidden -mr-2 w-11 h-11 rounded-full flex items-center justify-center text-ink hover:bg-canvas transition-colors"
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
            <nav
              className="max-h-[calc(100dvh-4rem)] overflow-y-auto px-5 pb-6 border-t border-line"
              aria-label="Mobile navigation"
            >
              <ul>
                {[...navLinks, { label: "Contact", href: "/contact" }].map((link, i) => (
                  <li
                    key={link.href}
                    className={`border-b border-line transition-[opacity,translate] duration-250 ${
                      mobileMenuOpen ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-3"
                    }`}
                    style={{ transitionDelay: mobileMenuOpen ? `${i * 40}ms` : "0ms" }}
                  >
                    <Link
                      href={link.href}
                      aria-current={isActive(link.href) ? "page" : undefined}
                      className={`flex items-center justify-between py-4 font-heading text-2xl tracking-tight ${
                        isActive(link.href) ? "text-molten-deep" : "text-ink"
                      }`}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {link.label}
                      <span aria-hidden="true" className="text-base">&rarr;</span>
                    </Link>
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-muted">Services</p>
              <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2">
                {[...SERVICE_MENU, { label: "All Services", href: "/services", note: "" }].map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block py-1.5 text-[15px] text-ink-soft hover:text-ink"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="pt-6 grid gap-2">
                <Link
                  href={BUILDER_HREF}
                  data-track="Mobile menu: Get a quote"
                  className="btn btn-primary w-full"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Start a project &rarr;
                </Link>
                <Link
                  href="/packages/website/spark"
                  className="btn btn-glass w-full"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  The Spark &middot; from {sparkPrice}
                </Link>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
