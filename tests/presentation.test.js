import test, { after } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "vite";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { projects, featuredSlugs } from "../src/data/projects.js";

const server = await createServer({
  server: { middlewareMode: true },
  appType: "custom",
});
after(() => server.close());
const { default: App } = await server.ssrLoadModule("/src/App.jsx");
const render = (url) =>
  renderToStaticMarkup(createElement(App, { initialUrl: url }));
const entries = (html) =>
  [...html.matchAll(/data-project-slug="([^"]+)"/g)].map((m) => m[1]);

test("every project remains a navigable entry before client JavaScript", () => {
  const html = render("/work");
  assert.equal(new Set(entries(html)).size, 10);
  for (const project of projects)
    assert.ok(html.includes(`href="/work/${project.slug}"`));
});
test("Work offers five section links with accurate counts and matching previews", () => {
  const links = [
    ["/work", "All (10)", projects.map((project) => project.slug)],
    ["/work?section=ai", "AI &amp; ML (4)", ["inflow", "linkedin-agent", "ml-experiments", "converge"]],
    ["/work?section=systems", "Systems (2)", ["thread-scheduling", "smart-curtains"]],
    ["/work?section=research", "Research (2)", ["manual-segmentation", "tissue-cohort-discovery"]],
    ["/work?section=applications", "Applications (2)", ["poker", "space-hell"]],
  ];
  for (const [url, , visible] of links) {
    const html = render(url);
    const nav = html.match(/<nav class="work-sections"[^]*?<\/nav>/)[0];
    const anchors = [...nav.matchAll(/<a href="([^"]+)"([^>]*)>([^]*?)<\/a>/g)];
    assert.deepEqual(
      anchors.map(([, href, , content]) => [href, content.replace(/<\/?span>/g, "")]),
      links.map(([href, label]) => [href, label]),
    );
    const active = anchors.filter(([, , attrs]) => attrs.includes('aria-current="page"'));
    assert.deepEqual(active.map(([, href]) => href), [url]);
    assert.deepEqual(entries(html), visible);
    assert.ok(html.includes('data-preview-slug="' + visible[0] + '"'));
  }
});
test("Home retains eight unique selections including the six featured projects", () => {
  const html = render("/");
  const selected = entries(html);
  assert.equal(selected.length, 8);
  assert.equal(new Set(selected).size, 8);
  assert.ok(featuredSlugs.every((slug) => selected.includes(slug)));
  assert.ok(html.includes(`data-preview-slug="${featuredSlugs[0]}"`));
});

test("Inflow keeps its inbox preview and leads the case study with two diagrams", () => {
  const evidence = "/projects/evidence/inflow-";
  const inbox = evidence + "inbox.webp";
  const architecture = evidence + "architecture.svg";
  const classification = evidence + "classification.svg";
  for (const url of ["/", "/work", "/work?section=ai"]) {
    const html = render(url);
    const row = html.match(/data-project-slug="inflow"[^]*?<\/li>/)?.[0];
    assert.ok(row?.includes(`src="${inbox}"`), url);
    assert.ok(!html.includes(architecture) && !html.includes(classification), url);
    if (url !== "/") {
      const preview = html.match(/data-preview-slug="inflow"[^]*?<\/aside>/)?.[0];
      assert.ok(preview?.includes(`src="${inbox}"`), url);
      assert.match(preview, /Original Inflow interface/);
    }
  }

  const html = render("/work/inflow");
  const cover = html.match(/<figure class="project-cover">[^]*?<\/figure>/)?.[0];
  assert.ok(cover?.includes(`src="${architecture}"`));
  const discussion = html.match(/<h2>Structured classification[^]*?<\/section>/)?.[0];
  assert.ok(discussion?.includes(`src="${classification}"`));
  const gallery = html.slice(html.indexOf('class="figure-grid"'));
  assert.deepEqual(
    [...gallery.matchAll(/<img\b[^>]*src="([^"]+)"/g)].map((m) => m[1]),
    [architecture, classification, inbox, evidence + "workspace.webp", evidence + "reply.webp"],
  );
});

test("LinkedIn previews the ReAct loop and opens on the extraction sequence", () => {
  const overview = "/projects/evidence/linkedin-agent-control-loop.svg";
  const detail = "/projects/evidence/linkedin-agent-extraction.svg";
  for (const url of ["/", "/work", "/work?section=ai"]) {
    const html = render(url);
    const row = html.match(/data-project-slug="linkedin-agent"[^]*?<\/li>/)?.[0];
    assert.ok(row?.includes(`src="${overview}"`), url);
    assert.ok(!html.includes(detail), url);
  }
  const html = render("/work/linkedin-agent");
  const cover = html.match(/<figure class="project-cover">[^]*?<\/figure>/)?.[0];
  assert.ok(cover?.includes(`src="${detail}"`));
  const gallery = html.slice(html.indexOf('class="figure-grid"'));
  assert.deepEqual(
    [...gallery.matchAll(/<img\b[^>]*src="([^"]+)"/g)].map((m) => m[1]),
    [overview, detail],
  );
});

test("ML previews the tweet data and separates BERT inputs from email tree results", () => {
  const files = [
    "bert.svg", "corpus.svg", "email-evaluation.svg",
    "classifier-tree.svg", "decision-tree.webp", "regression.png",
  ].map((name) => "/projects/evidence/ml-" + name);
  for (const url of ["/", "/work", "/work?section=ai"]) {
    const row = render(url).match(/data-project-slug="ml-experiments"[^]*?<\/li>/)?.[0];
    assert.ok(row?.includes(`src="${files[1]}"`), url);
  }
  const html = render("/work/ml-experiments");
  const cover = html.match(/<figure class="project-cover">[^]*?<\/figure>/)?.[0];
  assert.ok(cover?.includes(`src="${files[0]}"`));
  const sections = html.split('<article class="project-reading">')[1].split("</article>")[0];
  assert.deepEqual(
    [...sections.matchAll(/<img\b[^>]*src="([^"]+)"/g)].map((m) => m[1]),
    files.slice(1, 3),
  );
  const email = sections.split("</section>").find((block) => block.includes(files[2]));
  assert.match(email, /email/i);
  assert.match(email, /1,552/);
  assert.match(email, /92\.2%/);
  const gallery = html.slice(html.indexOf('class="figure-grid"'));
  assert.deepEqual(
    [...gallery.matchAll(/<img\b[^>]*src="([^"]+)"/g)].map((m) => m[1]),
    files,
  );
});

test("Converge previews the real inbox and opens the schema and draft policy in order", () => {
  const files = ["architecture.svg", "rules.svg", "messages.jpg"]
    .map((name) => "/projects/evidence/converge-" + name);
  for (const url of ["/work", "/work?section=ai"]) {
    const row = render(url).match(/data-project-slug="converge"[^]*?<\/li>/)?.[0];
    assert.ok(row?.includes(`src="${files[2]}"`), url);
  }
  const html = render("/work/converge");
  const cover = html.match(/<figure class="project-cover">[^]*?<\/figure>/)?.[0];
  assert.ok(cover?.includes(`src="${files[0]}"`));
  const discussion = html.split("<section>").find((s) => s.includes('class="project-inline"'));
  assert.ok(discussion?.includes(`src="${files[1]}"`));
  assert.match(discussion, /4,096 synthetic/);
  const gallery = html.slice(html.indexOf('class="figure-grid"'));
  assert.deepEqual(
    [...gallery.matchAll(/<img\b[^>]*src="([^"]+)"/g)].map((m) => m[1]),
    files,
  );
});

test("Thread Scheduling links the observed traces, trial results and dispatcher", () => {
  const files = ["traces", "deadlines", "dispatch"].map(
    (name) => "/projects/evidence/scheduler-" + name + ".svg",
  );
  const work = render("/work?section=systems");
  assert.ok(work.includes('src="' + files[0] + '"'));
  const html = render("/work/thread-scheduling");
  const figures = [...html.matchAll(/<figure class="project-(?:cover|inline)">[^]*?<img[^>]*src="([^"]+)"/g)];
  assert.deepEqual(figures.map((m) => m[1]), files);
  assert.match(html, /FIFO missed 6 of 69/);
  assert.match(html, /FIFO missed 9 of 69 deadlines, RM missed 3 and EDF missed none/);
  assert.match(html, /href="\/projects\/evidence\/scheduler-study.zip" download/);
  assert.ok(!html.includes("/projects/diagrams/thread-scheduling.svg"));
  assert.ok(!render("/work/converge").includes("scheduler-study.zip"));
});

test("Smart Curtains pairs the original team photo and camera frames with one replay plot and the CAD model", () => {
  const photos = ["team", "frame-40", "frame-210", "frame-313"]
    .map((name) => "/projects/evidence/curtains-" + name + ".png");
  const plot = "/projects/evidence/curtains-landmarks.svg";
  const cad = "/projects/evidence/curtains-poster.webp";
  const work = render("/work?section=systems");
  assert.deepEqual(entries(work), ["thread-scheduling", "smart-curtains"]);
  assert.ok(work.includes('src="' + plot + '"'));
  assert.ok(photos.every((path) => !work.includes(path)));

  const html = render("/work/smart-curtains");
  const images = (markup) => [...markup.matchAll(/<img\b[^>]*src="([^"]+)"/g)].map((m) => m[1]);
  const cover = html.match(/<figure class="project-cover">([^]*?)<\/figure>/)?.[1];
  assert.deepEqual(images(cover), photos);
  assert.match(cover, /Figured out the camera/);
  assert.match(cover, /got 5 fingers to work!!/);
  const gallery = html.slice(html.indexOf('class="figure-grid"'));
  assert.deepEqual(images(gallery), [...photos, plot, cad]);
  const inline = [...html.matchAll(/<figure class="project-inline">[^]*?<img[^>]*src="([^"]+)"/g)];
  assert.deepEqual(inline.map((m) => m[1]), [plot, cad]);
  assert.doesNotMatch(html, /curtains-(control|reflection)\.svg/);
  const motor = html.split("<section>").find((section) => section.includes("Moving the curtain"));
  assert.ok(motor?.includes("View original CAD animation"));
  assert.ok(motor.includes('src="/projects/cv-curtains/cv-curtains-2.gif"'));
  assert.equal(html.match(/<details/g)?.length, 1);
  assert.match(html, /324 of 331 frames/);
  assert.match(html, /open decision in 181 frames/);
  assert.match(html, /href="\/projects\/evidence\/curtains-study.zip" download/);
  assert.ok(!html.includes("/projects/diagrams/smart-curtains.svg"));
  assert.ok(!html.includes("/projects/cv-curtains/cv-curtains.gif"));
});

test("PySeg keeps its MRI thumbnail and pairs the original slice with the 3D viewer inside the case study", () => {
  const files = ["manual-poster", "ventricles", "edit-before", "edit-after", "workspace", "features-poster", "volume-phases"]
    .map((name) => "/projects/evidence/pyseg-" + name + ".webp");
  for (const url of ["/", "/work?section=research"]) {
    const row = render(url).match(/data-project-slug="manual-segmentation"[^]*?<\/li>/)?.[0];
    assert.ok(row?.includes(`src="${files[0]}"`), url);
    assert.ok(!row.includes(files[1]));
  }
  const html = render("/work/manual-segmentation");
  const images = (fragment) => [...fragment.matchAll(/<img\b[^>]*src="([^"]+)"/g)].map((m) => m[1]);
  const cover = html.match(/<figure class="project-cover">([^]*?)<\/figure>/)?.[1];
  assert.deepEqual(images(cover), files.slice(0, 2));
  const sections = html.split('<article class="project-reading">')[1].split("</article>")[0];
  assert.deepEqual(images(sections), [files[2], files[4], files[6]]);
  assert.match(sections, /aria-pressed="true">Before edit/);
  assert.match(sections, /aria-pressed="false">After edit/);
  assert.match(sections, /2,243 mm²/);
  assert.match(sections, /1\.5 seconds/);
  assert.deepEqual(images(html.slice(html.indexOf('class="figure-grid"'))), files);
  assert.doesNotMatch(html, /pyseg-manual\.mp4|\/projects\/diagrams\//);
});

test("secondary recordings remain reachable alongside their still-image figures", () => {
  const project = projects.find((p) => p.slug === "manual-segmentation");
  const html = render("/work/manual-segmentation");
  assert.ok(!html.includes("<video"), "PySeg presents still figures, with recordings available only by link");
  assert.ok(html.includes('aria-label="Enlarge cover image"'));
  const secondary = project.figures
    .map((figure, index) => ({ ...figure, index }))
    .filter((figure) => figure.index > 0 && figure.video);
  assert.ok(secondary.length > 0, "the project exercises a secondary recording");
  const links = [...html.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map((m) => m[1]);
  for (const figure of secondary) {
    assert.ok(
      links.includes(figure.video),
      `secondary recording ${figure.index + 1} must stay reachable`,
    );
    assert.ok(html.includes(`aria-label="Enlarge figure ${figure.index + 1}"`));
  }
});

test("Tissue uses the Shiny thumbnail and starts on the verified two-filter cohort", () => {
  const slug = "tissue-cohort-discovery";
  for (const url of ["/", "/work?section=research"]) {
    const row = render(url).match(/data-project-slug="tissue-cohort-discovery"[^]*?<\/li>/)?.[0];
    assert.ok(row?.includes('src="/projects/evidence/tissue-preview.webp"'), url);
  }
  const html = render("/work/" + slug);
  assert.match(html, /class="project-cover"[^]*?tissue-shiny\.webp/);
  assert.match(html, /class="project-inline"[^]*?tissue-age-bands\.webp/);
  const figure = html.match(/<figure class="cohort-figure mono"[^]*?<\/figure>/)?.[0];
  assert.equal(figure.match(/type="checkbox" checked/g)?.length, 2);
  assert.ok(figure.includes("54 of 280 records"));
  assert.equal(figure.match(/scope="row"/g)?.length, 10);
  assert.ok(figure.includes('href="/projects/evidence/tissue-synthetic-both.csv" download'));
  assert.match(figure, /Synthetic records/);
});

test("Poker pairs the two river views and presents the local timing study before the call comparison", () => {
  const url = "/projects/evidence/poker-";
  const work = render("/work?section=applications");
  assert.ok(work.includes('data-preview-slug="poker"'));
  assert.ok(work.includes('src="' + url + 'river-0.webp"'));
  const html = render("/work/poker");
  const images = (fragment) => [...fragment.matchAll(/<img\b[^>]*src="([^"]+)"/g)].map((m) => m[1]);
  const cover = html.match(/<figure class="project-cover">([^]*?)<\/figure>/)?.[1];
  const views = ["river-0.webp","river-1.webp","timing.svg","before-call.webp","after-call.webp"]
    .map((name) => url + name);
  assert.deepEqual(images(cover), views.slice(0, 2));
  assert.match(cover, /data-landscape="true"/);
  const article = html.split("<article")[1].split("</article>")[0];
  assert.deepEqual(images(article), views.slice(2, 4));
  assert.ok(article.includes(url + "timing-mobile.svg"));
  assert.match(article, /aria-pressed="true">Before call/);
  assert.match(article, /aria-pressed="false">After call/);
  assert.match(article, /Pot · \$40/);
  assert.doesNotMatch(article, /data-crop="mri"/);
  assert.ok(render("/work/manual-segmentation").includes('data-crop="mri"'));
  assert.match(article, /href="\/projects\/evidence\/poker-study.zip" download/);
  assert.deepEqual(images(html.slice(html.indexOf('class="figure-grid"'))), views);
});

test("About connects the current engineering role to the two research projects", () => {
  const html = render("/about");
  const intro = html.split('<section class="about-section">')[0];
  assert.match(intro, /Archiboost AI/);
  assert.match(intro, /multi-agent runtime/);
  for (const slug of ["manual-segmentation", "tissue-cohort-discovery"])
    assert.ok(intro.includes('href="/work/' + slug + '"'));
  assert.doesNotMatch(html, /github\.com\/iankuys\/Archiboost/i);
});

test("Space Hell pairs the original recording with the measured volley and step chart", () => {
  const prefix = "/projects/evidence/space-hell";
  const row = render("/work").match(/data-project-slug="space-hell"[^]*?<\/li>/)[0];
  assert.ok(row.includes(prefix + "-gameplay.webp"));
  assert.ok(!render("/work").includes(prefix + "-volley.webp"));
  const page = render("/work/space-hell");
  assert.ok(page.includes('poster="' + prefix + '-gameplay.webp"'));
  assert.ok(page.includes('src="' + prefix + '.mp4"'));
  assert.ok(page.includes('href="' + prefix + '-volley.webp"'));
  assert.match(page, /type="range" min="800" max="819" value="815"/);
  const volley = page.split('class="project-inline volley-figure mono"')[1].split("</figure>")[0];
  assert.equal(volley.match(/<circle /g)?.length, 12);
  assert.ok(page.includes(prefix + "-steps-mobile.svg"));
  assert.ok(page.includes(prefix + "-steps.svg"));
  assert.ok(page.includes('href="' + prefix + '-study.zip" download'));
  assert.ok(!render("/work/poker").includes("volley-figure"));
});
