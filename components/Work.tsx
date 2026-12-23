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
          href={"/projects/" + slug}
          className="caseLink"
          aria-label={"Read " + p.name + " case study"}
        >
          Case study <ArrowRight />
        </a>
      )}
      <a href={p.live}>
        {p.name === "Riven" ? "Visit Riven" : "View public overview"}{" "}
        <ArrowUpRight />
      </a>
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
        <article key={slug} className={"feature " + slug + "Row"}>
          <div className="summary">
            <p className="kind">{p.kind}</p>
            <h3>{p.name}</h3>
            <p>{p.intro}</p>
            <p className="stack">{p.stack}</p>
            <Actions project={p} slug={slug} />
          </div>
          <Product slug={slug} compact />
        </article>
      ))}
    </section>
  );
}
