import {
  lazy,
  Suspense,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react';
import {
  AlertTriangle,
  Layers,
  Loader2,
  RotateCcw,
  Search,
  Sparkles,
  Swords,
} from 'lucide-react';
import { useTargetHighlight } from '../../hooks/useTargetHighlight';
import type {
  BraveFaithRule,
  EditionMode,
  FftJobEntry,
  MetaComboEntry,
  NavigationTarget,
} from '../../types/guide';
import { CheckBoxRow } from '../ui/CheckBoxRow';
import { JobTreeAndBraveFaithSchematic } from '../ui/JobTreeAndBraveFaithSchematic';

export interface JobsAndMechanicsViewProps {
  checked: Record<string, boolean>;
  onToggleChecked: (id: string, value?: boolean) => void;
  spoilerSafe: boolean;
  editionMode: EditionMode;
  onNavigate: (target: NavigationTarget) => void;
  targetId?: string;
  subTab?: string;
  navNonce?: number;
}

type JobsTab = 'jobs' | 'combos' | 'mechanics';

const DEEP_MECHANICS_TARGETS = new Set([
  'mech-brave-faith',
  'mech-zodiac-sim',
  'mech-speed-ct',
  'mech-weapon-formulas',
  'mech-evasion-steal',
  'mech-ic-patches',
]);

const LazyBattleMechanicsDeepPanel = lazy(() =>
  import('./BattleMechanicsDeepPanel').then((m) => ({
    default: m.BattleMechanicsDeepPanel,
  })),
);

function normalizeSubTab(raw?: string): JobsTab {
  if (raw === 'combos') return 'combos';
  if (raw === 'mechanics') return 'mechanics';
  return 'jobs';
}

export function JobsAndMechanicsView({
  checked,
  onToggleChecked,
  spoilerSafe,
  editionMode,
  onNavigate,
  targetId,
  subTab,
  navNonce,
}: JobsAndMechanicsViewProps) {
  const [activeTab, setActiveTab] = useState<JobsTab>(() => normalizeSubTab(subTab));
  const [jobs, setJobs] = useState<readonly FftJobEntry[] | null>(null);
  const [combos, setCombos] = useState<readonly MetaComboEntry[] | null>(null);
  const [rules, setRules] = useState<readonly BraveFaithRule[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [reloadTick, setReloadTick] = useState(0);
  const [query, setQuery] = useState('');

  const tabBaseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setError(false);
    import('../../data/jobsAndMechanics')
      .then((m) => {
        if (!alive) return;
        setJobs(m.FFT_JOBS);
        setCombos(m.META_COMBOS);
        setRules(m.BRAVE_FAITH_RULES);
        setLoading(false);
      })
      .catch(() => {
        if (alive) {
          setError(true);
          setLoading(false);
        }
      });
    return () => {
      alive = false;
    };
  }, [reloadTick]);

  useEffect(() => {
    if (subTab) setActiveTab(normalizeSubTab(subTab));
    if (targetId) {
      setQuery('');
      if (targetId.startsWith('combo-')) setActiveTab('combos');
      else if (targetId.startsWith('rule-') || DEEP_MECHANICS_TARGETS.has(targetId)) {
        setActiveTab('mechanics');
      } else if (targetId.startsWith('job-')) setActiveTab('jobs');
    }
  }, [subTab, targetId, navNonce]);

  const isDeepTarget = Boolean(targetId && DEEP_MECHANICS_TARGETS.has(targetId));
  useTargetHighlight(targetId, navNonce, !loading && !error && !isDeepTarget);

  const filteredJobs = useMemo(() => {
    if (!jobs) return [];
    const q = query.trim().toLowerCase();
    return jobs.filter((j) => {
      if (!q) return true;
      return `${j.name} ${j.ps1Name ?? ''} ${j.prerequisites} ${j.commandSkill} ${j.standoutAbilities} ${j.buildTip}`
        .toLowerCase()
        .includes(q);
    });
  }, [jobs, query]);

  const stdDone = useMemo(
    () =>
      jobs
        ? jobs.filter(
            (j) => j.availability === 'All Versions' && checked[j.checkId] === true,
          ).length
        : 0,
    [jobs, checked],
  );

  const tabs: readonly { id: JobsTab; label: string }[] = [
    { id: 'jobs', label: `20+2 Job Tree (${stdDone}/20 Standard)` },
    { id: 'combos', label: '6 Top Builds' },
    { id: 'mechanics', label: 'Brave, Faith & Battle Mechanics' },
  ];

  function handleTabKeyDown(e: KeyboardEvent<HTMLButtonElement>, idx: number) {
    let nextIdx = idx;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = tabs.length - 1;
    else return;
    e.preventDefault();
    setActiveTab(tabs[nextIdx].id);
    tabRefs.current[nextIdx]?.focus();
  }

  return (
    <div className="space-y-5">
      <section className="fft-window overflow-hidden">
        <div className="fft-window-header px-5 py-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-zodiac dark:text-amber-300">
                JOB UNLOCKS · TOP BUILDS · 4:1 BRAVERY / FAITH RULES
              </p>
              <h1 className="font-display text-2xl font-bold text-ink dark:text-white">
                Jobs, Builds &amp; Tactical Mechanics
              </h1>
            </div>
            <span className="fft-pill fft-pill-zodiac">
              {editionMode === 'wotl'
                ? 'War of the Lions Active: Dark Knight & Onion Knight Available'
                : 'The Ivalice Chronicles / PS1 Active: 20 Standard Jobs (Dark/Onion Knight in War of the Lions)'}
            </span>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 p-4">
          <div role="tablist" aria-label="Jobs and Mechanics sections" className="flex flex-wrap gap-2">
            {tabs.map((tab, idx) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  id={`${tabBaseId}-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls={`${tabBaseId}-panel-${tab.id}`}
                  tabIndex={active ? 0 : -1}
                  onClick={() => setActiveTab(tab.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={active ? 'fft-btn-primary py-1.5 text-xs' : 'fft-btn py-1.5 text-xs'}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
          {activeTab === 'jobs' && (
            <div className="relative min-w-[200px] flex-1 sm:max-w-xs">
              <Search
                className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-ink-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter Arithmetician, Ninja, Shirahadori..."
                aria-label="Filter jobs"
                className="fft-input py-1.5 pl-8 text-xs"
              />
            </div>
          )}
        </div>
      </section>

      {loading ? (
        <div className="fft-window flex items-center justify-center gap-2 p-10 text-sm text-ink-muted">
          <Loader2 className="h-4 w-4 animate-spin text-zodiac" aria-hidden="true" />
          <span>Loading FFT Job Tree &amp; Mechanics...</span>
        </div>
      ) : error ? (
        <div className="fft-window flex flex-col items-center gap-3 p-8 text-sm">
          <p className="text-ponr">Could not load Jobs &amp; Mechanics.</p>
          <button type="button" onClick={() => setReloadTick((n) => n + 1)} className="fft-btn text-xs">
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Retry</span>
          </button>
        </div>
      ) : (
        <>
          {activeTab === 'jobs' && (
            <div
              id={`${tabBaseId}-panel-jobs`}
              role="tabpanel"
              aria-labelledby={`${tabBaseId}-tab-jobs`}
              className="space-y-4"
            >
              <div className="fft-window p-4">
                <JobTreeAndBraveFaithSchematic
                  checked={checked}
                  spoilerSafe={spoilerSafe}
                  onNavigate={onNavigate}
                />
              </div>

              <div className="grid gap-3 lg:grid-cols-2">
                {filteredJobs.map((job) => {
                  const wotlOnly = job.availability === 'War of the Lions ONLY';
                  return (
                    <article
                      key={job.id}
                      id={job.id}
                      className="fft-window scroll-mt-36 space-y-2 p-4 text-xs lg:scroll-mt-24"
                    >
                      <CheckBoxRow
                        id={`chk-${job.checkId}`}
                        checked={checked[job.checkId] === true}
                        onToggle={() => onToggleChecked(job.checkId)}
                        monoTag={`TIER ${job.tier} · ${job.sexLimit.toUpperCase()}`}
                        label={job.ps1Name ? `${job.name} (PS1: ${job.ps1Name})` : job.name}
                        badge={
                          <span
                            className={`fft-pill ${
                              wotlOnly ? 'fft-pill-violet' : 'fft-pill-zodiac'
                            }`}
                          >
                            {wotlOnly ? 'War of the Lions Only' : job.commandSkill}
                          </span>
                        }
                        subtitle={`Prerequisites: ${job.prerequisites}`}
                      />
                      <p className="text-ink-secondary">
                        <strong className="text-ink">
                          <Layers className="mr-1 inline h-3.5 w-3.5 text-zodiac" aria-hidden="true" />
                          Standout Abilities:
                        </strong>{' '}
                        {job.standoutAbilities}
                      </p>
                      <p className="text-ink-secondary">
                        <strong className="text-azure">Tactical Tip:</strong> {job.buildTip}
                      </p>
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'combos' && (
            <div
              id={`${tabBaseId}-panel-combos`}
              role="tabpanel"
              aria-labelledby={`${tabBaseId}-tab-combos`}
              className="grid gap-4 lg:grid-cols-2"
            >
              {(combos ?? []).map((cb) => (
                <article
                  key={cb.id}
                  id={cb.id}
                  className="fft-window scroll-mt-36 space-y-2 p-4 text-xs lg:scroll-mt-24"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="font-display text-base font-bold text-ink">
                      <Swords className="mr-1.5 inline h-4 w-4 text-lion" aria-hidden="true" />
                      {cb.name}
                    </h2>
                    <span className="fft-pill fft-pill-lion">{cb.jobs}</span>
                  </div>
                  <p className="text-ink-secondary">
                    <strong className="text-ink">Setup:</strong> {cb.setup}
                  </p>
                  <p className="text-ink-secondary">
                    <strong className="text-emerald-acc">Why It Dominates:</strong> {cb.whyItBreaks}
                  </p>
                </article>
              ))}
            </div>
          )}

          {activeTab === 'mechanics' && (
            <div
              id={`${tabBaseId}-panel-mechanics`}
              role="tabpanel"
              aria-labelledby={`${tabBaseId}-tab-mechanics`}
              className="space-y-3"
            >
              <div className="rounded-md border border-red-600/50 bg-red-500/10 p-3.5 text-xs text-ink-secondary">
                <strong className="inline-flex items-center gap-1 font-bold text-ponr">
                  <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                  Permanent Desertion Warning:
                </strong>{' '}
                Recruits can leave for good if their permanent Bravery drops to <strong>5 or lower</strong>{' '}
                or their permanent Faith reaches <strong>95 or higher</strong> (<strong>94</strong> is the highest safe permanent Faith; 85–94 gives warnings). Keeping permanent Faith at{' '}
                <strong>93 or lower</strong>{' '}
                leaves room for one +4 boost during battle (+1 permanent). Keep your Treasure Hunter
                around <strong>10–16 Bravery</strong>. Ramza never leaves, even at 97 Bravery and Faith.
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                {(rules ?? []).map((r) => (
                  <article
                    key={r.id}
                    id={r.id}
                    className="fft-window scroll-mt-36 space-y-1.5 p-4 text-xs lg:scroll-mt-24"
                  >
                    <h2 className="font-display text-base font-bold text-ink">
                      <Sparkles className="mr-1.5 inline h-4 w-4 text-zodiac" aria-hidden="true" />
                      {r.topic}
                    </h2>
                    <p className="font-mono text-xs font-bold text-azure">{r.formula}</p>
                    <p className="text-ink-secondary">{r.detail}</p>
                  </article>
                ))}
              </div>
              <Suspense
                fallback={
                  <div className="fft-window flex items-center justify-center gap-2 p-8 text-xs text-ink-muted">
                    <Loader2 className="h-4 w-4 animate-spin text-zodiac" aria-hidden="true" />
                    <span>Loading interactive Battle Mechanics &amp; Formula Reference...</span>
                  </div>
                }
              >
                <LazyBattleMechanicsDeepPanel
                  editionMode={editionMode}
                  targetId={isDeepTarget ? targetId : undefined}
                  navNonce={navNonce}
                />
              </Suspense>
            </div>
          )}
        </>
      )}
    </div>
  );
}
