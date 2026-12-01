// Teste le build (dist/), pas le code source
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const distFile = path.join(__dirname, "..", "dist", "index.js");

test("le build existe dans dist/", () => {
  assert.ok(
    fs.existsSync(distFile),
    "dist/index.js est introuvable, lance npm run build",
  );
});

test("add additionne deux nombres", () => {
  const { add } = require(distFile);
  assert.strictEqual(add(2, 3), 5);
  assert.strictEqual(add(-1, 1), 0);
});

test("add refuse les valeurs non numériques", () => {
  const { add } = require(distFile);
  assert.throws(() => add("2", 3), TypeError);
});
