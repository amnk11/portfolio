import Link from "next/link";
import { projects, type Project } from "@/config/portfolio";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Product from "./Product";

export function Actions({ project: p, slug }: { project: Project; slug?: string }) {
  return (
    <div className="actions project-actions">
      {slug && <Link href={"/projects/" + slug} className="primary" aria-label={"Read " + p.name + " case study"}>Case study <ArrowRight aria-hidden /></Link>}
      <a className="text-link" href={p.live}>{p.name === "Riven" ? "Live product" : "Public overview"} <ArrowUpRight aria-hidden /></a>
      <a className="quiet-link" href={p.repo} aria-label={p.name + " on GitHub"}>Source code <ArrowUpRight aria-hidden /></a>
    </div>
  );
}
export default function Work() {
  return (
    <section id="work" className="work section" tabIndex={-1}>
      <h2>Selected work</h2>
      <article className="flagship">
        <div className="riven-display"><Product slug="riven" compact /></div>
        <div className="flagship-intro">
          <p className="kind">Live form builder</p>
          <h3>Riven</h3>
          <p>I built a visual editor where people can drag questions into place and branch based on earlier answers. The API validates each path, saves responses safely on retries and queues delivery to Google Sheets.</p>
          <Actions project={projects.riven} slug="riven" />
          <p className="stack">Next.js / tRPC / PostgreSQL</p>
        </div>
      </article>
      <article className="sahay-feature">
        <div className="sahay-copy">
          <p className="kind">Offline-first · Team prototype</p>
          <h3>Sahay</h3>
          <p>Clinics can save a referral offline and send it when the connection returns. I worked on local storage, synchronization and the referral workflow.</p>
          <Actions project={projects.sahay} slug="sahay" />
          <dl className="sahay-states">
            <div><dt>Saved</dt><dd>On the device</dd></div>
            <div><dt>Synced</dt><dd>On the server</dd></div>
            <div><dt>Acknowledged</dt><dd>By receiving staff</dd></div>
          </dl>
          <p className="stack">Next.js / Dexie / Express / PostgreSQL</p>
        </div>
        <div className="sahay-display"><Product slug="sahay" compact /></div>
      </article>
    </section>
  );
}
