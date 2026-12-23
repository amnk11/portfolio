// Optional real-browser QA tool. Run with a local server and Playwright available.
// PLAYWRIGHT_MODULE may point to an existing installation rather than adding a dependency.
import { createRequire } from "node:module";
import { mkdir, readFile } from "node:fs/promises";
import assert from "node:assert/strict";
import path from "node:path";

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const baseURL = process.env.BASE_URL || "http://localhost:3000";
const output = path.resolve("audit/redesign/screenshots");
const routes = ["/", "/projects/riven", "/projects/sahay", "/resume", "/showcase"];
const widths = [360, 390, 768, 1024, 1280, 1440, 1920];
await mkdir(output, { recursive: true });

let axePath;
try { axePath = require.resolve("axe-core/axe.min.js"); } catch { console.log("axe-core not installed; automated accessibility scan skipped."); }
const browser = await chromium.launch({ channel: "chrome", headless: true });
const context = await browser.newContext({ baseURL, acceptDownloads: true, reducedMotion: "reduce" });
const page = await context.newPage();
const errors = [];
page.on("pageerror", error => errors.push(error.message));
page.on("console", message => { if (message.type() === "error") errors.push(message.text()); });

try {
  for (const route of routes) {
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      const response = await page.goto(route, { waitUntil: "networkidle" });
      assert.equal(response.status(), 200, route);
      await page.evaluate(async () => {
        await document.fonts.ready;
        // Trigger responsive lazy images without injecting or changing page styles.
        for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight) {
          window.scrollTo(0, y);
          await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        }
        window.scrollTo(0, 0);
        await Promise.all([...document.images].map(image => image.decode().catch(() => {})));
      });
      const layout = await page.evaluate(() => ({
        viewport: innerWidth,
        document: document.documentElement.scrollWidth,
        brokenImages: [...document.images].filter(image => image.complete && !image.naturalWidth).length,
        mainHeading: document.querySelectorAll("h1").length,
      }));
      assert.ok(layout.document <= layout.viewport, `${route} @ ${width}: horizontal overflow ${layout.document}`);
      assert.equal(layout.brokenImages, 0, `${route} @ ${width}: broken images`);
      assert.equal(layout.mainHeading, 1);
      const slug = route === "/" ? "home" : route.slice(1).replaceAll("/", "-");
      await page.screenshot({ path: path.join(output, `${slug}-${width}.png`), fullPage: true, animations: "disabled" });
      if (axePath && [390, 1440].includes(width)) {
        await page.addScriptTag({ path: axePath });
        const violations = await page.evaluate(async () => (await window.axe.run({
          runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] }
        })).violations.map(({ id, nodes }) => ({ id, nodes: nodes.map(node => node.target) })));
        assert.deepEqual(violations, [], `${route} @ ${width}: axe violations`);
      }
      console.log(`PASS ${route} @ ${width}px`);
    }
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("link", { name: "Explore my work" }).click();
  assert.ok(page.url().endsWith("#work"));
  await page.getByRole("link", { name: "Read Riven case study" }).click();
  await page.waitForURL("**/projects/riven");
  const trigger = page.getByRole("button", { name: "Enlarge Riven form builder" });
  await trigger.click();
  const dialog = page.getByRole("dialog");
  await dialog.waitFor();
  await dialog.getByRole("button", { name: "Zoom in" }).click();
  await dialog.getByRole("button", { name: "Next screenshot" }).click();
  await page.keyboard.press("Escape");
  assert.equal(await dialog.count(), 0);
  assert.equal(await trigger.evaluate(node => node === document.activeElement), true);
  await page.getByText("Inspect the two assertions", { exact: true }).click();
  assert.ok(await page.getByText("Excerpt from the integration test", { exact: false }).isVisible());

  await page.goto("/projects/sahay");
  await page.getByText("Explore all 12 referral states", { exact: true }).click();
  assert.equal(await page.locator("table tbody tr").count(), 12);

  await page.goto("/resume");
  const downloadEvent = page.waitForEvent("download");
  await page.getByRole("link", { name: "Download PDF" }).click();
  const download = await downloadEvent;
  const downloaded = await readFile(await download.path());
  assert.deepEqual(downloaded, await readFile("public/aman-kumar.pdf"));

  await page.goto("/");
  const contact = page.getByRole("link", { name: "Start a conversation" });
  assert.match(await contact.getAttribute("href"), /^mailto:.*\?subject=Project%20inquiry$/);
  await page.getByRole("button", { name: "Copy email" }).click();
  assert.match(await page.getByRole("status").innerText(), /Email copied|copy it manually/i);

  await page.goto("/showcase");
  const links = await page.locator("a[href]").evaluateAll(anchors => anchors.map(anchor => anchor.getAttribute("href")));
  assert.ok(links.every(href => href.startsWith("#")), "Showcase must not link outside its own content.");
  assert.deepEqual(errors, [], "Browser errors");
  console.log("PASS browser interactions; review screenshot files before release.");
} finally {
  await browser.close();
}
