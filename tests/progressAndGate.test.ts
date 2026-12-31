import { describe, expect, it } from 'vitest';
import {
  ALL_PROGRESS_IDS,
  evaluateGate,
  getPlaystyleIds,
  getPlaystyleSummary,
  getProgressLabel,
  PLATINUM_IDS,
  STORY_IDS,
  TRUE_100_IDS,
} from '../src/data/progressIds';
import { WALKTHROUGH_STEPS_META } from '../src/data/walkthroughMeta';

describe('FFT Progress IDs & Soft-Lock / Missable Gate Evaluation', () => {
  it('enforces Story <= Platinum <= True 100% subset invariant with unique IDs', () => {
    const storySet = new Set(STORY_IDS);
    const platSet = new Set(PLATINUM_IDS);
    const fullSet = new Set(TRUE_100_IDS);

    expect(fullSet.size).toBe(ALL_PROGRESS_IDS.length);
    expect(STORY_IDS.length).toBeLessThan(PLATINUM_IDS.length);
    expect(PLATINUM_IDS.length).toBeLessThan(TRUE_100_IDS.length);

    for (const id of storySet) expect(platSet.has(id)).toBe(true);
    for (const id of platSet) expect(fullSet.has(id)).toBe(true);
  });

  it('computes playstyle summary percentages accurately', () => {
    expect(getPlaystyleSummary('100%', {}).percent).toBe(0);
    const allStory = Object.fromEntries(getPlaystyleIds('story').map((id) => [id, true]));
    expect(getPlaystyleSummary('story', allStory).percent).toBe(100);
  });

  it('guards Nelveska Temple Pillars and Limberry Genji steals via PreCutoffGates', () => {
    const nelveskaStep = WALKTHROUGH_STEPS_META.find((s) => s.gate?.id === 'gate-nelveska');
    expect(nelveskaStep?.gate).toBeDefined();
    expect(evaluateGate(nelveskaStep!.gate!, '100%', {}).isSafe).toBe(false);

    const allChecked = Object.fromEntries(
      nelveskaStep!.gate!.requiredCheckIds.map((id) => [id, true]),
    );
    expect(evaluateGate(nelveskaStep!.gate!, '100%', allChecked).isSafe).toBe(true);
  });

  it('resolves spoiler-safe labels without leaking Lucavi identities', () => {
    for (const step of WALKTHROUGH_STEPS_META) {
      const label = getProgressLabel(step.checkId, true);
      expect(label).not.toMatch(/Belias|Zalera|Adrammelech|Hashmal|Altima/i);
    }
  });
});
