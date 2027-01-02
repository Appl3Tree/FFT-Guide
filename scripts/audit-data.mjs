import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import * as esbuild from 'esbuild';
import ts from 'typescript';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const requireDist = process.argv.includes('--dist');

const errors = [];
function check(cond, msg) {
  if (!cond) errors.push(msg);
}

const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'fft-audit-data-'));
const outfile = path.join(tempDir, 'bundle.mjs');

try {
  await esbuild.build({
    stdin: {
      contents: `
        export * from './src/data/walkthrough.ts';
        export * from './src/data/treasureRoutes.ts';
        export * from './src/data/trophiesAndEditions.ts';
        export * from './src/data/jobsAndMechanics.ts';
        export * from './src/data/midlightAndSecrets.ts';
        export * from './src/data/errandsAndZodiac.ts';
        export * from './src/data/bestiaryEncyclopedia.ts';
        export * from './src/data/bestiaryMeta.ts';
        export * from './src/data/itemsAndPoachingEncyclopedia.ts';
        export * from './src/data/itemsMeta.ts';
        export * from './src/data/battleMechanicsDeep.ts';
        export * from './src/data/referenceMeta.ts';
        export * from './src/data/progressIds.ts';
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

  const d = await import(pathToFileURL(outfile).href);
  const keyRe = /^[a-z0-9][a-z0-9_-]{0,63}$/;

  check(d.WALKTHROUGH_STEPS.length === 20, `Expected 20 WALKTHROUGH_STEPS, got ${d.WALKTHROUGH_STEPS.length}`);
  for (const step of d.WALKTHROUGH_STEPS) {
    check(step.directions?.length > 0, `Missing directions for '${step.id}'`);
  }
  check(d.MIDLIGHT_ROUTES.length === d.MIDLIGHT_FLOORS.length, 'MIDLIGHT_ROUTES count mismatch with MIDLIGHT_FLOORS');
  for (const floor of d.MIDLIGHT_FLOORS) {
    const route = d.MIDLIGHT_ROUTE_BY_ID.get(floor.id);
    check(Boolean(route), `Missing MIDLIGHT_ROUTES entry for '${floor.id}'`);
  }
  check(d.FFT_JOBS.length === 22, `Expected 22 FFT_JOBS (20 std + 2 WotL), got ${d.FFT_JOBS.length}`);
  check(d.MIDLIGHT_FLOORS.length === 10, `Expected 10 MIDLIGHT_FLOORS, got ${d.MIDLIGHT_FLOORS.length}`);
  check(d.SECRET_RECRUITS.length === 7, `Expected 7 SECRET_RECRUITS, got ${d.SECRET_RECRUITS.length}`);
  check(d.ZODIAC_SIGNS.length === 13, `Expected 13 ZODIAC_SIGNS, got ${d.ZODIAC_SIGNS.length}`);
  check(d.ERRAND_GROUPS.length === 6, `Expected 6 ERRAND_GROUPS, got ${d.ERRAND_GROUPS.length}`);
  check(d.MONSTER_FAMILIES.length === 16, `Expected 16 MONSTER_FAMILIES, got ${d.MONSTER_FAMILIES.length}`);
  check(d.ACHIEVEMENTS.length === 50, `Expected 50 ACHIEVEMENTS, got ${d.ACHIEVEMENTS.length}`);
  check(d.EDITION_DELTAS.length === 8, `Expected 8 EDITION_DELTAS, got ${d.EDITION_DELTAS.length}`);

  const xboxTotal = d.ACHIEVEMENTS.reduce((s, a) => s + (a.xboxGamerscore ?? 0), 0);
  check(xboxTotal === 1000, `Expected Xbox Gamerscore sum = 1000G, got ${xboxTotal}G`);

  check(d.BESTIARY_META.totalEntries === d.BESTIARY_ENCYCLOPEDIA.length, 'BESTIARY_META.totalEntries mismatch');
  check(d.ITEMS_META.totalEntries === d.GEAR_AND_POACH_ITEMS.length, 'ITEMS_META.totalEntries mismatch');
  check(
    d.BRAVE_FAITH_RULE_COUNT === d.BRAVE_FAITH_RULES.length,
    'BRAVE_FAITH_RULE_COUNT mismatch',
  );
  check(
    d.DEEP_MECHANICS_DOC_COUNT === d.DEEP_MECHANICS_SEARCH_DOC_COUNT,
    'DEEP_MECHANICS_DOC_COUNT mismatch with DEEP_MECHANICS_SEARCH_DOC_COUNT',
  );
  check(
    d.DEEP_MECHANICS_SEARCH_DOC_COUNT === d.buildBattleMechanicsDeepSearchDocs().length,
    'DEEP_MECHANICS_SEARCH_DOC_COUNT mismatch',
  );

  // 100% inline Bestiary linkage check
  const bestiaryIds = new Set(d.BESTIARY_ENCYCLOPEDIA.map((b) => b.id));
  const linked = new Set();
  for (const step of d.WALKTHROUGH_STEPS) {
    for (const eid of step.linkedEnemyIds ?? []) {
      check(bestiaryIds.has(eid), `Broken linkedEnemyId '${eid}' on ${step.id}`);
      linked.add(eid);
    }
  }
  check(linked.size === bestiaryIds.size, `Expected 100% (${bestiaryIds.size}) Bestiary inline-linked, got ${linked.size}`);

  // Progress ID safety & Story <= Platinum <= True 100%
  const allSet = new Set(d.ALL_PROGRESS_IDS);
  check(allSet.size === d.ALL_PROGRESS_IDS.length, 'Duplicate IDs in ALL_PROGRESS_IDS');
  for (const id of d.ALL_PROGRESS_IDS) check(keyRe.test(id), `Invalid Firestore checkId: '${id}'`);
  const platSet = new Set(d.PLATINUM_IDS);
  for (const id of d.STORY_IDS) check(platSet.has(id), `STORY_ID '${id}' missing from PLATINUM_IDS`);
  for (const id of d.PLATINUM_IDS) check(allSet.has(id), `PLATINUM_ID '${id}' missing from TRUE_100_IDS`);
  for (const step of d.WALKTHROUGH_STEPS) {
    for (const p of step.pickups) check(allSet.has(p.id), `Step pickup '${p.id}' missing from ALL_PROGRESS_IDS`);
  }

  // Pure-leaf encyclopedia check (handles default+type imports, empty braces, re-exports, dynamic import(), import=)
  function listRuntimeImports(relPath) {
    const src = fs.readFileSync(path.join(root, relPath), 'utf8');
    const sf = ts.createSourceFile(relPath, src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
    const out = [];
    function visit(node) {
      if (ts.isImportDeclaration(node) && ts.isStringLiteral(node.moduleSpecifier)) {
        const clause = node.importClause;
        if (!clause) {
          out.push(node.moduleSpecifier.text);
        } else if (!clause.isTypeOnly) {
          const named = clause.namedBindings;
          const allNamedTypeOnly =
            !clause.name &&
            Boolean(named && ts.isNamedImports(named) && named.elements.length > 0 && named.elements.every((el) => el.isTypeOnly));
          if (!allNamedTypeOnly) out.push(node.moduleSpecifier.text);
        }
      } else if (
        ts.isExportDeclaration(node) &&
        !node.isTypeOnly &&
        node.moduleSpecifier &&
        ts.isStringLiteral(node.moduleSpecifier)
      ) {
        const clause = node.exportClause;
        const allNamedTypeOnly = Boolean(
          clause && ts.isNamedExports(clause) && clause.elements.length > 0 && clause.elements.every((el) => el.isTypeOnly),
        );
        if (!allNamedTypeOnly) out.push(node.moduleSpecifier.text);
      } else if (ts.isImportEqualsDeclaration(node)) {
        out.push(node.getText(sf));
      } else if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword) {
        out.push(`dynamic-import(${node.arguments[0]?.getText(sf) ?? ''})`);
      }
      ts.forEachChild(node, visit);
    }
    ts.forEachChild(sf, visit);
    return out;
  }

  for (const leaf of [
    'src/data/walkthroughMeta.ts',
    'src/data/treasureRoutes.ts',
    'src/data/jobsAndMechanics.ts',
    'src/data/midlightAndSecrets.ts',
    'src/data/errandsAndZodiac.ts',
    'src/data/bestiaryEncyclopedia.ts',
    'src/data/itemsAndPoachingEncyclopedia.ts',
    'src/data/battleMechanicsDeep.ts',
  ]) {
    const imps = listRuntimeImports(leaf);
    check(imps.length === 0, `Leaf violation: ${leaf} has runtime imports [${imps.join(', ')}]`);
  }

  // Zero inline styles / unsafe sinks scan across src/, public/, and index.html
  function walk(dir, extRe) {
    if (!fs.existsSync(dir)) return [];
    const res = [];
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, ent.name);
      if (ent.isDirectory()) res.push(...walk(full, extRe));
      else if (extRe.test(ent.name)) res.push(full);
    }
    return res;
  }
  const cspFiles = [
    ...walk(path.join(root, 'src'), /\.(ts|tsx|js|jsx|css|html)$/),
    ...walk(path.join(root, 'public'), /\.(js|html|svg)$/),
  ];
  const rootIndexHtml = path.join(root, 'index.html');
  if (fs.existsSync(rootIndexHtml)) cspFiles.push(rootIndexHtml);

  for (const fp of cspFiles) {
    const rel = path.relative(root, fp);
    const txt = fs.readFileSync(fp, 'utf8');
    check(!/dangerouslySetInnerHTML/i.test(txt), `Unsafe sink dangerouslySetInnerHTML in ${rel}`);
    check(!/\b(?:innerHTML|outerHTML)\s*=/i.test(txt), `Unsafe HTML sink in ${rel}`);
    check(!/\binsertAdjacentHTML\s*\(/i.test(txt), `Unsafe sink insertAdjacentHTML in ${rel}`);
    check(!/\bdocument\.write\s*\(/i.test(txt), `Unsafe sink document.write in ${rel}`);
    check(!/\beval\s*\(|\bnew\s+Function\s*\(/i.test(txt), `Unsafe dynamic code execution in ${rel}`);
    check(!/\bsrcdoc\s*=/i.test(txt), `Unsafe srcdoc attribute in ${rel}`);
    check(!/javascript\s*:/i.test(txt), `Unsafe javascript: URL in ${rel}`);
    check(!/\bstyle\s*=\s*(?:\{|["'])/i.test(txt), `Inline style attribute in ${rel}`);
    check(!/setAttribute(?:NS)?\s*\(\s*(?:[^,]+,\s*)?['"`]style['"`]/i.test(txt), `setAttribute('style') in ${rel}`);
    check(!/\.style(?:\?\.|\.|\[|\s*=)/i.test(txt), `DOM .style mutation in ${rel}`);
  }

  // Post-build dist check (strict CSP + AST 0 B cold-load)
  const distDir = path.join(root, 'dist');
  const distIndex = path.join(distDir, 'index.html');
  const dist404 = path.join(distDir, '404.html');
  if (requireDist && !fs.existsSync(distIndex)) errors.push('--dist specified but dist/index.html missing');
  if (fs.existsSync(distIndex)) {
    const idxBuf = fs.readFileSync(distIndex);
    const idxHtml = idxBuf.toString('utf8');
    check(fs.existsSync(dist404) && idxBuf.equals(fs.readFileSync(dist404)), 'dist/404.html missing/mismatched');
    check(!/<style\b/i.test(idxHtml), 'Inline <style> tag in dist/index.html');
    check(!/<script\b(?![^>]*\bsrc=)[^>]*>/i.test(idxHtml), 'Inline <script> tag without src in dist/index.html');
    check(!/\bstyle\s*=/i.test(idxHtml), 'Inline style= attribute in dist/index.html');
    check(!/\bon[a-z]+\s*=/i.test(idxHtml), 'Inline on*= event handler in dist/index.html');

    const cspMatch = idxHtml.match(/<meta\b[^>]*http-equiv=["']Content-Security-Policy["'][^>]*content="([^"]+)"[^>]*>/i);
    check(Boolean(cspMatch), 'Post-build CSP missing');
    if (cspMatch) {
      const csp = cspMatch[1];
      check(!csp.includes('__CSP__') && !/unsafe-inline|unsafe-eval/i.test(csp), `Unsafe CSP: ${csp}`);
      const directives = new Map();
      for (const part of csp.split(';')) {
        const trimmed = part.trim();
        if (!trimmed) continue;
        const [name, ...vals] = trimmed.split(/\s+/);
        directives.set(name.toLowerCase(), vals.join(' '));
      }
      check(directives.get('style-src') === "'self'", `Expected exact style-src 'self', got '${directives.get('style-src')}'`);
      check(directives.get('font-src') === "'self'", `Expected exact font-src 'self', got '${directives.get('font-src')}'`);
      check(directives.get('object-src') === "'none'", `Expected exact object-src 'none', got '${directives.get('object-src')}'`);
      check(directives.get('base-uri') === "'self'", `Expected exact base-uri 'self', got '${directives.get('base-uri')}'`);
      check(directives.get('form-action') === "'self'", `Expected exact form-action 'self', got '${directives.get('form-action')}'`);
      check(Boolean(directives.get('script-src')), 'CSP missing script-src directive');
    }
    const forbidden = [
      'firebase',
      'encyclopedia-bestiary',
      'encyclopedia-items',
      'encyclopedia-reference',
      'walkthrough-details',
      'treasure-routes',
      'battle-mechanics-deep',
    ];
    const htmlRefs = [
      ...Array.from(idxHtml.matchAll(/<script\b[^>]*type=["']module["'][^>]*src=["']([^"']+)["'][^>]*>/gi)).map((m) => m[1]),
      ...Array.from(idxHtml.matchAll(/<link\b[^>]*rel=["']modulepreload["'][^>]*href=["']([^"']+)["'][^>]*>/gi)).map((m) => m[1]),
    ];
    for (const ref of htmlRefs) {
      for (const ch of forbidden) {
        check(!new RegExp(ch, 'i').test(ref), `Cold-load HTML entry/modulepreload references '${ch}' (${ref})`);
      }
    }
    if (requireDist) {
      const assetsDir = path.join(distDir, 'assets');
      const assets = fs.readdirSync(assetsDir);
      for (const reqLazy of [
        'firebase',
        'encyclopedia-bestiary',
        'encyclopedia-items',
        'encyclopedia-reference',
        'walkthrough-details',
        'treasure-routes',
        'battle-mechanics-deep',
      ]) {
        check(assets.some((f) => f.startsWith(`${reqLazy}-`) && f.endsWith('.js')), `Missing lazy chunk '${reqLazy}'`);
      }
      const seededChunks = htmlRefs
        .map((r) => path.basename(r.split('?')[0]))
        .filter((f) => f.endsWith('.js'));
      const coldChunks = new Set(
        seededChunks.length > 0 ? seededChunks : assets.filter((f) => f.startsWith('index-') && f.endsWith('.js')),
      );
      check(coldChunks.size > 0, 'Missing built entry chunk in dist/index.html');
      for (const chunk of coldChunks) {
        const chunkPath = path.resolve(assetsDir, chunk);
        const insideAssets = chunkPath.startsWith(assetsDir + path.sep) && fs.existsSync(chunkPath);
        check(insideAssets, `Cold-load chunk '${chunk}' missing from dist/assets/`);
        if (!insideAssets) continue;
        const code = fs.readFileSync(chunkPath, 'utf8');
        const sf = ts.createSourceFile(chunk, code, ts.ScriptTarget.Latest, false, ts.ScriptKind.JS);
        sf.forEachChild((node) => {
          if (!ts.isImportDeclaration(node) && !ts.isExportDeclaration(node)) return;
          const spec = node.moduleSpecifier;
          if (!spec || !ts.isStringLiteral(spec)) return;
          const lazy = forbidden.find((prefix) => spec.text.toLowerCase().includes(prefix));
          if (lazy) {
            check(false, `${chunk} (reachable from the entry) statically imports '${lazy}'`);
          } else if (spec.text.startsWith('./') && spec.text.endsWith('.js')) {
            coldChunks.add(path.basename(spec.text));
          }
        });
      }
    }
  }

  if (errors.length > 0) {
    console.error(`[audit:data] FAIL (${errors.length} issues):`);
    for (const e of errors) console.error(`  - ${e}`);
    process.exit(1);
  }
  console.log(
    `[audit:data] PASS — ${d.ALL_PROGRESS_IDS.length} progress IDs, ${d.WALKTHROUGH_STEPS.length} stops, ${d.FFT_JOBS.length} Jobs, ${d.MIDLIGHT_FLOORS.length} Midlight Floors, ${d.SECRET_RECRUITS.length} Secret Recruits, ${d.MONSTER_FAMILIES.length} Monster Families, ${d.ACHIEVEMENTS.length} Trophies (${xboxTotal}G), ${d.BESTIARY_ENCYCLOPEDIA.length} Bestiary (100% inline), ${d.GEAR_AND_POACH_ITEMS.length} Armory/Poach items, 0 inline styles, pure leaf chunks.`,
  );
} finally {
  fs.rmSync(tempDir, { recursive: true, force: true });
}
