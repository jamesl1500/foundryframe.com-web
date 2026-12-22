/**
 * Header Component - Foundry Frame
 * ==================================
 * Independent-studio header: a slim announcement bar for the free homepage offer
 * (collapses once the page scrolls), then a quiet top bar with the logo,
 * a few small text links, a live Lorain clock, a free-homepage button
 * and a "Menu" toggle. The menu opens a full-screen ink panel with giant
 * condensed, numbered page links on one side and every service (from
 * lib/home-content), contact details and the CTA on the other.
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
import { SERVICE_MENU } from "@/lib/home-content";
import { FREE_HOMEPAGE_CTA, FREE_HOMEPAGE_HREF, PHONE_HREF, PHONE_PROMPT, SPARK_PRICE } from "@/lib/site-facts";

const sparkPrice = `$${SPARK_PRICE.toLocaleString("en-US")}`;

/* --- Top bar links --- */
const navLinks: ReadonlyArray<{ label: string; href: string }> = [
  { label: "Websites", href: "/packages/website" },
  { label: "Pricing", href: "/pricing" },
  { label: "Work", href: "/case-studies" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

/* --- Full-screen menu: the big numbered links --- */
const menuLinks: ReadonlyArray<{ label: string; href: string }> = [
  { label: "Websites", href: "/packages/website" },
  { label: "Pricing", href: "/pricing" },
  { label: "Work", href: "/case-studies" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Journal", href: "/blog" },
  { label: "Contact", href: "/contact" },
];
const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII"];

/* Local time in Lorain, Ohio, the way studios show where they are.
   Rendered only after mount so server and client markup match. */
function LorainClock({ className = "" }: { className?: string }) {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
      timeZone: "America/New_York",
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 20_000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <span className={`font-mono text-xs uppercase tracking-[0.06em] tabular-nums ${className}`}>
      Lorain, OH <span className="text-molten-deep">/</span>{" "}
      <span className="inline-block min-w-[4.5rem]">{time ?? " "}</span>
    </span>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname() ?? "";
  /* The announcement bar collapses once the visitor scrolls past the top. */
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Close the menu on Escape (links close it on click); lock page scroll while open. */
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* --- Announcement bar: free homepage offer (left off the admin area) --- */}
      <HideOnAdmin>
        <div
          className={`grid grid-cols-[minmax(0,1fr)] transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            scrolled || menuOpen ? "grid-rows-[0fr]" : "grid-rows-[1fr]"
          }`}
        >
          <div className="overflow-hidden">
            <Link
              href={FREE_HOMEPAGE_HREF}
              inert={scrolled || menuOpen}
              data-track="Announcement bar: free homepage"
              className="group flex items-center justify-center gap-3 bg-ink px-4 py-2 font-mono text-[11px] sm:text-xs uppercase tracking-[0.06em] text-white"
            >
              <span className="min-w-0 truncate sm:hidden">
                See your new homepage before you pay
              </span>
              <span className="truncate hidden sm:inline">
                Home-service businesses: see your new homepage before you pay a dollar
              </span>
              <span className="hidden md:inline text-molten group-hover:underline underline-offset-4">
                How it works &rarr;
              </span>
            </Link>
          </div>
        </div>
      </HideOnAdmin>

      {/* --- Top bar --- */}
      <div
        className={`border-b transition-colors duration-300 ${
          menuOpen
            ? "border-transparent bg-ink text-white"
            : scrolled
              ? "border-line bg-canvas text-ink"
              : "border-transparent bg-canvas text-ink"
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
                className={`h-8 w-auto transition-[filter] duration-300 ${menuOpen ? "brightness-0 invert" : ""}`}
              />
            </Link>

            {/* --- Small text links (desktop) --- */}
            <nav
              className={`hidden lg:flex items-center gap-7 transition-opacity ${menuOpen ? "opacity-0 pointer-events-none" : ""}`}
              aria-label="Main navigation"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`py-2 text-sm transition-colors ${
                    isActive(link.href) ? "text-ink link-draw" : "text-ink-soft hover:text-ink"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* --- Clock, CTA and menu toggle --- */}
            <div className="flex items-center gap-2 sm:gap-3">
              <LorainClock className={`hidden xl:inline mr-3 ${menuOpen ? "text-white/70" : "text-muted"}`} />
              <Link
                href={FREE_HOMEPAGE_HREF}
                data-track="Header: free homepage"
                className={`btn hidden sm:inline-flex min-h-10 px-4 text-sm ${menuOpen ? "btn-molten" : "btn-primary"}`}
              >
                {FREE_HOMEPAGE_CTA}
                <span aria-hidden="true">&rarr;</span>
              </Link>
              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                aria-expanded={menuOpen}
                aria-controls="site-menu"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                className={`btn min-h-10 px-4 text-sm ${menuOpen ? "btn-ghost-light" : "btn-glass"}`}
              >
                <span className="hidden sm:inline">{menuOpen ? "Close" : "Menu"}</span>
                <span className="relative flex h-3 w-4 flex-col justify-between" aria-hidden="true">
                  <span
                    className={`block h-[1.5px] w-full bg-current transition-transform duration-300 ${
                      menuOpen ? "translate-y-[5px] rotate-45" : ""
                    }`}
                  />
                  <span
                    className={`block h-[1.5px] w-full bg-current transition-transform duration-300 ${
                      menuOpen ? "-translate-y-[5.5px] -rotate-45" : ""
                    }`}
                  />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* --- Full-screen menu ---
          Always rendered so it can transition and so its links stay in the
          markup; `inert` keeps it out of the tab order while closed. */}
      <div
        id="site-menu"
        inert={!menuOpen}
        className={`fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-ink text-white transition-[clip-path] duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          menuOpen ? "[clip-path:inset(0_0_0_0)]" : "[clip-path:inset(0_0_100%_0)]"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-5 lg:px-10 pt-8 pb-28 lg:pt-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <nav className="lg:col-span-7" aria-label="Site menu">
            <ul className="border-t border-white/15">
              {menuLinks.map((link, i) => (
                <li
                  key={link.href}
                  className={`border-b border-white/15 transition-[opacity,translate] duration-500 ${
                    menuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
                  style={{ transitionDelay: menuOpen ? `${120 + i * 50}ms` : "0ms" }}
                >
                  <Link
                    href={link.href}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className="group flex items-baseline gap-4 sm:gap-6 py-3 sm:py-4"
                  >
                    <span className="w-8 sm:w-10 shrink-0 font-mono text-xs text-white/50">{ROMAN[i]}</span>
                    <span
                      className={`font-display text-[3.25rem] sm:text-7xl lg:text-[5.5rem] transition-colors ${
                        isActive(link.href) ? "text-molten" : "text-white group-hover:text-molten"
                      }`}
                    >
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div
            className={`lg:col-span-4 lg:col-start-9 flex flex-col gap-10 transition-opacity duration-500 ${
              menuOpen ? "opacity-100 delay-300" : "opacity-0"
            }`}
          >
            <div>
              <p className="eyebrow">Services</p>
              <ul className="mt-4 space-y-1">
                {SERVICE_MENU.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="group flex items-baseline justify-between gap-4 py-1.5 text-white/85 hover:text-white"
                    >
                      <span className="text-lg">{item.label}</span>
                      <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.06em] text-white/45 group-hover:text-molten">
                        {item.note}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-2">
              <Link
                href={FREE_HOMEPAGE_HREF}
                data-track="Mobile menu: free homepage"
                onClick={() => setMenuOpen(false)}
                className="btn btn-molten w-full min-h-12"
              >
                {FREE_HOMEPAGE_CTA} <span aria-hidden="true">&rarr;</span>
              </Link>
              <Link
                href="/packages/website/spark"
                onClick={() => setMenuOpen(false)}
                className="btn btn-ghost-light w-full min-h-12"
              >
                The Spark &middot; from {sparkPrice}
              </Link>
            </div>

            <div className="space-y-1 text-white/75">
              <a href={PHONE_HREF} className="block py-1 text-white hover:text-molten">
                {PHONE_PROMPT}
              </a>
              <a href="mailto:jlatten@foundryframe.com" className="block py-1 hover:text-molten">
                jlatten@foundryframe.com
              </a>
              <LorainClock className="block pt-3 text-white/50" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
