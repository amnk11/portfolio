import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import {
  projects,
  experience,
  resumePdf,
  email,
  profiles,
} from "@/config/portfolio";
import { site, metadataFor } from "@/config/meta";
export const metadata = metadataFor(
  "Résumé | Aman Kumar",
  "Full-stack projects, software development experience, technical skills and education.",
  "/resume",
);
export default function Resume() {
  return (
    <>
    <SiteNav />
    <main className="wrap resume" id="main">
      <nav>
        <Link href="/">← Portfolio</Link>
        <a className="primary" href={resumePdf} download="aman-resume.pdf">
          Download PDF ↓
        </a>
      </nav>
      <header>
        <h1>Aman Kumar</h1>
        <p>Full-stack developer · India</p>

        <div className="actions">
          <a href={"mailto:" + email}>{email}</a>
          <a href={site + "/"}>www.amnk.tech</a>
          <a href={profiles.GitHub}>github.com/amnk11</a>
          <a href={profiles.LinkedIn}>LinkedIn</a>
        </div>
      </header>
      <h2>Projects</h2>
      {Object.entries(projects).map(([slug, p]) => (
        <article key={slug}>
          <div className="line">
            <Link href={"/projects/" + slug}>{p.name}</Link>
            <a href={p.live}>
              {slug === "sahay" ? "Public overview" : "Live product"}
            </a>
            <a href={p.repo}>GitHub / {p.repo.split("/").pop()}</a>
          </div>
          <ul>
            {p.contributions.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
        </article>
      ))}
      <h2>Experience</h2>
      {experience.map((job) => (
        <article key={job.company}>
          <div className="line">
            <strong>
              {job.role}
              {job.contract && " (" + job.contract + ")"} · {job.company}
            </strong>
            <span>{job.dates}</span>
          </div>
          <ul>
            {job.items.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
        </article>
      ))}
      <h2>Technical skills</h2>
      <p>
        <strong>Languages and frontend</strong> · JavaScript, TypeScript, SQL,
        React, Next.js, HTML, CSS, Tailwind CSS
      </p>
      <p>
        <strong>Backend and data</strong> · Node.js, Express, REST APIs, tRPC,
        PostgreSQL, MongoDB, Drizzle ORM
      </p>
      <p>
        <strong>Testing and tools</strong> · Vitest, Playwright, Git, Docker,
        Linux, GitHub Actions, pnpm, Turborepo
      </p>
      <h2>Education</h2>
      <div className="line">
        <strong>B.Tech in Electrical Engineering</strong>
        <span>2024–2028 (expected)</span>
      </div>
      <p>Purnea College of Engineering · Purnia, Bihar</p>
    </main>
    </>
  );
}
