import Hero, { Profiles } from "@/components/Hero";
import Work from "@/components/Work";
import CopyEmail from "@/components/CopyEmail";
import { experience, email, projects, source } from "@/config/portfolio";
import { profile } from "@/config/meta";
import { ArrowUp, ArrowUpRight } from "lucide-react";

const skills = [
  ["Languages", "TypeScript, JavaScript, SQL"],
  [
    "Frontend",
    "React, Next.js, Tailwind CSS",
    "Form editor",
    source(projects.riven, "apps/web/app/dashboard/forms/[id]/page.tsx"),
  ],
  [
    "Backend",
    "Node.js, Express, REST, tRPC",
    "Form API",
    source(projects.riven, "packages/trpc/server/routes/form/route.ts"),
  ],
  [
    "Data",
    "PostgreSQL, Drizzle, IndexedDB, Dexie",
    "Offline store",
    source(projects.sahay, "apps/web/lib/offline/db.ts"),
  ],
  [
    "Workflows",
    "Role checks, state machines, synchronization",
    "State rules",
    source(projects.sahay, "packages/domain/src/handoff-state-machine.ts"),
  ],
  [
    "Testing & tools",
    "Vitest, Playwright, Git, Docker, GitHub Actions",
    "Sync tests",
    source(projects.sahay, "apps/web/lib/offline/sync-engine.test.ts"),
  ],
];

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(profile).replace(/</g, "\\u003c"),
        }}
      />
      <Hero />
      <main id="main">
        <div className="wrap">
          <Work />
          <section id="experience" className="split">
            <h2>Experience</h2>
            <div>
              {experience.map((job) => (
                <article key={job.company}>
                  <div className="job">
                    <h3>{job.company}</h3>
                    <span>{job.dates}</span>
                  </div>
                  <p>
                    {job.role}
                    {job.contract && " · " + job.contract}
                  </p>
                  <p>{job.items.join(" ")}</p>
                </article>
              ))}
            </div>
          </section>
          <section id="skills" className="split">
            <h2>Skills</h2>
            <dl>
              {skills.map(([title, list, label, href]) => (
                <div key={title}>
                  <dt>{title}</dt>
                  <dd>{list}</dd>
                  {href && (
                    <dd>
                      <a href={href}>
                        {label}
                        <ArrowUpRight />
                      </a>
                    </dd>
                  )}
                </div>
              ))}
            </dl>
          </section>
        </div>
        <section id="about">
          <div className="wrap split">
            <h2>
              About <em>me</em>
            </h2>
            <div>
              <p className="big">
                I’m Aman, a full-stack developer in India. I like working on
                both sides of a product, from the screens people use to the
                systems that keep their data in order.
              </p>
              <p>
                I’m studying Electrical Engineering at Purnea College of
                Engineering and expect to finish my B.Tech in 2028.
              </p>
              <p>
                I work on SaaS MVPs, dashboards and API integrations, and help
                teams improve existing apps.
              </p>
              <a href="/resume">
                View résumé <ArrowUpRight />
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer id="contact" className="wrap">
        <h2>
          Get in <em>touch</em>
        </h2>
        <p>For roles, remote projects or questions about my work.</p>
        <div className="address">
          <a className="mail" href={"mailto:" + email}>
            {email}
          </a>
          <CopyEmail />
        </div>
        <div className="profiles">
          <Profiles />
          <a href="/resume">
            Résumé <ArrowUpRight />
          </a>
          <a href="#top">
            Top <ArrowUp />
          </a>
        </div>
      </footer>
    </>
  );
}
