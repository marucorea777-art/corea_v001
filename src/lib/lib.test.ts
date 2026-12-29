import test from "node:test";
import assert from "node:assert/strict";
import { buildPath, hasPage, parseUrl, LANG_CODES, PAGES } from "./route";
import { byUpcoming, getStatus, koreaToday } from "./season";

test("every route survives a round trip", () => {
  for (const lang of LANG_CODES) {
    for (const page of PAGES.filter((p) => hasPage(lang, p))) assert.deepEqual(parseUrl(buildPath({ lang, page })), { lang, page });
    const festival = { lang, page: "festivals" as const, festivalId: "hwacheon-ice" };
    assert.deepEqual(parseUrl(buildPath(festival)), festival);
  }
});

test("old shared links still open the right page", () => {
  assert.deepEqual(parseUrl("/", "?lang=ja"), { lang: "ja", page: "home" });
  assert.deepEqual(parseUrl("/festivals", "?lang=ko"), { lang: "ko", page: "festivals" });
  assert.deepEqual(parseUrl("/", "?page=travel"), { lang: "en", page: "travel" });
  assert.deepEqual(parseUrl("/ko/arrival-card/"), { lang: "en", page: "arrival-card" });
  assert.deepEqual(parseUrl("/nope", "?lang=xx"), { lang: "en", page: "home" });
});

test("festival status changes on the right day", () => {
  const s = { months: [1], start: "2027-01-09", end: "2027-01-31" };
  assert.equal(getStatus(s, "2026-11-01"), "later");
  assert.equal(getStatus(s, "2027-01-08"), "soon");
  assert.equal(getStatus(s, "2027-01-09"), "now");
  assert.equal(getStatus(s, "2027-01-31"), "now");
  assert.equal(getStatus(s, "2027-02-01"), "usual");
  assert.equal(getStatus({ months: [4] }, "2027-01-09"), "usual");
});

test("Korea date is used, not the visitor's", () => {
  assert.equal(koreaToday(new Date("2026-12-31T16:00:00Z")), "2027-01-01");
});

test("running festivals come first, then the nearest", () => {
  const list = [
    { id: "april", months: [4] },
    { id: "jan30", months: [1], start: "2027-01-30", end: "2027-02-09" },
    { id: "march", months: [3] },
    { id: "jan9", months: [1], start: "2027-01-09", end: "2027-01-31" },
    { id: "running", months: [12, 1], start: "2026-12-11", end: "2027-01-31" },
  ];
  assert.deepEqual([...list].sort(byUpcoming("2026-12-27")).map((f) => f.id), ["running", "jan9", "jan30", "march", "april"]);
});
