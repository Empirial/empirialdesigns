// Fast template validator — run after editing any templates/<section>/*.tsx.
//   cd functions && node scripts/check-templates.mjs services
//   cd functions && node scripts/check-templates.mjs            (all sections)
//
// Two checks per file:
//   1. esbuild transform (tsx) — catches real syntax errors. {{TOKEN}} in JSX
//      text/expression position parses fine (it's `{ {TOKEN} }`), so tokens are
//      not flagged — only broken JSX is.
//   2. templates.js loadTemplate() — trips BARE_ATTR_TOKEN_RE, i.e. a token
//      used as a bare attribute value (href={{X}}) that stamp() would turn into
//      invalid JSX. Wrap those in a template literal: href={`{{X}}`}.
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const HERE = dirname(fileURLToPath(import.meta.url));
const FN = resolve(HERE, '..');
const TPL_ROOT = join(FN, 'agents', '04-tool-execution', 'templates');
const esbuild = require('esbuild');
const { loadTemplate } = require('../agents/04-tool-execution/templates');

const only = process.argv[2];
const sections = only ? [only] : readdirSync(TPL_ROOT);

let failures = 0;
for (const section of sections) {
  let files;
  try { files = readdirSync(join(TPL_ROOT, section)).filter((f) => f.endsWith('.tsx')); }
  catch { console.error(`no such section: ${section}`); process.exit(2); }

  for (const file of files.sort()) {
    const id = parseInt(file, 10);
    const path = join(TPL_ROOT, section, file);
    try {
      esbuild.transformSync(readFileSync(path, 'utf8'), { loader: 'tsx', jsx: 'automatic' });
    } catch (e) {
      failures++;
      const msg = (e.errors && e.errors.length) ? e.errors.map((x) => `${x.text} (line ${x.location?.line})`).join('; ') : e.message;
      console.error(`SYNTAX FAIL  ${section}/${file}\n${msg}\n`);
      continue;
    }
    try {
      loadTemplate(section, id);
    } catch (e) {
      failures++;
      console.error(`LOAD FAIL    ${section}/${file}\n${e.message}\n`);
      continue;
    }
    console.log(`ok           ${section}/${file}`);
  }
}

if (failures) { console.error(`\n${failures} template(s) failed.`); process.exit(1); }
console.log('\nall templates valid.');
