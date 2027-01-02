import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import { describe, expect, it } from 'vitest';
import {
  BRAVERY_FAITH_DEEP_RULES,
  buildBattleMechanicsDeepSearchDocs,
  calculateBraveryMechanics,
  calculateFaithMechanics,
  calculateSpeedAndTurnTiming,
  DEEP_MECHANICS_SEARCH_DOC_COUNT,
  ENHANCED_CHARACTER_BALANCE_NOTES,
  evaluateZodiacMatchup,
  IVALICE_CHRONICLES_PATCHES,
  RAMZA_BIRTHDAY_PICKS,
  SPEED_CT_RULES,
  TACTICAL_SYSTEM_CARDS,
  WEAPON_FORMULA_ENTRIES,
  ZODIAC_ALL_13,
  ZODIAC_BOSS_ROSTER,
  ZODIAC_SYSTEM_SCALING,
  ZODIAC_WHEEL_12,
} from '../src/data/battleMechanicsDeep';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const deepDataPath = path.resolve(__dirname, '../src/data/battleMechanicsDeep.ts');
const deepDataSource = fs.readFileSync(deepDataPath, 'utf8');

describe('battleMechanicsDeep — Pure-Leaf, Spoiler Safety & Plain 13+ Voice Invariants', () => {
  it('has ZERO runtime imports in battleMechanicsDeep.ts (pure type-only leaf)', () => {
    const sf = ts.createSourceFile(
      'battleMechanicsDeep.ts',
      deepDataSource,
      ts.ScriptTarget.Latest,
      true,
      ts.ScriptKind.TS,
    );
    const runtimeImports: string[] = [];
    const typeImports: string[] = [];

    function visit(node: ts.Node) {
      if (ts.isImportDeclaration(node) && ts.isStringLiteral(node.moduleSpecifier)) {
        const clause = node.importClause;
        const named = clause?.namedBindings;
        const isTypeOnly =
          Boolean(clause?.isTypeOnly) ||
          Boolean(
            !clause?.name &&
              named &&
              ts.isNamedImports(named) &&
              named.elements.length > 0 &&
              named.elements.every((el) => el.isTypeOnly),
          );
        if (isTypeOnly) typeImports.push(node.moduleSpecifier.text);
        else runtimeImports.push(node.moduleSpecifier.text);
      } else if (
        ts.isExportDeclaration(node) &&
        !node.isTypeOnly &&
        node.moduleSpecifier &&
        ts.isStringLiteral(node.moduleSpecifier)
      ) {
        const clause = node.exportClause;
        const allTypeOnly = Boolean(
          clause &&
            ts.isNamedExports(clause) &&
            clause.elements.length > 0 &&
            clause.elements.every((el) => el.isTypeOnly),
        );
        if (!allTypeOnly) runtimeImports.push(node.moduleSpecifier.text);
      } else if (ts.isImportEqualsDeclaration(node)) {
        runtimeImports.push(node.getText(sf));
      } else if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword) {
        runtimeImports.push('dynamic-import');
      }
      ts.forEachChild(node, visit);
    }
    ts.forEachChild(sf, visit);

    expect(runtimeImports).toEqual([]);
    expect(typeImports).toEqual(['../types/guide']);
  });

  it('contains zero inline styles, zero forbidden spoiler names, and zero gamer slang / dev jargon', () => {
    expect(deepDataSource).not.toMatch(/\bstyle\s*=\s*\{/);
    expect(deepDataSource).not.toMatch(/\.style(?:\?\.|\.)/);
    expect(deepDataSource).not.toMatch(/dangerouslySetInnerHTML/);

    const forbiddenSpoilers = [
      'Belias',
      'Velius',
      'Cúchulainn',
      'Cuchulainn',
      'Queklain',
      'Zalera',
      'Adrammelech',
      'Adramelk',
      'Hashmal',
      'Hashmalum',
      'Altima',
      'Elidibus',
      'Elidibs',
      'Saint Ajora',
      'Dycedarg',
      'Folmarv',
      'Vormav',
      'Delacroix',
    ];
    for (const s of forbiddenSpoilers) {
      expect(deepDataSource.toLowerCase()).not.toContain(s.toLowerCase());
    }

    const stripInternalIds = (value: unknown): unknown => {
      if (Array.isArray(value)) return value.map(stripInternalIds);
      if (value && typeof value === 'object') {
        const out: Record<string, unknown> = {};
        for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
          if (k === 'id' || k === 'targetId') continue;
          out[k] = stripInternalIds(v);
        }
        return out;
      }
      return value;
    };

    const proseBlob = JSON.stringify(
      stripInternalIds({
        BRAVERY_FAITH_DEEP_RULES,
        ZODIAC_BOSS_ROSTER,
        RAMZA_BIRTHDAY_PICKS,
        ZODIAC_SYSTEM_SCALING,
        SPEED_CT_RULES,
        WEAPON_FORMULA_ENTRIES,
        TACTICAL_SYSTEM_CARDS,
        IVALICE_CHRONICLES_PATCHES,
        ENHANCED_CHARACTER_BALANCE_NOTES,
        searchDocs: buildBattleMechanicsDeepSearchDocs(),
      }),
    );

    const devAndAcronymRe =
      /\b(canonical|telemetry|hydration|payload|monolith|ponr|clockticks|bmg|los|tza|wotl|tic|qol|bis|cev|jlv|ic)\b/i;
    expect(proseBlob).not.toMatch(devAndAcronymRe);

    const gamerSlangRe =
      /\b(dps|aoe|cheese|spam|spams|spamming|trivialize|trivializes|proc|procs|nuke|nukes|nuker|shred|shreds|melt|melts|stunlock|burst|kite|kiting|bait|snipe|1-shot|snowball|tanking|min-max|min-maxing|power-meta|god-tier)\b/i;
    expect(proseBlob).not.toMatch(gamerSlangRe);

    // Also scan the lazy panel TSX file for strict CSP, zero spoilers, and plain 13+ voice
    const panelSrc = fs.readFileSync(
      path.resolve(__dirname, '../src/components/views/BattleMechanicsDeepPanel.tsx'),
      'utf8',
    );
    expect(panelSrc).not.toMatch(/\bstyle\s*=\s*\{/);
    expect(panelSrc).not.toMatch(/\.style(?:\?\.|\.)/);
    expect(panelSrc).not.toMatch(/dangerouslySetInnerHTML/);
    const panelProseSrc = panelSrc
      .replace(/text-ponr/g, '')
      .replace(/value="wotl"/g, '')
      .replace(/mech-ic-patches/g, '');
    expect(panelProseSrc).not.toMatch(devAndAcronymRe);
    expect(panelProseSrc).not.toMatch(gamerSlangRe);
    for (const s of forbiddenSpoilers) {
      expect(panelSrc.toLowerCase()).not.toContain(s.toLowerCase());
    }
  });
});

describe('battleMechanicsDeep — Deterministic Bravery, Faith, Zodiac & Speed/Jump Math', () => {
  it('computes exact Bravery reactions, Move-Find (100 - Bravery)%, Chicken & desertion thresholds', () => {
    const desert = calculateBraveryMechanics(5);
    expect(desert.statusLevel).toBe('chicken-and-deserts');
    expect(desert.moveFindRarePct).toBe(95);

    const chicken = calculateBraveryMechanics(9);
    expect(chicken.statusLevel).toBe('chicken-and-warns');
    expect(chicken.moveFindRarePct).toBe(91);

    const hunter = calculateBraveryMechanics(12, true);
    expect(hunter.statusLevel).toBe('warns');
    expect(hunter.reactionTriggerPct).toBe(12);
    expect(hunter.moveFindRarePct).toBe(88);
    expect(hunter.chemistNote).toContain('roughly +25%');

    const maxPerm = calculateBraveryMechanics(97);
    expect(maxPerm.statusLevel).toBe('safe');
    expect(maxPerm.braveWeaponFactorPct).toBe(97);

    const battleCap = calculateBraveryMechanics(100);
    expect(battleCap.statusLevel).toBe('battle-only-cap');
  });

  it('computes exact Faith (CFa * TFa) / 10000 scaling, desertion bounds & 03 Faith trade-off', () => {
    const standard = calculateFaithMechanics(84, 84);
    expect(standard.magicScalePct).toBe(70);
    expect(standard.casterDesertionRisk).toBe('safe');
    expect(standard.lowFaithTradeoff).toBe(false);

    const warn = calculateFaithMechanics(94, 70);
    expect(warn.casterDesertionRisk).toBe('warns');
    expect(warn.magicScalePct).toBe(65);

    const deserts = calculateFaithMechanics(95, 70);
    expect(deserts.casterDesertionRisk).toBe('deserts');

    const atheistTank = calculateFaithMechanics(97, 3);
    expect(atheistTank.magicScalePct).toBe(2);
    expect(atheistTank.lowFaithTradeoff).toBe(true);
    expect(atheistTank.lowFaithNote).toContain('Chemist Items');
  });

  it('evaluates Zodiac compatibility across all 13 signs, human gender splits, monsters & editions', () => {
    expect(ZODIAC_WHEEL_12).toHaveLength(12);
    expect(ZODIAC_ALL_13).toHaveLength(13);

    // Serpentarius is strictly 100% Neutral with everything
    expect(
      evaluateZodiacMatchup('Capricorn', 'human-male', 'Serpentarius', 'monster', 'ivalice-chronicles')
        .multiplier,
    ).toBe(1.0);

    // Capricorn Ramza vs Virgo Wiegraf -> 125% Good in every edition
    expect(
      evaluateZodiacMatchup('Capricorn', 'human-male', 'Virgo', 'human-male', 'wotl').multiplier,
    ).toBe(1.25);

    // Capricorn Ramza vs Cancer Agrias (opposite sign, opposite sex) -> 150% Best in every edition
    expect(
      evaluateZodiacMatchup('Capricorn', 'human-male', 'Cancer', 'human-female', 'ps1').multiplier,
    ).toBe(1.5);

    // Pisces Male Ramza vs Virgo Male Wiegraf -> 50% Worst in PS1/WotL, 150% Best in Enhanced!
    expect(
      evaluateZodiacMatchup('Pisces', 'human-male', 'Virgo', 'human-male', 'wotl').multiplier,
    ).toBe(0.5);
    expect(
      evaluateZodiacMatchup('Pisces', 'human-male', 'Virgo', 'human-male', 'ps1').multiplier,
    ).toBe(0.5);
    expect(
      evaluateZodiacMatchup('Pisces', 'human-male', 'Virgo', 'human-male', 'ivalice-chronicles')
        .multiplier,
    ).toBe(1.5);

    // Opposite sign involving a Monster is ALWAYS 75% Bad even in Enhanced Mode!
    expect(
      evaluateZodiacMatchup('Pisces', 'human-male', 'Virgo', 'monster', 'ivalice-chronicles')
        .multiplier,
    ).toBe(0.75);

    // Capricorn has ZERO Bad/Worst matchups across all 18 story bosses in Enhanced Mode,
    // and only 1 Worst matchup (Mullonde Sanctuary Cancer Male) on PS1 / War of the Lions!
    expect(ZODIAC_BOSS_ROSTER).toHaveLength(18);
    const capNegEnhanced = ZODIAC_BOSS_ROSTER.filter(
      (b) =>
        evaluateZodiacMatchup('Capricorn', 'human-male', b.sign, b.unitKind, 'ivalice-chronicles')
          .multiplier < 1.0,
    );
    expect(capNegEnhanced).toEqual([]);

    const capNegWotl = ZODIAC_BOSS_ROSTER.filter(
      (b) =>
        evaluateZodiacMatchup('Capricorn', 'human-male', b.sign, b.unitKind, 'wotl').multiplier <
        1.0,
    );
    expect(capNegWotl.map((b) => b.id)).toEqual(['zb-mullonde-sanctuary-boss']);
  });

  it('computes exact Speed, CT deductions, Haste/Slow, Swiftness, and floor(50 / Base Speed) Jump ticks', () => {
    const base12 = calculateSpeedAndTurnTiming(12, 'normal', 5);
    expect(base12.effectiveSpeed).toBe(12);
    expect(base12.ticksMoveAndAct).toBe(9); // ceil(100/12)
    expect(base12.ticksMoveOrAct).toBe(7); // ceil(80/12)
    expect(base12.ticksWait).toBe(5); // ceil(60/12)
    expect(base12.jumpLandingTicks).toBe(4); // floor(50/12) = 4, NOT ceil = 5!
    expect(base12.displayedSpellSpeed).toBe(20);
    expect(base12.swiftnessCtr).toBe(3); // ceil(5/2)

    // Haste boosts CT effective speed (12 -> 18) but NEVER speeds up Jump landing ticks!
    const hasted12 = calculateSpeedAndTurnTiming(12, 'haste', 6);
    expect(hasted12.effectiveSpeed).toBe(18);
    expect(hasted12.ticksMoveAndAct).toBe(6);
    expect(hasted12.jumpLandingTicks).toBe(4);
    expect(hasted12.swiftnessCtr).toBe(3);

    const slowed10 = calculateSpeedAndTurnTiming(10, 'slow', 4);
    expect(slowed10.effectiveSpeed).toBe(5);
    expect(slowed10.ticksMoveAndAct).toBe(20);
    expect(slowed10.jumpLandingTicks).toBe(5);
  });
});

describe('battleMechanicsDeep — Catalog Completeness & Lazy Search Docs', () => {
  it('covers all 21 weapon classes + 11 skills/modifiers, 6 tactical cards, and 6 Ivalice Chronicles patches', () => {
    expect(WEAPON_FORMULA_ENTRIES).toHaveLength(32);
    expect(TACTICAL_SYSTEM_CARDS).toHaveLength(6);
    expect(IVALICE_CHRONICLES_PATCHES).toHaveLength(6);
    expect(ENHANCED_CHARACTER_BALANCE_NOTES).toHaveLength(6);

    const ids = new Set(WEAPON_FORMULA_ENTRIES.map((w) => w.id));
    expect(ids.size).toBe(32);
    expect(IVALICE_CHRONICLES_PATCHES.map((p) => p.version)).toContain('Update v1.4.0');
    expect(IVALICE_CHRONICLES_PATCHES.map((p) => p.version)).toContain('Update v1.5.1');
    expect(IVALICE_CHRONICLES_PATCHES.map((p) => p.version)).toContain('Update v1.5.2');

    // Regression guards for Critical #1 (Geomancy ignores Faith) & High #2 (Doublehand/Dual Wield)
    const byId = new Map(WEAPON_FORMULA_ENTRIES.map((w) => [w.id, w]));
    expect(byId.get('wf-geomancy')?.formula).not.toContain('CasterFaith');
    expect(byId.get('wf-geomancy')?.formula).toContain('0 Faith Check');
    expect(byId.get('wf-geomancy')?.primaryStats).toContain('Ignores Faith');
    expect(byId.get('wf-spears')?.modifiersNote).toContain('CAN use Doublehand');
    expect(byId.get('wf-daggers')?.modifiersNote).toContain('cannot use Doublehand');
    expect(byId.get('wf-bags')?.modifiersNote).toContain('cannot use Dual Wield');
    expect(byId.get('wf-cloths')?.modifiersNote).toContain('cannot use Doublehand or Dual Wield');
    expect(byId.get('wf-books')?.formula).toContain('Exact Range 3 only');
  });

  it('matches DEEP_MECHANICS_SEARCH_DOC_COUNT and covers all 6 section anchors', () => {
    const docs = buildBattleMechanicsDeepSearchDocs();
    expect(docs).toHaveLength(DEEP_MECHANICS_SEARCH_DOC_COUNT);
    const ids = new Set(docs.map((d) => d.id));
    expect(ids.size).toBe(docs.length);

    const targetIds = new Set(docs.map((d) => d.targetId));
    for (const anchor of [
      'mech-brave-faith',
      'mech-zodiac-sim',
      'mech-speed-ct',
      'mech-weapon-formulas',
      'mech-evasion-steal',
      'mech-ic-patches',
    ]) {
      expect(targetIds.has(anchor)).toBe(true);
    }
  });
});
