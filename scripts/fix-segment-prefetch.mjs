// Post-build fix for Next.js static export: route-segment prefetch files are written nested
// (e.g. out/projects/__next.projects/__PAGE__.txt) but the browser requests them flattened
// (out/projects/__next.projects.__PAGE__.txt), which 404s on static hosts like GitHub Pages.
// This copies each nested file to the flat name the client asks for. Safe to re-run.
import fs from "node:fs";
import path from "node:path";

const out = path.resolve("out");
let copied = 0;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (!entry.isDirectory()) continue;
    if (entry.name.startsWith("__next.")) flatten(dir, full, entry.name);
    else walk(full);
  }
}

// Copy every file under a nested "__next.*" folder to <dir>/<folder>.<sub>.<file>.
function flatten(dir, folder, prefix) {
  for (const entry of fs.readdirSync(folder, { withFileTypes: true })) {
    const full = path.join(folder, entry.name);
    const name = `${prefix}.${entry.name}`;
    if (entry.isDirectory()) flatten(dir, full, name);
    else {
      const target = path.join(dir, name);
      if (!fs.existsSync(target)) {
        fs.copyFileSync(full, target);
        copied++;
      }
    }
  }
}

if (fs.existsSync(out)) walk(out);
console.log(`fix-segment-prefetch: ${copied} file(s) flattened`);
