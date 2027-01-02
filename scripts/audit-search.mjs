import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import * as esbuild from 'esbuild';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

const errors = [];
function check(cond, msg) {
  if (!cond) errors.push(msg);
}
function norm(t) {
  return t
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'fft-audit-search-'));
const outfile = path.join(tempDir, 'bundle.mjs');

try {
  await esbuild.build({
    stdin: {
      contents: `
        export * from './src/lib/search.ts';
        export * from './src/lib/searchCatalogLoader.ts';
      `,
      resolveDir: root,
      loader: 'ts',
    },
    bundle: true,
    outfile,
    format: 'esm',
    platform: 'node',
    target: 'node20',
  });

  const s = await import(pathToFileURL(outfile).href);
  const coreCount = s.getSearchCatalogCount();
  await s.ensureSearchCatalogsLoaded();
  const fullCount = s.getSearchCatalogCount();
  const allDocs = s.getAllSearchDocuments();

  check(fullCount > coreCount + 180, `Expected lazy catalogs to add >180 search docs, got ${coreCount} -> ${fullCount}`);

  const QUERIES = [
    'Riovanes',
    'Wiegraf',
    'Elmdore',
    'Genji Gloves',
    'Nelveska',
    'Escutcheon',
    'Javelin',
    'Zodiark',
    'Cloud',
    'Beowulf',
    'Chantage',
    'Ribbon',
    'Chaos Blade',
    'Chirijiraden',
    'Arithmetician',
    'Shirahadori',
    'Capricorn',
    'Knight Errand',
    'Lost Halidom',
    'Lost Sacred Precincts',
    'Move-Find',
    'Knight Sword formula',
    'Jump landing',
    'Steal formula',
    'Deleveling',
    'v1.5.1',
  ];

  for (const q of QUERIES) {
    check(s.searchDocuments(q, true, 24).length > 0, `Player query '${q}' returned 0 hits in spoilerSafe=true`);
  }

  // Spoiler-safety check: Lucavi boss reveals must return 0 hits in spoilerSafe=true and >0 when false!
  for (const secret of ['Belias', 'Cúchulainn', 'Zalera', 'Adrammelech', 'Hashmal', 'Altima', 'Elidibus', 'Dycedarg', 'Folmarv']) {
    const safeHits = s.searchDocuments(secret, true, 24);
    check(
      safeHits.length === 0,
      `SPOILER LEAK: '${secret}' returned ${safeHits.length} hit(s) in spoilerSafe=true [${safeHits.slice(0, 3).map((h) => `${h.kind}:${h.id}`).join(', ')}]`,
    );
    const revealed = s.searchDocuments(secret, false, 24);
    check(revealed.length > 0, `Expected spoilerSafe=false query '${secret}' to return revealed hits`);
  }

  const forbiddenCatalogTokens = [
    'belias',
    'velius',
    'cuchulainn',
    'queklain',
    'zalera',
    'adrammelech',
    'adramelk',
    'hashmal',
    'hashmalum',
    'altima',
    'elidibus',
    'elidibs',
    'saint ajora',
    'ajora',
    'dycedarg',
    'folmarv',
    'vormav',
    'delacroix',
  ];
  for (const doc of allDocs) {
    const hay = ` ${norm(`${doc.title} ${doc.subtitle} ${doc.keywords}`)} `;
    for (const tok of forbiddenCatalogTokens) {
      check(!hay.includes(` ${tok} `), `Catalog spoiler leak: ${doc.kind}:${doc.id} exposes '${tok}'`);
    }
  }

  if (errors.length > 0) {
    console.error(`[audit:search] FAIL (${errors.length} issues):`);
    for (const e of errors) console.error(`  - ${e}`);
    process.exit(1);
  }
  console.log(`[audit:search] PASS — ${fullCount} indexed search docs (${coreCount} core + ${fullCount - coreCount} lazy encyclopedia), ${QUERIES.length} player queries verified, 0 spoiler leaks.`);
} finally {
  fs.rmSync(tempDir, { recursive: true, force: true });
}
