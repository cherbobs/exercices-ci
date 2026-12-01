// Build multiplateforme (Ubuntu et Windows) : copie src/ vers dist/
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const src = path.join(root, "src");
const dist = path.join(root, "dist");

fs.rmSync(dist, { recursive: true, force: true });
fs.cpSync(src, dist, { recursive: true });

console.log("Build terminé : src/ -> dist/");
