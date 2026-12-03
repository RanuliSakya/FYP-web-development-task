"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/#features", label: "Why us" },
  { href: "/#order", label: "Menu" },
  { href: "/purr-friends", label: "Purr Friends" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#built", label: "How we built this" },
];

export default function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="logo" aria-label="Paw Beans home">
          <span aria-hidden="true">🐾</span> Paw Beans
        </Link>
        <Link href="/#order" className="btn btn-primary btn-small header-cta">Order now</Link>
        <nav className="nav" aria-label="Main">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={pathname === l.href ? "is-active" : undefined}
              aria-current={pathname === l.href ? "page" : undefined}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
