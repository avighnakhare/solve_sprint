import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import ts from "typescript";
import { runInNewContext } from "node:vm";

const source = readFileSync(new URL("../lib/site-config.ts", import.meta.url), "utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
});

function readConfig(env) {
  const exports = {};
  runInNewContext(outputText, { exports, process: { env } });
  return exports;
}

test("student signup defaults to the January 2027 form even with a legacy survey configured", () => {
  const url = "https://docs.google.com/forms/d/e/1FAIpQLScfnJ3H5aKtaEFJi88mbCsfmk_qpGeERSLNoRmpJYWHmiux6g/viewform";
  for (const env of [{}, { NEXT_PUBLIC_STUDENT_FORM_URL: "https://forms.gle/rwwLtgW6pSrJAxuHA" }]) {
    const config = readConfig(env);
    assert.equal(config.EVENT_CONFIG.status, "REGISTRATION_OPEN");
    assert.equal(config.STUDENT_ACTION.label, "Register free");
    assert.equal(config.STUDENT_ACTION.url, url);
    assert.equal(config.FORM_CONFIGS.student.url, url);
  }
});

test("disabling registration without a current survey falls back to email interest", () => {
  for (const url of ["", "https://forms.gle/rwwLtgW6pSrJAxuHA"]) {
    const config = readConfig({ NEXT_PUBLIC_REGISTRATION_URL: "", NEXT_PUBLIC_STUDENT_FORM_URL: url });
    assert.equal(config.EVENT_CONFIG.status, "INTEREST_OPEN");
    assert.match(config.STUDENT_ACTION.url, /^mailto:/);
    assert.equal(config.FORM_CONFIGS.student.url, config.STUDENT_ACTION.url);
  }
});

test("an interest form cannot turn on registration", () => {
  const url = "https://example.org/interest";
  const config = readConfig({ NEXT_PUBLIC_REGISTRATION_URL: "", NEXT_PUBLIC_STUDENT_FORM_URL: url });
  assert.equal(config.EVENT_CONFIG.status, "INTEREST_OPEN");
  assert.equal(config.STUDENT_ACTION.url, url);
});

test("the registration link and copy switch together on both entry points", () => {
  const url = "https://example.org/register";
  const config = readConfig({
    NEXT_PUBLIC_STUDENT_FORM_URL: "https://example.org/interest",
    NEXT_PUBLIC_REGISTRATION_URL: url,
  });
  assert.equal(config.EVENT_CONFIG.status, "REGISTRATION_OPEN");
  assert.equal(config.STUDENT_ACTION.label, "Register free");
  assert.equal(config.STUDENT_ACTION.url, url);
  assert.equal(config.FORM_CONFIGS.student.url, url);
});
