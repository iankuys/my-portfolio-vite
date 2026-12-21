import test from "node:test";
import assert from "node:assert/strict";
import { nextHistoryState, canHydrate } from "../src/lib/history.js";
test("a Home selection cannot inherit a stale section return target", () => {
  const next = nextHistoryState(
    { returnTo: "/work?section=ai", returnScroll: 900 },
    "/",
    "/work/inflow",
    120,
  );
  assert.equal(next.returnTo, undefined);
  assert.equal(next.returnScroll, undefined);
  assert.equal(next.scroll, 0);
});
test("entering a project from Work saves normalized catalogue state and scroll", () => {
  assert.deepEqual(
    nextHistoryState({}, "/work/?section=ai&ref=home", "/work/inflow", 480),
    { returnTo: "/work?section=ai", returnScroll: 480, scroll: 0 },
  );
});
test("project-to-project navigation retains its catalogue target", () => {
  const next = nextHistoryState(
    { returnTo: "/work?section=systems", returnScroll: 540 },
    "/work/thread-scheduling",
    "/work/smart-curtains",
    200,
  );
  assert.equal(next.returnTo, "/work?section=systems");
  assert.equal(next.returnScroll, 540);
  assert.equal(next.scroll, 0);
});
test("prerendered default catalogue must not hydrate query-specific markup", () => {
  assert.equal(canHydrate("/work", "/work?section=ai"), false);
  assert.equal(canHydrate("/work", "/work"), true);
  assert.equal(canHydrate(undefined, "/"), false);
});
