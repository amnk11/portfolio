import Image from "next/image";
import { ArrowDown, ArrowUpRight, Asterisk } from "lucide-react";
import { profiles } from "@/config/portfolio";

export function Profiles() {
  return (
    <>
      {Object.entries(profiles).map(([label, href]) => (
        <a key={label} href={href}>
          {label}
          <ArrowUpRight />
        </a>
      ))}
    </>
  );
}
export default function Hero() {
  return (
    <>
      <nav aria-label="Main" className="mainNav">
        <div className="wrap">
          <a className="brand" href="#top" aria-label="amnk.tech home">
            <Asterisk strokeWidth={3} />
            amnk.tech
          </a>
          <div className="sections">
            <a href="#work">Work</a>
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
            <a href="#about">About</a>
          </div>
          <a href="#contact">
            Contact <ArrowDown />
          </a>
        </div>
      </nav>
      <header className="hero">
        <div className="landscape">
          <Image
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(max-width:760px) 100vw, 74vw"
            src="/hero_banner.jpg"
            alt=""
          />
        </div>
        <div className="wrap">
          <p className="role">
            Full-stack developer <span> / </span> India
          </p>
          <h1>
            Aman <em>Kumar</em>
          </h1>
          <p className="pitch">
            I build web apps with React, TypeScript and Node.js, from the first
            screen to the API behind it.
          </p>
          <div className="actions">
            <a className="primary" href="#work">
              View work <ArrowDown />
            </a>
            <a href="/resume">
              Résumé <ArrowUpRight />
            </a>
          </div>
          <div className="profiles">
            <Profiles />
          </div>
        </div>
      </header>
    </>
  );
}
