import { Riven, Sahay } from "@/components/Studies";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import { projects } from "@/config/portfolio";

import { Actions } from "@/components/Work";
import { metadataFor } from "@/config/meta";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
export const dynamicParams = false;
export const generateStaticParams = () =>
  Object.keys(projects).map((slug) => ({ slug }));
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = projects[slug];
  if (!p) notFound();
  return metadataFor(
    p.name + " — " + p.kind.split(" · ")[0] + " | Aman Kumar",
    p.intro,
    "/projects/" + slug,
  );
}
export default async function Study({ params }: Props) {
  const { slug } = await params;
  const p = projects[slug];
  if (!p) notFound();
  return (
    <>
    <SiteNav />
    <main className={`wrap study study-${slug}`} id="main">
      <nav aria-label="Project navigation">
        <Link href="/#work">
          <ArrowLeft /> Selected work
        </Link>
        <Link href="/#contact">Discuss a project</Link>
      </nav>
      <header>
        <div>
          <p className="kind">{p.kind}</p>
          <h1>{p.name}</h1>
          <p className="stack">{p.stack}</p>
        </div>
        <div>
          <p className="big">{p.lead}</p>
          <p className="study-role"><strong>My role:</strong> {slug === "riven" ? "Full-stack product development" : "Team contributor — local persistence and synchronization"}</p>
          <Actions project={p} />
        </div>
      </header>
      {slug === "riven" ? <Riven /> : <Sahay />}
      <nav aria-label="After the case study">
        <Link href={slug === "riven" ? "/projects/sahay" : "/projects/riven"}>
          Next study · {slug === "riven" ? "Sahay" : "Riven"} →
        </Link>
        <Link href="/#contact">Discuss a project</Link>
      </nav>
    </main>
    </>
  );
}
