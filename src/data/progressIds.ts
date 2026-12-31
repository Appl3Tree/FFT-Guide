import {
  ERRAND_META,
  JOB_META,
  MIDLIGHT_META,
  RECRUIT_META,
} from './referenceMeta';
import { ACHIEVEMENTS } from './trophiesAndEditions';
import { WALKTHROUGH_STEPS_META } from './walkthroughMeta';
import type {
  GateEvaluation,
  PlaystyleMode,
  StepPickup,
  StepPonrGate,
} from '../types/guide';

function dedupe(ids: readonly string[]): readonly string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const id of ids) {
    if (!seen.has(id)) {
      seen.add(id);
      out.push(id);
    }
  }
  return out;
}

const PICKUP_BY_ID = new Map<string, StepPickup>();
const ROUTE_PICKUP_IDS: string[] = [];
for (const step of WALKTHROUGH_STEPS_META) {
  for (const p of step.pickups) {
    if (!PICKUP_BY_ID.has(p.id)) {
      PICKUP_BY_ID.set(p.id, p);
      if (p.id.startsWith('pickup-')) {
        ROUTE_PICKUP_IDS.push(p.id);
      }
    }
  }
}

export const ROUTE_EVENT_IDS: readonly string[] = dedupe(ROUTE_PICKUP_IDS);

export const ALL_PROGRESS_IDS: readonly string[] = dedupe([
  ...WALKTHROUGH_STEPS_META.map((s) => s.checkId),
  ...ROUTE_EVENT_IDS,
  ...JOB_META.map((j) => j.checkId),
  ...MIDLIGHT_META.map((m) => m.checkId),
  ...RECRUIT_META.map((r) => r.checkId),
  ...ERRAND_META.map((e) => e.checkId),
  ...ACHIEVEMENTS.map((a) => a.checkId),
]);

export const PROGRESS_ID_SET: ReadonlySet<string> = new Set(ALL_PROGRESS_IDS);
export const TOTAL_TRACKABLES: number = ALL_PROGRESS_IDS.length;

// Strict subset invariant: Story <= Platinum <= True 100%
export const STORY_IDS: readonly string[] = dedupe([
  ...WALKTHROUGH_STEPS_META.map((s) => s.checkId),
  ...ROUTE_EVENT_IDS,
  ...RECRUIT_META.filter((r) => !/luso|balthier/i.test(r.checkId)).map((r) => r.checkId),
]);

export const PLATINUM_IDS: readonly string[] = dedupe([
  ...STORY_IDS,
  ...JOB_META.filter((j) => j.checkId !== 'job-dark-knight' && j.checkId !== 'job-onion-knight').map((j) => j.checkId),
  ...MIDLIGHT_META.map((m) => m.checkId),
  ...ERRAND_META.map((e) => e.checkId),
  ...ACHIEVEMENTS.map((a) => a.checkId),
]);

export const TRUE_100_IDS: readonly string[] = ALL_PROGRESS_IDS;

export const PLAYSTYLE_META: Record<
  PlaystyleMode,
  { readonly label: string; readonly shortLabel: string; readonly tagline: string }
> = {
  story: {
    label: 'Story & Zero-Missables',
    shortLabel: 'Story Safe',
    tagline:
      'All 20 Chapter 1–4 stops, Riovanes/Nelveska/Genji/Zodiark safety & core secret characters',
  },
  platinum: {
    label: 'Platinum / 50 IC Trophies',
    shortLabel: 'Platinum (50)',
    tagline:
      'All 20 Standard Jobs, Midlight’s Deep 10F, 96 Errands & all 50 Ivalice Chronicles Trophies',
  },
  '100%': {
    label: 'True 100% All-Editions',
    shortLabel: 'True 100%',
    tagline:
      'Everything in Platinum plus War of the Lions Dark Knight, Onion Knight, Luso & Balthier',
  },
};

export function getPlaystyleIds(mode: PlaystyleMode): readonly string[] {
  if (mode === 'story') return STORY_IDS;
  if (mode === 'platinum') return PLATINUM_IDS;
  return TRUE_100_IDS;
}

export function getPlaystyleSummary(
  mode: PlaystyleMode,
  checked: Record<string, boolean>,
): { completed: number; total: number; percent: number } {
  const ids = getPlaystyleIds(mode);
  let completed = 0;
  for (const id of ids) {
    if (checked[id] === true) completed += 1;
  }
  const total = ids.length;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
  return { completed, total, percent };
}

export function evaluateGate(
  gate: StepPonrGate,
  playstyle: PlaystyleMode,
  checked: Record<string, boolean>,
): GateEvaluation {
  const scopedSet = new Set(getPlaystyleIds(playstyle));
  const remainingIds: string[] = [];
  const completedIds: string[] = [];

  for (const id of gate.requiredCheckIds) {
    if (!scopedSet.has(id)) continue;
    if (checked[id] === true) completedIds.push(id);
    else remainingIds.push(id);
  }

  return {
    gateId: gate.id,
    remainingIds,
    completedIds,
    totalScoped: remainingIds.length + completedIds.length,
    isSafe: remainingIds.length === 0,
  };
}

const STEP_BY_CHECK = new Map(WALKTHROUGH_STEPS_META.map((s) => [s.checkId, s]));
const ACH_BY_CHECK = new Map(ACHIEVEMENTS.map((a) => [a.checkId, a]));
const REF_LABEL_BY_CHECK = new Map<string, string>([
  ...JOB_META.map((j): [string, string] => [j.checkId, j.label]),
  ...MIDLIGHT_META.map((m): [string, string] => [m.checkId, m.label]),
  ...RECRUIT_META.map((r): [string, string] => [r.checkId, r.label]),
  ...ERRAND_META.map((e): [string, string] => [e.checkId, e.label]),
]);

export function getProgressLabel(id: string, spoilerSafe = true): string {
  const step = STEP_BY_CHECK.get(id);
  if (step) {
    const title = !spoilerSafe && step.spoilerTitle ? step.spoilerTitle : step.title;
    return `Stop #${String(step.order).padStart(2, '0')}: ${title}`;
  }
  const ref = REF_LABEL_BY_CHECK.get(id);
  if (ref) return ref;
  const ach = ACH_BY_CHECK.get(id);
  if (ach) return `Trophy: ${ach.name}`;
  const pickup = PICKUP_BY_ID.get(id);
  if (pickup) {
    return !spoilerSafe && pickup.spoilerLabel ? pickup.spoilerLabel : pickup.label;
  }
  return id.replace(/[-_]+/g, ' ');
}
