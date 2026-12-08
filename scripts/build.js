'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');

const INCLUDE_FILES = ['index.html', 'style.css', '404.html', 'site.webmanifest'];
const INCLUDE_DIRS = ['assets', 'main'];

function copyRecursive(src, dest) {
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    let count = 0;
    for (const entry of fs.readdirSync(src)) {
      count += copyRecursive(path.join(src, entry), path.join(dest, entry));
    }
    return count;
  }
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
  return 1;
}

function walkFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (fs.statSync(full).isDirectory()) {
      walkFiles(full, out);
    } else {
      out.push(full);
    }
  }
  return out;
}

function build() {
  fs.rmSync(DIST, { recursive: true, force: true });
  fs.mkdirSync(DIST, { recursive: true });

  let fileCount = 0;
  for (const rel of INCLUDE_FILES) {
    const src = path.join(ROOT, rel);
    if (!fs.existsSync(src)) {
      throw new Error(`Missing required root file: ${rel}`);
    }
    fs.copyFileSync(src, path.join(DIST, rel));
    fileCount++;
  }

  for (const dir of INCLUDE_DIRS) {
    const srcDir = path.join(ROOT, dir);
    if (!fs.existsSync(srcDir)) {
      throw new Error(`Missing required directory: ${dir}`);
    }
    fileCount += copyRecursive(srcDir, path.join(DIST, dir));
  }

  // Validate all JS files and local HTML asset/link references inside dist/
  const distFiles = walkFiles(DIST);
  let jsChecked = 0;
  let linksChecked = 0;

  for (const file of distFiles) {
    if (file.endsWith('.js')) {
      const code = fs.readFileSync(file, 'utf8');
      new vm.Script(code, { filename: file });
      jsChecked++;
    } else if (file.endsWith('.html')) {
      const html = fs.readFileSync(file, 'utf8');
      const dir = path.dirname(file);
      for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
        const ref = match[1];
        if (/^(https?:|data:|mailto:|#)/.test(ref)) continue;
        const resolved = path.resolve(dir, ref);
        if (!fs.existsSync(resolved)) {
          throw new Error(`Broken local link in ${path.relative(DIST, file)}: "${ref}"`);
        }
        linksChecked++;
      }
    }
  }

  console.log(
    `Build complete: ${fileCount} files -> dist/ (${jsChecked} JS files parsed, ${linksChecked} local links verified)`
  );
}

build();
