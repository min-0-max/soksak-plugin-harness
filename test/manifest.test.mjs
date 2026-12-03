// Checks the declarations of plugin.json, its group module and package.json with literal expectations.
// The application validates plugin.json at installation.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { validateManifest } from "./fixtures/manifest-rules.mjs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const exists = (path) => existsSync(new URL(`../${path}`, import.meta.url));
const manifest = JSON.parse(read("plugin.json"));
const pkg = JSON.parse(read("package.json"));

test("plugin.json declares the plugin harness with its name and description", () => {
  assert.equal(manifest.id, "harness");
  assert.equal(manifest.name, "하네스");
  assert.equal(manifest.description, "agents plugin의 메이커 group harness를 기여한다. 화면 surface는 없다.");
});

test("plugin.json lists the agents plugin as its dependency and contributes the harness group to agents.makers", () => {
  assert.deepEqual(manifest.dependencies, { "@soksak/plugin-agents": ">=0.0.1" });
  assert.deepEqual(manifest.contributes, { "agents.makers": [{ id: "harness", name: "하네스", range: "^0.0.1", module: "maker/harness.js" }] });
});

// The range of the contributed item contains the version 0.0.1 of the point agents.makers that the agents plugin declares.
test("the contributed range contains the makers point version 0.0.1", () => {
  const [item] = manifest.contributes["agents.makers"];
  assert.equal(item.range, "^0.0.1");
});

test("plugin.json declares no surface, sections or stored data", () => {
  for (const member of ["surface", "sections", "sidebars", "data", "sessions", "background", "events", "extends"]) {
    assert.equal(manifest[member], undefined, `plugin.json declares ${member}`);
  }
  assert.equal(exists("ui"), false, "ui/ still exists");
});

test("the contributed module exists and exports the function group", () => {
  assert.ok(exists("maker/group.js"), "maker/group.js is missing");
  assert.match(read("maker/group.js"), /^export function group\(\) \{$/m);
});

// The makers item schema of the agents plugin requires the string fields id and name of each item.
test("the group carries the required string fields id and name of the makers item schema", async () => {
  const { group } = await import("../maker/group.js");
  const value = group();
  assert.equal(typeof value.id, "string");
  assert.equal(typeof value.name, "string");
  assert.notEqual(value.name, "");
});

test("plugin.json passes the declaration rules with its module present", () => {
  assert.deepEqual(validateManifest(manifest, { exists }), []);
});

test("package.json names the plugin release folders and runs the tests of test/", () => {
  assert.equal(pkg.name, "@soksak/plugin-harness");
  assert.equal(pkg.private, true);
  assert.deepEqual(pkg.files, ["maker", "plugin.json"]);
  assert.equal(pkg.scripts.test, "node --test --test-timeout=120000 test/");
  // ^0.0.61: core 0.0.60 refuses the maker field of plugin.json as an unknown field, and 0.0.61 is the first core that reads it. A range
  // ^0.0.z admits core 0.0.z and every later 0.0 release (core docs/spec/installation.md#versions-and-ranges); the registry refuses an
  // open range such as >=0.0.61, which contains a core newer than the newest listed core.
  assert.equal(pkg.engines.soksak, "^0.0.61");
});
