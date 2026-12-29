const assert = require('assert');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const htmlPath = path.join(root, 'frontend', 'index.html');
const cssPath = path.join(root, 'frontend', 'styles', 'style.css');
const jsPath = path.join(root, 'frontend', 'src', 'script.js');

assert.ok(fs.existsSync(htmlPath), 'frontend/index.html must exist');
assert.ok(fs.existsSync(cssPath), 'frontend/styles/style.css must exist');
assert.ok(fs.existsSync(jsPath), 'frontend/src/script.js must exist');

const html = fs.readFileSync(htmlPath, 'utf8');
const js = fs.readFileSync(jsPath, 'utf8');

// Check asset links inside frontend/index.html
assert.ok(html.includes('href="styles/style.css"'), 'index.html must link styles/style.css');
assert.ok(html.includes('src="src/script.js"'), 'index.html must load src/script.js');

// Verify all getElementById references exist in HTML
const htmlIds = new Set([...html.matchAll(/id="([^"]+)"/g)].map((m) => m[1]));
const jsIds = [...new Set([...js.matchAll(/getElementById\('([^']+)'\)/g)].map((m) => m[1]))];
const missingIds = jsIds.filter((id) => !htmlIds.has(id));
assert.deepStrictEqual(missingIds, [], `Missing DOM IDs: ${missingIds.join(', ')}`);

// Verify all SVG <use> icon references exist as <symbol> definitions
const symbols = new Set([...html.matchAll(/symbol id="([^"]+)"/g)].map((m) => m[1]));
const usedInHtml = [...new Set([...html.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]))];
const missingSymbols = usedInHtml.filter((id) => !symbols.has(id));
assert.deepStrictEqual(missingSymbols, [], `Missing SVG symbols: ${missingSymbols.join(', ')}`);

console.log(`PASS: ${htmlIds.size} HTML IDs, ${jsIds.length} JS refs, ${symbols.size} SVG symbols verified.`);
