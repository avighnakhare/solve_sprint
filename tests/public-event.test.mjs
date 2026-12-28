import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const asset = (path) => readFileSync(new URL("../public/" + path, import.meta.url));

test("the downloadable invitation uses the Raleigh event date and local times", () => {
  const ics = asset("solvesprint.ics").toString();
  function localTime(field) {
    const date = ics.match(new RegExp(field + ":(.{4})(..)(..)T(..)(..)(..)Z"));
    assert.ok(date);
    const [, year, month, day, hour, minute, second] = date;
    const utc = new Date(`${year}-${month}-${day}T${hour}:${minute}:${second}Z`);
    const local = new Intl.DateTimeFormat("en-US", {
      dateStyle: "short", timeStyle: "short", timeZone: "America/New_York",
    });
    return local.format(utc).replace(/\s+/g, " ");
  }
  assert.equal(localTime("DTSTART"), "1/30/27, 10:00 AM");
  assert.equal(localTime("DTEND"), "1/30/27, 4:45 PM");
  assert.match(ics, /LOCATION:NC State University/);
});

test("both brand images use the same honey gold path and brick lettering", () => {
  for (const file of ["wordmark.svg", "mark.svg"]) {
    const svg = asset("brand/" + file).toString();
    assert.match(svg, /#DF9200/);
    assert.match(svg, /#A32B1E/);
    assert.doesNotMatch(svg, /#FFC527|<script/);
  }
});

test("the sharing card and touch icon are the intended PNG dimensions", () => {
  for (const [name, width, height] of [["raleigh-2027.png", 1200, 630], ["touch.png", 180, 180]]) {
    const png = asset("brand/" + name);
    assert.equal(png.readUInt32BE(16), width);
    assert.equal(png.readUInt32BE(20), height);
  }
});

test("Raleigh registration includes middle school and explains who signs up under 13", () => {
  for (const path of ["app/rules/page.tsx", "app/terms/page.tsx", "components/home/EventFAQ.tsx", "lib/site-config.ts"]) {
    const source = readFileSync(new URL("../" + path, import.meta.url), "utf8");
    assert.match(source, /grades 6 to 12/i, path);
    assert.match(source, /under 13/i, path);
    assert.match(source, /parent or guardian/i, path);
    assert.doesNotMatch(source, /grades 9 to 12|high school students/i, path);
  }
});

test("the landing page uses the local race illustration and keeps the section links", () => {
  const page = readFileSync(new URL("../app/page.tsx", import.meta.url), "utf8");
  assert.match(page, /brand\/sprinter\.svg/);
  assert.doesNotMatch(page, /raleigh-garden/);
  assert.doesNotMatch(asset("brand/sprinter.svg").toString(), /<script|<image/);
  for (const anchor of ["experience", "people", "businesses", "get-involved"]) {
    assert.ok(page.includes('id="' + anchor + '"'), anchor);
  }
});
