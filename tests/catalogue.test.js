import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { projects, sections } from "../src/data/projects.js";
import {
  filterProjects,
  parseWorkSearch,
  workUrl,
  parseRoute,
  selectProjects,
} from "../src/lib/catalogue.js";

const sample = [
  { section: "AI", fields: ["Agents", "Software"], media: ["Web"] },
  { section: "SY", fields: ["Concurrency", "Software"], media: ["Experiment"] },
  { section: "AI", fields: ["Machine learning"], media: ["Experiment"] },
];
test("unknown filter values are discarded while recognized selections remain removable", () => {
  const s = parseWorkSearch(
    "?section=NOPE,AI&field=Ghost,Agents&medium=Unknown,Web",
  );
  assert.deepEqual(s.sections, ["AI"]);
  assert.deepEqual(s.fields, ["Agents"]);
  assert.deepEqual(s.media, ["Web"]);
});
test("catalogue contains the curated CS/AI and research selection", () => {
  const retained = [
    "inflow", "linkedin-agent", "ml-experiments",
    "converge", "thread-scheduling", "smart-curtains",
    "manual-segmentation", "tissue-cohort-discovery", "poker", "space-hell",
  ];
  assert.deepEqual(projects.map((p) => p.slug), retained);
  assert.equal(new Set(projects.map((p) => p.slug)).size, 10);
  assert.equal(new Set(projects.map((p) => p.id)).size, 10);
  assert.ok(!/archiboost|mkr-app/i.test(JSON.stringify(projects)));
  assert.ok(projects.every((p) => sections.some((s) => s.id === p.section)));
});
test("omitted exercises resolve to not-found instead of a published case study", () => {
  for (const slug of ["calendar", "budget-buddy", "live-sheets", "flask-chat",
    "tcp-chat", "aspire-chat", "agent-messaging", "pdf-analysis", "building-management",
    "video-study", "zigzag", "object-detection"]) {
    assert.equal(parseRoute(`/work/${slug}`).page, "not-found", slug);
  }
});
test("PySeg presents the KLAB platform with the approved MRI cover and ventricular evidence", () => {
  const pyseg = projects.find((p) => p.slug === "manual-segmentation");
  assert.equal(pyseg.title, "PySeg");
  assert.equal(pyseg.figures[0].src, "/projects/evidence/pyseg-manual-poster.webp");
  assert.equal(pyseg.figures[0].video, undefined, "the MRI cover is a still image");
  assert.ok(pyseg.sources.some((s) => s.public && s.url === "https://github.com/KLAB-UCI"));
  assert.ok(!pyseg.sources.some((s) => s.url.includes("iankuys/manual-seg")));
  assert.ok(pyseg.figures.some((f) => /ventricles/.test(f.src)));
  assert.ok(pyseg.figures.some((f) => f.video?.includes("platform-features")));
  assert.ok(pyseg.tech.includes("Three.js") && pyseg.tech.includes("FastAPI"));
});
test("each page has substantive content, source provenance and captioned assets", () => {
  for (const p of projects) {
    assert.ok(p.title && p.summary && p.context && p.year, p.slug);
    assert.ok(p.blocks?.length >= 2, p.slug);
    assert.ok(
      p.blocks.reduce((n, b) => n + b.body.join(" ").length, 0) > 450,
      p.slug,
    );
    assert.ok(
      p.figures?.length >= 1 &&
        p.figures.every((f) => f.src && f.alt && f.caption),
      p.slug,
    );
    assert.ok(
      p.sources?.length >= 1 &&
        p.sources.every((s) => /^https:\/\/github.com\//.test(s.url)),
      p.slug,
    );
  }
});
test("all local figure assets exist", () => {
  for (const p of projects)
    for (const f of p.figures)
      assert.ok(
        existsSync(new URL("../public" + f.src, import.meta.url)),
        `${p.slug}: ${f.src}`,
      );
});
test("no filters shows all projects", () =>
  assert.equal(filterProjects(sample, parseWorkSearch("")).length, 3));
test("filters OR within rows and AND across rows", () => {
  assert.equal(
    filterProjects(sample, { sections: ["AI", "SY"], fields: [], media: [] })
      .length,
    3,
  );
  assert.equal(
    filterProjects(sample, {
      sections: ["AI"],
      fields: ["Software"],
      media: [],
    }).length,
    1,
  );
  assert.equal(
    filterProjects(sample, {
      sections: [],
      fields: ["Software", "Machine learning"],
      media: ["Experiment"],
    }).length,
    2,
  );
});
test("incompatible filters produce an empty collection", () =>
  assert.equal(
    filterProjects(sample, {
      sections: ["SY"],
      fields: ["Machine learning"],
      media: [],
    }).length,
    0,
  ));
test("query parsing validates view, rows and mat and handles repeated or comma-separated values", () => {
  const s = parseWorkSearch(
    "?view=field&rows=medium&mat=fill&section=AI,SY&section=AI&field=Agents&medium=Web",
  );
  assert.deepEqual(s, {
    view: "field",
    rows: "medium",
    mat: "fill",
    sections: ["AI", "SY"],
    fields: ["Agents"],
    media: ["Web"],
  });
  assert.equal(parseWorkSearch("?view=bad&rows=bad&mat=bad").view, "cabinet");
  assert.equal(parseWorkSearch("?mat=bad").mat, "small");
});
test("filter URLs round trip and defaults stay compact", () => {
  const s = parseWorkSearch(
    "?view=field&rows=section&mat=middle&section=AI&field=Agents&medium=Web",
  );
  assert.deepEqual(parseWorkSearch(workUrl(s).split("?")[1]), s);
  assert.equal(workUrl(parseWorkSearch("")), "/work");
});
test("routes distinguish valid project pages, unknown slugs and malformed encodings", () => {
  assert.deepEqual(parseRoute("/"), { page: "home" });
  assert.deepEqual(parseRoute("/work/"), { page: "work" });
  assert.equal(
    parseRoute("/work/thread-scheduling").project?.slug,
    "thread-scheduling",
  );
  assert.equal(parseRoute("/work/no-such-project").page, "not-found");
  assert.equal(parseRoute("/work/%E0%A4%A").page, "not-found");
  assert.equal(parseRoute("/something").page, "not-found");
});
test("selections are deterministic, unique, bounded and change across seeds", () => {
  const pool = Array.from({ length: 22 }, (_, i) => ({ slug: String(i) }));
  assert.deepEqual(selectProjects(pool, 17, 6), selectProjects(pool, 17, 6));
  assert.equal(new Set(selectProjects(pool, 17, 6).map((p) => p.slug)).size, 6);
  assert.notDeepEqual(selectProjects(pool, 17, 6), selectProjects(pool, 18, 6));
  assert.equal(selectProjects(pool, 1, 99).length, 22);
  assert.equal(selectProjects([], 1, 6).length, 0);
});

test("Tissue chart counts and the joined IDs match the synthetic Shiny exports", () => {
  const project = projects.find((p) => p.slug === "tissue-cohort-discovery");
  const { cohorts } = project.blocks.find((b) => b.cohorts);
  const ids = {};
  for (const [key, { url, counts }] of Object.entries(cohorts)) {
    // These four R exports only contain simple quoted identifiers, labels and integers.
    const [header, ...rows] = readFileSync(new URL("../public" + url, import.meta.url), "utf8")
      .trim().replaceAll('"', "").split(/\r?\n/).map((line) => line.split(","));
    const byYear = Array(10).fill(0);
    ids[key] = new Set();
    for (const row of rows) {
      const field = (name) => row[header.indexOf(name)];
      assert.match(field("record_id"), /^SYNTHETIC-\d{4}$/);
      assert.match(field("patient_id"), /^DEMO-CASE-\d{4}$/);
      ids[key].add(field("record_id"));
      byYear[Number(field("caseyear")) - 2014]++;
      if (key === "age" || key === "both") assert.ok(field("age") >= 81 && field("age") <= 89);
      if (key === "female" || key === "both") assert.equal(field("sex"), "Female");
    }
    assert.equal(ids[key].size, rows.length, key);
    assert.deepEqual(byYear, counts, key);
  }
  assert.deepEqual([ids.all.size, ids.age.size, ids.female.size, ids.both.size], [280, 113, 145, 54]);
  assert.deepEqual(ids.both, new Set([...ids.age].filter((id) => ids.female.has(id))));
});
