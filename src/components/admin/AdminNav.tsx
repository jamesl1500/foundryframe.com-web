"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/* The admin section links, styled like the site header's nav pills. */
export default function AdminNav({ links }: { links: ReadonlyArray<{ label: string; href: string }> }) {
  const pathname = usePathname() ?? "";
  /* The longest matching link wins, so Lead Finder doesn't also light up Leads. */
  const activeHref = links
    .map((link) => link.href)
    .filter((href) => pathname === href || (href !== "/admin" && pathname.startsWith(`${href}/`)))
    .sort((a, b) => b.length - a.length)[0];

  return (
    <nav className="glass-nav mt-5 flex flex-wrap gap-1 rounded-panel p-2" aria-label="Admin sections">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          aria-current={link.href === activeHref ? "page" : undefined}
          className={`px-3.5 py-2 rounded-full border text-sm transition-colors ${
            link.href === activeHref
              ? "bg-ink font-semibold text-white border-ink"
              : "text-ink-soft border-transparent hover:text-ink hover:border-ink"
          }`}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
