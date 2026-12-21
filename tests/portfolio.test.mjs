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
          'rel="canonical" href="https://amnk11.vercel.app/projects/' +
            slug +
            '"',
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
  assert.match(home, /<section id="skills"><h2>Skills<\/h2>/);
  assert.equal((home.match(/class="feature /g) || []).length, 2);
  assert.doesNotMatch(home, /Authentication API|projects\/authentication/);
});
