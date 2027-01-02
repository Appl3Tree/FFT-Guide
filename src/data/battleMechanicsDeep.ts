import type { EditionMode, SearchDocument } from '../types/guide';

/**
 * Pure-leaf lazy Battle Mechanics Reference for Final Fantasy Tactics (ZERO runtime imports!).
 * Isolated into 0 B cold-load `battle-mechanics-deep` Vite chunk.
 *
 * Every formula, threshold, Zodiac rule, weapon scaler, evasion rule, steal constant,
 * deleveling job, and Ivalice Chronicles patch note is cross-verified against
 * Aerostar's Battle Mechanics Guide (v6.5), AquaHaute's Zodiac Compatibility Guide (v1.2),
 * Caves of Narshe, Final Fantasy Wiki, and official Square Enix / Steam patch notes
 * through Update v1.5.2 (July 23, 2026).
 *
 * Zero spoiler boss identities appear in this file.
 */

export type ZodiacSignName =
  | 'Aries'
  | 'Taurus'
  | 'Gemini'
  | 'Cancer'
  | 'Leo'
  | 'Virgo'
  | 'Libra'
  | 'Scorpio'
  | 'Sagittarius'
  | 'Capricorn'
  | 'Aquarius'
  | 'Pisces'
  | 'Serpentarius';

export const ZODIAC_WHEEL_12: readonly ZodiacSignName[] = [
  'Aries',
  'Taurus',
  'Gemini',
  'Cancer',
  'Leo',
  'Virgo',
  'Libra',
  'Scorpio',
  'Sagittarius',
  'Capricorn',
  'Aquarius',
  'Pisces',
] as const;

export const ZODIAC_ALL_13: readonly ZodiacSignName[] = [
  ...ZODIAC_WHEEL_12,
  'Serpentarius',
] as const;

export type UnitKind = 'human-male' | 'human-female' | 'monster';
export type ZodiacTier = 'best' | 'good' | 'neutral' | 'bad' | 'worst';

export interface ZodiacMatchupResult {
  readonly tier: ZodiacTier;
  readonly multiplier: 1.5 | 1.25 | 1.0 | 0.75 | 0.5;
  readonly percentLabel: '150% Best' | '125% Good' | '100% Neutral' | '75% Bad' | '50% Worst';
  readonly reason: string;
}

export interface BraveryCalculation {
  readonly bravery: number;
  readonly reactionTriggerPct: number;
  readonly moveFindRarePct: number;
  readonly moveFindCommonPct: number;
  readonly braveWeaponFactorPct: number;
  readonly statusLevel:
    | 'chicken-and-deserts'
    | 'chicken-and-warns'
    | 'warns'
    | 'safe'
    | 'battle-only-cap';
  readonly chemistNote: string;
  readonly summary: string;
}

export interface FaithCalculation {
  readonly casterFaith: number;
  readonly targetFaith: number;
  readonly magicScalePct: number;
  readonly casterDesertionRisk: 'safe' | 'warns' | 'deserts';
  readonly targetDesertionRisk: 'safe' | 'warns' | 'deserts';
  readonly lowFaithTradeoff: boolean;
  readonly ramzaNote: string;
  readonly lowFaithNote: string;
}

export interface MechanicsRuleCard {
  readonly id: string;
  readonly title: string;
  readonly badge: string;
  readonly formula: string;
  readonly summary: string;
  readonly practicalTip: string;
}

export interface ZodiacBossRow {
  readonly id: string;
  readonly name: string;
  readonly chapter: string;
  readonly sign: ZodiacSignName;
  readonly unitKind: UnitKind;
  readonly note: string;
}

export interface RamzaBirthdayPick {
  readonly sign: ZodiacSignName;
  readonly dateRange: string;
  readonly verdict: string;
  readonly summary: string;
  readonly editionSplit: string;
}

export interface SpeedTurnCalculation {
  readonly baseSpeed: number;
  readonly effectiveSpeed: number;
  readonly status: 'normal' | 'haste' | 'slow';
  readonly ticksMoveAndAct: number;
  readonly ticksMoveOrAct: number;
  readonly ticksWait: number;
  readonly jumpLandingTicks: number;
  readonly baseCtr: number;
  readonly displayedSpellSpeed: number;
  readonly swiftnessCtr: number;
}

export type WeaponFormulaCategory =
  | 'melee'
  | 'ranged-gun'
  | 'magic-scaled'
  | 'skill-modifier';

export interface WeaponFormulaEntry {
  readonly id: string;
  readonly name: string;
  readonly category: WeaponFormulaCategory;
  readonly primaryStats: string;
  readonly formula: string;
  readonly plainEnglish: string;
  readonly modifiersNote: string;
  readonly editionNote?: string;
}

export interface IvalicePatchEntry {
  readonly id: string;
  readonly version: string;
  readonly date: string;
  readonly headline: string;
  readonly details: string;
}

export interface EnhancedBalanceNote {
  readonly id: string;
  readonly topic: string;
  readonly detail: string;
}

function clampInt(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.max(min, Math.min(max, Math.trunc(value)));
}

// ============================================================================
// PART 1: BRAVERY & FAITH CALCULATORS + VERIFIED RULES
// ============================================================================

export function calculateBraveryMechanics(
  rawBravery: number,
  isEnhancedChemistWithTreasureHunter = false,
): BraveryCalculation {
  const bravery = clampInt(rawBravery, 0, 100);
  const moveFindRarePct = 100 - bravery;
  let statusLevel: BraveryCalculation['statusLevel'];
  let summary: string;

  if (bravery <= 5) {
    statusLevel = 'chicken-and-deserts';
    summary =
      'Danger: turns into a fleeing Chicken (<10) AND non-Ramza allies permanently desert at the end of battle if permanent Bravery finishes at 5 or lower.';
  } else if (bravery <= 9) {
    statusLevel = 'chicken-and-warns';
    summary =
      'Chicken status (<10): the unit flees every turn and recovers +1 Bravery per turn until reaching 10. Permanent Bravery 6–15 triggers desertion warnings after battle.';
  } else if (bravery <= 15) {
    statusLevel = 'warns';
    summary =
      'Sweet spot for a dedicated Treasure Hunter (85–90% rare item chance), though permanent Bravery 6–15 shows a warning message after battle. Never let it drop to 5 or below.';
  } else if (bravery <= 97) {
    statusLevel = 'safe';
    summary =
      bravery >= 85
        ? 'High fighter Bravery: reactions fire almost every time, and Unarmed, Knight Swords, and Katanas hit near full power. 97 is the highest permanent Bravery.'
        : 'Safe everyday Bravery: no desertion warning and reliable reaction triggers.';
  } else {
    statusLevel = 'battle-only-cap';
    summary =
      'In-battle cap only (98–100): because every +4 points in battle grants +1 permanent point, permanent Bravery caps at 97 (at 97, you can only gain +3 before hitting 100).';
  }

  const chemistNote = isEnhancedChemistWithTreasureHunter
    ? 'The Ivalice Chronicles Enhanced Mode: Chemists have Treasure Hunter built in, and equipping Treasure Hunter on top further boosts rare-item odds above (100 - Bravery)% (player testing reports roughly +25%; exact formula not confirmed).'
    : 'Standard rule: Rare buried item chance = (100 - Bravery)%. Unit cannot be riding a Chocobo; Float is allowed.';

  return {
    bravery,
    reactionTriggerPct: bravery,
    moveFindRarePct,
    moveFindCommonPct: bravery,
    braveWeaponFactorPct: bravery,
    statusLevel,
    chemistNote,
    summary,
  };
}

export function calculateFaithMechanics(
  rawCasterFaith: number,
  rawTargetFaith: number,
): FaithCalculation {
  const casterFaith = clampInt(rawCasterFaith, 0, 100);
  const targetFaith = clampInt(rawTargetFaith, 0, 100);
  const magicScalePct = Math.floor((casterFaith * targetFaith) / 100);

  const riskFor = (f: number): 'safe' | 'warns' | 'deserts' => {
    if (f >= 95) return 'deserts';
    if (f >= 85) return 'warns';
    return 'safe';
  };

  const lowFaithTradeoff = targetFaith <= 15;
  const lowFaithNote = lowFaithTradeoff
    ? 'Low-Faith trade-off: enemy Faith-based spells shrink to near zero, AND allied White Magick (Curaja, Raise, Haste, Protect, Shell) also shrinks to near zero. Heal and revive low-Faith units with Chemist Items, Monk Chakra/Revive, or Samurai Iaido (Murasame).'
    : 'Allied White Magick healing and buffs scale with both Caster Faith and Target Faith, just like offensive spells.';

  return {
    casterFaith,
    targetFaith,
    magicScalePct,
    casterDesertionRisk: riskFor(casterFaith),
    targetDesertionRisk: riskFor(targetFaith),
    lowFaithTradeoff,
    ramzaNote:
      'Ramza and Guests never leave — Ramza can safely stay at 97 permanent Faith. Keep recruited casters at 84 for zero warnings, or at most 93 so one +4 boost in battle (+1 permanent) never hits 95.',
    lowFaithNote,
  };
}

export const BRAVERY_FAITH_DEEP_RULES: readonly MechanicsRuleCard[] = [
  {
    id: 'deep-rule-4to1',
    title: 'Permanent 4-to-1 Drift Rule',
    badge: 'CORE MATH',
    formula: 'Permanent Change = trunc((End-of-Battle Stat - Start-of-Battle Stat) / 4)',
    summary:
      'Every 4 points of Bravery or Faith gained or lost during a battle turns into 1 permanent point afterward (any remainder is dropped). Orator Praise or Preach gives +4 (+1 permanent), Ramza Steel gives +5 (+1 permanent), and Intimidate or Enlighten removes 20 (-5 permanent).',
    practicalTip:
      'Permanent Bravery caps at 97 because raising from 97 to the 100 battle cap is only +3, and 3 divided by 4 rounds down to 0. Permanent minimum is 3 (6 minimum to avoid desertion on non-Ramza allies).',
  },
  {
    id: 'deep-rule-reactions',
    title: 'Bravery Reaction Rate & Exceptions',
    badge: 'REACTIONS',
    formula: 'Reaction Activation Chance = Bravery%',
    summary:
      'Almost every reaction skill (Auto-Potion, Counter, Mana Shield, Shirahadori, First Strike) activates at a percent chance equal to your current Bravery. Two reactions ignore Bravery completely: Parry (Weapon Guard) and Reflexes (Abandon) are always active.',
    practicalTip:
      'No reaction can trigger while a unit has Sleep, Stop, Confusion, Berserk, Disable (Don’t Act), or Vampire. Shirahadori blocks regular physical attacks and Magick Guns, and blocks at most 1 of the 2 swings from Dual Wield.',
  },
  {
    id: 'deep-rule-chicken-desert',
    title: 'Chicken Status & Low-Bravery Desertion',
    badge: 'CUTOFFS',
    formula: 'Chicken: <= 9 | Warning: 6–15 | Permanent Desertion: <= 5',
    summary:
      'Dropping to 9 Bravery or lower inflicts Chicken: the unit runs to the edge of the map each turn, recovers +1 Bravery per turn until hitting 10, and takes 1.5× physical damage while Chickened. Ending a battle with 5 or less permanent Bravery causes recruited allies (and allied monsters) to leave for good.',
    practicalTip:
      'Use Beowulf’s Chicken or Orator’s Intimidate on Elmdore or hard Samurai bosses to drop their Bravery and turn off Shirahadori before stealing.',
  },
  {
    id: 'deep-rule-faith-scale',
    title: 'Faith Spell Damage, Healing & Status Accuracy',
    badge: 'MAGICK',
    formula: 'Spell Multiplier = (Caster Faith / 100) × (Target Faith / 100)',
    summary:
      'Both offensive and beneficial Faith-based spells (Black Magick, White Magick, Time Magick, Summon, Mystic Arts, Magick Guns) multiply their power and hit rate by BOTH the caster’s Faith and the target’s Faith. At 84 Faith casting on 84 Faith, spells run at 70% power; at 97 on 97, they run at 94% power.',
    practicalTip:
      'Temporary Faith status (Belief) treats Faith as 100, and temporary Atheist (Disbelief) treats Faith as 0 — neither causes any permanent Faith drift after battle.',
  },
  {
    id: 'deep-rule-faith-desert',
    title: 'High-Faith Desertion & Safe Buffers',
    badge: 'CUTOFFS',
    formula: 'Warning: 85–94 | Leaves Forever: >= 95 | Safe Buffer: <= 93',
    summary:
      'Recruited allies warn you after battle at 85–94 permanent Faith and permanently leave to join the Church at 95 or higher (94 is the highest safe permanent Faith across PS1, War of the Lions, and The Ivalice Chronicles).',
    practicalTip:
      'Keep recruited spellcasters at 84 if you dislike post-battle warning prompts, or stop at 93 so a single +4 Faith boost in battle (+1 permanent) never pushes them to 95. Ramza and Guests are immune to Faith desertion.',
  },
  {
    id: 'deep-rule-non-faith-magic',
    title: 'Magic Skills That Ignore Faith (or Reverse It)',
    badge: 'EXCEPTIONS',
    formula: 'Iaido = MA × Power · Geomancy = floor((PA + 2) / 2) × MA · Nether Mantra = (100 - CFa) × (100 - TFa)',
    summary:
      'Samurai Iaido (Draw Out) and Geomancer Geomancy (Elemental) completely ignore Faith and Atheist status, making both reliable even on 03-Faith fighters. Marach’s Nether Mantra works in reverse — lower Faith on both caster and target means MORE damage. Chemist Items and Monk Martial Arts (Chakra, Revive) also ignore Faith.',
    practicalTip:
      'In The Ivalice Chronicles Enhanced Mode, Nether Mantra still hits even if the caster or target has the Atheist status.',
  },
  {
    id: 'deep-rule-move-find',
    title: 'Move-Find Item (Treasure Hunter) Rare Odds',
    badge: 'TREASURES',
    formula: 'Rare Item Chance = (100 - Bravery)% · Common Item Chance = Bravery%',
    summary:
      'Every hidden treasure tile holds a common item and a rare item and can only be picked up ONCE per save file. Landing on the tile with Treasure Hunter rolls (100 - Bravery)% for the rare item (for example, 12 Bravery gives an 88% rare chance). You cannot ride a Chocobo onto the tile, though Float is fine.',
    practicalTip:
      'In The Ivalice Chronicles Enhanced Mode, Chemists have built-in Treasure Hunter (stacking the equipped skill boosts rare odds further), enemy Chemists can also claim buried tiles, and Update v1.5.1 refreshes all buried items on newly started New Game+ saves.',
  },
];

// ============================================================================
// PART 2: DETERMINISTIC ZODIAC COMPATIBILITY ENGINE & STORY BOSS ROSTER
// ============================================================================

export function evaluateZodiacMatchup(
  signA: ZodiacSignName,
  kindA: UnitKind,
  signB: ZodiacSignName,
  kindB: UnitKind,
  edition: EditionMode,
): ZodiacMatchupResult {
  if (signA === 'Serpentarius' || signB === 'Serpentarius') {
    return {
      tier: 'neutral',
      multiplier: 1.0,
      percentLabel: '100% Neutral',
      reason: 'Serpentarius is strictly 100% Neutral against every Zodiac sign in all editions.',
    };
  }

  const idxA = ZODIAC_WHEEL_12.indexOf(signA);
  const idxB = ZODIAC_WHEEL_12.indexOf(signB);
  const diff = Math.abs(idxA - idxB);
  const dist = Math.min(diff, 12 - diff);

  if (dist === 4) {
    return {
      tier: 'good',
      multiplier: 1.25,
      percentLabel: '125% Good',
      reason: 'Same element (4 signs apart on the wheel): +25% damage, healing, and status accuracy.',
    };
  }

  if (dist === 3) {
    return {
      tier: 'bad',
      multiplier: 0.75,
      percentLabel: '75% Bad',
      reason: 'Square angle (3 signs apart on the wheel): -25% damage, healing, and status accuracy.',
    };
  }

  if (dist === 6) {
    if (kindA === 'monster' || kindB === 'monster') {
      return {
        tier: 'bad',
        multiplier: 0.75,
        percentLabel: '75% Bad',
        reason:
          'Opposite sign involving a Monster: always 75% Bad (never Best or Worst) across PS1, War of the Lions, and The Ivalice Chronicles.',
      };
    }
    if (kindA !== kindB) {
      return {
        tier: 'best',
        multiplier: 1.5,
        percentLabel: '150% Best',
        reason: 'Opposite sign and opposite gender between two humans: +50% Best compatibility in every edition.',
      };
    }
    if (edition === 'ivalice-chronicles') {
      return {
        tier: 'best',
        multiplier: 1.5,
        percentLabel: '150% Best',
        reason:
          'The Ivalice Chronicles Enhanced rule: opposite sign between any two humans gives 150% Best regardless of gender.',
      };
    }
    return {
      tier: 'worst',
      multiplier: 0.5,
      percentLabel: '50% Worst',
      reason:
        'PS1 and War of the Lions rule: opposite sign between two humans of the same gender drops to 50% Worst.',
    };
  }

  return {
    tier: 'neutral',
    multiplier: 1.0,
    percentLabel: '100% Neutral',
    reason: 'Standard matchup (same sign or 1, 2, or 5 signs apart): 100% normal values.',
  };
}

export const ZODIAC_BOSS_ROSTER: readonly ZodiacBossRow[] = [
  { id: 'zb-argath', name: 'Argath Thadalfus', chapter: 'Chapter 1', sign: 'Virgo', unitKind: 'human-male', note: 'Ziekden Fortress finale' },
  { id: 'zb-milleuda', name: 'Milleuda Folles', chapter: 'Chapter 1', sign: 'Virgo', unitKind: 'human-female', note: 'Brigands’ Den & Lenalian Plateau' },
  { id: 'zb-wiegraf', name: 'Wiegraf Folles', chapter: 'Ch. 1 & Ch. 3', sign: 'Virgo', unitKind: 'human-male', note: 'Fovoham, Orbonne 1F & Riovanes 1v1 duel' },
  { id: 'zb-gaffgarion', name: 'Gaffgarion', chapter: 'Chapter 2', sign: 'Virgo', unitKind: 'human-male', note: 'Zeirchele, Golgollada & Lionel Gate' },
  { id: 'zb-lionel-boss', name: 'Lionel Oratory Boss', chapter: 'Chapter 2', sign: 'Scorpio', unitKind: 'human-male', note: 'Uses human-male Zodiac rules' },
  { id: 'zb-zalmour', name: 'Inquisitor Zalmour', chapter: 'Ch. 2 & Ch. 4', sign: 'Sagittarius', unitKind: 'human-male', note: 'Lesalia Postern & Outlying Church' },
  { id: 'zb-isilud', name: 'Isilud Tengille', chapter: 'Chapter 3', sign: 'Gemini', unitKind: 'human-male', note: 'Orbonne Vaults 3F' },
  { id: 'zb-riovanes-boss', name: 'Riovanes Keep Boss', chapter: 'Chapter 3', sign: 'Virgo', unitKind: 'monster', note: 'Uses monster rules (Pisces gets 75% Bad, not 150%)' },
  { id: 'zb-celia', name: 'Celia (Assassin)', chapter: 'Ch. 3 & Ch. 4', sign: 'Virgo', unitKind: 'human-female', note: 'Riovanes Roof & Limberry Gate/Keep' },
  { id: 'zb-lettie', name: 'Lettie (Assassin)', chapter: 'Ch. 3 & Ch. 4', sign: 'Sagittarius', unitKind: 'human-female', note: 'Riovanes Roof & Limberry Gate/Keep' },
  { id: 'zb-elmdore', name: 'Marquis Elmdore', chapter: 'Ch. 3 & Ch. 4', sign: 'Gemini', unitKind: 'human-male', note: 'Riovanes Roof & Limberry Keep Genji steals' },
  { id: 'zb-meliadoul', name: 'Meliadoul Tengille', chapter: 'Chapter 4', sign: 'Capricorn', unitKind: 'human-female', note: 'Free City of Bervenia (Defender & Chantage)' },
  { id: 'zb-barich', name: 'Barich Fendsor', chapter: 'Chapter 4', sign: 'Sagittarius', unitKind: 'human-male', note: 'Beddha Sandwaste & Lost Halidom' },
  { id: 'zb-limberry-boss', name: 'Limberry Undercroft Boss', chapter: 'Chapter 4', sign: 'Gemini', unitKind: 'human-male', note: 'Uses human-male Zodiac rules' },
  { id: 'zb-eagrose-boss', name: 'Eagrose Keep Boss', chapter: 'Chapter 4', sign: 'Scorpio', unitKind: 'monster', note: 'Uses monster rules despite the Capricorn stone' },
  { id: 'zb-mullonde-sanctuary-boss', name: 'Mullonde Sanctuary Boss', chapter: 'Chapter 4', sign: 'Cancer', unitKind: 'human-male', note: 'Opposite Capricorn (50% Worst on PS1/War of the Lions; 150% Best in Enhanced)' },
  { id: 'zb-airship-boss', name: 'Airship Graveyard Boss', chapter: 'Endgame', sign: 'Leo', unitKind: 'human-male', note: 'Uses human-male Zodiac rules' },
  { id: 'zb-final-boss', name: 'Final Boss (Phases 1–2)', chapter: 'Endgame', sign: 'Virgo', unitKind: 'monster', note: 'Uses monster rules (Capricorn/Taurus = 125%)' },
];

export const RAMZA_BIRTHDAY_PICKS: readonly RamzaBirthdayPick[] = [
  {
    sign: 'Capricorn',
    dateRange: 'Dec 23 – Jan 19',
    verdict: 'Top All-Around Pick (0 Bad Bosses)',
    summary:
      'Gives 125% Good compatibility against every Virgo boss (Argath, Milleuda, Wiegraf, Gaffgarion, Riovanes Keep Boss, and Final Boss) with ZERO 75% Bad story boss matchups across the entire game, plus 150% Best with Cancer Agrias.',
    editionSplit:
      'On PS1 and War of the Lions, Mullonde Sanctuary’s male Cancer boss is your only 50% Worst matchup — in The Ivalice Chronicles Enhanced Mode, that flips to 150% Best (zero negative bosses!).',
  },
  {
    sign: 'Taurus',
    dateRange: 'Apr 20 – May 20',
    verdict: 'Strong Runner-Up',
    summary:
      'Matches Capricorn’s 125% Good bonus against every Virgo boss AND adds 125% against Capricorn bosses (Meliadoul), though Leo endgame bosses drop to 75% Bad.',
    editionSplit:
      'In Enhanced Mode, male Ramza also gets 150% Best against the Scorpio Lionel Oratory Boss (50% Worst on PS1/War of the Lions).',
  },
  {
    sign: 'Pisces',
    dateRange: 'Feb 19 – Mar 20',
    verdict: 'Huge Edition Split (Risky)',
    summary:
      'Opposite Virgo: hits hard against human Virgos in Enhanced Mode, but suffers 75% Bad against Monster Virgo bosses (Riovanes Keep Boss & Final Boss) and all Gemini/Sagittarius bosses (Elmdore, Barich, Zalmour).',
    editionSplit:
      'Avoid on PS1 and War of the Lions (male Ramza gets 50% Worst against Wiegraf and Gaffgarion!). In Enhanced Mode, that flips to 150% Best against human Virgos.',
  },
  {
    sign: 'Virgo',
    dateRange: 'Aug 23 – Sep 22',
    verdict: 'Common Trap (Avoid)',
    summary:
      'Only 100% Neutral against the huge cluster of Virgo bosses, while suffering 75% Bad against every Gemini and Sagittarius boss (Elmdore, Isilud, Zalmour, Lettie, Barich, Limberry Undercroft Boss).',
    editionSplit: 'Weakest of the four popular birthday picks in every edition.',
  },
];

export const ZODIAC_SYSTEM_SCALING: readonly string[] = [
  'Damage & Healing: Compatibility adjusts Physical Attack, Magick Attack, or Weapon Power right before the final multiply (remember: enemies also deal the same boosted or reduced damage back to you!).',
  'White Magick Healing & Buffs: Cure through Curaja, Raise, Haste, Protect, and Shell all use Zodiac compatibility between caster and ally.',
  'Status, Steal, Speechcraft & Arts of War: Compatibility scales accuracy on Status spells, Thief Steal, Orator Entice/Praise, and Knight Rend skills (good compatibility makes Elmdore steals noticeably easier!).',
  'Exempt Actions: Chemist Items and Samurai Iaido Murasame healing NEVER check Zodiac compatibility.',
  'Evasion Never Changes: Physical and Magick Evasion percentages are NEVER modified by Zodiac compatibility.',
];

// ============================================================================
// PART 3: SPEED, TURN ORDER (CT) & CHARGE TIME CALCULATOR + RULES
// ============================================================================

export function calculateSpeedAndTurnTiming(
  rawBaseSpeed: number,
  status: 'normal' | 'haste' | 'slow',
  rawBaseCtr = 5,
): SpeedTurnCalculation {
  const baseSpeed = clampInt(rawBaseSpeed, 1, 50);
  const baseCtr = clampInt(rawBaseCtr, 1, 25);

  const effectiveSpeed =
    status === 'haste'
      ? Math.max(1, Math.floor((baseSpeed * 3) / 2))
      : status === 'slow'
        ? Math.max(1, Math.floor(baseSpeed / 2))
        : baseSpeed;

  return {
    baseSpeed,
    effectiveSpeed,
    status,
    ticksMoveAndAct: Math.ceil(100 / effectiveSpeed),
    ticksMoveOrAct: Math.ceil(80 / effectiveSpeed),
    ticksWait: Math.ceil(60 / effectiveSpeed),
    jumpLandingTicks: Math.floor(50 / baseSpeed),
    baseCtr,
    displayedSpellSpeed: Math.ceil(100 / baseCtr),
    swiftnessCtr: Math.ceil(baseCtr / 2),
  };
}

export const SPEED_CT_RULES: readonly MechanicsRuleCard[] = [
  {
    id: 'speed-rule-ct-loop',
    title: 'How Clock Ticks & Turn Ties Work',
    badge: 'TURN ORDER',
    formula: 'Every Clock Tick: CT += Effective Speed (Turn triggers at CT >= 100)',
    summary:
      'On every invisible clock tick, charging spells count down by 1 tick, then every active unit adds its Effective Speed to its Charge Time (CT). Once a unit reaches 100 CT or higher, it gets its turn.',
    practicalTip:
      'Ties at 100+ CT do NOT go to the unit with more overflow CT — they resolve strictly in unit-list order (enemies first, then your party by deployment tile order).',
  },
  {
    id: 'speed-rule-deductions',
    title: 'Save Turns With Smart CT Deductions',
    badge: 'POST-TURN CT',
    formula: 'Move + Act: -100 CT | Move OR Act: -80 CT | Wait: -60 CT (Max leftover = 60)',
    summary:
      'When your turn ends, spending BOTH a Move and an Action subtracts 100 CT. Doing ONLY one (Move OR Act) subtracts 80 CT so you start your next turn cycle at 20 CT. Waiting without moving or acting subtracts 60 CT so you start at 40 CT. Leftover CT is always capped at 60.',
    practicalTip:
      'In Ramza’s Riovanes 1v1 duel, only moving OR only casting Tailwind when safe keeps 20 CT every turn and lets you lap Wiegraf much faster. Having Immobilize or Disable counts as already spending that half of your turn.',
  },
  {
    id: 'speed-rule-haste-slow',
    title: 'Haste & Slow Speed Multipliers',
    badge: 'STATUS',
    formula: 'Haste = floor(Speed × 1.5) for 32 ticks · Slow = floor(Speed / 2) for 24 ticks',
    summary:
      'Haste multiplies the CT you gain each clock tick by 1.5 (rounded down) and lasts 32 ticks; Slow cuts it in half (rounded down) for 24 ticks.',
    practicalTip:
      'Haste and Slow ONLY change how fast CT fills. They do NOT change Speed-scaled weapon damage (Daggers, Ninja Blades, Longbows, Throw) or Dragoon Jump landing speed.',
  },
  {
    id: 'speed-rule-ctr-swiftness',
    title: 'Spell Charge Time & Swiftness Exceptions',
    badge: 'CAST SPEED',
    formula: 'Displayed Speed = ceil(100 / Wait Ticks) · Swiftness = ceil(Wait Ticks / 2)',
    summary:
      'Every charging ability counts down a hidden number of wait ticks (CTR). Time Mage’s Swiftness (Short Charge) cuts wait ticks in half, rounded up — turning a 6-tick spell into 3 ticks.',
    practicalTip:
      'Swiftness does NOT speed up Dragoon Jump, Archer Aim (Charge), Bard Sing, or Dancer Dance. Check the turn order list before confirming a slow spell so enemies do not walk out of the target tile.',
  },
  {
    id: 'speed-rule-jump-landing',
    title: 'Dragoon Jump Landing Formula',
    badge: 'JUMP MATH',
    formula: 'Jump Wait Ticks = floor(50 / Jumper’s Base Speed)',
    summary:
      'Jump uses integer division (rounded DOWN) on 50 divided by your base Speed — NOT 100 and NOT rounded up. For example, at 10 Speed Jump lands in 5 ticks; at 12 Speed it lands in 4 ticks; at 13 Speed it lands in 3 ticks!',
    practicalTip:
      'While airborne, your unit keeps building CT toward its next turn while status timers pause, and Haste or Swiftness never speeds up the landing tick. Check the turn list: if the target’s next turn is MORE than floor(50 / Speed) ticks away, Jump is a guaranteed hit.',
  },
];

// ============================================================================
// PART 4: COMPLETE WEAPON CLASS & SKILL DAMAGE SCALER DIRECTORY (32 ENTRIES)
// ============================================================================

export const WEAPON_FORMULA_ENTRIES: readonly WeaponFormulaEntry[] = [
  // --- MELEE WEAPONS (11) ---
  {
    id: 'wf-unarmed',
    name: 'Unarmed (Bare Hands)',
    category: 'melee',
    primaryStats: 'Physical Attack (PA) & Bravery',
    formula: 'PA × floor(PA × Bravery / 100)',
    plainEnglish: 'Scales with Physical Attack SQUARED and Bravery. High-Bravery Monks hit harder than most early weapons.',
    modifiersNote: 'Monk’s Brawler multiplies the standalone PA factor by 1.5× (floor(PA × 3 / 2)). Pairs with Dual Wield for two huge swings.',
  },
  {
    id: 'wf-swords',
    name: 'Swords',
    category: 'melee',
    primaryStats: 'Physical Attack (PA)',
    formula: 'PA × WP',
    plainEnglish: 'Clean, reliable Physical Attack times Weapon Power with zero randomness.',
    modifiersNote: 'Boosted by Attack Boost (×4/3), Doublehand (2× WP), and Dual Wield.',
  },
  {
    id: 'wf-knightswords',
    name: 'Knight’s Swords',
    category: 'melee',
    primaryStats: 'Physical Attack (PA) & Bravery',
    formula: 'floor(PA × Bravery / 100) × WP',
    plainEnglish: 'Huge Weapon Power (Excalibur, Ragnarok, Chaos Blade) scaled by your Bravery — low Bravery cuts damage sharply.',
    modifiersNote: 'Always raise Knight’s Sword users (Orlandeau, Agrias, Ramza) toward 97 Bravery. Boosted by Attack Boost and Doublehand.',
  },
  {
    id: 'wf-katanas',
    name: 'Katanas (Melee Swing)',
    category: 'melee',
    primaryStats: 'Physical Attack (PA) & Bravery',
    formula: 'floor(PA × Bravery / 100) × WP',
    plainEnglish: 'Regular katana swings use Physical Attack and Bravery (whereas Samurai Iaido skills use Magick Attack!).',
    modifiersNote: 'Boosted by Attack Boost, Doublehand, and Dual Wield. High Bravery also fuels Samurai’s Shirahadori.',
  },
  {
    id: 'wf-ninja-blades',
    name: 'Ninja Blades',
    category: 'melee',
    primaryStats: 'Physical Attack (PA) & Speed',
    formula: 'floor((PA + Speed) / 2) × WP',
    plainEnglish: 'Averages your Physical Attack and Speed, then multiplies by Weapon Power — great on fast Ninjas.',
    modifiersNote: 'Haste does NOT increase Speed in this formula; equip Speed gear (Green Beret, Hermes Shoes) instead.',
  },
  {
    id: 'wf-daggers',
    name: 'Knives / Daggers',
    category: 'melee',
    primaryStats: 'Physical Attack (PA) & Speed',
    formula: 'floor((PA + Speed) / 2) × WP',
    plainEnglish: 'Same Physical Attack + Speed average as Ninja Blades, making Thieves and fast casters hit harder than expected.',
    modifiersNote: 'Boosted by Attack Boost and Dual Wield (Knives/Daggers cannot use Doublehand).',
  },
  {
    id: 'wf-spears',
    name: 'Spears / Polearms (Melee)',
    category: 'melee',
    primaryStats: 'Physical Attack (PA)',
    formula: 'PA × WP (Range 2 in a straight line)',
    plainEnglish: 'Two-tile lunging melee attack using straight Physical Attack times Weapon Power.',
    modifiersNote: 'CAN use Doublehand (2× WP on regular melee Attack, not Jump), cannot use Dual Wield; excels with Dragoon Jump (1.5× damage bonus with a Spear equipped!).',
  },
  {
    id: 'wf-axes',
    name: 'Axes',
    category: 'melee',
    primaryStats: 'Random (1 to PA)',
    formula: 'random(1..PA) × WP',
    plainEnglish: 'Rolls a random number from 1 up to your Physical Attack every swing — high ceiling, very inconsistent.',
    modifiersNote: 'The Ivalice Chronicles Enhanced displays average damage in the preview instead of max damage.',
  },
  {
    id: 'wf-flails',
    name: 'Flails',
    category: 'melee',
    primaryStats: 'Random (1 to PA)',
    formula: 'random(1..PA) × WP',
    plainEnglish: 'Same random 1-to-PA roll as Axes; best used for elemental/status traits like Flail of Flame.',
    modifiersNote: 'Boosted by Attack Boost, Doublehand, and Dual Wield.',
  },
  {
    id: 'wf-bags',
    name: 'Bags / Handbags',
    category: 'melee',
    primaryStats: 'Random (1 to PA)',
    formula: 'random(1..PA) × WP',
    plainEnglish: 'Random 1-to-PA physical roll; usually equipped for bonus stats or evasion rather than steady melee output.',
    modifiersNote: 'Boosted by Attack Boost; cannot use Dual Wield in any edition (Doublehand works on PS1, War of the Lions, and Classic Mode, but not Enhanced Mode).',
    editionNote: 'In The Ivalice Chronicles Enhanced Mode, Bags are restricted to Bard, Dancer, and Dragonkin Reis.',
  },
  {
    id: 'wf-fellswords',
    name: 'Fell Swords (War of the Lions Only)',
    category: 'melee',
    primaryStats: 'Physical Attack (PA) & Low Faith',
    formula: 'floor(PA × (100 - Faith) / 100) × WP',
    plainEnglish: 'Dark-elemental two-handed swords that grow STRONGER the LOWER your Faith is (ideal at 03 Faith).',
    modifiersNote: 'Cannot equip a Shield, Doublehand, or Dual Wield. Boosted by Attack Boost and Vehemence.',
    editionNote: 'Exclusive to War of the Lions (absent in PS1 and The Ivalice Chronicles).',
  },

  // --- RANGED & GUNS (4) ---
  {
    id: 'wf-longbows',
    name: 'Longbows',
    category: 'ranged-gun',
    primaryStats: 'Physical Attack (PA) & Speed + Elevation',
    formula: 'floor((PA + Speed) / 2) × WP',
    plainEnglish: 'Fires in a high arc over obstacles. Standing higher than your target adds extra range: 5 + trunc((Your Height - Target Height) / 2).',
    modifiersNote: 'Two-handed (no Shield/Doublehand/Dual Wield). Boosted by Attack Boost; blocked by Archer’s Bane.',
  },
  {
    id: 'wf-crossbows',
    name: 'Crossbows',
    category: 'ranged-gun',
    primaryStats: 'Physical Attack (PA)',
    formula: 'PA × WP (Range 3–4, straight line of sight)',
    plainEnglish: 'Uses pure Physical Attack and lets you hold a Shield in your off-hand, though walls and allies can block the shot.',
    modifiersNote: 'Cannot use Doublehand or Dual Wield; boosted by Attack Boost.',
  },
  {
    id: 'wf-phys-guns',
    name: 'Physical Guns',
    category: 'ranged-gun',
    primaryStats: 'Weapon Power ONLY (Ignores PA!)',
    formula: 'WP × WP (Range 3–8, straight line of sight)',
    plainEnglish: 'Completely ignores your Physical Attack stat and ignores all enemy Shield/Class/Cloak evasion — great on Chemists and Orators!',
    modifiersNote: 'Can score critical hits; boosted by Attack Boost and Zodiac compatibility (only one WP copy is modified). Still blocked by Shirahadori.',
  },
  {
    id: 'wf-magick-guns',
    name: 'Magick Guns (Glacial, Blaze, Blaster)',
    category: 'ranged-gun',
    primaryStats: 'Weapon Power, Caster Faith & Target Faith',
    formula: 'floor(CasterFaith × TargetFaith × SpellPower × WP / 10000)',
    plainEnglish: 'Fires elemental spells (60% tier-1 power 14, 30% tier-2 power 18, 10% tier-3 power 24) at Range 8 with ZERO evasion check.',
    modifiersNote: 'Cannot score critical hits; boosted by Arcane Strength (NOT Attack Boost), Faith, Zodiac, and elemental gear (+25% from Black Robe or Japa Mala). Blocked by Shirahadori.',
  },

  // --- MAGIC-SCALED & CASTER WEAPONS (6) ---
  {
    id: 'wf-rods',
    name: 'Rods',
    category: 'magic-scaled',
    primaryStats: 'Physical Attack (PA) — NOT Magick Attack!',
    formula: 'PA × WP',
    plainEnglish: 'Surprise trap: even though Wizards hold Rods for their +MA stat bonus, whacking with a Rod uses Physical Attack, NOT Magick Attack.',
    modifiersNote: 'Elemental Rods (Flame, Ice, Thunder) boost matching spells by +25% passively.',
  },
  {
    id: 'wf-staves',
    name: 'Staves',
    category: 'magic-scaled',
    primaryStats: 'Magick Attack (MA)',
    formula: 'MA × WP',
    plainEnglish: 'Melee strike that uses your Magick Attack instead of Physical Attack — lets White Mages and Mystics hit surprisingly hard.',
    modifiersNote: 'Still counts as a physical attack, so Attack Boost increases Staff swing damage while Arcane Strength does NOT.',
  },
  {
    id: 'wf-poles',
    name: 'Poles / Sticks',
    category: 'magic-scaled',
    primaryStats: 'Magick Attack (MA)',
    formula: 'MA × WP (Range 2 in a straight line)',
    plainEnglish: 'Two-tile melee strike scaled by Magick Attack (Ivory Pole, Eight-fluted Pole, Whale Whisker).',
    modifiersNote: 'Counts as a physical attack: boosted by Attack Boost and Doublehand (NOT Arcane Strength).',
  },
  {
    id: 'wf-books',
    name: 'Books / Dictionaries',
    category: 'magic-scaled',
    primaryStats: 'Physical Attack (PA) & Magick Attack (MA)',
    formula: 'floor((PA + MA) / 2) × WP (Exact Range 3 only; ignores obstacles & height)',
    plainEnglish: 'Averages Physical Attack and Magick Attack to hit targets at EXACTLY 3 tiles away over walls and any height difference (cannot target enemies 1–2 tiles away).',
    modifiersNote: 'Boosted by Attack Boost and Zodiac compatibility (cannot use Doublehand or Dual Wield).',
  },
  {
    id: 'wf-harps',
    name: 'Instruments / Harps',
    category: 'magic-scaled',
    primaryStats: 'Physical Attack (PA) & Magick Attack (MA)',
    formula: 'floor((PA + MA) / 2) × WP (Exact Range 3 only; ignores obstacles & height)',
    plainEnglish: 'Hits targets at EXACTLY 3 tiles away over walls and any height difference (cannot target enemies 1–2 tiles away), often adding Confuse or Charm.',
    modifiersNote: 'Boosted by Attack Boost and Zodiac compatibility (cannot use Doublehand or Dual Wield).',
  },
  {
    id: 'wf-cloths',
    name: 'Cloths / Fabrics',
    category: 'magic-scaled',
    primaryStats: 'Physical Attack (PA) & Magick Attack (MA)',
    formula: 'floor((PA + MA) / 2) × WP (Range 2, line of sight)',
    plainEnglish: 'Two-tile Dancer melee attack averaging Physical Attack and Magick Attack.',
    modifiersNote: 'Boosted by Attack Boost and Zodiac compatibility (cannot use Doublehand or Dual Wield).',
  },

  // --- KEY COMBAT SKILLS & SUPPORT MODIFIERS (11) ---
  {
    id: 'wf-jump',
    name: 'Dragoon Jump',
    category: 'skill-modifier',
    primaryStats: 'Physical Attack (PA) & Spear Bonus',
    formula: 'Spear: floor(PA × 1.5) × WP · Non-Spear: PA × WP',
    plainEnglish: 'Non-elemental, cannot be evaded or countered, and deals 1.5× damage with any Spear (Javelin II or Holy Lance). Lands in floor(50 / Speed) ticks.',
    modifiersNote: 'IMPORTANT: Jump is NOT boosted by Attack Boost, Brawler, Doublehand, or Dual Wield — stack raw PA gear (Bracer, Power Garb) instead.',
  },
  {
    id: 'wf-throw',
    name: 'Ninja Throw',
    category: 'skill-modifier',
    primaryStats: 'Speed & Thrown Weapon Power',
    formula: 'Speed × Thrown WP (Range = Move stat, line of sight)',
    plainEnglish: 'Uses your Speed times the thrown item’s Weapon Power — completely ignores Physical Attack.',
    modifiersNote: 'Ignores Attack Boost and elemental boost gear (enemy elemental weakness/absorb still applies). Can be evaded or caught with Sticky Fingers.',
  },
  {
    id: 'wf-iaido',
    name: 'Samurai Iaido (Draw Out)',
    category: 'skill-modifier',
    primaryStats: 'Magick Attack (MA) ONLY (Ignores Faith!)',
    formula: 'MA × Katana Power (Ashura 8, Kotetsu 12, Murakumo 14, Kiku 16, Muramasa 18, Chirijiraden 30)',
    plainEnglish: 'Instant, ally-safe area attacks and heals (Murasame = 12 × MA) that hit 100% of the time and ignore Faith and evasion.',
    modifiersNote: 'Arcane Strength (×4/3) boosts offensive Iaido damage, while Murasame healing uses raw MA only (unaffected by Arcane Strength or Zodiac). About a 15% chance to shatter the katana per cast.',
  },
  {
    id: 'wf-geomancy',
    name: 'Geomancer Geomancy (Elemental)',
    category: 'skill-modifier',
    primaryStats: 'Magick Attack (MA) & Physical Attack (PA) (Ignores Faith!)',
    formula: 'floor((PA + 2) / 2) × MA (0 Faith Check)',
    plainEnglish: 'Instant 5-range terrain attack that completely ignores Faith and Atheist status (reliable even on 03-Faith units), with roughly a 20–25% chance to inflict a matching status ailment.',
    modifiersNote: 'Magick Attack gets Arcane Strength (×4/3), elemental boost gear, and Zodiac bonuses while PA sits inside the base skill power — stack MA first, PA second.',
  },
  {
    id: 'wf-aim',
    name: 'Archer Aim (Charge +K)',
    category: 'skill-modifier',
    primaryStats: 'Equipped Weapon Stat + Bonus K',
    formula: 'Replaces PA / MA / Speed / WP with (Stat + K)',
    plainEnglish: 'Charges a stronger version of your normal Attack on a chosen panel — misses if the target walks off that tile before it resolves.',
    modifiersNote: 'Uses your weapon’s normal modifiers and evasion checks; Swiftness does NOT speed up Aim.',
    editionNote: 'The Ivalice Chronicles Enhanced significantly reduced Aim charge ticks (Aim +10 drops to 10 ticks; Aim +20 drops to 13 ticks).',
  },
  {
    id: 'wf-attack-boost',
    name: 'Attack Boost (Attack Up — Geomancer)',
    category: 'skill-modifier',
    primaryStats: 'Physical Multiplier (×4/3)',
    formula: 'Effective Physical Stat = floor(Stat × 4 / 3) (~+33%)',
    plainEnglish: 'Raises physical attack power by a third — applies to normal weapon attacks (including Staves and Poles), Swordskills, Martial Arts, and Thief Steal.',
    modifiersNote: 'Does NOT affect Dragoon Jump or Ninja Throw.',
  },
  {
    id: 'wf-arcane-strength',
    name: 'Arcane Strength (Magick Attack Up — Black Mage)',
    category: 'skill-modifier',
    primaryStats: 'Magick Multiplier (×4/3)',
    formula: 'Effective MA = floor(MA × 4 / 3) (~+33%)',
    plainEnglish: 'Raises Magick Attack by a third across Black/White/Time Magick, Summons, Iaido damage, Geomancy, and Magick Guns.',
    modifiersNote: 'Does NOT boost Staff or Pole melee swings (those count as physical attacks and use Attack Boost instead).',
  },
  {
    id: 'wf-brawler',
    name: 'Brawler (Martial Arts — Monk)',
    category: 'skill-modifier',
    primaryStats: 'Barehanded & Steal Multiplier (×1.5)',
    formula: 'Effective Stat = floor(Stat × 3 / 2) (+50%)',
    plainEnglish: 'Increases barehanded melee attacks and Monk Martial Arts by 50% — AND also boosts Thief Steal Speed by 50% even while holding a weapon!',
    modifiersNote: 'Does NOT boost weapon melee attacks, Jump, or Throw.',
  },
  {
    id: 'wf-doublehand',
    name: 'Doublehand (Two Hands — Samurai)',
    category: 'skill-modifier',
    primaryStats: 'Doubles Weapon Power (2× WP)',
    formula: 'Attack WP = WP × 2 (requires empty off-hand)',
    plainEnglish: 'Grips a compatible weapon (Sword, Knight’s Sword, Katana, Ninja Blade, Spear/Polearm, Pole, Staff, Rod, Flail — plus Bag outside Enhanced Mode) with both hands for double Weapon Power on regular Attack. Axes are natively two-handed and gain no Doublehand bonus.',
    modifiersNote: 'ONLY boosts the basic Attack command — does NOT increase Swordskills, Jump, or Arts of War break rates.',
  },
  {
    id: 'wf-dual-wield',
    name: 'Dual Wield (Two Swords — Ninja)',
    category: 'skill-modifier',
    primaryStats: 'Two Separate Attacks per Turn',
    formula: 'Right-Hand Swing + Left-Hand Swing (1,000 JP; 900 JP on PS1)',
    plainEnglish: 'Lets you carry two one-handed weapons (or swing barehanded twice) and also rolls Arts of War (Rend Weapon/Speed/Power) twice in one turn.',
    modifiersNote: 'If swing 1 misses, the target turns to face you before swing 2 (front evasion applies). Shirahadori blocks at most 1 of the 2 swings.',
  },
  {
    id: 'wf-vehemence',
    name: 'Vehemence (War of the Lions Dark Knight Only)',
    category: 'skill-modifier',
    primaryStats: 'All Damage Dealt & Taken (×1.5)',
    formula: 'Damage Dealt × 1.50 · Damage Taken × 1.50 (400 JP)',
    plainEnglish: 'Boosts EVERY physical and magical attack you deal by 50%, at the cost of taking 50% more damage from enemies.',
    modifiersNote: 'Pairs cleanly with Shirahadori, Mana Shield, or Chantage to avoid the extra incoming damage.',
    editionNote: 'Exclusive to War of the Lions (absent in PS1 and The Ivalice Chronicles).',
  },
];

// ============================================================================
// PART 5: EVASION, FACING, STEAL, POACH, DELEVELING & JP COST DELTAS
// ============================================================================

export const TACTICAL_SYSTEM_CARDS: readonly MechanicsRuleCard[] = [
  {
    id: 'tac-evasion-facing',
    title: 'Front, Side & Rear Physical Evasion',
    badge: 'EVASION',
    formula: 'Front: Class + Shield + Cloak + Parry | Side: Shield + Cloak + Parry | Rear: Cloak ONLY',
    summary:
      'Every physical attack checks each active defense layer one by one. Attacking from the side skips the target’s Job Class Evade; attacking from directly behind skips Class, Shield, and Weapon Parry, leaving only Cloak/Accessory Evade.',
    practicalTip:
      'Facing is decided purely by horizontal distance (forward vs. sideways), regardless of height, and diagonal ties favor the safer direction (Front beats Side; Side beats Rear). Always turn toward the closest threat before ending your turn.',
  },
  {
    id: 'tac-reflexes-conc',
    title: 'Magick Evasion, Reflexes, Shirahadori & Concentration',
    badge: 'COUNTERPLAY',
    formula: 'Magick Evade = Shield M.Ev + Cloak M.Ev (all sides) · Reflexes = 2× all Evade',
    summary:
      'Magick attacks check only Shield and Cloak Magick Evasion (same from any facing; helpful spells never miss). Ninja’s Reflexes (Abandon) doubles every evasion stat and ignores Bravery. Archer’s Concentration ignores Class, Shield, Cloak, and Parry evasion completely.',
    practicalTip:
      'Concentration does NOT bypass Samurai’s Shirahadori (Blade Grasp), Archer’s Bane, or Magick Evasion. To beat Shirahadori on bosses like Elmdore, lower their Bravery with Beowulf’s Chicken or Orator’s Intimidate, or hit with spells.',
  },
  {
    id: 'tac-steal-formula',
    title: 'Exact Thief Steal Success Formula',
    badge: 'STEAL MATH',
    formula: 'Steal% = (Modified Speed + Base Constant + Zodiac) × Physical Evasion Factor',
    summary:
      'Base constants: Steal Weapon = 30, Armor/Shield = 35, Helmet/Accessory = 40, EXP = 70 (ignores evasion), Gil = 90 (some guides list 200 + Speed). Steal Heart uses Magick Attack instead: (MA + 50 + Zodiac) and ignores evasion. Safeguard (Maintenance) always forces 0%.',
    practicalTip:
      'Stack your odds before hard steals (like Elmdore’s Genji set): Monk’s Brawler (+50% Speed, works even while holding a weapon!) beats Attack Boost (+33%), attacking from behind skips Shield/Class evade, Concentration ignores evade, and Sleep, Chicken, Toad, or Charging targets give another 1.5× boost!',
  },
  {
    id: 'tac-poach-odds',
    title: 'Poach (Secret Hunt) Exact Drop Rates',
    badge: 'POACHING',
    formula: 'Common Carcass = 7/8 (87.5%) · Rare Carcass = 1/8 (12.5%)',
    summary:
      'Poach activates only when a unit with the Thief’s Poach support skill delivers the KO blow to an eligible monster using a normal Attack, Aim (Charge), or Counter (not spells or swordskills). Odds never depend on level, Bravery, or Faith.',
    practicalTip:
      'In The Ivalice Chronicles Enhanced Mode, rare pelts immediately display a ✨ sparkle icon when poached, Poachers’ Dens open automatically in Chapter 3, and mid-battle autosaves make retrying rare poaches painless.',
  },
  {
    id: 'tac-deleveling',
    title: 'Deleveling & Stat-Rebuilding Rules',
    badge: 'STAT GROWTH',
    formula: 'Level Down: Bard (Male) / Dancer (Female) → Level Up: Mime / Ninja / Summoner / Knight',
    summary:
      'Each job has hidden growth numbers that control both stat gains on level-up AND stat losses on level-down (slower growth = smaller losses). Step repeatedly on a Degenerator trap in Zeklaus Desert (0, 11) or Fovoham Windflats (11, 4), or use a Mindflayer’s Level Blast with an adjacent Beastmaster, then level back up in a high-growth job.',
    practicalTip:
      'CRITICAL Ivalice Chronicles Enhanced Warning: Do NOT delevel as a Chemist in Enhanced Mode! Chemists have built-in Treasure Hunter, so stepping on the Degenerator tile digs up the buried item and disables the trap for that battle. Use Bard (male) or Dancer (female) without Treasure Hunter.',
  },
  {
    id: 'tac-jp-deltas',
    title: 'PS1 vs. War of the Lions & Enhanced Job / JP Differences',
    badge: 'EDITION DELTAS',
    formula: 'Dual Wield: 900 PS1 / 1,000 | JP Boost: 200 PS1 / 250 | Teleport: 600 / 650 / 3,000',
    summary:
      'The Ivalice Chronicles uses War of the Lions job unlock levels and JP prices (which are higher than 1998 North American PS1) while giving +30% bonus JP on self-actions in Enhanced Mode. Key JP changes from NA PS1: JP Boost 200→250, Dual Wield 900→1,000, Swiftness 800→1,000, Halve MP 900→1,000, Move +2 520→560, Reequip 0→50, Teleport 600 (PS1) / 650 (War of the Lions) / 3,000 (Enhanced Mode).',
    practicalTip:
      'PS1 also unlocks several mid/late jobs 1 level earlier (Monk at Knight 2, Geomancer at Monk 3, Summoner at Time Mage 2, Samurai at Knight 3 / Monk 4 / Dragoon 2, Ninja at Archer 3 / Thief 4 / Geomancer 2).',
  },
];

// ============================================================================
// PART 6: THE IVALICE CHRONICLES PATCH TIMELINE (DAY-1 -> v1.5.2) & BALANCE
// ============================================================================

export const IVALICE_CHRONICLES_PATCHES: readonly IvalicePatchEntry[] = [
  {
    id: 'ic-patch-day1',
    version: 'Day-1 Launch Patch',
    date: 'Sep 30, 2025',
    headline: 'Elmdore’s Genji Gear & Masamune Restored as Stealable',
    details:
      'Removed Safeguard from Marquis Elmdore in Enhanced Mode (Limberry Castle Keep), making Genji Gloves, Genji Armor, Genji Helm, Genji Shield, and Masamune stealable just like the 1998 North American PS1 release. Classic Mode keeps Safeguard.',
  },
  {
    id: 'ic-patch-130',
    version: 'Update v1.3.0',
    date: 'Oct 29, 2025',
    headline: 'Chapter 3 Squire Difficulty Tuning & Classic Errand Fix',
    details:
      'Lowered Chapter 3 Squire difficulty pressure in Riovanes Castle (reduced Speed/HP on Wiegraf, the Keep boss, and Archaeodaemons) and fixed a Classic Mode Errand Report display error.',
  },
  {
    id: 'ic-patch-140',
    version: 'Update v1.4.0',
    date: 'Nov 17, 2025',
    headline: 'Master of All Trades Retroactive Fix & Version Display',
    details:
      'Fixed the Akademy Report / Master of All Trades completion bug when Zodiark was learned last (simply load your save and open the main menu to trigger the retroactive check), added version numbers on title screens, and fixed Helvynya and Northswain’s Strike display issues.',
  },
  {
    id: 'ic-patch-150',
    version: 'Update v1.5.0',
    date: 'Jun 17, 2026',
    headline: 'New Game+, In-Game Zodiac Chart & Battle Menu Upgrades',
    details:
      'Added New Game+ (carries levels, jobs, and equipment from Clear Data), an in-game Zodiac Compatibility Chart on the status screen, Remove All Equipment, cursor unit inspection while targeting or moving, clearer locked-job prerequisites, per-battle camera persistence, Maintain Auto-proceed, Ability Incantations Guaranteed, and Ability Cursor Memory.',
  },
  {
    id: 'ic-patch-151',
    version: 'Update v1.5.1',
    date: 'Jul 13, 2026',
    headline: 'Buried Treasure Hunter Items Refresh on New Game+',
    details:
      'Newly started New Game+ saves now reset all buried Treasure Hunter items across story maps, Nelveska Temple, Mount Bervenia, and Midlight’s Deep so one-time finds can be collected again.',
  },
  {
    id: 'ic-patch-152',
    version: 'Update v1.5.2',
    date: 'Jul 23, 2026',
    headline: 'PC Equipment & Abilities Menu Mouse Fix',
    details:
      'Fixed mouse row-click selection and hover-tooltip issues inside the Equipment and Abilities menus on Steam PC.',
  },
];

export const ENHANCED_CHARACTER_BALANCE_NOTES: readonly EnhancedBalanceNote[] = [
  {
    id: 'ic-bal-cloud',
    topic: 'Cloud Strife & Materia Blade+ Upgrade',
    detail:
      'Joins near your party’s level with Samurai Lv. 8, Shirahadori, Concentration, Move +2, and Materia Blade already equipped. Mount Bervenia peak holds Materia Blade+ (WP 16, MA +4, 10% Evade, cannot be thrown), and nearly every Limit charges much faster (Omnislash 15→7 ticks, Cherry Blossom 20→10 ticks).',
  },
  {
    id: 'ic-bal-ramza',
    topic: 'Ramza’s Chapter 4 Gallant Knight Multipliers',
    detail:
      'Ramza’s Chapter 4 base job is renamed Gallant Knight in Enhanced Mode and receives boosted stat multipliers (MP 110, PA 115, MA 115) while keeping access to Shout and Ultima.',
  },
  {
    id: 'ic-bal-recruits',
    topic: 'Unique Recruit Starting Perks & Meliadoul Adjustment',
    detail:
      'Story recruits arrive better prepared (Agrias starts with Holy Knight Lv. 5, Lightning Stab, and Move +1; Beowulf has Bard Lv. 5; Meliadoul has Dancer Lv. 6; Reis has Dragoon Lv. 8). Meliadoul’s Unyielding Blade still damages monsters and empty slots, but at floor(PA / 2) power rather than War of the Lions’ full-power buff.',
  },
  {
    id: 'ic-bal-marach',
    topic: 'Rapha & Marach Multi-Hit & Faith Rules',
    detail:
      'Both keep War of the Lions’ stronger 1–10 hit count (~50% center-tile hit rate), and Marach’s Nether Mantra works even when either unit has the Atheist status.',
  },
  {
    id: 'ic-bal-aim-summon',
    topic: 'Faster Archer Aim & Summoner Cast Times',
    detail:
      'Archer Aim (+1 through +20) and high-tier Summons (Bahamut 10→7 ticks; Odin, Leviathan, Salamander, and Cyclops 9→6 ticks) resolve much faster, with slightly trimmed Summon spell power (Bahamut 46→42, Zodiark 96→90).',
  },
  {
    id: 'ic-bal-tactician',
    topic: 'Squire, Knight & Tactician Difficulty Scaling',
    detail:
      'Tactician difficulty reduces player damage dealt by 30% (and Arithmeticks damage by 65%), increases damage taken by 20%, and raises Speed on Chapter 3–4 bosses — no trophy requires Tactician, so switch difficulties freely.',
  },
];

// ============================================================================
// PART 7: LAZY SEARCH DOCUMENTS (18 TARGETED PLAYER QUERIES, 0 SPOILERS)
// ============================================================================

export const DEEP_MECHANICS_SEARCH_DOC_COUNT = 18;

export function buildBattleMechanicsDeepSearchDocs(): SearchDocument[] {
  return [
    {
      id: 'deep-mech-bravery-calc',
      kind: 'combo',
      title: 'Bravery Calculator: Reactions, 4:1 Permanent Drift & Chicken',
      subtitle: 'Trigger% = Bravery%, ±4 in battle = ±1 permanent (cap 97), Chicken <= 9, leaves <= 5',
      view: 'jobs',
      subTab: 'mechanics',
      targetId: 'mech-brave-faith',
      badge: 'CALCULATOR',
      keywords: 'bravery calculator 4:1 permanent ratio reaction trigger shirahadori parry reflexes chicken desertion 97 cap',
    },
    {
      id: 'deep-mech-move-find',
      kind: 'combo',
      title: 'Move-Find Item (Treasure Hunter) Formula: (100 - Bravery)%',
      subtitle: 'Lower Bravery raises rare buried treasure odds; Enhanced Mode Chemist stacking & v1.5.1 refresh',
      view: 'jobs',
      subTab: 'mechanics',
      targetId: 'mech-brave-faith',
      badge: 'TREASURE',
      keywords: 'move-find item treasure hunter rare rate 100 minus bravery chemist built-in nelveska midlight deep',
    },
    {
      id: 'deep-mech-faith-calc',
      kind: 'combo',
      title: 'Faith Calculator: Magic Scaling, 03 Faith Trade-Off & Desertion',
      subtitle: '(Caster Faith × Target Faith) / 10000; warns 85–94, leaves >= 95 (safe buffer <= 93); Ramza immune',
      view: 'jobs',
      subTab: 'mechanics',
      targetId: 'mech-brave-faith',
      badge: 'CALCULATOR',
      keywords: 'faith calculator magic scaling status accuracy desertion 94 95 93 buffer atheist belief 03 faith iaido',
    },
    {
      id: 'deep-mech-zodiac-sim',
      kind: 'combo',
      title: 'Interactive Zodiac Compatibility & Story Boss Matchup Checker',
      subtitle: 'Check 150% Best / 125% Good / 75% Bad / 50% Worst across Enhanced Mode vs. War of the Lions & PS1',
      view: 'jobs',
      subTab: 'mechanics',
      targetId: 'mech-zodiac-sim',
      badge: 'SIMULATOR',
      keywords: 'zodiac compatibility checker simulator boss signs capricorn taurus pisces virgo monster 75% serpentarius',
    },
    {
      id: 'deep-mech-ramza-birthday',
      kind: 'combo',
      title: 'Best Ramza Birthday Signs: Capricorn vs. Taurus vs. Pisces vs. Virgo',
      subtitle: 'Capricorn gives 125% vs. all Virgo bosses, 150% with Agrias, and zero Bad story boss matchups',
      view: 'jobs',
      subTab: 'mechanics',
      targetId: 'mech-zodiac-sim',
      badge: 'BIRTHDAY',
      keywords: 'best ramza birthday sign capricorn dec 23 jan 19 taurus pisces virgo trap wiegraf agrias',
    },
    {
      id: 'deep-mech-speed-ct',
      kind: 'combo',
      title: 'Speed, Turn Order (CT) & Haste/Slow Clock Tick Calculator',
      subtitle: 'Move+Act -100, Move OR Act -80, Wait -60 (cap 60); Haste ×1.5 (32 ticks), Slow ×0.5 (24 ticks)',
      view: 'jobs',
      subTab: 'mechanics',
      targetId: 'mech-speed-ct',
      badge: 'CALCULATOR',
      keywords: 'speed ct turn order clock tick deduction wait -60 -80 -100 haste slow tie break',
    },
    {
      id: 'deep-mech-jump-formula',
      kind: 'combo',
      title: 'Dragoon Jump Landing & Spear 1.5× Damage Formula',
      subtitle: 'Lands in floor(50 / Base Speed) ticks (ignores Haste & Swiftness); Spear deals floor(PA × 1.5) × WP',
      view: 'jobs',
      subTab: 'mechanics',
      targetId: 'mech-speed-ct',
      badge: 'JUMP MATH',
      keywords: 'dragoon jump landing ticks floor 50 divided by speed spear 1.5x attack boost unaffected',
    },
    {
      id: 'deep-mech-swiftness',
      kind: 'combo',
      title: 'Spell Charge Time (CTR) & Swiftness Exceptions',
      subtitle: 'Swiftness halves wait ticks rounded up, ceil(CTR / 2); does NOT speed up Jump, Aim, Sing, or Dance',
      view: 'jobs',
      subTab: 'mechanics',
      targetId: 'mech-speed-ct',
      badge: 'CAST SPEED',
      keywords: 'swiftness short charge ctr spell speed exceptions jump aim sing dance',
    },
    {
      id: 'deep-mech-weapon-scalers',
      kind: 'combo',
      title: 'Complete Weapon Class Damage Formulas (All 21 Weapon Types)',
      subtitle: 'PA, Bravery, Speed, MA, Random (1..PA), and WP² stat scalers for every FFT weapon class',
      view: 'jobs',
      subTab: 'mechanics',
      targetId: 'mech-weapon-formulas',
      badge: '32 FORMULAS',
      keywords: 'weapon damage formula stat scalers swords knight sword katana ninja blade dagger longbow crossbow axe flail bag fell sword',
    },
    {
      id: 'deep-mech-brave-weapons',
      kind: 'combo',
      title: 'Knight’s Sword, Katana & Unarmed Bravery Damage Formulas',
      subtitle: 'floor(PA × Bravery / 100) × WP (or × PA barehanded) — why 97 Bravery maximizes melee hits',
      view: 'jobs',
      subTab: 'mechanics',
      targetId: 'mech-weapon-formulas',
      badge: 'MELEE MATH',
      keywords: 'knight sword formula katana formula unarmed bare hands brawler bravery damage',
    },
    {
      id: 'deep-mech-guns-formula',
      kind: 'combo',
      title: 'Physical Gun (WP²) & Magick Gun Faith Damage Formulas',
      subtitle: 'Physical Guns ignore PA and evasion (WP × WP); Magick Guns use Faith & Arcane Strength (Q = 14/18/24)',
      view: 'jobs',
      subTab: 'mechanics',
      targetId: 'mech-weapon-formulas',
      badge: 'GUN MATH',
      keywords: 'physical gun wp squared magick gun glacial blaze blaster formula faith arcane strength ignores evasion',
    },
    {
      id: 'deep-mech-staves-poles',
      kind: 'combo',
      title: 'Staves & Poles Use MA (Boosted by Attack Boost, NOT Arcane Strength!)',
      subtitle: 'Rods use PA × WP, while Staves & Poles use MA × WP as physical attacks; Books/Harps/Cloths average PA & MA',
      view: 'jobs',
      subTab: 'mechanics',
      targetId: 'mech-weapon-formulas',
      badge: 'CASTER WEAPONS',
      keywords: 'staves poles sticks rods books harps cloths ma wp physical attack boost arcane strength',
    },
    {
      id: 'deep-mech-iaido-throw-geo',
      kind: 'combo',
      title: 'Iaido, Geomancy, Throw, Doublehand & Dual Wield Mechanics',
      subtitle: 'Iaido ignores Faith (MA × Q); Throw uses Speed × WP (ignores Attack Boost); Geomancy scales with MA & PA',
      view: 'jobs',
      subTab: 'mechanics',
      targetId: 'mech-weapon-formulas',
      badge: 'SKILLS',
      keywords: 'iaido draw out geomancy throw doublehand dual wield attack boost arcane strength brawler vehemence',
    },
    {
      id: 'deep-mech-evasion',
      kind: 'combo',
      title: 'Front, Side & Rear Physical Evasion, Reflexes & Concentration',
      subtitle: 'Rear attacks skip Class, Shield & Parry evade; Reflexes doubles all evade; Concentration skips evade (not Shirahadori)',
      view: 'jobs',
      subTab: 'mechanics',
      targetId: 'mech-evasion-steal',
      badge: 'EVASION',
      keywords: 'evasion front side rear facing parry reflexes abandon shirahadori concentration magick evade',
    },
    {
      id: 'deep-mech-steal',
      kind: 'combo',
      title: 'Exact Thief Steal Formula & Brawler Armed Speed Bonus',
      subtitle: '(Speed_mod + 30/35/40 + Zodiac) × Evasion; Brawler (+50%) works EVEN WHILE ARMED — key for Elmdore!',
      view: 'jobs',
      subTab: 'mechanics',
      targetId: 'mech-evasion-steal',
      badge: 'STEAL MATH',
      keywords: 'steal formula weapon 30 armor 35 shield 35 helm 40 accessory 40 brawler armed attack boost elmdore genji',
    },
    {
      id: 'deep-mech-delevel',
      kind: 'combo',
      title: 'Deleveling Jobs & Enhanced Mode Chemist Trap Warning',
      subtitle: 'Level down in Bard (M) / Dancer (F), up in Mime/Ninja/Summoner — NEVER use Chemist on traps in Enhanced Mode!',
      view: 'jobs',
      subTab: 'mechanics',
      targetId: 'mech-evasion-steal',
      badge: 'STAT GROWTH',
      keywords: 'delevel deleveling degenerator trap zeklaus fovoham level blast bard dancer mime ninja chemist warning',
    },
    {
      id: 'deep-mech-jp-deltas',
      kind: 'combo',
      title: 'PS1 vs. War of the Lions & Enhanced Mode Job Unlock & JP Deltas',
      subtitle: 'Dual Wield 900→1,000, JP Boost 200→250, Swiftness 800→1,000, Teleport 600→650→3,000 JP',
      view: 'jobs',
      subTab: 'mechanics',
      targetId: 'mech-evasion-steal',
      badge: 'EDITION DELTAS',
      keywords: 'ps1 jp cost differences dual wield 900 jp boost 200 teleport 600 650 3000 unlock levels',
    },
    {
      id: 'deep-mech-ic-patches',
      kind: 'combo',
      title: 'The Ivalice Chronicles Patches (Day-1 through v1.5.2) & Enhanced Balance',
      subtitle: 'Day-1 Genji, v1.3.0 Squire, v1.4.0 Master of All Trades, v1.5.0 NG+/Zodiac chart, v1.5.1 buried refresh, v1.5.2 PC',
      view: 'jobs',
      subTab: 'mechanics',
      targetId: 'mech-ic-patches',
      badge: 'PATCH NOTES',
      keywords: 'ivalice chronicles patch notes v1.3.0 v1.4.0 v1.5.0 v1.5.1 v1.5.2 new game plus cloud materia blade plus tactician gallant knight',
    },
  ];
}
