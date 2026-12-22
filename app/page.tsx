import Services from "@/components/Services";
import CopyEmail from "@/components/CopyEmail";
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
    "PostgreSQL, Drizzle ORM",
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
        <Services />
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
            <p>
              Independent full-stack developer and product engineer based in
              India.
            </p>
            <p>{education}</p>
          </div>
          <div>
            <p className="big">
              In Riven, the second click on Submit took me from the form to a
              database lock.
            </p>
            <p>
              In Sahay, I had to distinguish a referral saved on a phone from
              one a clinic had actually seen.
            </p>
            <a href="/resume">View my résumé →</a>
          </div>
        </section>
        <section id="contact">
          <h2>Discuss a project</h2>
          <a className="mail" href={"mailto:" + email}>
            {email}
          </a>
          <div className="actions">
            <CopyEmail />
            {Object.entries(profiles).map(([key, url]) => (
              <a key={key} href={url}>
                {key}
                <ArrowUpRight />
              </a>
            ))}
          </div>
          <div className="brief">
            <div>
              <p>
                Tell me what you’re building, what needs to work and where
                you’re stuck. Include any technical constraints or deadline.
                Please use dummy data and leave out credentials.
              </p>
              <p>
                I’m based in India and open to remote projects. I work in
                English and agree on hours for each project.
              </p>
            </div>
            <div>
              <h3>How I’d start</h3>
              <p>
                I’d review your brief or existing app with you. We’d agree on a
                first milestone and how to tell when it works.
              </p>
              <p>
                I’d share progress as I build and test, then walk you through
                the result and hand over the code and setup notes. We can scope
                deployment or further work separately.
              </p>
            </div>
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
