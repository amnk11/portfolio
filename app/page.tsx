import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import Hero, { Profiles } from "@/components/Hero";
import Work from "@/components/Work";
import CopyEmail from "@/components/CopyEmail";
import { experience, email, projects, source } from "@/config/portfolio";
import { profile } from "@/config/meta";
import { ArrowUp, ArrowUpRight, ArrowRight } from "lucide-react";

const evidence = [
  { title: "Editing a form", text: "Drag-and-drop editing, conditional forms and visual flows that stay connected to real product state.", label: "Riven editor", href: source(projects.riven, "apps/web/app/dashboard/forms/[id]/page.tsx") },
  { title: "Retrying a submission", text: "Typed endpoints, authenticated access, transactional writes and background jobs with retry handling.", label: "Riven submission pipeline", href: "/projects/riven#retry" },
  { title: "Working offline", text: "Offline persistence, synchronization, conflict flags and regression tests for edge cases.", label: "Sahay sync workflow", href: "/projects/sahay#sync" },
];
const services = [
  { name: "SaaS & MVP development", desc: "Build a working product from the core workflow to release.", outputs: "Authentication, dashboards, databases, product workflows" },
  { name: "Frontend development", desc: "Turn product requirements into polished, responsive interfaces.", outputs: "React & Next.js, complex forms, dashboards, UI improvements" },
  { name: "Backend & API integration", desc: "Connect the interface to dependable application logic and data.", outputs: "Node.js APIs, third-party integrations, authorization, background jobs" },
  { name: "Existing applications", desc: "Make the software you already have easier to use and maintain.", outputs: "Feature development, bug fixes, refactoring, performance, regression tests" },
];
export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profile).replace(/</g, "\\u003c") }} />
      <SiteNav />
      <main id="main">
        <Hero />
        <div className="wrap">
          <Work />
          <section id="skills" className="section engineering">
            <div className="section-lead"><h2>Engineering decisions</h2><p>Follow a user action through the code, from a change in the editor to a write in the database.</p></div>
            <div className="evidence-grid">
              {evidence.map((item) => <article key={item.title}><h3>{item.title}</h3><p>{item.text}</p><a className="text-link" href={item.href}>{item.label} <ArrowUpRight aria-hidden /></a></article>)}
            </div>
          </section>
          <section id="services" className="section services">
            <div className="section-lead"><h2>Services</h2></div>
            <div className="service-list">
              {services.map((service) => <article key={service.name}><h3>{service.name}</h3><p>{service.desc}</p><p className="deliverables">{service.outputs}</p></article>)}
            </div>
            <a className="text-link" href="#contact">Tell me what you’re building <ArrowRight aria-hidden /></a>
          </section>
          <section id="about" className="section about">
            <div className="about-intro">
              <h2>About me</h2>
              <p className="big">I’m Aman, a software developer studying electrical engineering at Purnea College of Engineering.</p>
              <p>I build web applications with React, TypeScript and Node.js alongside my B.Tech, which I expect to finish in 2028.</p>
              <div className="actions"><Link className="text-link" href="/resume">View résumé <ArrowUpRight aria-hidden /></Link><Profiles /></div>
            </div>
            <div id="experience" className="experience"><h3>Experience</h3>{experience.map((job) => <article key={job.company}><div className="job"><strong>{job.company}</strong><span>{job.dates}</span></div><p className="job-role">{job.role}{job.contract && " · " + job.contract}</p><p>{job.items.join(" ")}</p></article>)}</div>
          </section>
        </div>
      </main>
      <footer id="contact" className="contact">
        <div className="wrap">
          <div className="contact-content">
            <div><h2>Tell me what you’re building.</h2><p>A short note about the problem, what you have so far and your timeline is enough.</p></div>
            <div className="contact-action"><a className="primary" href={"mailto:" + email + "?subject=Project%20inquiry"}>Start a conversation <ArrowUpRight aria-hidden /></a><a className="mail" href={"mailto:" + email}>{email}</a><CopyEmail /></div>
          </div>
          <div className="footer-bottom"><span>Aman Kumar · Independent developer</span><div className="profiles"><Profiles /><Link href="/resume">Résumé <ArrowUpRight aria-hidden /></Link><a href="#top">Back to top <ArrowUp aria-hidden /></a></div></div>
        </div>
      </footer>
    </>
  );
}
