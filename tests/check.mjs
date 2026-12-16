import { chromium } from "playwright";
import { readdirSync, existsSync } from "node:fs";
import { pathToFileURL, fileURLToPath } from "node:url";
import assert from "node:assert/strict";
const files = [
  "index.html",
  ...readdirSync("pages")
    .filter((f) => f.endsWith(".html"))
    .map((f) => "pages/" + f),
];
assert.equal(files.length, 5);
const seo = [new Set(), new Set(), new Set()];
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM });
const errors = [];
try {
  for (const file of files) {
    const page = await browser.newPage({ reducedMotion: "reduce" });
    await page.route("https://**/*", (route) => route.abort());
    page.on("pageerror", (err) => errors.push(file + " " + err.message));
    await page.goto(pathToFileURL(file).href);
    const data = await page.evaluate(() => {
      const q = (s) => document.querySelector(s);
      return {
        seo: [
          document.title,
          q("[name=description]").content,
          q("[name=keywords]").content,
        ],
        missing: [
          "header",
          "nav.navbar",
          "main",
          "h1",
          "section",
          "article",
          "footer",
          ".navbar-toggler",
          "[data-aos]",
        ].filter((s) => !q(s)),
        bad: document.querySelectorAll("img:not([alt]),[style],style").length,
        links: [...document.querySelectorAll("[href],[src],[poster]")]
          .flatMap((e) => [e.href, e.src, e.poster])
          .filter((x) => typeof x === "string" && x.startsWith("file:")),
      };
    });
    data.seo.forEach((x, i) => {
      assert(x.trim());
      seo[i].add(x);
    });
    if (data.bad || data.missing.length)
      errors.push([file, data.bad, ...data.missing]);
    for (const link of data.links)
      if (!existsSync(fileURLToPath(link))) errors.push(link);
    for (const width of [320, 375, 768, 992, 1024, 1200, 1280, 1440]) {
      await page.setViewportSize({ width, height: 850 });
      const button = page.locator(".navbar-toggler");
      const menu = page.locator(".navbar-collapse");
      const check = async () => {
        const size = await page.evaluate(
          () => document.documentElement.scrollWidth,
        );
        if (size > width) errors.push([file, width, size]);
      };
      await check();
      if (await button.isVisible()) {
        await button.click({ timeout: 2500 });
        await menu
          .locator("a")
          .first()
          .waitFor({ state: "visible", timeout: 2000 });
        await check();
        await button.click();
        await menu.waitFor({ state: "hidden", timeout: 2000 });
      } else assert(await menu.isVisible());
    }
    console.log(file, errors.length);
    await page.close();
  }
  seo.forEach((set) => assert.equal(set.size, 5));
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
