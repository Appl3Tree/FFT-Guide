import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Loader2,
  Package,
  RotateCcw,
  Search,
} from 'lucide-react';
import { BESTIARY_META } from '../../data/bestiaryMeta';
import { ITEMS_META } from '../../data/itemsMeta';
import { useTargetHighlight } from '../../hooks/useTargetHighlight';
import { getScrollBehavior } from '../../lib/scroll';
import type {
  BestiaryCategory,
  BestiaryEntry,
  GearCategory,
  GearItemEntry,
} from '../../types/guide';
import { SpoilerText } from '../SpoilerText';
import { RecoveryBadge } from '../ui/RecoveryBadge';

export interface CodexAndPoachViewProps {
  spoilerSafe: boolean;
  targetId?: string;
  subTab?: string;
  searchQuery?: string;
  navNonce?: number;
}

type CodexTab = 'bestiary' | 'gear';
const PAGE_SIZE = 48;

function normalizeSubTab(raw?: string): CodexTab {
  if (raw === 'gear' || raw === 'poach' || raw === 'items') return 'gear';
  return 'bestiary';
}

export function CodexAndPoachView({
  spoilerSafe,
  targetId,
  subTab,
  searchQuery,
  navNonce,
}: CodexAndPoachViewProps) {
  const [activeTab, setActiveTab] = useState<CodexTab>(() => normalizeSubTab(subTab));

  const [bestiary, setBestiary] = useState<readonly BestiaryEntry[] | null>(null);
  const [bestiaryLoading, setBestiaryLoading] = useState(false);
  const [bestiaryError, setBestiaryError] = useState(false);
  const [bestiaryReload, setBestiaryReload] = useState(0);
  const [bestiaryCat, setBestiaryCat] = useState<'all' | BestiaryCategory>('all');
  const [bestiaryQuery, setBestiaryQuery] = useState('');
  const [bestiaryPage, setBestiaryPage] = useState(1);

  const [gear, setGear] = useState<readonly GearItemEntry[] | null>(null);
  const [gearLoading, setGearLoading] = useState(false);
  const [gearError, setGearError] = useState(false);
  const [gearReload, setGearReload] = useState(0);
  const [gearCat, setGearCat] = useState<'all' | GearCategory>('all');
  const [gearQuery, setGearQuery] = useState('');
  const [gearPage, setGearPage] = useState(1);

  const tabBaseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (subTab) setActiveTab(normalizeSubTab(subTab));
    if (targetId) {
      if (
        targetId.startsWith('gear-') ||
        targetId.startsWith('poach-') ||
        targetId.startsWith('acc-')
      ) {
        setActiveTab('gear');
      } else if (targetId.startsWith('en-')) {
        setActiveTab('bestiary');
      }
    }
    if (searchQuery) {
      setBestiaryQuery(searchQuery);
      setGearQuery(searchQuery);
    }
  }, [subTab, targetId, searchQuery, navNonce]);

  useEffect(() => {
    if (activeTab !== 'bestiary' || bestiary !== null) return;
    let alive = true;
    setBestiaryLoading(true);
    setBestiaryError(false);
    import('../../data/bestiaryEncyclopedia')
      .then((m) => {
        if (!alive) return;
        setBestiary(m.BESTIARY_ENCYCLOPEDIA);
        setBestiaryLoading(false);
      })
      .catch(() => {
        if (alive) {
          setBestiaryError(true);
          setBestiaryLoading(false);
        }
      });
    return () => {
      alive = false;
    };
  }, [activeTab, bestiary, bestiaryReload]);

  useEffect(() => {
    if (activeTab !== 'gear' || gear !== null) return;
    let alive = true;
    setGearLoading(true);
    setGearError(false);
    import('../../data/itemsAndPoachingEncyclopedia')
      .then((m) => {
        if (!alive) return;
        setGear(m.GEAR_AND_POACH_ITEMS);
        setGearLoading(false);
      })
      .catch(() => {
        if (alive) {
          setGearError(true);
          setGearLoading(false);
        }
      });
    return () => {
      alive = false;
    };
  }, [activeTab, gear, gearReload]);

  const filteredBestiary = useMemo(() => {
    if (!bestiary) return [];
    const q = bestiaryQuery.trim().toLowerCase();
    return bestiary.filter((e) => {
      if (bestiaryCat !== 'all' && e.category !== bestiaryCat) return false;
      if (!q) return true;
      const shownName = spoilerSafe && e.spoilerSafeName ? e.spoilerSafeName : e.name;
      return `${shownName} ${e.location} ${e.keySkills} ${e.stealOrPoach ?? ''}`
        .toLowerCase()
        .includes(q);
    });
  }, [bestiary, bestiaryCat, bestiaryQuery, spoilerSafe]);

  const filteredGear = useMemo(() => {
    if (!gear) return [];
    const q = gearQuery.trim().toLowerCase();
    return gear.filter((g) => {
      if (gearCat !== 'all' && g.category !== gearCat) return false;
      if (!q) return true;
      return `${g.name} ${g.ps1Name ?? ''} ${g.stats} ${g.specialEffect} ${g.acquisition}`
        .toLowerCase()
        .includes(q);
    });
  }, [gear, gearCat, gearQuery]);

  const intendedTab: CodexTab = targetId?.startsWith('en-')
    ? 'bestiary'
    : targetId &&
        (targetId.startsWith('gear-') ||
          targetId.startsWith('poach-') ||
          targetId.startsWith('acc-'))
      ? 'gear'
      : activeTab;

  useEffect(() => {
    if (!targetId) return;
    if (intendedTab === 'bestiary' && bestiary) {
      const idx = filteredBestiary.findIndex((e) => e.id === targetId);
      if (idx >= 0) setBestiaryPage(Math.floor(idx / PAGE_SIZE) + 1);
      else {
        setBestiaryCat('all');
        setBestiaryQuery('');
        const raw = bestiary.findIndex((e) => e.id === targetId);
        if (raw >= 0) setBestiaryPage(Math.floor(raw / PAGE_SIZE) + 1);
      }
    } else if (intendedTab === 'gear' && gear) {
      const idx = filteredGear.findIndex((g) => g.id === targetId);
      if (idx >= 0) setGearPage(Math.floor(idx / PAGE_SIZE) + 1);
      else {
        setGearCat('all');
        setGearQuery('');
        const raw = gear.findIndex((g) => g.id === targetId);
        if (raw >= 0) setGearPage(Math.floor(raw / PAGE_SIZE) + 1);
      }
    }
  }, [targetId, intendedTab, bestiary, gear, filteredBestiary, filteredGear, navNonce]);

  const bPages = Math.max(1, Math.ceil(filteredBestiary.length / PAGE_SIZE));
  const safeBPage = Math.min(bestiaryPage, bPages);
  const pagedBestiary = filteredBestiary.slice((safeBPage - 1) * PAGE_SIZE, safeBPage * PAGE_SIZE);

  const gPages = Math.max(1, Math.ceil(filteredGear.length / PAGE_SIZE));
  const safeGPage = Math.min(gearPage, gPages);
  const pagedGear = filteredGear.slice((safeGPage - 1) * PAGE_SIZE, safeGPage * PAGE_SIZE);

  const ready =
    activeTab === intendedTab &&
    (!targetId ||
      (activeTab === 'bestiary'
        ? pagedBestiary.some((e) => e.id === targetId)
        : pagedGear.some((g) => g.id === targetId)));
  useTargetHighlight(targetId, navNonce, ready);

  const tabs: readonly { id: CodexTab; label: string }[] = [
    { id: 'bestiary', label: `Bestiary & Bosses (${BESTIARY_META.totalEntries})` },
    { id: 'gear', label: `Ultimate Gear & Rare Poaches (${ITEMS_META.totalEntries})` },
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
                BESTIARY · KNIGHT’S SWORDS · KATANAS · MAGICK GUNS · POACHERS’ DEN
              </p>
              <h1 className="font-display text-2xl font-bold text-ink dark:text-white">
                Bestiary, Poaching &amp; Armory
              </h1>
            </div>
            <span className="fft-pill fft-pill-zodiac">
              Poachers’ Dens: Dorter &amp; Warjilis in Chapter 3 · Sal Ghidos in Chapter 4
            </span>
          </div>
        </div>
        <div role="tablist" aria-label="Codex sections" className="flex flex-wrap gap-2 p-4">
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

      {activeTab === 'bestiary' && (
        <div
          id={`${tabBaseId}-panel-bestiary`}
          role="tabpanel"
          aria-labelledby={`${tabBaseId}-tab-bestiary`}
          className="space-y-4"
        >
          {bestiaryLoading ? (
            <div className="fft-window flex items-center justify-center gap-2 p-10 text-sm text-ink-muted">
              <Loader2 className="h-4 w-4 animate-spin text-zodiac" aria-hidden="true" />
              <span>Loading Bestiary...</span>
            </div>
          ) : bestiaryError ? (
            <div className="fft-window flex flex-col items-center gap-3 p-8 text-sm">
              <p className="text-ponr">Could not load the Bestiary.</p>
              <button type="button" onClick={() => setBestiaryReload((n) => n + 1)} className="fft-btn text-xs">
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Retry</span>
              </button>
            </div>
          ) : (
            <>
              <section className="fft-window flex flex-wrap items-center gap-2 p-4">
                {(
                  [
                    ['all', `All (${BESTIARY_META.totalEntries})`],
                    ['monster', `Monsters (${BESTIARY_META.monsterCount})`],
                    ['boss', `Story Bosses (${BESTIARY_META.bossCount})`],
                    ['lucavi', `Major Bosses (${BESTIARY_META.lucaviCount})`],
                    ['human-unit', `Enemy Jobs (${BESTIARY_META.humanCount})`],
                  ] as const
                ).map(([c, label]) => (
                  <button
                    key={c}
                    type="button"
                    aria-pressed={bestiaryCat === c}
                    onClick={() => {
                      setBestiaryCat(c);
                      setBestiaryPage(1);
                    }}
                    className={bestiaryCat === c ? 'fft-btn-primary py-1 text-xs' : 'fft-btn py-1 text-xs'}
                  >
                    {label}
                  </button>
                ))}
                <div className="relative min-w-[200px] flex-1">
                  <Search
                    className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-ink-muted"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={bestiaryQuery}
                    onChange={(e) => {
                      setBestiaryQuery(e.target.value);
                      setBestiaryPage(1);
                    }}
                    placeholder="Filter enemies, bosses, or monsters…"
                    aria-label="Filter bestiary"
                    className="fft-input py-1.5 pl-8 text-xs"
                  />
                </div>
              </section>

              {(bestiaryCat === 'all' || bestiaryCat === 'monster') && (
                <p className="fft-panel px-3.5 py-2 text-xs leading-relaxed text-ink-secondary">
                  Poaching rolls 12.5% (1/8) for the rare carcass and 87.5% (7/8) for the common carcass (unaffected by level, Bravery, or Faith).
                  In The Ivalice Chronicles Enhanced, look for a sparkle on rare pelts.
                </p>
              )}

              <div className="grid gap-3 md:grid-cols-2">
                {pagedBestiary.map((en) => (
                  <article
                    key={en.id}
                    id={en.id}
                    className="fft-window scroll-mt-36 space-y-1.5 p-3.5 text-xs lg:scroll-mt-24"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2 className="font-display text-base font-bold text-ink">
                        <SpoilerText
                          safeText={en.spoilerSafeName ?? en.name}
                          spoilerText={en.spoilerSafeName ? en.name : undefined}
                          spoilerSafe={spoilerSafe}
                        />
                      </h2>
                      <div className="flex items-center gap-1.5">
                        {en.zodiac && <span className="fft-pill fft-pill-violet">{en.zodiac}</span>}
                        <RecoveryBadge status={en.recovery} compact />
                      </div>
                    </div>
                    <p className="font-mono text-[11px] text-ink-muted">{en.location}</p>
                    <p className="text-ink-secondary">
                      <strong className="text-azure">Key Skills:</strong> {en.keySkills}
                    </p>
                    {en.stealOrPoach && (
                      <p className="text-ink-secondary">
                        <strong className="text-zodiac">Steal / Poach:</strong> {en.stealOrPoach}
                      </p>
                    )}
                    {en.tactics && <p className="text-ink-secondary">{en.tactics}</p>}
                  </article>
                ))}
              </div>

              {bPages > 1 && (
                <div className="flex items-center justify-center gap-2 pt-2">
                  <button
                    type="button"
                    disabled={safeBPage <= 1}
                    onClick={() => {
                      setBestiaryPage((p) => Math.max(1, p - 1));
                      window.scrollTo({ top: 0, behavior: getScrollBehavior() });
                    }}
                    className="fft-btn py-1 text-xs"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Prev</span>
                  </button>
                  <span className="font-mono text-xs font-bold text-ink">
                    Page {safeBPage} / {bPages}
                  </span>
                  <button
                    type="button"
                    disabled={safeBPage >= bPages}
                    onClick={() => {
                      setBestiaryPage((p) => Math.min(bPages, p + 1));
                      window.scrollTo({ top: 0, behavior: getScrollBehavior() });
                    }}
                    className="fft-btn py-1 text-xs"
                  >
                    <span>Next</span>
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {activeTab === 'gear' && (
        <div
          id={`${tabBaseId}-panel-gear`}
          role="tabpanel"
          aria-labelledby={`${tabBaseId}-tab-gear`}
          className="space-y-4"
        >
          {gearLoading ? (
            <div className="fft-window flex items-center justify-center gap-2 p-10 text-sm text-ink-muted">
              <Loader2 className="h-4 w-4 animate-spin text-zodiac" aria-hidden="true" />
              <span>Loading Ultimate Weapons &amp; Poaching Armory...</span>
            </div>
          ) : gearError ? (
            <div className="fft-window flex flex-col items-center gap-3 p-8 text-sm">
              <p className="text-ponr">Could not load the Armory &amp; Poaching list.</p>
              <button type="button" onClick={() => setGearReload((n) => n + 1)} className="fft-btn text-xs">
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Retry</span>
              </button>
            </div>
          ) : (
            <>
              <section className="fft-window flex flex-wrap items-center gap-2 p-4">
                {(
                  [
                    ['all', `All (${ITEMS_META.totalEntries})`],
                    ['knightsword', `Knight’s Swords (${ITEMS_META.knightswordCount})`],
                    ['katana', `Katanas (${ITEMS_META.katanaCount})`],
                    ['magick-gun', `Magick Guns (${ITEMS_META.magickGunCount})`],
                    ['nelveska-rare', `Nelveska & Genji (${ITEMS_META.nelveskaRareCount})`],
                    ['poach-exclusive', `Rare Poaches (${ITEMS_META.poachExclusiveCount})`],
                    ['accessory-armor', `Accessories & Armor (${ITEMS_META.accessoryArmorCount})`],
                  ] as const
                ).map(([c, label]) => (
                  <button
                    key={c}
                    type="button"
                    aria-pressed={gearCat === c}
                    onClick={() => {
                      setGearCat(c);
                      setGearPage(1);
                    }}
                    className={gearCat === c ? 'fft-btn-primary py-1 text-xs' : 'fft-btn py-1 text-xs'}
                  >
                    {label}
                  </button>
                ))}
                <div className="relative min-w-[200px] flex-1">
                  <Search
                    className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-ink-muted"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={gearQuery}
                    onChange={(e) => {
                      setGearQuery(e.target.value);
                      setGearPage(1);
                    }}
                    placeholder="Filter weapons, shields, armor, or poached items…"
                    aria-label="Filter armory and poaching items"
                    className="fft-input py-1.5 pl-8 text-xs"
                  />
                </div>
              </section>

              <div className="grid gap-3 md:grid-cols-2">
                {pagedGear.map((g) => (
                  <article
                    key={g.id}
                    id={g.id}
                    className="fft-window scroll-mt-36 space-y-1.5 p-4 text-xs lg:scroll-mt-24"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2 className="font-display text-base font-bold text-ink">
                        <Package className="mr-1.5 inline h-4 w-4 text-zodiac" aria-hidden="true" />
                        {g.ps1Name ? `${g.name} (PS1: ${g.ps1Name})` : g.name}
                      </h2>
                      <div className="flex items-center gap-1.5">
                        <span className="fft-pill fft-pill-violet">{g.stats}</span>
                        <RecoveryBadge status={g.recovery} compact />
                      </div>
                    </div>
                    <p className="text-ink-secondary">
                      <strong className="text-ink">Effect:</strong> {g.specialEffect}
                    </p>
                    <p className="text-ink-secondary">
                      <strong className="text-zodiac">Where to Get It:</strong> {g.acquisition}
                    </p>
                    {g.editionNote && (
                      <p className="rounded border fft-divider bg-canvas px-2 py-1 font-medium text-lion">
                        {g.editionNote}
                      </p>
                    )}
                  </article>
                ))}
              </div>

              {gPages > 1 && (
                <div className="flex items-center justify-center gap-2 pt-2">
                  <button
                    type="button"
                    disabled={safeGPage <= 1}
                    onClick={() => {
                      setGearPage((p) => Math.max(1, p - 1));
                      window.scrollTo({ top: 0, behavior: getScrollBehavior() });
                    }}
                    className="fft-btn py-1 text-xs"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Prev</span>
                  </button>
                  <span className="font-mono text-xs font-bold text-ink">
                    Page {safeGPage} / {gPages}
                  </span>
                  <button
                    type="button"
                    disabled={safeGPage >= gPages}
                    onClick={() => {
                      setGearPage((p) => Math.min(gPages, p + 1));
                      window.scrollTo({ top: 0, behavior: getScrollBehavior() });
                    }}
                    className="fft-btn py-1 text-xs"
                  >
                    <span>Next</span>
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
