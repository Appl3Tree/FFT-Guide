# Final Fantasy Tactics (`FFT-Guide`) — Automated & Browser QA Report

## 1. Automated Verification Battery (All Green Post-Remediation)

| Check | Command | Result |
| --- | --- | --- |
| TypeScript Strict | `npm run typecheck` | PASS (`tsc -b`, 0 errors) |
| ESLint | `npm run lint` | PASS (0 errors, 0 warnings) |
| Unit Tests | `npm test` | PASS (4 test files, 18/18 tests) |
| Data & Dist Integrity | `node scripts/audit-data.mjs --dist` | PASS (145 progress IDs, 20 stops, 22 Jobs [20 std + 2 WotL], 10 Midlight's Deep floors, 7 Secret Recruits, 13 Zodiac signs, 16 Monster Families [48 tiers], 50 IC Trophies [1,000G Xbox], 88 Bestiary [100% inline], 58 Armory/Poach items, 0 inline styles, pure leaf chunks, strict CSP, AST 0 B cold-load check) |
| Missable & Soft-Lock Gates | `npm run audit:missables` | PASS (7 PreCutoffGates, 0 pre-trigger paradoxes, True 100% Gate Release Invariant, all permanent-missable pickups guarded) |
| Search & Spoiler Safety | `npm run audit:search` | PASS (310 indexed docs: 78 core + 232 lazy encyclopedia, 18 player queries, 0 spoiler leaks across `Belias`, `Cúchulainn`, `Zalera`, `Adrammelech`, `Hashmal`, `Altima`, `Elidibus`, `Saint Ajora`) |
| Production Build | `npm run build` | PASS (`dist/index.html` + `dist/404.html`, `assetsInlineLimit: 0`, `index-*.js` 56.80 KB gzip, 4 truly lazy chunks) |
| Dependency Security | `npm audit --omit=dev` | PASS (0 vulnerabilities, `firebase ^13.5.1`) |

## 2. Real Headless Chromium QA (`1440×900`, `768×1024`, `390×844` · Dark & Light)

- **Cold-load network trace:** `coldForbidden: []` — **0 B** downloaded for `firebase`, `encyclopedia-bestiary`, `encyclopedia-items`, and `encyclopedia-reference` on initial load.
- **CSP & Console Hygiene:** `inlineStyles: 0`, `consoleErrors: []`, `pageErrors: []`, `failedRequests: []`.
- **Dual-Theme Live Switching & Persistence:** Orbonne Vault Velvet Dark (`rgb(16, 12, 18)`) <-> Durai Papers Illuminated Light (`rgb(245, 239, 226)`) verified across Desktop, Tablet, and Mobile Drawer; reload persistence verified (`fftGuide.state.v2:guest`).
- **Password-Manager / Inert & Tablet Rotation:** `dialogOnWindow: true`, `shellInert: true`, `bodyInert: false`; rotating `768×1024 -> 1280×800` with mobile drawer open auto-unmounts the drawer and sets `shellInertAfterRotate: false`.
- **Spoiler-Safe Search & Deep-Link Focus:** `Belias` returns `0` hits when `spoilerSafe=true`; `Chaos Blade` jumps to Armory and moves focus directly to `#gear-chaos-blade`.
- **Visual SVG Inspection:** Verified post-remediation `WarOfTheLionsCrest`, `JobTreeAndBraveFaithSchematic`, and `MidlightDeepAndNelveskaSchematic` screenshots — zero clipping, zero overlap, zero Spoiler-Safe leaks.

---

## 3. Tier 3 Deepening Verification (`T3-13`, 2027-01-01)

| Check | Command | Result |
| --- | --- | --- |
| TypeScript Strict | `npm run typecheck` | PASS (`tsc -b`, 0 errors) |
| ESLint | `npm run lint` | PASS (0 errors, 0 warnings) |
| Unit Tests | `npm test` | PASS (5 test files, 26/26 tests — including `tests/battleMechanicsDeep.test.ts` pure-leaf AST, Bravery/Faith/Zodiac/Speed/Jump math, Doublehand/Geomancy regression guards, and CSP/plain-voice scans) |
| Data & Hardened Dist Audit | `npm run audit:data` + `node scripts/audit-data.mjs --dist` | PASS (145 progress IDs preserved, 20 stops, 22 Jobs, 10 Midlight Floors, 7 Recruits, 16 Monster Families, 50 Trophies [1,000G], 88 Bestiary, 58 Armory/Poach items, 0 inline styles, exact CSP directives, HTML-seeded transitive 0 B cold-load walk verified) |
| Missables & Cutoffs | `npm run audit:missables` | PASS (7 PreCutoffGates, 0 paradoxes) |
| Search & Spoiler Safety | `npm run audit:search` | PASS (329 indexed search docs: 78 core + 251 lazy encyclopedia, 26 player queries, 0 spoiler leaks across all 18 canonical & PS1 alternate spoiler tokens with NFKD diacritic stripping) |
| Player Voice Check | `node ff-guides-orchestration/scripts/audit-player-voice.mjs FFT-Guide --check` | PASS (0 copy candidates) |
| Production Build | `npm run build` | PASS (`battle-mechanics-deep` 48.07 kB / 16.75 kB gzip; `BattleMechanicsDeepPanel` 30.04 kB / 6.57 kB gzip; `index` 152.18 kB / 44.72 kB gzip) |

- **4-Viewport Headless Chromium QA (`1440×900`, `1024×768`, `768×1024`, `390×844`):**
  - Cold-load isolation verified (`coldLoadedDeep: false`, `lazyLoadedDeep: true`).
  - Zero horizontal overflow (`overflowPx: 0`) and zero inline styles (`inlineStyles: 0`) across all 20 view × viewport measurements; `consoleErrors: []`, `pageErrors: []`, `failedRequests: []`.
  - Live interactive checks verified: Treasure Hunter `12` Bravery → `88%` Rare, Backspace empty-draft + `onBlur` clamping (`999` → `100`), Anti-Magick Ally `03` Faith → `2%` scaling with Safe caster & target badges, Capricorn vs 18 bosses (`0` Bad / `0` Worst in Enhanced Mode; `1` Worst [Mullonde Sanctuary Boss] in War of the Lions), Speed `12` + Haste → `18` Effective Speed / `6` ticks / Jump unchanged at `4` ticks (`floor(50 / 12)`), Geomancy `0 Faith Check`, Spoiler-Safe `Belias` = `0` hits, `Ctrl+K` deep-links to `#mech-evasion-steal` & `#mech-ic-patches`, edition-aware Walkthrough heading, `51 CHRONICLE REWARDS`, `Dancer (F)` schematic, and `v1.5.2` labels.
  - Visual screenshot inspection completed at `1440×900` (Dark + Light), `768×1024` (Dark), and `390×844` (Dark).
