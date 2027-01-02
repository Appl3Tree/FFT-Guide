import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react';
import {
  Loader2,
  RotateCcw,
  ScrollText,
  Search,
  Sparkles,
  Swords,
} from 'lucide-react';
import { useTargetHighlight } from '../../hooks/useTargetHighlight';
import type {
  ErrandGroupEntry,
  MonsterFamilyEntry,
  ZodiacSignEntry,
} from '../../types/guide';
import { CheckBoxRow } from '../ui/CheckBoxRow';

export interface ErrandsAndZodiacViewProps {
  checked: Record<string, boolean>;
  onToggleChecked: (id: string, value?: boolean) => void;
  targetId?: string;
  subTab?: string;
  navNonce?: number;
}

type ErrandsTab = 'errands' | 'zodiac' | 'monsters';

function normalizeSubTab(raw?: string): ErrandsTab {
  if (raw === 'zodiac') return 'zodiac';
  if (raw === 'monsters') return 'monsters';
  return 'errands';
}

export function ErrandsAndZodiacView({
  checked,
  onToggleChecked,
  targetId,
  subTab,
  navNonce,
}: ErrandsAndZodiacViewProps) {
  const [activeTab, setActiveTab] = useState<ErrandsTab>(() => normalizeSubTab(subTab));
  const [errands, setErrands] = useState<readonly ErrandGroupEntry[] | null>(null);
  const [signs, setSigns] = useState<readonly ZodiacSignEntry[] | null>(null);
  const [families, setFamilies] = useState<readonly MonsterFamilyEntry[] | null>(null);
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
    import('../../data/errandsAndZodiac')
      .then((m) => {
        if (!alive) return;
        setErrands(m.ERRAND_GROUPS);
        setSigns(m.ZODIAC_SIGNS);
        setFamilies(m.MONSTER_FAMILIES);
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
      if (targetId.startsWith('zodiac-')) setActiveTab('zodiac');
      else if (targetId.startsWith('fam-')) setActiveTab('monsters');
      else if (targetId.startsWith('errand-')) setActiveTab('errands');
    }
  }, [subTab, targetId, navNonce]);

  useTargetHighlight(targetId, navNonce, !loading && !error);

  const errandsDone = useMemo(
    () => (errands ? errands.filter((e) => checked[e.checkId] === true).length : 0),
    [errands, checked],
  );

  const filteredFamilies = useMemo(() => {
    if (!families) return [];
    const q = query.trim().toLowerCase();
    if (!q) return families;
    return families.filter((f) =>
      `${f.family} ${f.tier1.name} ${f.tier1.commonPoach} ${f.tier1.rarePoach} ${f.tier2.name} ${f.tier2.commonPoach} ${f.tier2.rarePoach} ${f.tier3.name} ${f.tier3.commonPoach} ${f.tier3.rarePoach} ${f.beastmasterSkill}`
        .toLowerCase()
        .includes(q),
    );
  }, [families, query]);

  const tabs: readonly { id: ErrandsTab; label: string }[] = [
    { id: 'errands', label: `96 Tavern Errands (${errandsDone}/6 Tiers)` },
    { id: 'zodiac', label: 'Zodiac Compatibility (13 Signs)' },
    { id: 'monsters', label: '16 Monster Families & Poach Table' },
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
                96 ERRANDS · 16 WONDERS · 31 TREASURES · ZODIAC CHART · 16 MONSTER FAMILIES
              </p>
              <h1 className="font-display text-2xl font-bold text-ink dark:text-white">
                Errands, Zodiac Chart &amp; Monster Poaching
              </h1>
            </div>
            <span className="fft-pill fft-pill-zodiac">
              Best Ramza Sign: Capricorn (125% vs Virgo + 150% Agrias)
            </span>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 p-4">
          <div role="tablist" aria-label="Errands and Zodiac sections" className="flex flex-wrap gap-2">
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
          {activeTab === 'monsters' && (
            <div className="relative min-w-[200px] flex-1 sm:max-w-xs">
              <Search
                className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-ink-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter monster families or poached items…"
                aria-label="Filter monster families and poaches"
                className="fft-input py-1.5 pl-8 text-xs"
              />
            </div>
          )}
        </div>
      </section>

      {loading ? (
        <div className="fft-window flex items-center justify-center gap-2 p-10 text-sm text-ink-muted">
          <Loader2 className="h-4 w-4 animate-spin text-zodiac" aria-hidden="true" />
          <span>Loading Errands, Zodiac &amp; Monster Families...</span>
        </div>
      ) : error ? (
        <div className="fft-window flex flex-col items-center gap-3 p-8 text-sm">
          <p className="text-ponr">Could not load Errands &amp; Zodiac.</p>
          <button type="button" onClick={() => setReloadTick((n) => n + 1)} className="fft-btn text-xs">
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Retry</span>
          </button>
        </div>
      ) : (
        <>
          {activeTab === 'errands' && (
            <div
              id={`${tabBaseId}-panel-errands`}
              role="tabpanel"
              aria-labelledby={`${tabBaseId}-tab-errands`}
              className="grid gap-3 lg:grid-cols-2"
            >
              {(errands ?? []).map((er) => (
                <article
                  key={er.id}
                  id={er.id}
                  className="fft-window scroll-mt-36 space-y-2 p-4 text-xs lg:scroll-mt-24"
                >
                  <CheckBoxRow
                    id={`chk-${er.checkId}`}
                    checked={checked[er.checkId] === true}
                    onToggle={() => onToggleChecked(er.checkId)}
                    monoTag={er.id === 'errand-titles' ? `${er.count} CHRONICLE REWARDS` : `${er.count} ERRANDS`}
                    label={er.windowLabel}
                    subtitle={er.notableRewards}
                  />
                  <p className="text-ink-secondary">
                    <ScrollText className="mr-1 inline h-3.5 w-3.5 text-zodiac" aria-hidden="true" />
                    {er.keyNotes}
                  </p>
                </article>
              ))}
            </div>
          )}

          {activeTab === 'zodiac' && (
            <div
              id={`${tabBaseId}-panel-zodiac`}
              role="tabpanel"
              aria-labelledby={`${tabBaseId}-tab-zodiac`}
              className="space-y-4"
            >
              <div className="fft-window grid gap-2 p-4 text-xs sm:grid-cols-5">
                <div className="fft-panel p-2.5 text-center">
                  <span className="block font-mono font-bold text-emerald-acc">150% BEST</span>
                  <span className="text-ink-muted">
                    Opposite sign (opposite sex in PS1 &amp; War of the Lions; any 2 humans in Ivalice Chronicles Enhanced)
                  </span>
                </div>
                <div className="fft-panel p-2.5 text-center">
                  <span className="block font-mono font-bold text-azure">125% GOOD</span>
                  <span className="text-ink-muted">Same element (+4 signs apart)</span>
                </div>
                <div className="fft-panel p-2.5 text-center">
                  <span className="block font-mono font-bold text-ink">100% NEUTRAL</span>
                  <span className="text-ink-muted">All others &amp; Serpentarius</span>
                </div>
                <div className="fft-panel p-2.5 text-center">
                  <span className="block font-mono font-bold text-zodiac">75% BAD</span>
                  <span className="text-ink-muted">3 signs apart or Monster opposite</span>
                </div>
                <div className="fft-panel p-2.5 text-center">
                  <span className="block font-mono font-bold text-ponr">50% WORST</span>
                  <span className="text-ink-muted">
                    Opposite sign + same sex (PS1 &amp; War of the Lions; becomes 150% Best in Ivalice Chronicles Enhanced)
                  </span>
                </div>
              </div>

              <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                {(signs ?? []).map((sg) => (
                  <article
                    key={sg.id}
                    id={sg.id}
                    className="fft-window scroll-mt-36 space-y-1.5 p-3.5 text-xs lg:scroll-mt-24"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="font-display text-base font-bold text-ink">
                        <Sparkles className="mr-1 inline h-4 w-4 text-zodiac" aria-hidden="true" />
                        {sg.sign}
                      </h2>
                      <span className="font-mono text-[11px] text-ink-muted">{sg.dateRange}</span>
                    </div>
                    <p className="text-ink-secondary">
                      <strong className="text-lion">Best / Worst (Opposite):</strong> {sg.oppositeSign}
                    </p>
                    <p className="text-ink-secondary">
                      <strong className="text-azure">Good (125%):</strong> {sg.goodSigns}
                    </p>
                    <p className="text-ink-secondary">
                      <strong className="text-zodiac">Bad (75%):</strong> {sg.badSigns}
                    </p>
                    {sg.bossRelevance && (
                      <p className="rounded border fft-divider bg-canvas px-2 py-1 font-medium text-emerald-acc">
                        {sg.bossRelevance}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'monsters' && (
            <div
              id={`${tabBaseId}-panel-monsters`}
              role="tabpanel"
              aria-labelledby={`${tabBaseId}-tab-monsters`}
              className="space-y-3"
            >
              <p className="fft-panel px-3.5 py-2 text-xs leading-relaxed text-ink-secondary">
                Poaching rolls 12.5% (1/8) for the rare carcass and 87.5% (7/8) for the common carcass (unaffected by level, Bravery, or Faith).
                In The Ivalice Chronicles Enhanced, look for a sparkle on rare pelts.
              </p>
              <div className="grid gap-3 lg:grid-cols-2">
                {filteredFamilies.map((fam) => (
                  <article
                    key={fam.id}
                    id={fam.id}
                    className="fft-window scroll-mt-36 space-y-2 p-4 text-xs lg:scroll-mt-24"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="font-display text-base font-bold text-ink">
                        <Swords className="mr-1.5 inline h-4 w-4 text-lion" aria-hidden="true" />
                        {fam.family} Family
                      </h2>
                    </div>
                    <div className="space-y-1.5">
                      {[fam.tier1, fam.tier2, fam.tier3].map((t, idx) => (
                        <div key={t.name} className="fft-panel flex flex-wrap items-center justify-between gap-2 px-2.5 py-1.5">
                          <span className="font-semibold text-ink">
                            Tier {idx + 1}: {t.name}
                          </span>
                          <span className="font-mono text-[11px] text-ink-secondary">
                            Common: <strong className="text-azure">{t.commonPoach}</strong> · Rare:{' '}
                            <strong className="text-zodiac">{t.rarePoach}</strong>
                          </span>
                        </div>
                      ))}
                    </div>
                    <p className="text-[11px] text-ink-muted">
                      <strong className="text-ink">Extra Skills with Beastmaster:</strong>{' '}
                      {fam.beastmasterSkill}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
