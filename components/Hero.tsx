import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
export default function Hero() {
  return (
    <header className="hero" id="top">
      <Image fill preload sizes="100vw" src="/hero_banner.jpg" alt="" />
      <nav aria-label="Main">
        <strong>Aman Kumar</strong>
        <div>
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#about">About</a>
          <a href="https://github.com/amnk11">
            GitHub <ArrowUpRight />
          </a>
        </div>
        <a href="#contact">
          Contact <ArrowDown />
        </a>
      </nav>
      <div className="heroBody">
        <div>
          <p className="label">Full-stack developer</p>
          <h1>
            Aman<i aria-hidden="true">*</i>
            <span className="sr-only"> Kumar</span>
          </h1>
        </div>
        <div className="pitch">
          <p>
            I built Riven for forms that adapt to each answer and Sahay for
            clinics that need to record referrals offline.
          </p>
          <div className="actions">
            <a className="pill" href="#work">
              Explore work <ArrowDown />
            </a>
            <a href="/resume">View résumé</a>
          </div>
        </div>
      </div>
    </header>
  );
}
