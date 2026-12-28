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

test("the landing page uses credited campus photography and keeps the section links", () => {
  const page = readFileSync(new URL("../app/page.tsx", import.meta.url), "utf8");
  for (const name of ["students-collaborating.webp", "entrepreneurship-garage.webp"]) {
    assert.ok(page.includes("images/campus/" + name));
    assert.equal(asset("images/campus/" + name).toString("ascii", 8, 12), "WEBP");
  }
  assert.match(page, /Lloyd Pugh/);
  assert.doesNotMatch(page, /raleigh-garden|sprinter\.svg/);
  for (const anchor of ["experience", "people", "businesses", "get-involved"]) {
    assert.ok(page.includes('id="' + anchor + '"'), anchor);
  }
});

test("directions distinguish the entrance from visitor parking", () => {
  const page = readFileSync(new URL("../app/page.tsx", import.meta.url), "utf8");
  const config = readFileSync(new URL("../lib/site-config.ts", import.meta.url), "utf8");
  const invite = asset("solvesprint.ics").toString().replace(/\r\n /g, "");
  assert.match(page, /Albright Entrepreneurship Garage/);
  assert.match(page, /1017 Main Campus Drive/);
  assert.match(page, /event\.parkingMap/);
  assert.match(config, /Poulton lot across from Hunt Library/);
  assert.match(invite, /Parking: Poulton lot across from Hunt Library/);
  assert.match(config, /entrepreneurship\.ncsu\.edu\/spaces\/garage\/visit-the-garage\/directions-and-parking/);
});

test("Get involved leads straight to the homepage registration section", () => {
  const source = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
  const homepage = source("app/page.tsx");
  assert.match(homepage, /<section id="get-involved"[^>]*>[^]*?<SignupLink \/>/);
  for (const path of ["components/mobile-menu.tsx", "components/footer.tsx"]) {
    const nav = source(path);
    assert.match(nav, /"\/#get-involved"/);
    assert.doesNotMatch(nav, /"\/(get-involved|organization|volunteer)"/);
  }
  assert.match(source("app/get-involved/page.tsx"), /redirect\("\/#get-involved"\)/);
});
