import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

// Run against static production output after bun run build.
const page = (path) => readFile(".next/server/app/" + path + ".html", "utf8");
test("Work comes first and every section link has a target", async () => {
  const home = await page("index");
  const positions = ["work", "experience", "skills", "about", "contact"].map(
    (id) => home.indexOf('id="' + id + '"'),
  );
  assert.ok(positions[0] > 0);
  assert.deepEqual(
    positions,
    [...positions].sort((a, b) => a - b),
  );
  for (const [, id] of home.matchAll(/href="#([^"]+)"/g))
    assert.ok(home.includes('id="' + id + '"'), id);
});
for (const [slug, repo, live] of [
  ["riven", "riven", "https://www.rivenforms.in/"],
  ["sahay", "orion", "https://sahaycare.vercel.app/"],
]) {
  test(
    slug + " has direct source access and a canonical case study",
    async () => {
      const home = await page("index"),
        study = await page("projects/" + slug);
      assert.ok(home.includes('href="/projects/' + slug + '"'));
      for (const html of [home, study]) {
        assert.ok(
          html.includes('href="https://github.com/amnk11/' + repo + '"'),
        );
        if (live) assert.ok(html.includes('href="' + live + '"'));
      }
      assert.ok(
        study.includes(
          'rel="canonical" href="https://www.amnk.tech/projects/' + slug + '"',
        ),
      );
      assert.equal((study.match(/<h1[ >]/g) || []).length, 1);
      if (slug === "sahay")
        assert.equal((study.match(/scope="row"/g) || []).length, 12);
    },
  );
}
test("Project links precede both previews and images no longer navigate to files", async () => {
  const html = await page("index");
  for (const slug of ["riven", "sahay"]) {
    const block = html
      .split('class="feature ' + slug + 'Row"')[1]
      .split("</article>")[0];
    assert.ok(block.indexOf('href="/projects/' + slug + '"') >= 0);
    assert.ok(
      block.indexOf('href="/projects/' + slug + '"') <
        block.indexOf("<picture"),
    );
    assert.match(block, /aria-haspopup="dialog"/);
    assert.doesNotMatch(block, /<a [^>]*href="[^"]+\.webp"/);
  }
});
test("Skills has a separate navigation target and only two projects are listed", async () => {
  const home = await page("index");
  assert.match(home, /href="#skills">Skills<\/a>/);
  assert.match(home, /<section id="skills"[^>]*><h2>Skills<\/h2>/);
  assert.equal((home.match(/class="feature /g) || []).length, 2);
  assert.doesNotMatch(home, /Authentication API|projects\/authentication/);
});

test("Full name is visible and implementation detail stays in the study", async () => {
  const home = await page("index");
  assert.match(home, /<h1>Aman <em>Kumar<\/em><\/h1>/);
  assert.doesNotMatch(
    home,
    /attempt ID|database lock|projects\/riven#retry|How I’d start|What I can build/,
  );
  assert.match(home, /Copy email/);
  assert.match(home, /View public overview/);
});
test("All pages use the production domain and the homepage identifies the developer", async () => {
  const titles = new Set();
  for (const route of ["index", "projects/riven", "projects/sahay", "resume"]) {
    const html = await page(route);
    const url = "https://www.amnk.tech/" + (route === "index" ? "" : route);
    assert.equal(
      new URL(html.match(/rel="canonical" href="([^"]+)"/)[1]).href,
      url,
    );
    assert.equal(
      new URL(html.match(/property="og:url" content="([^"]+)"/)[1]).href,
      url,
    );
    assert.ok(html.includes("https://www.amnk.tech/share.jpg"));
    titles.add(html.match(/<title>(.*?)<\/title>/)[1]);
    if (route === "index") {
      const data = JSON.parse(
        html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1],
      );
      assert.equal(data["@type"], "ProfilePage");
      assert.equal(data.mainEntity["@type"], "Person");
      assert.equal(data.mainEntity.name, "Aman Kumar");
    }
  }
  assert.equal(titles.size, 4);
});
test("Case studies distinguish the recorded check from external delivery and offline claims", async () => {
  const riven = await page("projects/riven");
  assert.match(riven, /id="retry"/);
  assert.match(riven, /expect\(a.id\).toBe\(b.id\)/);
  assert.match(riven, /toHaveLength\(1\)/);
  assert.match(riven, /actions\/runs\/50648274831\/job\/156283748524/);
  const sahay = await page("projects/sahay");
  assert.match(sahay, /id="sync"/);
  assert.match(sahay, /does not merge/);
  assert.match(sahay, /simulates SMS/);
});

test("Web résumé leads with projects and leaves telephone details in the download", async () => {
  const resume = await page("resume");
  assert.ok(resume.indexOf("<h2>Projects") < resume.indexOf("<h2>Experience"));
  assert.match(resume, /Full-Stack Developer Intern/);
  assert.match(resume, /Independent Contractor/);
  assert.doesNotMatch(resume, /tel:|\+91\s*\d{10}|CGPA/i);
  assert.match(resume, /href="\/aman-kumar.pdf"/);
});
