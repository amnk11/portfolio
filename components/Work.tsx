import Link from "next/link";
import { projects, type Project } from "@/config/portfolio";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Product from "./Product";
export function Actions({
  project: p,
  slug,
}: {
  project: Project;
  slug?: string;
}) {
  return (
    <div className="actions">
      {slug && (
        <a
          className="pill"
          href={"/projects/" + slug}
          aria-label={"Read " + p.name + " case study"}
        >
          Case study <ArrowRight />
        </a>
      )}
      {p.live && (
        <a href={p.live}>
          {p.name === "Sahay" ? "View public overview" : "Visit Riven"}{" "}
          <ArrowUpRight />
        </a>
      )}
      {p.name === "Riven" && !slug && (
        <a href="#retry">
          Retry test <ArrowRight />
        </a>
      )}
      <a href={p.repo} aria-label={p.name + " on GitHub"}>
        GitHub <ArrowUpRight />
      </a>
    </div>
  );
}
export default function Work() {
  return (
    <section id="work" tabIndex={-1}>
      <h2>
        Selected <em>work</em>
      </h2>
      {Object.entries(projects).map(([slug, p]) => (
        <article className={"feature " + slug + "Row"} key={slug}>
          <div className="summary">
            <h3>{p.name}</h3>
            <div>
              <p>{p.intro}</p>
              <Actions project={p} slug={slug} />
            </div>
          </div>
          {slug === "riven" && (
            <aside className="question">
              <p>
                Two simultaneous submissions with the same attempt ID returned
                one response ID and created one delivery record in the test.
              </p>
              <Link href="/projects/riven#retry">
                See the retry test <ArrowRight />
              </Link>
            </aside>
          )}
          <Product slug={slug} />
        </article>
      ))}
    </section>
  );
}
