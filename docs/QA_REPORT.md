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
