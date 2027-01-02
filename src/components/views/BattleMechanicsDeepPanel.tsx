import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Clock,
  Compass,
  Scale,
  Search,
  Shield,
  Sparkles,
  Swords,
  Wrench,
} from 'lucide-react';
import {
  BRAVERY_FAITH_DEEP_RULES,
  calculateBraveryMechanics,
  calculateFaithMechanics,
  calculateSpeedAndTurnTiming,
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
  type UnitKind,
  type WeaponFormulaCategory,
  type ZodiacSignName,
  type ZodiacTier,
} from '../../data/battleMechanicsDeep';
import { useTargetHighlight } from '../../hooks/useTargetHighlight';
import { getScrollBehavior } from '../../lib/scroll';
import type { EditionMode } from '../../types/guide';

export interface BattleMechanicsDeepPanelProps {
  editionMode: EditionMode;
  targetId?: string;
  navNonce?: number;
}

const QUICK_ANCHORS = [
  { id: 'mech-brave-faith', label: 'Bravery, Faith & Move-Find' },
  { id: 'mech-zodiac-sim', label: 'Zodiac & Boss Checker' },
  { id: 'mech-speed-ct', label: 'Speed, CT & Jump' },
  { id: 'mech-weapon-formulas', label: '32 Weapon & Skill Formulas' },
  { id: 'mech-evasion-steal', label: 'Evasion, Steal & Delevel' },
  { id: 'mech-ic-patches', label: 'Ivalice Chronicles Patches' },
] as const;

const OWN_TARGETS = new Set<string>(QUICK_ANCHORS.map((a) => a.id));

const UNIT_KIND_OPTIONS: readonly { value: UnitKind; label: string }[] = [
  { value: 'human-male', label: 'Human (Male)' },
  { value: 'human-female', label: 'Human (Female)' },
  { value: 'monster', label: 'Monster (Non-Human Rules)' },
];

const WEAPON_FILTER_TABS: readonly { id: 'all' | WeaponFormulaCategory; label: string }[] = [
  { id: 'all', label: 'All (32)' },
  { id: 'melee', label: 'Melee (11)' },
  { id: 'ranged-gun', label: 'Ranged & Guns (4)' },
  { id: 'magic-scaled', label: 'Caster Weapons (6)' },
  { id: 'skill-modifier', label: 'Skills & Modifiers (11)' },
];

function tierPillClass(tier: ZodiacTier): string {
  switch (tier) {
    case 'best':
      return 'fft-pill fft-pill-emerald';
    case 'good':
      return 'fft-pill fft-pill-azure';
    case 'bad':
      return 'fft-pill fft-pill-zodiac';
    case 'worst':
      return 'fft-pill fft-pill-danger';
    default:
      return 'fft-pill';
  }
}

function parseDraftInt(draft: string, fallback: number, min: number, max: number): number {
  if (draft.trim() === '') return fallback;
  const n = Number(draft);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, Math.trunc(n)));
}

export function BattleMechanicsDeepPanel({
  editionMode,
  targetId,
  navNonce,
}: BattleMechanicsDeepPanelProps) {
  // Bravery / Faith interactive calculator state (string drafts allow clean Backspace + onBlur clamp)
  const [braveryDraft, setBraveryDraft] = useState('97');
  const [chemistStacking, setChemistStacking] = useState(
    editionMode === 'ivalice-chronicles',
  );
  const [casterFaithDraft, setCasterFaithDraft] = useState('84');
  const [targetFaithDraft, setTargetFaithDraft] = useState('70');

  // Zodiac interactive simulator state
  const [unitASign, setUnitASign] = useState<ZodiacSignName>('Capricorn');
  const [unitAKind, setUnitAKind] = useState<UnitKind>('human-male');
  const [unitBSign, setUnitBSign] = useState<ZodiacSignName>('Virgo');
  const [unitBKind, setUnitBKind] = useState<UnitKind>('human-male');
  const [zodiacEdition, setZodiacEdition] = useState<EditionMode>(editionMode);

  // Speed / CT / Jump interactive calculator state
  const [speedDraft, setSpeedDraft] = useState('12');
  const [speedStatus, setSpeedStatus] = useState<'normal' | 'haste' | 'slow'>('normal');
  const [ctrDraft, setCtrDraft] = useState('5');

  // Weapon formulas filter state
  const [weaponCategory, setWeaponCategory] = useState<'all' | WeaponFormulaCategory>('all');
  const [weaponQuery, setWeaponQuery] = useState('');

  // Keep local edition-dependent toggles aligned when the user switches Edition Mode globally
  useEffect(() => {
    setZodiacEdition(editionMode);
    setChemistStacking(editionMode === 'ivalice-chronicles');
  }, [editionMode]);

  const isOwnTarget = Boolean(targetId && OWN_TARGETS.has(targetId));
  useTargetHighlight(targetId, navNonce, isOwnTarget);

  const braveryNum = parseDraftInt(braveryDraft, 70, 0, 100);
  const casterFaithNum = parseDraftInt(casterFaithDraft, 70, 0, 100);
  const targetFaithNum = parseDraftInt(targetFaithDraft, 70, 0, 100);
  const speedNum = parseDraftInt(speedDraft, 10, 1, 50);
  const ctrNum = parseDraftInt(ctrDraft, 5, 1, 25);

  const braveCalc = useMemo(
    () => calculateBraveryMechanics(braveryNum, chemistStacking),
    [braveryNum, chemistStacking],
  );

  const faithCalc = useMemo(
    () => calculateFaithMechanics(casterFaithNum, targetFaithNum),
    [casterFaithNum, targetFaithNum],
  );

  const directMatchup = useMemo(
    () =>
      evaluateZodiacMatchup(
        unitASign,
        unitAKind,
        unitBSign,
        unitBKind,
        zodiacEdition,
      ),
    [unitASign, unitAKind, unitBSign, unitBKind, zodiacEdition],
  );

  const bossMatchups = useMemo(() => {
    const rows = ZODIAC_BOSS_ROSTER.map((boss) => ({
      boss,
      result: evaluateZodiacMatchup(
        unitASign,
        unitAKind,
        boss.sign,
        boss.unitKind,
        zodiacEdition,
      ),
    }));
    const counts = { best: 0, good: 0, neutral: 0, bad: 0, worst: 0 };
    for (const r of rows) counts[r.result.tier] += 1;
    return { rows, counts };
  }, [unitASign, unitAKind, zodiacEdition]);

  const speedCalc = useMemo(
    () => calculateSpeedAndTurnTiming(speedNum, speedStatus, ctrNum),
    [speedNum, speedStatus, ctrNum],
  );

  const filteredWeapons = useMemo(() => {
    const q = weaponQuery.trim().toLowerCase();
    return WEAPON_FORMULA_ENTRIES.filter((entry) => {
      if (weaponCategory !== 'all' && entry.category !== weaponCategory) return false;
      if (!q) return true;
      return `${entry.name} ${entry.primaryStats} ${entry.formula} ${entry.plainEnglish} ${entry.modifiersNote} ${entry.editionNote ?? ''}`
        .toLowerCase()
        .includes(q);
    });
  }, [weaponCategory, weaponQuery]);

  function scrollToAnchor(id: string) {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({
      behavior: getScrollBehavior(),
      block: 'start',
    });
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
    el.focus({ preventScroll: true });
  }

  return (
    <div className="space-y-5">
      {/* Quick-jump navigation bar */}
      <nav
        aria-label="Battle mechanics sections"
        className="fft-window flex flex-wrap items-center gap-2 p-3 text-xs"
      >
        <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold uppercase tracking-wider text-ink-muted">
          <Compass className="h-3.5 w-3.5 text-zodiac" aria-hidden="true" />
          Jump to:
        </span>
        {QUICK_ANCHORS.map((anchor) => (
          <button
            key={anchor.id}
            type="button"
            onClick={() => scrollToAnchor(anchor.id)}
            className="fft-btn py-1 text-xs"
          >
            {anchor.label}
          </button>
        ))}
      </nav>

      {/* =====================================================================
          1. INTERACTIVE BRAVERY, FAITH & MOVE-FIND CALCULATOR + RULES
         ===================================================================== */}
      <section
        id="mech-brave-faith"
        className="fft-window scroll-mt-36 overflow-hidden lg:scroll-mt-24"
      >
        <div className="fft-window-header px-5 py-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zodiac dark:text-amber-300">
                PLAIN-ENGLISH BATTLE MECHANICS · 4:1 PERMANENT DRIFT
              </p>
              <h2 className="font-display text-lg font-bold text-ink dark:text-white">
                <Scale className="mr-1.5 inline h-4 w-4 text-zodiac" aria-hidden="true" />
                Bravery, Faith &amp; Move-Find (Treasure Hunter) Calculator
              </h2>
            </div>
            <span className="fft-pill fft-pill-zodiac">
              Permanent Cap: 97 · Safe Faith: ≤94 · Safe Bravery: ≥6
            </span>
          </div>
        </div>

        <div className="space-y-4 p-4 text-xs">
          {/* Quick Presets */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] font-bold uppercase text-ink-muted">
              Quick Presets:
            </span>
            <button
              type="button"
              onClick={() => {
                setBraveryDraft('12');
                setCasterFaithDraft('70');
                setTargetFaithDraft('70');
              }}
              className="fft-btn py-1 text-xs"
            >
              Treasure Hunter (12 Bravery)
            </button>
            <button
              type="button"
              onClick={() => {
                setBraveryDraft('97');
                setCasterFaithDraft('84');
                setTargetFaithDraft('70');
              }}
              className="fft-btn py-1 text-xs"
            >
              Frontline Fighter (97 Bravery)
            </button>
            <button
              type="button"
              onClick={() => {
                setBraveryDraft('70');
                setCasterFaithDraft('84');
                setTargetFaithDraft('84');
              }}
              className="fft-btn py-1 text-xs"
            >
              Safe Recruited Caster (84 Faith)
            </button>
            <button
              type="button"
              onClick={() => {
                setBraveryDraft('97');
                setCasterFaithDraft('84');
                setTargetFaithDraft('3');
              }}
              className="fft-btn py-1 text-xs"
            >
              Anti-Magick Ally (03 Faith)
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {/* Bravery Panel */}
            <div className="fft-panel min-w-0 space-y-3 p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="fft-calc-bravery"
                  className="font-display text-sm font-bold text-ink"
                >
                  Unit Bravery (0–100)
                </label>
                <input
                  id="fft-calc-bravery"
                  type="number"
                  min={0}
                  max={100}
                  value={braveryDraft}
                  onChange={(e) => setBraveryDraft(e.target.value)}
                  onBlur={() => setBraveryDraft(String(parseDraftInt(braveryDraft, 70, 0, 100)))}
                  className="fft-input w-24 py-1 text-center font-mono text-xs font-bold"
                />
              </div>

              <label className="flex cursor-pointer items-center gap-2 text-ink-secondary">
                <input
                  type="checkbox"
                  checked={chemistStacking}
                  onChange={(e) => setChemistStacking(e.target.checked)}
                  className="h-3.5 w-3.5 accent-amber-600"
                />
                <span>
                  Ivalice Chronicles Enhanced Chemist with Treasure Hunter equipped
                </span>
              </label>

              <div className="grid gap-2 sm:grid-cols-3">
                <div className="rounded border fft-divider bg-canvas p-2.5 text-center">
                  <span className="block font-mono text-[10px] font-bold uppercase text-ink-muted">
                    Reaction Rate
                  </span>
                  <span className="font-mono text-base font-bold text-azure">
                    {braveCalc.reactionTriggerPct}%
                  </span>
                </div>
                <div className="rounded border fft-divider bg-canvas p-2.5 text-center">
                  <span className="block font-mono text-[10px] font-bold uppercase text-ink-muted">
                    Move-Find Rare
                  </span>
                  <span className="font-mono text-base font-bold text-emerald-acc">
                    {braveCalc.moveFindRarePct}%
                  </span>
                </div>
                <div className="rounded border fft-divider bg-canvas p-2.5 text-center">
                  <span className="block font-mono text-[10px] font-bold uppercase text-ink-muted">
                    Knight Sword / Katana
                  </span>
                  <span className="font-mono text-base font-bold text-zodiac">
                    {braveCalc.braveWeaponFactorPct}% PA
                  </span>
                </div>
              </div>

              <p
                className={
                  braveCalc.statusLevel === 'chicken-and-deserts'
                    ? 'rounded border border-red-600/50 bg-red-500/10 p-2 font-medium text-ink'
                    : 'rounded border fft-divider bg-canvas p-2 text-ink-secondary'
                }
              >
                {braveCalc.summary}
              </p>
              <p className="text-[11px] text-ink-muted">{braveCalc.chemistNote}</p>
            </div>

            {/* Faith Panel */}
            <div className="fft-panel min-w-0 space-y-3 p-3.5">
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="fft-calc-cfaith"
                    className="font-display text-sm font-bold text-ink"
                  >
                    Caster Faith
                  </label>
                  <input
                    id="fft-calc-cfaith"
                    type="number"
                    min={0}
                    max={100}
                    value={casterFaithDraft}
                    onChange={(e) => setCasterFaithDraft(e.target.value)}
                    onBlur={() =>
                      setCasterFaithDraft(String(parseDraftInt(casterFaithDraft, 70, 0, 100)))
                    }
                    className="fft-input w-20 py-1 text-center font-mono text-xs font-bold"
                  />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="fft-calc-tfaith"
                    className="font-display text-sm font-bold text-ink"
                  >
                    Target Faith
                  </label>
                  <input
                    id="fft-calc-tfaith"
                    type="number"
                    min={0}
                    max={100}
                    value={targetFaithDraft}
                    onChange={(e) => setTargetFaithDraft(e.target.value)}
                    onBlur={() =>
                      setTargetFaithDraft(String(parseDraftInt(targetFaithDraft, 70, 0, 100)))
                    }
                    className="fft-input w-20 py-1 text-center font-mono text-xs font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                <div className="rounded border fft-divider bg-canvas p-2.5 text-center">
                  <span className="block font-mono text-[10px] font-bold uppercase text-ink-muted">
                    Faith Spell Scaling
                  </span>
                  <span className="font-mono text-base font-bold text-azure">
                    {faithCalc.magicScalePct}%
                  </span>
                  <span className="block text-[10px] text-ink-muted">
                    floor({faithCalc.casterFaith} × {faithCalc.targetFaith} / 100)
                  </span>
                </div>
                <div className="rounded border fft-divider bg-canvas p-2.5 text-center">
                  <span className="block font-mono text-[10px] font-bold uppercase text-ink-muted">
                    Caster Ally Risk
                  </span>
                  <span
                    className={`font-mono text-xs font-bold ${
                      faithCalc.casterDesertionRisk === 'deserts'
                        ? 'text-ponr'
                        : faithCalc.casterDesertionRisk === 'warns'
                          ? 'text-zodiac'
                          : 'text-emerald-acc'
                    }`}
                  >
                    {faithCalc.casterDesertionRisk === 'deserts'
                      ? 'LEAVES (≥95)'
                      : faithCalc.casterDesertionRisk === 'warns'
                        ? 'WARNS (85–94)'
                        : 'SAFE (≤84)'}
                  </span>
                </div>
                <div className="rounded border fft-divider bg-canvas p-2.5 text-center">
                  <span className="block font-mono text-[10px] font-bold uppercase text-ink-muted">
                    Target Ally Risk
                  </span>
                  <span
                    className={`font-mono text-xs font-bold ${
                      faithCalc.targetDesertionRisk === 'deserts'
                        ? 'text-ponr'
                        : faithCalc.targetDesertionRisk === 'warns'
                          ? 'text-zodiac'
                          : 'text-emerald-acc'
                    }`}
                  >
                    {faithCalc.targetDesertionRisk === 'deserts'
                      ? 'LEAVES (≥95)'
                      : faithCalc.targetDesertionRisk === 'warns'
                        ? 'WARNS (85–94)'
                        : 'SAFE (≤84)'}
                  </span>
                </div>
              </div>

              <p
                className={
                  faithCalc.lowFaithTradeoff
                    ? 'rounded border border-amber-600/45 bg-amber-500/10 p-2 text-ink-secondary'
                    : 'rounded border fft-divider bg-canvas p-2 text-ink-secondary'
                }
              >
                {faithCalc.lowFaithNote}
              </p>
              <p className="text-[11px] text-ink-muted">{faithCalc.ramzaNote}</p>
            </div>
          </div>

          {/* 7 Deep Rule Cards */}
          <div className="grid gap-3 md:grid-cols-2">
            {BRAVERY_FAITH_DEEP_RULES.map((rule) => (
              <article key={rule.id} className="fft-panel space-y-1.5 p-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-sm font-bold text-ink">{rule.title}</h3>
                  <span className="fft-pill fft-pill-zodiac">{rule.badge}</span>
                </div>
                <p className="font-mono text-[11px] font-bold text-azure">{rule.formula}</p>
                <p className="text-ink-secondary">{rule.summary}</p>
                <p className="text-[11px] text-ink-muted">
                  <strong className="text-ink">Tip:</strong> {rule.practicalTip}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. INTERACTIVE ZODIAC COMPATIBILITY & 17-BOSS MATCHUP CHECKER
         ===================================================================== */}
      <section
        id="mech-zodiac-sim"
        className="fft-window scroll-mt-36 overflow-hidden lg:scroll-mt-24"
      >
        <div className="fft-window-header px-5 py-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zodiac dark:text-amber-300">
                13 ZODIAC SIGNS · EDITION GENDER SPLIT · 18 KEY BOSSES
              </p>
              <h2 className="font-display text-lg font-bold text-ink dark:text-white">
                <Sparkles className="mr-1.5 inline h-4 w-4 text-zodiac" aria-hidden="true" />
                Interactive Zodiac Compatibility &amp; Story Boss Checker
              </h2>
            </div>
            <span className={tierPillClass(directMatchup.tier)}>
              Pair Result: {directMatchup.percentLabel}
            </span>
          </div>
        </div>

        <div className="space-y-4 p-4 text-xs">
          {/* Ramza Birthday Presets */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] font-bold uppercase text-ink-muted">
              Ramza Birthday Presets:
            </span>
            {(['Capricorn', 'Taurus', 'Pisces', 'Virgo'] as const).map((sign) => (
              <button
                key={sign}
                type="button"
                aria-label={`Set Unit A to Male Ramza with ${sign} sign`}
                onClick={() => {
                  setUnitASign(sign);
                  setUnitAKind('human-male');
                }}
                className={
                  unitASign === sign && unitAKind === 'human-male'
                    ? 'fft-btn-primary py-1 text-xs'
                    : 'fft-btn py-1 text-xs'
                }
              >
                {sign}
              </button>
            ))}
          </div>

          {/* Controls */}
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            <div className="fft-panel min-w-0 space-y-2 p-3">
              <label
                htmlFor="fft-zodiac-a-sign"
                className="block font-mono text-[11px] font-bold uppercase text-ink-muted"
              >
                Your Unit (Sign &amp; Type)
              </label>
              <select
                id="fft-zodiac-a-sign"
                value={unitASign}
                onChange={(e) => setUnitASign(e.target.value as ZodiacSignName)}
                className="fft-input py-1.5 text-xs"
              >
                {ZODIAC_ALL_13.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <select
                aria-label="Your unit type"
                value={unitAKind}
                onChange={(e) => setUnitAKind(e.target.value as UnitKind)}
                className="fft-input py-1.5 text-xs"
              >
                {UNIT_KIND_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="fft-panel min-w-0 space-y-2 p-3">
              <label
                htmlFor="fft-zodiac-b-sign"
                className="block font-mono text-[11px] font-bold uppercase text-ink-muted"
              >
                Compare Target (Sign &amp; Type)
              </label>
              <select
                id="fft-zodiac-b-sign"
                value={unitBSign}
                onChange={(e) => setUnitBSign(e.target.value as ZodiacSignName)}
                className="fft-input py-1.5 text-xs"
              >
                {ZODIAC_ALL_13.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <select
                aria-label="Target unit type"
                value={unitBKind}
                onChange={(e) => setUnitBKind(e.target.value as UnitKind)}
                className="fft-input py-1.5 text-xs"
              >
                {UNIT_KIND_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="fft-panel min-w-0 space-y-2 p-3">
              <label
                htmlFor="fft-zodiac-edition"
                className="block font-mono text-[11px] font-bold uppercase text-ink-muted"
              >
                Edition Compatibility Rules
              </label>
              <select
                id="fft-zodiac-edition"
                value={zodiacEdition}
                onChange={(e) => setZodiacEdition(e.target.value as EditionMode)}
                className="fft-input py-1.5 text-xs"
              >
                <option value="ivalice-chronicles">
                  The Ivalice Chronicles Enhanced (Gender-Free 150% Humans)
                </option>
                <option value="wotl">
                  War of the Lions (Same-Gender Opposite = 50% Worst)
                </option>
                <option value="ps1">
                  PS1 Classic (Same-Gender Opposite = 50% Worst)
                </option>
              </select>
              <p className="rounded border fft-divider bg-canvas p-2 text-[11px] text-ink-secondary">
                <strong className="text-ink">{directMatchup.percentLabel}:</strong>{' '}
                {directMatchup.reason}
              </p>
            </div>
          </div>

          {/* 18-Boss Matchup Table */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-sm font-bold text-ink">
                {unitASign} ({UNIT_KIND_OPTIONS.find((o) => o.value === unitAKind)?.label}) vs. 18 Major Story Bosses
              </h3>
              <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                <span className={tierPillClass('best')}>Best: {bossMatchups.counts.best}</span>
                <span className={tierPillClass('good')}>Good: {bossMatchups.counts.good}</span>
                <span className={tierPillClass('neutral')}>Neutral: {bossMatchups.counts.neutral}</span>
                <span className={tierPillClass('bad')}>Bad: {bossMatchups.counts.bad}</span>
                <span className={tierPillClass('worst')}>Worst: {bossMatchups.counts.worst}</span>
              </div>
            </div>

            <div
              tabIndex={0}
              role="region"
              aria-label="Story boss Zodiac matchups"
              className="overflow-x-auto rounded border fft-divider"
            >
              <table className="w-full min-w-[540px] text-left text-xs">
                <thead className="border-b fft-divider bg-canvas font-mono text-[11px] uppercase text-ink-muted">
                  <tr>
                    <th scope="col" className="px-3 py-2">Story Boss</th>
                    <th scope="col" className="px-3 py-2">Chapter</th>
                    <th scope="col" className="px-3 py-2">Sign &amp; Rule Type</th>
                    <th scope="col" className="px-3 py-2">Compatibility</th>
                    <th scope="col" className="px-3 py-2">Battle Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y fft-divider">
                  {bossMatchups.rows.map(({ boss, result }) => (
                    <tr key={boss.id}>
                      <td className="px-3 py-2 font-semibold text-ink">{boss.name}</td>
                      <td className="px-3 py-2 font-mono text-[11px] text-ink-muted">
                        {boss.chapter}
                      </td>
                      <td className="px-3 py-2 text-ink-secondary">
                        {boss.sign} ({boss.unitKind === 'monster' ? 'Monster' : boss.unitKind === 'human-female' ? 'Female' : 'Male'})
                      </td>
                      <td className="px-3 py-2">
                        <span className={tierPillClass(result.tier)}>{result.percentLabel}</span>
                      </td>
                      <td className="px-3 py-2 text-[11px] text-ink-muted">{boss.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 4 Ramza Birthday Verdict Cards */}
          <div className="grid gap-3 md:grid-cols-2">
            {RAMZA_BIRTHDAY_PICKS.map((pick) => (
              <article key={pick.sign} className="fft-panel space-y-1.5 p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-sm font-bold text-ink">
                    {pick.sign} ({pick.dateRange})
                  </h3>
                  <span className="fft-pill fft-pill-zodiac">{pick.verdict}</span>
                </div>
                <p className="text-ink-secondary">{pick.summary}</p>
                <p className="text-[11px] text-ink-muted">{pick.editionSplit}</p>
              </article>
            ))}
          </div>

          {/* 5 Zodiac Scaling Rules */}
          <div className="fft-panel space-y-1.5 p-3.5">
            <h3 className="font-display text-sm font-bold text-ink">
              What Zodiac Compatibility Actually Affects
            </h3>
            <ul className="list-disc space-y-1 pl-5 text-ink-secondary">
              {ZODIAC_SYSTEM_SCALING.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. INTERACTIVE SPEED, TURN ORDER (CT) & JUMP CALCULATOR
         ===================================================================== */}
      <section
        id="mech-speed-ct"
        className="fft-window scroll-mt-36 overflow-hidden lg:scroll-mt-24"
      >
        <div className="fft-window-header px-5 py-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zodiac dark:text-amber-300">
                CLOCK TICKS · POST-TURN CT · JUMP FLOOR(50 / SPEED)
              </p>
              <h2 className="font-display text-lg font-bold text-ink dark:text-white">
                <Clock className="mr-1.5 inline h-4 w-4 text-zodiac" aria-hidden="true" />
                Speed, Turn Order (CT) &amp; Jump Landing Calculator
              </h2>
            </div>
            <span className="fft-pill fft-pill-azure">
              Effective Speed: {speedCalc.effectiveSpeed}
            </span>
          </div>
        </div>

        <div className="space-y-4 p-4 text-xs">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            <div className="fft-panel min-w-0 space-y-2 p-3">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="fft-calc-speed" className="font-display text-sm font-bold text-ink">
                  Base Speed (1–50)
                </label>
                <input
                  id="fft-calc-speed"
                  type="number"
                  min={1}
                  max={50}
                  value={speedDraft}
                  onChange={(e) => setSpeedDraft(e.target.value)}
                  onBlur={() => setSpeedDraft(String(parseDraftInt(speedDraft, 10, 1, 50)))}
                  className="fft-input w-20 py-1 text-center font-mono text-xs font-bold"
                />
              </div>
              <div className="flex flex-wrap gap-1.5" role="group" aria-label="Speed status">
                {(['normal', 'haste', 'slow'] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    aria-pressed={speedStatus === st}
                    onClick={() => setSpeedStatus(st)}
                    className={
                      speedStatus === st
                        ? 'fft-btn-primary py-1 text-xs'
                        : 'fft-btn py-1 text-xs'
                    }
                  >
                    {st === 'normal' ? 'Normal' : st === 'haste' ? 'Haste (×1.5)' : 'Slow (×0.5)'}
                  </button>
                ))}
              </div>
            </div>

            <div className="fft-panel min-w-0 space-y-2 p-3">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="fft-calc-ctr" className="font-display text-sm font-bold text-ink">
                  Spell Wait Ticks (1–25)
                </label>
                <input
                  id="fft-calc-ctr"
                  type="number"
                  min={1}
                  max={25}
                  value={ctrDraft}
                  onChange={(e) => setCtrDraft(e.target.value)}
                  onBlur={() => setCtrDraft(String(parseDraftInt(ctrDraft, 5, 1, 25)))}
                  className="fft-input w-20 py-1 text-center font-mono text-xs font-bold"
                />
              </div>
              <p className="text-[11px] text-ink-secondary">
                Displayed Spell Speed: <strong className="font-mono text-ink">{speedCalc.displayedSpellSpeed}</strong> · With{' '}
                <strong>Swiftness</strong>:{' '}
                <strong className="font-mono text-emerald-acc">{speedCalc.swiftnessCtr} ticks</strong>
              </p>
            </div>

            <div className="fft-panel grid grid-cols-2 gap-2 p-3 text-center">
              <div className="rounded border fft-divider bg-canvas p-2">
                <span className="block font-mono text-[10px] uppercase text-ink-muted">Move + Act</span>
                <span className="font-mono text-sm font-bold text-ink">
                  {speedCalc.ticksMoveAndAct} ticks
                </span>
              </div>
              <div className="rounded border fft-divider bg-canvas p-2">
                <span className="block font-mono text-[10px] uppercase text-ink-muted">Move OR Act</span>
                <span className="font-mono text-sm font-bold text-azure">
                  {speedCalc.ticksMoveOrAct} ticks
                </span>
              </div>
              <div className="rounded border fft-divider bg-canvas p-2">
                <span className="block font-mono text-[10px] uppercase text-ink-muted">Wait Only</span>
                <span className="font-mono text-sm font-bold text-emerald-acc">
                  {speedCalc.ticksWait} ticks
                </span>
              </div>
              <div className="rounded border fft-divider bg-canvas p-2">
                <span className="block font-mono text-[10px] uppercase text-ink-muted">Jump Lands In</span>
                <span className="font-mono text-sm font-bold text-zodiac">
                  {speedCalc.jumpLandingTicks} ticks
                </span>
              </div>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {SPEED_CT_RULES.map((rule) => (
              <article key={rule.id} className="fft-panel space-y-1.5 p-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-sm font-bold text-ink">{rule.title}</h3>
                  <span className="fft-pill fft-pill-azure">{rule.badge}</span>
                </div>
                <p className="font-mono text-[11px] font-bold text-azure">{rule.formula}</p>
                <p className="text-ink-secondary">{rule.summary}</p>
                <p className="text-[11px] text-ink-muted">
                  <strong className="text-ink">Tip:</strong> {rule.practicalTip}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. COMPLETE 32-ENTRY WEAPON CLASS & SKILL DAMAGE FORMULA DIRECTORY
         ===================================================================== */}
      <section
        id="mech-weapon-formulas"
        className="fft-window scroll-mt-36 overflow-hidden lg:scroll-mt-24"
      >
        <div className="fft-window-header px-5 py-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zodiac dark:text-amber-300">
                PA = PHYSICAL ATTACK · MA = MAGICK ATTACK · WP = WEAPON POWER
              </p>
              <h2 className="font-display text-lg font-bold text-ink dark:text-white">
                <Swords className="mr-1.5 inline h-4 w-4 text-zodiac" aria-hidden="true" />
                Complete Weapon Class &amp; Skill Damage Formulas ({filteredWeapons.length}/32)
              </h2>
            </div>
            <span className="fft-pill fft-pill-lion">All 21 Weapon Types + 11 Skills</span>
          </div>
        </div>

        <div className="space-y-3 p-4 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter weapon formula category">
              {WEAPON_FILTER_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={weaponCategory === tab.id}
                  onClick={() => setWeaponCategory(tab.id)}
                  className={
                    weaponCategory === tab.id
                      ? 'fft-btn-primary py-1 text-xs'
                      : 'fft-btn py-1 text-xs'
                  }
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="relative min-w-[210px] flex-1 sm:max-w-xs">
              <Search
                className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-ink-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                value={weaponQuery}
                onChange={(e) => setWeaponQuery(e.target.value)}
                placeholder="Search Knight's Sword, Magick Gun, Poles, Iaido..."
                aria-label="Filter weapon and skill formulas"
                className="fft-input py-1.5 pl-8 text-xs"
              />
            </div>
          </div>

          {filteredWeapons.length === 0 ? (
            <p className="fft-panel p-6 text-center text-ink-muted">
              No weapon or skill formulas matched “{weaponQuery}”. Try clearing the filter.
            </p>
          ) : (
            <div className="grid gap-3 md:grid-cols-2">
              {filteredWeapons.map((item) => (
                <article key={item.id} className="fft-panel space-y-1.5 p-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-sm font-bold text-ink">{item.name}</h3>
                    <span className="fft-pill fft-pill-zodiac">{item.primaryStats}</span>
                  </div>
                  <p className="font-mono text-[11px] font-bold text-azure">{item.formula}</p>
                  <p className="text-ink-secondary">{item.plainEnglish}</p>
                  <p className="text-[11px] text-ink-muted">
                    <strong className="text-ink">Modifiers:</strong> {item.modifiersNote}
                  </p>
                  {item.editionNote && (
                    <p className="rounded border fft-divider bg-canvas px-2 py-1 text-[11px] font-medium text-zodiac">
                      {item.editionNote}
                    </p>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* =====================================================================
          5. EVASION, FACING, STEAL, POACH, DELEVELING & JP DELTAS
         ===================================================================== */}
      <section
        id="mech-evasion-steal"
        className="fft-window scroll-mt-36 overflow-hidden lg:scroll-mt-24"
      >
        <div className="fft-window-header px-5 py-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zodiac dark:text-amber-300">
                FACING · STEAL ODDS · POACH 7/8 VS 1/8 · DELEVELING
              </p>
              <h2 className="font-display text-lg font-bold text-ink dark:text-white">
                <Shield className="mr-1.5 inline h-4 w-4 text-zodiac" aria-hidden="true" />
                Evasion, Stealing, Poaching, Deleveling &amp; JP Deltas
              </h2>
            </div>
          </div>
        </div>

        <div className="space-y-3 p-4 text-xs">
          <div className="rounded-md border border-amber-600/45 bg-amber-500/10 p-3 text-ink-secondary">
            <strong className="inline-flex items-center gap-1 font-bold text-zodiac">
              <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
              Ivalice Chronicles Enhanced Deleveling Trap Warning:
            </strong>{' '}
            Never step onto a Degenerator trap as a <strong>Chemist</strong> in Enhanced Mode — built-in Treasure Hunter digs up the buried item and turns the trap off for the rest of the battle. Level down in <strong>Bard</strong> (male) or <strong>Dancer</strong> (female) without Treasure Hunter equipped.
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {TACTICAL_SYSTEM_CARDS.map((card) => (
              <article key={card.id} className="fft-panel space-y-1.5 p-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-sm font-bold text-ink">{card.title}</h3>
                  <span className="fft-pill fft-pill-lion">{card.badge}</span>
                </div>
                <p className="font-mono text-[11px] font-bold text-azure">{card.formula}</p>
                <p className="text-ink-secondary">{card.summary}</p>
                <p className="text-[11px] text-ink-muted">
                  <strong className="text-ink">Tip:</strong> {card.practicalTip}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. THE IVALICE CHRONICLES PATCH TIMELINE & ENHANCED BALANCE NOTES
         ===================================================================== */}
      <section
        id="mech-ic-patches"
        className="fft-window scroll-mt-36 overflow-hidden lg:scroll-mt-24"
      >
        <div className="fft-window-header px-5 py-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zodiac dark:text-amber-300">
                SEP 30, 2025 LAUNCH → UPDATE v1.5.2 (JUL 23, 2026)
              </p>
              <h2 className="font-display text-lg font-bold text-ink dark:text-white">
                <Wrench className="mr-1.5 inline h-4 w-4 text-zodiac" aria-hidden="true" />
                The Ivalice Chronicles Official Patches &amp; Enhanced Balance Notes
              </h2>
            </div>
            <span className="fft-pill fft-pill-zodiac">6 Verified Patches</span>
          </div>
        </div>

        <div className="space-y-4 p-4 text-xs">
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {IVALICE_CHRONICLES_PATCHES.map((patch) => (
              <article key={patch.id} className="fft-panel space-y-1.5 p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="fft-pill fft-pill-azure">{patch.version}</span>
                  <span className="font-mono text-[11px] text-ink-muted">{patch.date}</span>
                </div>
                <h3 className="font-display text-sm font-bold text-ink">{patch.headline}</h3>
                <p className="text-ink-secondary">{patch.details}</p>
              </article>
            ))}
          </div>

          <div className="space-y-2">
            <h3 className="font-display text-sm font-bold text-ink">
              Enhanced Mode Character, Ability &amp; Difficulty Adjustments
            </h3>
            <div className="grid gap-3 md:grid-cols-2">
              {ENHANCED_CHARACTER_BALANCE_NOTES.map((note) => (
                <article key={note.id} className="fft-panel space-y-1 p-3">
                  <h4 className="font-display text-xs font-bold text-ink">{note.topic}</h4>
                  <p className="text-ink-secondary">{note.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
