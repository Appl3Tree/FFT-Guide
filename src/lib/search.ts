import { ACHIEVEMENTS, EDITION_DELTAS } from '../data/trophiesAndEditions';
import { WALKTHROUGH_STEPS } from '../data/walkthrough';
import type { SearchDocument } from '../types/guide';
import { resolveSpoilerText } from './spoiler';

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

const CORE_DOCUMENTS: readonly SearchDocument[] = [
  ...WALKTHROUGH_STEPS.map((step): SearchDocument => ({
    id: step.id,
    kind: 'step',
    title: `Stop #${String(step.order).padStart(2, '0')}: ${step.title}`,
    spoilerTitle: step.spoilerTitle
      ? `Stop #${String(step.order).padStart(2, '0')}: ${step.spoilerTitle}`
      : undefined,
    subtitle: `${step.location} · ${step.summary}`,
    spoilerSubtitle: step.spoilerSummary
      ? `${step.location} · ${step.spoilerSummary}`
      : undefined,
    view: 'walkthrough',
    targetId: step.id,
    badge: step.chapter.toUpperCase(),
    keywords: `${step.id} stop ${step.order} ${step.location} ${step.ps1Location ?? ''} ${step.title} ${step.summary} ${step.pickups.map((p) => p.label).join(' ')}`.toLowerCase(),
  })),
  ...ACHIEVEMENTS.map((ach): SearchDocument => ({
    id: ach.id,
    kind: 'achievement',
    title: `Trophy: ${ach.name}`,
    subtitle: ach.spoilerSafeTip ?? `${ach.description} — ${ach.roadmapTip}`,
    spoilerSubtitle: ach.spoilerSafeTip ? `${ach.description} — ${ach.roadmapTip}` : undefined,
    view: 'trophies',
    subTab: 'trophies',
    targetId: ach.id,
    badge: ach.grade.toUpperCase(),
    keywords: `${ach.id} ${ach.name} ${ach.spoilerSafeTip ?? ach.description} ${ach.cutoffNote ?? ''}`.toLowerCase(),
  })),
  ...EDITION_DELTAS.map((ed): SearchDocument => ({
    id: ed.id,
    kind: 'edition',
    title: ed.topic,
    subtitle: ed.impact,
    view: 'trophies',
    subTab: 'editions',
    targetId: ed.id,
    badge: 'EDITION',
    keywords: `${ed.id} edition patch ${ed.topic} ${ed.ivaliceChronicles} ${ed.warOfTheLions} ${ed.ps1Classic}`.toLowerCase(),
  })),
];

export const SEARCH_DOCUMENTS: readonly SearchDocument[] = CORE_DOCUMENTS;

const extraDocsByKey = new Map<string, SearchDocument>();
const extraSpoilerKeywords = new Map<string, string>();

const CORE_SPOILER_KEYWORDS: Record<string, string> = {};
for (const step of WALKTHROUGH_STEPS) {
  const sp = [
    step.spoilerTitle ?? '',
    step.spoilerSummary ?? '',
    ...(step.bosses ?? []).map((b) => `${b.spoilerName ?? ''} ${b.spoilerTactics ?? ''}`),
    ...step.pickups.map((p) => p.spoilerLabel ?? ''),
  ]
    .join(' ')
    .trim();
  if (sp) CORE_SPOILER_KEYWORDS[`step:${step.id}`] = sp.toLowerCase();
}
for (const ach of ACHIEVEMENTS) {
  if (ach.spoilerSafeTip) {
    CORE_SPOILER_KEYWORDS[`achievement:${ach.id}`] =
      `${ach.description} ${ach.roadmapTip}`.toLowerCase();
  }
}

export function registerExtraSearchDocuments(
  docs: readonly SearchDocument[],
  spoilerKeywordsMap?: Record<string, string>,
): void {
  for (const doc of docs) {
    const key = `${doc.kind}:${doc.id}`;
    extraDocsByKey.set(key, doc);
    if (spoilerKeywordsMap && spoilerKeywordsMap[doc.id]) {
      extraSpoilerKeywords.set(key, spoilerKeywordsMap[doc.id].toLowerCase());
    }
  }
}

export function getAllSearchDocuments(): readonly SearchDocument[] {
  return [...CORE_DOCUMENTS, ...extraDocsByKey.values()];
}

export function getSearchCatalogCount(): number {
  return CORE_DOCUMENTS.length + extraDocsByKey.size;
}

export function searchDocuments(
  rawQuery: string,
  spoilerSafe = true,
  limit = 24,
): SearchDocument[] {
  const all = getAllSearchDocuments();
  const q = normalize(rawQuery);
  if (!q) return all.slice(0, limit);

  const tokens = q.split(' ').filter(Boolean);
  const scored: { doc: SearchDocument; score: number }[] = [];

  for (const doc of all) {
    const key = `${doc.kind}:${doc.id}`;
    const title = resolveSpoilerText(doc.title, doc.spoilerTitle, spoilerSafe, false);
    const subtitle = resolveSpoilerText(doc.subtitle, doc.spoilerSubtitle, spoilerSafe, false);
    const spoilerExtra = spoilerSafe
      ? ''
      : `${CORE_SPOILER_KEYWORDS[key] ?? ''} ${extraSpoilerKeywords.get(key) ?? ''}`;
    const normTitle = normalize(title);
    const hay = normalize(`${title} ${subtitle} ${doc.keywords} ${spoilerExtra}`);

    let matchedAll = true;
    for (const tok of tokens) {
      if (!hay.includes(tok)) {
        matchedAll = false;
        break;
      }
    }
    if (!matchedAll) continue;

    let score = 10;
    if (normTitle === q) score += 120;
    else if (normTitle.startsWith(q)) score += 70;
    else if (normTitle.includes(q)) score += 45;
    if (doc.kind === 'step' || doc.kind === 'job' || doc.kind === 'recruit') score += 5;

    scored.push({ doc, score });
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.doc);
}
