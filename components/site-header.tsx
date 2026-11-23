"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  ["Our Story", "/"],
  ["Events Schedule", "/events"],
  ["What to Wear", "/what-to-wear"],
  ["Resort & Facilities", "/resort"],
  ["Local Recommendations", "/nashik"],
  ["RSVP", "/rsvp"],
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  return <>
    <div className="announcement"><span>✳</span> Nikhil & Shreya <i>·</i> 2—3 February 2027 <span>✳</span></div>
    <header className="site-header">
      <Link className="monogram" href="/" aria-label="Nikhil and Shreya, home">Nikhil <i>&</i> Shreya</Link>
      <nav className="top-tabs" aria-label="Wedding pages">
        {tabs.map(([label, href]) => <Link key={href} href={href} className={pathname === href ? "tab-link active" : "tab-link"} aria-current={pathname === href ? "page" : undefined}>
          {label}
        </Link>)}
      </nav>
      <span className="header-location">Nashik, India</span>
    </header>
  </>;
}
