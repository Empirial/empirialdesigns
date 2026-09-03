// Local end-to-end generator — runs the real multi-agent pipeline and writes a
// full, runnable Vite project to disk so you can preview a generated site
// without deploying. Mirrors what createWebsite does in functions/index.js
// (BASE_FILES + getShellFiles + pipeline section files + Tailwind compile).
//
// Usage:
//   cd functions
//   node scripts/gen-sample.mjs "a family bakery in Cape Town"
//   node scripts/gen-sample.mjs "boutique law firm" --out ../.sample-site
// then:
//   cd .sample-site && npm install && npm run dev
//
// Needs DEEPSEEK_API_KEY (read from functions/.env). One run = 1 Goal Setter +
// 6 Coder calls (~7 DeepSeek calls).
import { readFileSync, writeFileSync, mkdirSync, existsSync, rmSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const HERE = dirname(fileURLToPath(import.meta.url));
const FUNCTIONS_DIR = resolve(HERE, '..');

// --- args -------------------------------------------------------------------
const args = process.argv.slice(2);
const outIdx = args.indexOf('--out');
const outDir = resolve(FUNCTIONS_DIR, outIdx !== -1 ? args[outIdx + 1] : '../.sample-site');
const prompt = args.filter((a, i) => a !== '--out' && i !== outIdx + 1).join(' ').trim()
  || 'a neighbourhood coffee shop that also sells fresh pastries';

// --- load .env (DEEPSEEK_API_KEY etc.) -------------------------------------
const envPath = join(FUNCTIONS_DIR, '.env');
if (existsSync(envPath)) {
  for (const line of readFileSync(envPath, 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}

const { runPipeline } = require('../agents/05-agent-loop/pipeline');
const { buildIndexCssFile, buildAppFile, sectionComponent, orderSections } = require('../agents/shared');
const { getActiveModelConfig } = require('../agents/01-model/provider');

// --- static project files (mirror of index.js BASE_FILES, trimmed) ---------
const BASE_FILES = {
  'vite.config.ts': `import { defineConfig } from "vite";\nimport react from "@vitejs/plugin-react-swc";\nimport path from "path";\n\nexport default defineConfig({\n  server: { host: "::", port: 8080 },\n  plugins: [react()],\n  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },\n});\n`,
  'tsconfig.json': `{ "files": [], "references": [{ "path": "./tsconfig.app.json" }, { "path": "./tsconfig.node.json" }] }\n`,
  'tsconfig.app.json': `{\n  "compilerOptions": {\n    "target": "ES2020", "lib": ["ES2020", "DOM", "DOM.Iterable"], "module": "ESNext",\n    "skipLibCheck": true, "moduleResolution": "bundler", "allowImportingTsExtensions": true,\n    "resolveJsonModule": true, "isolatedModules": true, "noEmit": true, "jsx": "react-jsx",\n    "strict": true, "baseUrl": ".", "paths": { "@/*": ["./src/*"] }\n  },\n  "include": ["src"]\n}\n`,
  'tsconfig.node.json': `{ "compilerOptions": { "target": "ES2022", "lib": ["ES2023"], "module": "ESNext", "skipLibCheck": true, "moduleResolution": "bundler", "isolatedModules": true, "noEmit": true }, "include": ["vite.config.ts"] }\n`,
  'postcss.config.js': `export default { plugins: { tailwindcss: {}, autoprefixer: {} } };\n`,
  'tailwind.config.ts': `import type { Config } from "tailwindcss";\n\nexport default {\n  darkMode: ["class"],\n  content: ["./index.html", "./src/**/*.{ts,tsx}"],\n  theme: {\n    container: { center: true, padding: "2rem", screens: { "2xl": "1400px" } },\n    extend: {\n      colors: {\n        border: "hsl(var(--border))", input: "hsl(var(--input))", ring: "hsl(var(--ring))",\n        background: "hsl(var(--background))", foreground: "hsl(var(--foreground))",\n        primary: { DEFAULT: "hsl(var(--primary))", foreground: "hsl(var(--primary-foreground))" },\n        secondary: { DEFAULT: "hsl(var(--secondary))", foreground: "hsl(var(--secondary-foreground))" },\n        muted: { DEFAULT: "hsl(var(--muted))", foreground: "hsl(var(--muted-foreground))" },\n        accent: { DEFAULT: "hsl(var(--accent))", foreground: "hsl(var(--accent-foreground))" },\n        card: { DEFAULT: "hsl(var(--card))", foreground: "hsl(var(--card-foreground))" },\n        popover: { DEFAULT: "hsl(var(--popover))", foreground: "hsl(var(--popover-foreground))" },\n        destructive: { DEFAULT: "hsl(var(--destructive))", foreground: "hsl(var(--destructive-foreground))" },\n      },\n      borderRadius: { lg: "var(--radius)", md: "calc(var(--radius) - 2px)", sm: "calc(var(--radius) - 4px)" },\n      fontFamily: { display: ["var(--font-display)"], body: ["var(--font-body)"], sans: ["var(--font-body)"] },\n      boxShadow: { sm: "var(--shadow-sm)", DEFAULT: "var(--shadow-md)", md: "var(--shadow-md)", lg: "var(--shadow-lg)", xl: "var(--shadow-lg)" },\n    },\n  },\n  plugins: [require("tailwindcss-animate")],\n} satisfies Config;\n`,
};

function shellFiles(companyName, palette, fontPairing, sectionIds) {
  return {
    'package.json': JSON.stringify({
      name: 'sample-site', private: true, version: '0.0.0', type: 'module',
      scripts: { dev: 'vite', build: 'vite build', preview: 'vite preview' },
      dependencies: { react: '^18.3.1', 'react-dom': '^18.3.1', 'lucide-react': '^0.462.0' },
      devDependencies: {
        '@types/react': '^18.3.12', '@types/react-dom': '^18.3.1', '@vitejs/plugin-react-swc': '^3.5.0',
        autoprefixer: '^10.4.20', postcss: '^8.4.47', tailwindcss: '^3.4.11', 'tailwindcss-animate': '^1.0.7',
        typescript: '^5.6.2', vite: '^5.4.10',
      },
    }, null, 2) + '\n',
    'index.html': `<!doctype html>\n<html lang="en">\n  <head>\n    <meta charset="UTF-8" />\n    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n    <title>${companyName}</title>\n  </head>\n  <body>\n    <div id="root"></div>\n    <script type="module" src="/src/main.tsx"></script>\n  </body>\n</html>\n`,
    'src/main.tsx': `import { StrictMode } from "react";\nimport { createRoot } from "react-dom/client";\nimport App from "./App.tsx";\nimport "./index.css";\n\ncreateRoot(document.getElementById("root")!).render(\n  <StrictMode>\n    <App />\n  </StrictMode>\n);\n`,
    'src/App.tsx': buildAppFile(sectionIds),
    'src/index.css': buildIndexCssFile(palette, fontPairing),
  };
}

async function compileCss(files) {
  const postcss = require('postcss');
  const tailwindcss = require('tailwindcss');
  const autoprefixer = require('autoprefixer');
  const cssFile = files.find((f) => f.path === 'src/index.css');
  const scan = files.filter((f) => /\.(tsx|ts|jsx|js|html)$/.test(f.path))
    .map((f) => ({ raw: f.content, extension: f.path.split('.').pop() }));
  const h = (v) => `hsl(var(--${v}))`;
  const cfg = {
    darkMode: ['class'],
    content: scan,
    theme: { extend: {
      colors: {
        border: h('border'), input: h('input'), ring: h('ring'),
        background: h('background'), foreground: h('foreground'),
        primary: { DEFAULT: h('primary'), foreground: h('primary-foreground') },
        secondary: { DEFAULT: h('secondary'), foreground: h('secondary-foreground') },
        muted: { DEFAULT: h('muted'), foreground: h('muted-foreground') },
        accent: { DEFAULT: h('accent'), foreground: h('accent-foreground') },
        card: { DEFAULT: h('card'), foreground: h('card-foreground') },
        popover: { DEFAULT: h('popover'), foreground: h('popover-foreground') },
        destructive: { DEFAULT: h('destructive'), foreground: h('destructive-foreground') },
      },
      borderRadius: { lg: 'var(--radius)', md: 'calc(var(--radius) - 2px)', sm: 'calc(var(--radius) - 4px)' },
      fontFamily: { display: ['var(--font-display)'], body: ['var(--font-body)'], sans: ['var(--font-body)'] },
      boxShadow: { sm: 'var(--shadow-sm)', DEFAULT: 'var(--shadow-md)', md: 'var(--shadow-md)', lg: 'var(--shadow-lg)', xl: 'var(--shadow-lg)' },
    } },
    plugins: [require('tailwindcss-animate')],
  };
  const res = await postcss([tailwindcss(cfg), autoprefixer]).process(cssFile.content, { from: undefined });
  cssFile.content = res.css;
  return files;
}

(async () => {
  const model = getActiveModelConfig();
  if (!model.apiKey) { console.error(`\nMissing ${model.keyEnv} in functions/.env — cannot run the pipeline.\n`); process.exit(1); }
  console.log(`\nprovider: ${model.provider}   model: ${model.model}`);
  console.log(`prompt:   "${prompt}"\n`);

  const companyName = 'Sample Co';
  const result = await runPipeline({
    intent: 'create', rawInput: prompt, apiKey: model.apiKey, model: model.model,
    getFileContent: async () => 'none — new file',
    onProgress: (c) => { if (!c.startsWith('<file')) process.stdout.write(c); },
  });

  const sectionIds = result.newSectionManifest && result.newSectionManifest.length
    ? result.newSectionManifest.map((m) => m.id)
    : orderSections(result.affectedSections);
  console.log(`\n\nstyle: ${result.style}   fontPairing: ${result.fontPairing}`);
  console.log(`sections: ${sectionIds.join(' -> ')}`);
  console.log('palette:', result.palette);

  let files = [
    ...Object.entries(BASE_FILES).map(([path, content]) => ({ path, content })),
    ...Object.entries(shellFiles(companyName, result.palette, result.fontPairing, sectionIds)).map(([path, content]) => ({ path, content })),
    ...result.files.map((f) => ({ path: f.path, content: f.content })),
  ];
  files = await compileCss(files);

  // Wipe src/ from a previous run so stale section components (a section the
  // last prompt used but this one didn't) don't linger. node_modules is left
  // alone so `npm install` stays incremental.
  try { rmSync(join(outDir, 'src'), { recursive: true, force: true }); } catch { /* first run */ }
  mkdirSync(outDir, { recursive: true });
  for (const f of files) {
    const full = join(outDir, f.path);
    mkdirSync(dirname(full), { recursive: true });
    writeFileSync(full, f.content);
  }
  console.log(`\nwrote ${files.length} files to ${outDir}`);
  console.log(`\nnext:\n  cd ${outDir}\n  npm install\n  npm run dev\n`);
})().catch((e) => { console.error(e); process.exit(1); });
