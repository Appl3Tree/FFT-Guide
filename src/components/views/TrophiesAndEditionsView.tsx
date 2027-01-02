import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react';
import { Monitor, Search } from 'lucide-react';
import { ACHIEVEMENTS, EDITION_DELTAS } from '../../data/trophiesAndEditions';
import { useTargetHighlight } from '../../hooks/useTargetHighlight';
import type { AchievementGrade, NavigationTarget } from '../../types/guide';
import { SpoilerText } from '../SpoilerText';
import { CheckBoxRow } from '../ui/CheckBoxRow';
import { RecoveryBadge } from '../ui/RecoveryBadge';

export interface TrophiesAndEditionsViewProps {
  checked: Record<string, boolean>;
  onToggleChecked: (id: string, value?: boolean) => void;
  spoilerSafe: boolean;
  onNavigate: (target: NavigationTarget) => void;
  targetId?: string;
  subTab?: string;
  navNonce?: number;
}

type TrophyTab = 'trophies' | 'editions';
const TROPHY_GROUP_LABELS = {
  story: 'Story',
  'jobs-combat': 'Jobs & Combat',
  'errands-poach': 'Errands & Poaching',
  'endgame-chronicle': 'Chronicle & Endgame',
} as const;
type ScopeFilter = 'all' | keyof typeof TROPHY_GROUP_LABELS;

const GRADE_BADGE: Record<AchievementGrade, string> = {
  platinum: 'fft-pill-azure',
  gold: 'fft-pill-zodiac',
  silver: 'fft-pill-violet',
  bronze: 'fft-pill-lion',
};

function normalizeSubTab(raw?: string): TrophyTab {
  if (raw === 'editions') return 'editions';
  return 'trophies';
}

export function TrophiesAndEditionsView({
  checked,
  onToggleChecked,
  spoilerSafe,
  onNavigate,
  targetId,
  subTab,
  navNonce,
}: TrophiesAndEditionsViewProps) {
  const [activeTab, setActiveTab] = useState<TrophyTab>(() => normalizeSubTab(subTab));
  const [scopeFilter, setScopeFilter] = useState<ScopeFilter>('all');
  const [uncheckedOnly, setUncheckedOnly] = useState(false);
  const [query, setQuery] = useState('');

  const tabBaseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (subTab) setActiveTab(normalizeSubTab(subTab));
    if (targetId?.startsWith('delta-') || targetId?.startsWith('ed-')) {
      setActiveTab('editions');
    } else if (targetId?.startsWith('ach-')) {
      setActiveTab('trophies');
      setScopeFilter('all');
      setUncheckedOnly(false);
      setQuery('');
    }
  }, [subTab, targetId, navNonce]);

  useTargetHighlight(targetId, navNonce, true);

  const achDone = useMemo(
    () => ACHIEVEMENTS.filter((a) => checked[a.checkId] === true).length,
    [checked],
  );

  const filteredAchievements = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ACHIEVEMENTS.filter((a) => {
      if (scopeFilter !== 'all' && a.scope !== scopeFilter) return false;
      if (uncheckedOnly && checked[a.checkId] === true) return false;
      if (!q) return true;
      const safeHay = `${a.name} ${a.spoilerSafeTip ?? a.roadmapTip} ${a.cutoffNote ?? ''}`;
      const fullHay = spoilerSafe ? safeHay : `${safeHay} ${a.description} ${a.roadmapTip}`;
      return fullHay.toLowerCase().includes(q);
    });
  }, [scopeFilter, uncheckedOnly, checked, query, spoilerSafe]);

  const tabs: readonly { id: TrophyTab; label: string }[] = [
    { id: 'trophies', label: `50 Trophies (${achDone}/${ACHIEVEMENTS.length})` },
    { id: 'editions', label: 'The Ivalice Chronicles vs War of the Lions vs PS1' },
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
                THE BRAVE, THE FORGOTTEN · ENHANCED MODE TROPHIES · EDITION DIFFERENCES
              </p>
              <h1 className="font-display text-2xl font-bold text-ink dark:text-white">
                50 Trophies &amp; Edition Comparison
              </h1>
            </div>
            <span className="fft-pill fft-pill-zodiac">
              Enhanced Mode: 50 Trophies / 1,000G Xbox (Classic, War of the Lions &amp; PS1 have no built-in trophy list)
            </span>
          </div>
        </div>
        <div role="tablist" aria-label="Trophies and Editions sections" className="flex flex-wrap gap-2 p-4">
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
      </section>

      {activeTab === 'trophies' && (
        <div
          id={`${tabBaseId}-panel-trophies`}
          role="tabpanel"
          aria-labelledby={`${tabBaseId}-tab-trophies`}
          className="space-y-4"
        >
          <section className="fft-window space-y-3 p-4">
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Trophy scope filter">
              {(
                [
                  ['all', `All (${ACHIEVEMENTS.length})`],
                  ['story', TROPHY_GROUP_LABELS.story],
                  ['jobs-combat', TROPHY_GROUP_LABELS['jobs-combat']],
                  ['errands-poach', TROPHY_GROUP_LABELS['errands-poach']],
                  ['endgame-chronicle', TROPHY_GROUP_LABELS['endgame-chronicle']],
                ] as const
              ).map(([s, label]) => (
                <button
                  key={s}
                  type="button"
                  aria-pressed={scopeFilter === s}
                  onClick={() => setScopeFilter(s)}
                  className={scopeFilter === s ? 'fft-btn-primary py-1 text-xs' : 'fft-btn py-1 text-xs'}
                >
                  {label}
                </button>
              ))}
              <button
                type="button"
                aria-pressed={uncheckedOnly}
                onClick={() => setUncheckedOnly((p) => !p)}
                className={uncheckedOnly ? 'fft-btn-secondary py-1 text-xs' : 'fft-btn py-1 text-xs'}
              >
                Unchecked Only
              </button>
              <div className="relative min-w-[200px] flex-1">
                <Search
                  className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-ink-muted"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search Master of All Trades, Knight Errand, Goug..."
                  aria-label="Filter trophies"
                  className="fft-input py-1.5 pl-8 text-xs"
                />
              </div>
            </div>
          </section>

          <div className="grid gap-3 md:grid-cols-2">
            {filteredAchievements.map((ach) => {
              const isSpoiler = Boolean(ach.spoilerSafeTip);
              return (
                <article
                  key={ach.id}
                  id={ach.id}
                  className="fft-window scroll-mt-36 space-y-2 p-4 text-xs lg:scroll-mt-24"
                >
                  <CheckBoxRow
                    id={`ach-chk-${ach.checkId}`}
                    checked={checked[ach.checkId] === true}
                    onToggle={() => onToggleChecked(ach.checkId)}
                    monoTag={`#${String(ach.no).padStart(2, '0')} · ${ach.grade.toUpperCase()}${
                      ach.xboxGamerscore ? ` · ${ach.xboxGamerscore}G` : ' · PS/Steam'
                    }`}
                    label={ach.name}
                    badge={<span className={`fft-pill ${GRADE_BADGE[ach.grade]}`}>{TROPHY_GROUP_LABELS[ach.scope]}</span>}
                    subtitle={
                      <span>
                        {!isSpoiler && <>{ach.description} </>}
                        <SpoilerText
                          safeText={ach.spoilerSafeTip ?? ach.roadmapTip}
                          spoilerText={isSpoiler ? `${ach.description} ${ach.roadmapTip}` : undefined}
                          spoilerSafe={spoilerSafe}
                        />
                      </span>
                    }
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <RecoveryBadge status={ach.recovery} compact />
                      {ach.cutoffNote && (
                        <span className="font-semibold text-ponr">{ach.cutoffNote}</span>
                      )}
                    </div>
                    {ach.linkedView && ach.linkedView !== 'trophies' && (
                      <button
                        type="button"
                        onClick={() => onNavigate({ view: ach.linkedView! })}
                        className="fft-btn py-1 text-[11px]"
                      >
                        Open Section →
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {activeTab === 'editions' && (
        <div
          id={`${tabBaseId}-panel-editions`}
          role="tabpanel"
          aria-labelledby={`${tabBaseId}-tab-editions`}
          className="space-y-3"
        >
          {EDITION_DELTAS.map((ed) => (
            <article
              key={ed.id}
              id={ed.id}
              className="fft-window scroll-mt-36 space-y-2 p-4 text-xs lg:scroll-mt-24"
            >
              <h2 className="font-display text-base font-bold text-ink">
                <Monitor className="mr-1.5 inline h-4 w-4 text-zodiac" aria-hidden="true" />
                {ed.topic}
              </h2>
              <div className="grid gap-2 md:grid-cols-3">
                <div className="fft-panel p-2.5">
                  <span className="block font-mono text-[10px] font-bold uppercase text-zodiac">
                    The Ivalice Chronicles (2025–2026 / v1.5.2)
                  </span>
                  <p className="mt-1 text-ink-secondary">{ed.ivaliceChronicles}</p>
                </div>
                <div className="fft-panel p-2.5">
                  <span className="block font-mono text-[10px] font-bold uppercase text-azure">
                    War of the Lions (PSP / Mobile)
                  </span>
                  <p className="mt-1 text-ink-secondary">{ed.warOfTheLions}</p>
                </div>
                <div className="fft-panel p-2.5">
                  <span className="block font-mono text-[10px] font-bold uppercase text-lion">
                    Original PS1 (1997 / 1998)
                  </span>
                  <p className="mt-1 text-ink-secondary">{ed.ps1Classic}</p>
                </div>
              </div>
              <p className="font-medium text-emerald-acc">{ed.impact}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
