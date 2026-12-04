"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Activity, Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  { href: "/assessment", label: "Assessment" },
  { href: "/methodology", label: "Methodology" },
  { href: "/about", label: "About" },
  { href: "/feedback", label: "Feedback" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return <header className="site-header"><div className="header-inner page-shell">
    <Link href="/" className="brand" onClick={() => setOpen(false)} aria-label="CardioCheck home"><span className="brand-mark"><Activity size={19} strokeWidth={2.4} /></span><span>cardio<span className="brand-check">check</span><small>INTELLIGENT CARDIOVASCULAR INSIGHTS</small></span></Link>
    <button className="mobile-menu-toggle" type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    <nav className={open ? "main-nav nav-open" : "main-nav"} aria-label="Main navigation">{links.map((link) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)} aria-current={pathname === link.href ? "page" : undefined}>{link.label}</Link>)}<Link href="/assessment" className="nav-cta" onClick={() => setOpen(false)}>Try the demo <span>↗</span></Link></nav>
  </div></header>;
}
