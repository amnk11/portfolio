import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Wordmark({ linked = true }: { linked?: boolean }) {
  const mark = <span className="wordmark">amnk<span>.</span></span>;
  return linked ? <Link href="/" aria-label="Aman Kumar, home">{mark}</Link> : mark;
}

export default function SiteNav() {
  return (
    <header className="site-header">
      <nav className="wrap site-nav" aria-label="Main navigation">
        <Wordmark />
        <div className="nav-links">
          <Link href="/#work">Work</Link>
          <Link href="/#services">Services</Link>
          <Link href="/#about">About</Link>
          <Link href="/resume">Résumé</Link>
        </div>
        <Link className="nav-contact" href="/#contact">Contact <ArrowUpRight aria-hidden /></Link>
      </nav>
    </header>
  );
}
