import { useMemo, useRef, type KeyboardEvent } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Compass,
  Layers,
  ScrollText,
  Sparkles,
  StickyNote,
  Swords,
  Trophy,
  Users,
} from 'lucide-react';
import { BESTIARY_META } from '../../data/bestiaryMeta';
import { ITEMS_META } from '../../data/itemsMeta';
import {
  evaluateGate,
  getPlaystyleSummary,
  PLAYSTYLE_META,
} from '../../data/progressIds';
import {
  ERRAND_META,
  JOB_META,
  MIDLIGHT_META,
  RECRUIT_META,
} from '../../data/referenceMeta';
import { ACHIEVEMENTS } from '../../data/trophiesAndEditions';
import { WALKTHROUGH_STEPS_META } from '../../data/walkthroughMeta';
import type {
  EditionMode,
  NavigationTarget,
  PlaystyleMode,
} from '../../types/guide';
import { SpoilerText } from '../SpoilerText';
import { JobTreeAndBraveFaithSchematic } from '../ui/JobTreeAndBraveFaithSchematic';
import { MidlightDeepAndNelveskaSchematic } from '../ui/MidlightDeepAndNelveskaSchematic';
import { WarOfTheLionsCrest } from '../ui/WarOfTheLionsCrest';

export interface DuraiHubViewProps {
  checked: Record<string, boolean>;
  spoilerSafe: boolean;
  editionMode: EditionMode;
  onChangeEdition: (mode: EditionMode) => void;
  playstyle: PlaystyleMode;
  onChangePlaystyle: (mode: PlaystyleMode) => void;
  notesPreview: string;
  onOpenBackup: () => void;
  onNavigate: (target: NavigationTarget) => void;
}

const EDITION_OPTIONS: readonly {
  readonly id: EditionMode;
  readonly label: string;
  readonly note: string;
}[] = [
  {
    id: 'ivalice-chronicles',
    label: 'The Ivalice Chronicles (2025 / v1.5)',
    note: '50 Trophies (Enhanced) · Genji Stealable · Riovanes Retreat · 4 Sound Novels · NG+',
  },
  {
    id: 'wotl',
    label: 'War of the Lions (PSP / Mobile)',
    note: '+Dark Knight & Onion Knight · +Balthier & Luso · Agrias Birthday (Tynar Rouge)',
  },
  {
    id: 'ps1',
    label: 'Original PS1 (1997 / 1998)',
    note: 'Classic names (Priest/Wizard/Lancer) · Elmdore Genji Stealable (NA) · Hard Soft-Locks',
  },
];

export function DuraiHubView({
  checked,
  spoilerSafe,
  editionMode,
  onChangeEdition,
  playstyle,
  onChangePlaystyle,
  notesPreview,
  onOpenBackup,
  onNavigate,
}: DuraiHubViewProps) {
  const orderedSteps = useMemo(
    () => [...WALKTHROUGH_STEPS_META].sort((a, b) => a.order - b.order),
    [],
  );

  const activeStop = useMemo(
    () =>
      orderedSteps.find((s) => checked[s.checkId] !== true) ??
      orderedSteps[orderedSteps.length - 1],
    [orderedSteps, checked],
  );

  const allStopsComplete = orderedSteps.every((s) => checked[s.checkId] === true);

  const nextGate = useMemo(() => {
    for (const step of orderedSteps) {
      if (!step.gate) continue;
      const res = evaluateGate(step.gate, playstyle, checked);
      if (!res.isSafe) return { step, gate: step.gate, evaluation: res };
    }
    return null;
  }, [orderedSteps, playstyle, checked]);

  const summaries = useMemo(
    () => ({
      story: getPlaystyleSummary('story', checked),
      platinum: getPlaystyleSummary('platinum', checked),
      '100%': getPlaystyleSummary('100%', checked),
    }),
    [checked],
  );

  const stats = useMemo(
    () => ({
      stopsDone: orderedSteps.filter((s) => checked[s.checkId] === true).length,
      jobsDone: JOB_META.filter((j) => checked[j.checkId] === true).length,
      floorsDone: MIDLIGHT_META.filter((m) => checked[m.checkId] === true).length,
      recruitsDone: RECRUIT_META.filter((r) => checked[r.checkId] === true).length,
      errandsDone: ERRAND_META.filter((e) => checked[e.checkId] === true).length,
      achDone: ACHIEVEMENTS.filter((a) => checked[a.checkId] === true).length,
    }),
    [orderedSteps, checked],
  );

  const activeSummary = summaries[playstyle];
  const radioModes: readonly PlaystyleMode[] = ['story', 'platinum', '100%'];
  const radioRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function handleRadioKeyDown(e: KeyboardEvent<HTMLButtonElement>, idx: number) {
    let nextIdx = idx;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') nextIdx = (idx + 1) % radioModes.length;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp')
      nextIdx = (idx - 1 + radioModes.length) % radioModes.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = radioModes.length - 1;
    else return;
    e.preventDefault();
    onChangePlaystyle(radioModes[nextIdx]);
    radioRefs.current[nextIdx]?.focus();
  }

  return (
    <div className="space-y-5">
      {/* Hero Banner */}
      <section className="fft-window overflow-hidden">
        <div className="fft-window-header fft-window-header-hero px-5 py-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <WarOfTheLionsCrest className="h-14 w-14 shrink-0" />
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-300">
                  DURAI PAPERS CHRONICLE · IVALICE CHRONICLES / WAR OF THE LIONS / PS1
                </p>
                <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  Final Fantasy Tactics · 100% Tactical Companion
                </h1>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-amber-300/45 bg-stone-950/60 px-3 py-1 font-mono text-xs font-bold text-amber-200">
                {activeSummary.completed}/{activeSummary.total} ({activeSummary.percent}%)
              </span>
              <button
                type="button"
                onClick={() => onNavigate({ view: 'walkthrough', targetId: activeStop?.id })}
                className="fft-btn-primary text-xs"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>
                  {allStopsComplete
                    ? 'Review All 20 Stops'
                    : `Resume Stop #${String(activeStop?.order ?? 1).padStart(2, '0')} →`}
                </span>
              </button>
            </div>
          </div>
        </div>

        <div className="grid gap-4 p-5 lg:grid-cols-2">
          {/* Active Stop */}
          <div className="fft-panel flex flex-col justify-between gap-3 p-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`fft-pill ${activeStop?.chapter ?? 'ch-1'}`}>
                  {activeStop?.chapterTitle ?? 'Ch. 1'}
                </span>
                <span className="font-mono text-xs font-bold text-zodiac">
                  {allStopsComplete
                    ? 'CAMPAIGN COMPLETE · 20/20 STOPS'
                    : `ACTIVE STOP #${String(activeStop?.order ?? 1).padStart(2, '0')} OF 20`}
                </span>
              </div>
              <h2 className="font-display text-lg font-bold text-ink">
                <SpoilerText
                  safeText={activeStop?.title ?? 'Prologue'}
                  spoilerText={activeStop?.spoilerTitle}
                  spoilerSafe={spoilerSafe}
                />
              </h2>
              <p className="text-xs leading-relaxed text-ink-secondary">
                <SpoilerText
                  safeText={activeStop?.summary ?? ''}
                  spoilerText={activeStop?.spoilerSummary}
                  spoilerSafe={spoilerSafe}
                />
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t fft-divider pt-3">
              <span className="font-mono text-xs text-ink-muted">{activeStop?.location}</span>
              <button
                type="button"
                onClick={() => onNavigate({ view: 'walkthrough', targetId: activeStop?.id })}
                className="fft-btn-secondary py-1 text-xs"
              >
                Open Stop #{String(activeStop?.order ?? 1).padStart(2, '0')} →
              </button>
            </div>
          </div>

          {/* Next Soft-Lock / PONR Gate */}
          <div
            className={`flex flex-col justify-between gap-3 rounded-lg p-4 ${
              nextGate
                ? nextGate.gate.isPermanentPonr
                  ? 'fft-ponr-card'
                  : 'fft-gate-pending'
                : 'fft-gate-safe'
            }`}
          >
            {nextGate ? (
              <>
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`fft-pill ${
                        nextGate.gate.isPermanentPonr
                          ? 'recovery-permanent-missable'
                          : 'recovery-episode-gated'
                      }`}
                    >
                      <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                      {nextGate.gate.isPermanentPonr
                        ? 'PERMANENT MISSABLE / SOFT-LOCK GATE'
                        : 'RETENTION / CUTOFF GATE'}
                    </span>
                    <span className="font-mono text-xs font-bold text-ink">
                      Stop #{String(nextGate.step.order).padStart(2, '0')} ·{' '}
                      {nextGate.evaluation.remainingIds.length} Remaining
                    </span>
                  </div>
                  <h2 className="font-display text-lg font-bold text-ink">
                    <SpoilerText
                      safeText={nextGate.gate.title}
                      spoilerText={nextGate.gate.spoilerTitle}
                      spoilerSafe={spoilerSafe}
                    />
                  </h2>
                  <p className="text-xs leading-relaxed text-ink-secondary">
                    <SpoilerText
                      safeText={nextGate.gate.warning}
                      spoilerText={nextGate.gate.spoilerWarning}
                      spoilerSafe={spoilerSafe}
                    />
                  </p>
                </div>
                <div className="flex items-center justify-between gap-2 border-t fft-divider pt-3">
                  <span className="font-mono text-xs text-ink-muted">
                    {nextGate.evaluation.completedIds.length}/{nextGate.evaluation.totalScoped} cleared
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate({ view: 'walkthrough', targetId: nextGate.gate.id })}
                    className="fft-btn-primary py-1 text-xs"
                  >
                    Inspect Gate →
                  </button>
                </div>
              </>
            ) : (
              <div className="space-y-2">
                <span className="fft-pill recovery-revisitable">All Soft-Lock &amp; Cutoff Gates Safe</span>
                <h2 className="font-display text-lg font-bold text-ink">
                  Zero Unresolved Missables
                </h2>
                <p className="text-xs text-ink-secondary">
                  Mustadio retention, Riovanes prep, Nelveska Pillars, Elmdore Genji steals, Zodiark
                  learning, and pre-Orbonne Point of No Return backup are all cleared!
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Active Edition Switcher */}
      <section className="fft-window space-y-2.5 p-4 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-base font-bold text-ink">
            Active Edition Lens (Adapts Location Names &amp; Version Notes)
          </h2>
          <button
            type="button"
            onClick={() => onNavigate({ view: 'trophies', subTab: 'editions' })}
            className="fft-btn py-1 text-[11px]"
          >
            Full Edition Comparison →
          </button>
        </div>
        <div className="grid gap-2.5 md:grid-cols-3">
          {EDITION_OPTIONS.map((opt) => {
            const active = editionMode === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={active}
                onClick={() => onChangeEdition(opt.id)}
                className={`rounded-lg border p-3 text-left transition-colors ${
                  active
                    ? 'border-rose-700 bg-rose-500/10 dark:border-amber-400 dark:bg-amber-400/10'
                    : 'fft-panel hover:border-rose-700/60 dark:hover:border-amber-400/60'
                }`}
              >
                <span className="block font-display text-sm font-bold text-ink">{opt.label}</span>
                <span className="mt-1 block text-[11px] text-ink-secondary">{opt.note}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Playstyle Target Selector (WAI-ARIA roving radiogroup) */}
      <section className="fft-window space-y-3 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-base font-bold text-ink">
              Playstyle Completion Target
            </h2>
            <p className="text-xs text-ink-muted">Switch anytime — checked items never reset.</p>
          </div>
          <span className="font-mono text-xs font-bold text-zodiac">
            {activeSummary.completed} / {activeSummary.total} ({activeSummary.percent}%)
          </span>
        </div>

        <progress
          value={activeSummary.completed}
          max={Math.max(1, activeSummary.total)}
          aria-label={`${PLAYSTYLE_META[playstyle].label}: ${activeSummary.percent}% complete`}
          className="fft-progress"
        />

        <div role="radiogroup" aria-label="Choose playstyle scope" className="grid gap-3 md:grid-cols-3">
          {radioModes.map((mode, idx) => {
            const meta = PLAYSTYLE_META[mode];
            const sum = summaries[mode];
            const selected = playstyle === mode;
            return (
              <button
                key={mode}
                ref={(el) => {
                  radioRefs.current[idx] = el;
                }}
                type="button"
                role="radio"
                tabIndex={selected ? 0 : -1}
                aria-checked={selected}
                onClick={() => onChangePlaystyle(mode)}
                onKeyDown={(e) => handleRadioKeyDown(e, idx)}
                className={`flex flex-col justify-between gap-2 rounded-lg border p-3.5 text-left transition-colors ${
                  selected
                    ? 'border-rose-700 bg-rose-500/10 dark:border-amber-400 dark:bg-amber-400/10'
                    : 'fft-panel hover:border-rose-700/60 dark:hover:border-amber-400/60'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm font-bold text-ink">{meta.label}</span>
                    <span className="font-mono text-xs font-bold text-zodiac">
                      {sum.completed}/{sum.total}
                    </span>
                  </div>
                  <p className="text-xs text-ink-secondary">{meta.tagline}</p>
                </div>
                <progress
                  value={sum.completed}
                  max={Math.max(1, sum.total)}
                  aria-hidden="true"
                  className="fft-progress"
                />
              </button>
            );
          })}
        </div>
      </section>

      {/* Quick Category Progress Cards */}
      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: 'Chapters 1–4 Stops',
            value: `${stats.stopsDone}/20`,
            sub: 'Orbonne -> Airship Graveyard',
            icon: Compass,
            target: { view: 'walkthrough' as const },
          },
          {
            label: '20+2 Job Tree',
            value: `${stats.jobsDone}/${JOB_META.length}`,
            sub: 'Meta Combos & 4:1 Brave/Faith',
            icon: Layers,
            target: { view: 'jobs' as const },
          },
          {
            label: 'Midlight’s Deep',
            value: `${stats.floorsDone}/10`,
            sub: '40 Buried Relics & Zodiark',
            icon: Swords,
            target: { view: 'secrets' as const, subTab: 'midlight' },
          },
          {
            label: 'Secret Characters',
            value: `${stats.recruitsDone}/${RECRUIT_META.length}`,
            sub: 'Beowulf · Reis · Cloud · Byblos',
            icon: Users,
            target: { view: 'secrets' as const, subTab: 'recruits' },
          },
          {
            label: '96 Tavern Errands',
            value: `${stats.errandsDone}/6 Tiers`,
            sub: '16 Wonders · 31 Treasures · 4 Novels',
            icon: ScrollText,
            target: { view: 'errands' as const, subTab: 'errands' },
          },
          {
            label: 'Zodiac & 16 Monsters',
            value: '13 Signs · 48 Tiers',
            sub: 'Capricorn + Poach Recipes',
            icon: Sparkles,
            target: { view: 'errands' as const, subTab: 'zodiac' },
          },
          {
            label: 'Bestiary & Armory',
            value: `${BESTIARY_META.totalEntries} · ${ITEMS_META.totalEntries}`,
            sub: 'Nelveska II · Genji · Rare Poaches',
            icon: BookOpen,
            target: { view: 'codex' as const },
          },
          {
            label: '50 IC Trophies',
            value: `${stats.achDone}/${ACHIEVEMENTS.length}`,
            sub: '1,000G Xbox · Enhanced Mode',
            icon: Trophy,
            target: { view: 'trophies' as const },
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.label}
              type="button"
              onClick={() => onNavigate(card.target)}
              className="fft-window flex flex-col justify-between gap-2 p-4 text-left transition-colors hover:border-amber-500"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-sm font-bold text-ink">{card.label}</span>
                <Icon className="h-4 w-4 text-zodiac" aria-hidden="true" />
              </div>
              <p className="font-mono text-lg font-bold text-zodiac">{card.value}</p>
              <p className="text-[11px] text-ink-muted">{card.sub}</p>
            </button>
          );
        })}
      </section>

      {/* Run Notes Card */}
      <section className="fft-window flex flex-wrap items-center justify-between gap-3 p-4 text-xs">
        <div className="min-w-0 flex-1 space-y-1">
          <h2 className="flex items-center gap-1.5 font-display text-base font-bold text-ink">
            <StickyNote className="h-4 w-4 text-zodiac" aria-hidden="true" />
            <span>Durai Chronicle Run Notes</span>
          </h2>
          <p className="line-clamp-2 whitespace-pre-wrap text-ink-secondary">
            {notesPreview.trim() ||
              'Track your party Brave/Faith values, Nelveska Treasure Hunter unit, Midlight’s Deep exit tiles, or Poaching Den carcass counts here.'}
          </p>
        </div>
        <button type="button" onClick={onOpenBackup} className="fft-btn py-1.5 text-xs">
          Edit Notes / Backup
        </button>
      </section>

      {/* Verified Custom Inline SVG Schematics */}
      <section className="fft-window space-y-3 p-4">
        <h2 className="font-display text-base font-bold text-ink">
          20+2 Job Prerequisite Tree &amp; Brave/Faith Desertion Schematic
        </h2>
        <JobTreeAndBraveFaithSchematic
          checked={checked}
          spoilerSafe={spoilerSafe}
          onNavigate={onNavigate}
        />
      </section>

      <section className="fft-window space-y-3 p-4">
        <h2 className="font-display text-base font-bold text-ink">
          Midlight’s Deep 10 Floors &amp; Nelveska One-Time Pillars Schematic
        </h2>
        <MidlightDeepAndNelveskaSchematic
          checked={checked}
          spoilerSafe={spoilerSafe}
          onNavigate={onNavigate}
        />
      </section>
    </div>
  );
}
