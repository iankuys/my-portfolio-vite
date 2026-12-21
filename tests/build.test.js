import test from "node:test";
import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
import { projects } from "../src/data/projects.js";

test("omitted exercises have no published static case-study documents", () => {
  for (const slug of ["calendar", "budget-buddy", "live-sheets", "flask-chat",
    "tcp-chat", "aspire-chat", "agent-messaging", "pdf-analysis", "building-management",
    "video-study", "zigzag", "object-detection"]) {
    assert.equal(existsSync(new URL(`../dist/work/${slug}/index.html`, import.meta.url)), false, slug);
  }
});
test("static hosting has a dedicated 404 document rather than a homepage catch-all", async () => {
  const html = await readFile(
    new URL("../dist/404.html", import.meta.url),
    "utf8",
  );
  assert.ok(html.includes("This page isn’t in the archive."));
  const config = JSON.parse(
    await readFile(new URL("../vercel.json", import.meta.url), "utf8"),
  );
  assert.equal(config.rewrites, undefined);
});
for (const [path, title, summary] of [
  ["/", "Computer science"],
  ["/work", "Work"],
  ["/about", "Ian Ku"],
  ...projects.map((p) => ["/work/" + p.slug, p.title, p.summary]),
]) {
  test(`production HTML contains readable content and metadata: ${path}`, async () => {
    const file = new URL(
      "../dist" + (path === "/" ? "" : path) + "/index.html",
      import.meta.url,
    );
    const html = await readFile(file, "utf8");
    assert.ok(html.includes("<main"), path);
    assert.ok(html.includes(title.replaceAll("&", "&amp;")), path);
    const description = html.match(
      /<meta\s+name="description"\s+content="([^"]{30,})"/,
    );
    assert.ok(description, path);
    if (summary) assert.equal(description[1], summary.replaceAll("&", "&amp;"));
    assert.ok(html.includes(`data-prerender-url="${path}"`));
    assert.ok(!html.includes("hi :D"));
    assert.doesNotMatch(html, /mkr-app/i);
    if (path === "/about") {
      const firstRole = html.split("Selected experience</h2>")[1].split("</div>")[0];
      assert.ok(firstRole.includes("<dt>2025–present</dt>"));
      assert.ok(firstRole.includes("<strong>Archiboost AI</strong>"));
      assert.ok(firstRole.includes("<span>Founding engineer</span>"));
    } else {
      assert.doesNotMatch(html, /archiboost/i);
    }
  });
}
test("all figures, recordings, study downloads and CV exist in production assets", async () => {
  const paths = new Set([
    "/ianku/resume.pdf",
    ...projects.flatMap((p) => p.blocks.map((b) => b.volleySrc).filter(Boolean)),
    ...projects.flatMap((p) => (p.downloads ?? []).map((d) => d.url)),
    ...projects.flatMap((p) =>
      p.blocks.flatMap((b) => Object.values(b.cohorts ?? {}).map((c) => c.url)),
    ),
    ...projects.flatMap((p) =>
      p.figures.flatMap((f) => [f.src, f.thumbnailSrc, f.mobileSrc, f.video, f.animation].filter(Boolean)),
    ),
  ]);
  for (const path of paths)
    assert.ok(
      (await stat(new URL("../dist" + path, import.meta.url))).size > 0,
      path,
    );
});
