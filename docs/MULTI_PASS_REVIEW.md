# Final Fantasy Tactics (`FFT-Guide`) — 6-Persona Multi-Pass Review & Remediation Log

Independent read-only review performed across all 6 specialist personas (`FftReviewer` for Passes 1, 2, 3, 5, and 6; `FftSecurityReviewer` for Pass 4), plus real headless Chromium visual & responsive QA. Every Critical, High, Medium, and Low finding was remediated and re-verified.

## Summary Matrix

| Pass | Specialist Persona | Initial Findings (C/H/M/L) | Post-Remediation Status |
| --- | --- | :---: | --- |
| Pass 1 | Senior Full-Stack Developer | 0 / 1 / 1 / 2 | **PASS** (All 4 fixed) |
| Pass 2 | Principal UI/UX Designer | 0 / 1 / 2 / 0 | **PASS** (All 3 fixed & visually re-verified) |
| Pass 3 | Veteran FFT 100% Fact-Checker | 1 / 1 / 1 / 1 | **PASS** (All 4 fixed & audited) |
| Pass 4 | Application Security Engineer | 0 / 0 / 0 / 0 | **PASS** (0 findings — clean on first pass) |
| Pass 5 | Performance Engineer | 0 / 0 / 0 / 0 | **PASS** (0 findings — 0 B cold-load across all 4 lazy chunks) |
| Pass 6 | QA & Accessibility Engineer | 0 / 1 / 0 / 0 | **PASS** (Tablet rotation `matchMedia` auto-close verified in Chromium) |

## Remediated Findings
- **[P1-1] High (`CodexAndPoachView.tsx`):** Derived `intendedTab` directly from `targetId` and gated `useTargetHighlight` readiness on `activeTab === intendedTab` + page membership so cross-tab deep-links never wipe unrelated filters or fire before pagination settles.
- **[P1-2] Medium (`BackupModal.tsx`, `syncEngine.ts`, `tests/*.test.ts`):** Updated BackupModal notes heading (`Durai Chronicle & 100% Tactical Run Notes`), `syncEngine.ts` JSDoc (`editionMode`), and test fixture strings (`Riovanes Keep`, `job-arithmetician`, `pickup-nelveska-javelin2`).
- **[P1-3/P1-4] Low (`JobsAndMechanicsView.tsx`, `PreCutoffGateCard.tsx`, `types/guide.ts`):** Scoped job search input to the `jobs` tab, wired `evaluateGate(gate, playstyle, checked)` fallback in `PreCutoffGateCard`, and removed unused `GearItemEntry.checkId`.
- **[P2-1/P2-2] High/Medium (`MidlightDeepAndNelveskaSchematic.tsx`, `JobTreeAndBraveFaithSchematic.tsx`):** Tightened monospace lines so all text sits cleanly inside `x <= 962` with generous padding (verified in `01-svg-jobs-postfix.png` and `02-svg-midlight-postfix.png`).
- **[P2-3] Medium (`src/index.css`):** Added flex/cursor/typography styling to `.fft-details summary`.
- **[P3-1] Critical (`JobTreeAndBraveFaithSchematic.tsx`, `MidlightDeepAndNelveskaSchematic.tsx`, `DuraiHubView.tsx`, `JobsAndMechanicsView.tsx`, `SecretsAndMidlightView.tsx`, `scripts/audit-search.mjs`, `tests/search.test.ts`):** Passed `spoilerSafe` into both SVG schematics (`Riovanes & Final Boss`, `SERPENTARIUS & BYBLOS`, `Floor 10 Boss’s Zodiark!`), wrapped `nextGate.gate.warning` in `SpoilerText`, and added `Cúchulainn` and `Elidibus` to automated spoiler-leak audits.
- **[P3-2] High (`walkthrough.ts`):** Reassigned all 88 `linkedEnemyIds` to match exact FFT chapter/battle formations (e.g., Stop #16 Nelveska = `Construct 7 + Cockatrice + Hydra`, Stop #13 Finnath = `Chocobo/Black/Red Chocobo + Pig/Swine + Ochu`, Stop #08/#12 Castles = pure human/Lucavi gauntlets, Stop #19 Midlight's Deep = Tier 3 Hydras + high-tier enemy jobs + Serpentarius).
- **[P3-3/P3-4] Medium/Low (`MidlightDeepAndNelveskaSchematic.tsx`, `itemsAndPoachingEncyclopedia.ts`, `walkthrough.ts`):** Clarified that IC Enhanced Chemists have innate `Treasure Hunter` (freeing Movement to *equip* `Ignore Elevation`) and added `WP 16` alongside `MA +4` on `Materia Blade+`.
- **[P6-1] High (`App.tsx`):** Added `window.matchMedia('(min-width: 1024px)')` listener closing `mobileMenuOpen` on portrait -> landscape rotation so `shellRef.inert` never freezes desktop/landscape viewports (verified live in Chromium `768×1024 -> 1280×800`).

---

## Tier 3 Deepening Review (`T3-13`, 2027-01-01)

Independent read-only reviews performed by `FFTDeepReview` (`reviewer`: Passes 1, 2, 3, 5, 6) and `FFTSecReview` (`security-reviewer`: Pass 4). All **18** review findings and all **6** security hardening recommendations were remediated and covered by regression tests:

- **Critical (`#1`):** Removed erroneous Faith multiplier from Geomancer `Geomancy` formula (`floor((PA + 2) / 2) × MA` — ignores Faith and Atheist status) and added Geomancy to `deep-rule-non-faith-magic`.
- **High (`#2`–`#6`):** Fixed all 5 `Doublehand`/`Dual Wield` weapon compatibility entries (`Daggers`, `Spears`, `Bags`, `Cloths`, `Doublehand` list without `Axe`); fixed `zodiac-taurus` (`Lionel Oratory Boss` uses human-male rules, not monster rules); replaced `QoL` acronym with plain English and added `qol|bis|cev|jlv|tic` to `tests/battleMechanicsDeep.test.ts`; placed compact 7-card `BRAVE_FAITH_RULES` above `<Suspense><LazyBattleMechanicsDeepPanel /></Suspense>` in `JobsAndMechanicsView.tsx` to prevent ~5,000px layout shift on `#rule-*` deep-links; and synced `zodiacEdition`/`chemistStacking` to global `editionMode` via `useEffect`.
- **Medium & Low (`#7`–`#18`):** Added WCAG `>=6.5:1` `.fft-pill-emerald` and `.fft-pill-danger` classes in `src/index.css`; switched all 5 calculator number inputs to string draft state with `onBlur` clamping; added `BRAVE_FAITH_RULE_COUNT` and `DEEP_MECHANICS_DOC_COUNT` in `referenceMeta.ts` + `App.tsx` + `audit-data.mjs`; renamed `'Monster / Lucavi Beast'` to `'Monster (Non-Human Rules)'`; synced `JobTreeAndBraveFaithSchematic.tsx` to `Dancer (F)`; fixed `Books`/`Harps` to `Exact Range 3 only; ignores obstacles & height`; clarified `Iaido` `Murasame` uses raw MA only; added `Mullonde Sanctuary Boss` (Cancer Male, 18th boss) to `ZODIAC_BOSS_ROSTER` and Capricorn `editionSplit`; focused section targets in `scrollToAnchor`; added `tabIndex={0} role="region"`, `<th scope="col">`, and `grid-cols-1`/`min-w-0` responsive guards; rendered `Target Ally Risk` alongside `Caster Ally Risk`; fixed `wf-unarmed` factor order, `Steal EXP` evasion note, and `DuraiHubView.tsx` `v1.5.2` label.
- **Pass 4 Security (`FFTSecReview` — 0 Critical, 0 High, 1 Medium, 5 Low):** All 6 hardening items applied: expanded `scripts/audit-data.mjs` CSP/DOM-sink scan across `src/`, `public/`, `index.html`, and `dist/index.html` with exact CSP directive assertions; seeded transitive cold-load chunk walking from `dist/index.html` `<script>`/`<link>` tags + added `'firebase'` to `reqLazy`; hardened pure-leaf AST walker against default+type imports, empty braces, re-exports, and dynamic `import()`; aligned `audit-search.mjs` `norm()` with NFKD diacritic stripping and expanded alternate spoiler tokens; drove `searchCatalogLoader.ts` from `CATALOG_LOADERS` registry with Retry UI in `CommandPalette.tsx`; and anchored all `vite.config.ts` `manualChunks` with `.endsWith('/src/data/*.ts')`.
