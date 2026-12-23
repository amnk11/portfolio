import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

// Run against static production output after bun run build.
const page = (path) => readFile(".next/server/app/" + path + ".html", "utf8");
const anchorHrefs = (html) => [...html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)].map((match) => match[1]);

test("Home is client-oriented and section links have targets", async () => {
  const home = await page("index");
  const positions = ["work", "skills", "services", "about", "experience", "contact"].map(id => home.indexOf('id="' + id + '"'));
  assert.ok(positions.every(position => position > 0));
  assert.deepEqual(positions, [...positions].sort((a,b) => a-b));
  const hero = home.match(/<header class="hero wrap"[^>]*>(.*?)<\/header>/s)?.[1];
  assert.ok(hero);
  assert.match(hero, /<h1[^>]*>.*Aman Kumar.*<\/h1>/s);
  assert.match(hero, /Independent full-stack developer/);
  assert.doesNotMatch(hero, /Riven|Sahay|<img|<picture/i);
  assert.deepEqual(anchorHrefs(hero), ["#work", "#contact"]);
  assert.match(home, /SaaS &amp; MVP development/);
  assert.match(home, /Aman Kumar/);
  assert.doesNotMatch(home, /hero_banner|ipl_preview/);
  for (const href of anchorHrefs(home)) {
    const id = href.match(/^\/?#(.+)$/)?.[1];
    if (id) assert.ok(home.includes('id="' + id + '"'), id);
  }
  assert.match(home, /mailto:amankrdev28@gmail.com\?subject=Project%20inquiry/);
  assert.match(home, /Copy email/);
});

for (const [slug, repo, live] of [
  ["riven", "riven", "https://www.rivenforms.in/"],
  ["sahay", "orion", "https://sahaycare.vercel.app/"],
]) {
  test(slug + " preserves genuine links and product inspection", async () => {
    const home = await page("index"), study = await page("projects/" + slug);
    assert.ok(home.includes('href="/projects/' + slug + '"'));
    for (const html of [home, study]) {
      assert.ok(html.includes('href="https://github.com/amnk11/' + repo + '"'));
      assert.ok(html.includes('href="' + live + '"'));
      assert.match(html, /aria-haspopup="dialog"/);
    }
    assert.equal((study.match(/<h1[ >]/g) || []).length, 1);
    assert.match(study, /My role:/);
    if (slug === "sahay") assert.equal((study.match(/scope="row"/g) || []).length, 12);
  });
}

test("Canonical metadata and social previews are present", async () => {
  const titles = new Set();
  for (const route of ["index", "projects/riven", "projects/sahay", "resume", "showcase"]) {
    const html = await page(route);
    const url = "https://www.amnk.tech/" + (route === "index" ? "" : route);
    assert.equal(new URL(html.match(/rel="canonical" href="([^"]+)"/)[1]).href, url);
    assert.equal(new URL(html.match(/property="og:url" content="([^"]+)"/)[1]).href, url);
    assert.ok(html.includes("https://www.amnk.tech/opengraph-image"));
    titles.add(html.match(/<title>(.*?)<\/title>/)[1]);
    if (route === "index") {
      const data = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1]);
      assert.equal(data["@type"], "ProfilePage");
      assert.equal(data.mainEntity["@type"], "Person");
      assert.equal(data.mainEntity.name, "Aman Kumar");
    }
  }
  assert.equal(titles.size, 5);
});

test("Case studies retain precise reliability evidence and prototype limitations", async () => {
  const riven = await page("projects/riven");
  assert.match(riven, /id="retry"/);
  assert.match(riven, /expect\(a.id\).toBe\(b.id\)/);
  assert.match(riven, /toHaveLength\(1\)/);
  assert.match(riven, /actions\/runs\/50648274831\/job\/156283748524/);
  assert.match(riven, /exactly-once delivery/);
  const sahay = await page("projects/sahay");
  assert.match(sahay, /id="sync"/);
  assert.match(sahay, /does not merge/);
  assert.match(sahay, /simulates SMS/);
  assert.match(sahay, /not a clinically validated deployment/);
});

test("Résumé retains experience, projects and existing PDF", async () => {
  const resume = await page("resume");
  assert.ok(resume.indexOf("<h2>Projects") < resume.indexOf("<h2>Experience"));
  assert.match(resume, /Full-Stack Developer Intern/);
  assert.match(resume, /Independent Contractor/);
  assert.doesNotMatch(resume, /tel:|\+91\s*\d{10}|CGPA/i);
  assert.match(resume, /href="\/aman-kumar.pdf"/);
  const pdf = await readFile("public/aman-kumar.pdf");
  assert.equal(pdf.subarray(0, 5).toString(), "%PDF-");
});

test("Showcase has an isolated link graph and no contact details", async () => {
  const html = await page("showcase");
  assert.match(html, /Upwork Messages/);
  assert.match(html, /noindex, nofollow/);
  assert.doesNotMatch(html, /mailto:|tel:|amankrdev28|linkedin\.com|github\.com|aman-kumar\.pdf/i);
  for (const href of anchorHrefs(html)) {
    assert.match(href, /^#[\w-]+$/);
    assert.ok(html.includes('id="' + href.slice(1) + '"'));
  }
  assert.doesNotMatch(html, /<form\b/);
  assert.match(html, /riven-builder-mobile/);
  assert.match(html, /sahay-review-mobile/);
  const summaries = await readFile("docs/upwork-portfolio.md", "utf8");
  assert.doesNotMatch(summaries, /https?:\/\/|mailto:|[\w.-]+@[\w.-]+\.\w+/);
});
