import { ArrowDown, ArrowUpRight } from "lucide-react";
import { profiles } from "@/config/portfolio";

export function Profiles() {
  return Object.entries(profiles).map(([label, href]) => (
    <a key={label} href={href}>{label} <ArrowUpRight aria-hidden /></a>
  ));
}

const arches = "M0 128V64a23 23 0 0 1 46 0v64M46 64a23 23 0 0 1 46 0v64";
const bowl = "M49 128V80a37 39 0 1 0-74 0 37 39 0 1 0 74 0";

export default function Hero() {
  return (
    <header className="hero wrap" data-enter="">
      <div className="hero-meta">
        <p>Independent full-stack developer</p>
        <p>Based in India, working remotely</p>
      </div>
      <h1 translate="no">
        <span className="sr-only">Aman Kumar</span>
        <svg aria-hidden="true" viewBox="0 0 419 129">
          <path d="M10 128V55a45 45 0 0 1 90 0v73M10 78h90" />
          <path d={arches} transform="translate(126 0)" />
          <path d={bowl} transform="translate(269 0)" />
          <path d="M343 128V74a33 33 0 0 1 66 0v54" />
        </svg>
        <svg aria-hidden="true" viewBox="0 0 481 129">
          <path d="M10 1v127M11 76 95 7M46 48l51 75" />
          <path d="M114 33v54a32 32 0 0 0 64 0V33" />
          <path d={arches} transform="translate(204 0)" />
          <path d={bowl} transform="translate(347 0)" />
          <path d="M422 128V81q0-40 43-40h15" />
        </svg>
      </h1>
      <div className="hero-base">
        <p className="pitch">I design web apps and build the systems behind them. I start with the user’s workflow and shape the interface, API and data model around it.</p>
        <div className="actions hero-actions">
          <a className="primary" href="#work">Explore my work <ArrowDown aria-hidden /></a>
          <a className="text-link" href="#contact">Discuss a project <ArrowUpRight aria-hidden /></a>
        </div>
      </div>
    </header>
  );
}
