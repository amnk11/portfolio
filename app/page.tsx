import Hero from "@/components/Hero";
import Work from "@/components/Work";
import {
  experience,
  education,
  email,
  profiles,
  projects,
  source,
} from "@/config/portfolio";
import { ArrowUp, ArrowUpRight } from "lucide-react";
const skills = [
  [
    "Frontend",
    "React, Next.js, TypeScript, Tailwind CSS",
    "Riven editor",
    source(projects.riven, "apps/web/app/dashboard/forms/[id]/page.tsx"),
  ],
  [
    "Backend",
    "Node.js, Express, REST APIs, tRPC",
    "API routes",
    source(projects.riven, "packages/trpc/server/routes/form/route.ts"),
  ],
  [
    "Databases",
    "PostgreSQL, Drizzle ORM, MongoDB",
    "Submission service",
    source(projects.riven, "packages/services/form-submission/index.ts"),
  ],
  [
    "Access control",
    "Authentication, authorization, role checks",
    "Sahay permissions",
    source(projects.sahay, "apps/api/src/modules/handoffs/handoffs.routes.ts"),
  ],
  [
    "Offline systems",
    "IndexedDB, Dexie, sync queues and retries",
    "Sync engine",
    source(projects.sahay, "apps/web/lib/offline/sync-engine.ts"),
  ],
  [
    "Testing and tools",
    "Vitest, Playwright, Git, Docker, GitHub Actions",
    "Sahay sync tests",
    source(projects.sahay, "apps/web/lib/offline/sync-engine.test.ts"),
  ],
];
export default function Home() {
  return (
    <>
      <a href="#work" className="skip">
        Skip to work
      </a>
      <Hero />
      <main className="wrap">
        <Work />
        <section id="experience">
          <h2>Experience</h2>
          {experience.map((job) => (
            <article key={job.company}>
              <div className="role">
                <h3>{job.role}</h3>
                <p>
                  {job.company}
                  {job.contract && " · " + job.contract}
                </p>
                <p>{job.dates}</p>
              </div>
              <ul>
                {job.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>
        <section id="skills">
          <h2>Skills</h2>
          <dl>
            {skills.map(([category, tools, label, url]) => (
              <div key={category}>
                <dt>{category}</dt>
                <dd>{tools}</dd>
                <dd>
                  <a href={url}>
                    {label}
                    <ArrowUpRight />
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </section>
        <section id="about">
          <div>
            <h2>About me</h2>
            <p>{education}</p>
          </div>
          <div>
            <p className="big">
              I like following a small interaction all the way through a system.
            </p>
            <p>
              In Riven, the second click on Submit took me from the form to a
              database lock. In Sahay, I had to distinguish a referral saved on
              a phone from one a clinic had actually seen.
            </p>
            <a href="/resume">View my résumé →</a>
          </div>
        </section>
        <section id="contact">
          <h2>Contact</h2>
          <p>
            I’m open to development projects and fellowships. Send me the role
            or the problem you’re working on.
          </p>
          <a className="mail" href={"mailto:" + email}>
            {email}
          </a>
          <div className="actions">
            {Object.entries(profiles).map(([key, url]) => (
              <a key={key} href={url}>
                {key}
                <ArrowUpRight />
              </a>
            ))}
          </div>
        </section>
      </main>
      <footer className="wrap">
        <strong>Aman Kumar</strong>
        <a href="#top">
          Top <ArrowUp />
        </a>
      </footer>
    </>
  );
}
