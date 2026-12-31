import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react';
import {
  AlertTriangle,
  Compass,
  Loader2,
  RotateCcw,
  Sparkles,
  Users,
} from 'lucide-react';
import { useTargetHighlight } from '../../hooks/useTargetHighlight';
import {
  describeMidlightTiles,
  MIDLIGHT_ROUTE_BY_ID,
  TILE_DIRECTIONS,
} from '../../data/treasureRoutes';
import type {
  EditionMode,
  MidlightFloorEntry,
  NavigationTarget,
  SecretRecruitEntry,
} from '../../types/guide';
import { CheckBoxRow } from '../ui/CheckBoxRow';
import { MidlightDeepAndNelveskaSchematic } from '../ui/MidlightDeepAndNelveskaSchematic';
import { RecoveryBadge } from '../ui/RecoveryBadge';

export interface SecretsAndMidlightViewProps {
  checked: Record<string, boolean>;
  onToggleChecked: (id: string, value?: boolean) => void;
  spoilerSafe: boolean;
  editionMode: EditionMode;
  onNavigate: (target: NavigationTarget) => void;
  targetId?: string;
  subTab?: string;
  navNonce?: number;
}

type SecretsTab = 'midlight' | 'recruits';

function normalizeSubTab(raw?: string): SecretsTab {
  if (raw === 'recruits') return 'recruits';
  return 'midlight';
}

export function SecretsAndMidlightView({
  checked,
  onToggleChecked,
  spoilerSafe,
  editionMode,
  onNavigate,
  targetId,
  subTab,
  navNonce,
}: SecretsAndMidlightViewProps) {
  const [activeTab, setActiveTab] = useState<SecretsTab>(() => normalizeSubTab(subTab));
  const [floors, setFloors] = useState<readonly MidlightFloorEntry[] | null>(null);
  const [recruits, setRecruits] = useState<readonly SecretRecruitEntry[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [reloadTick, setReloadTick] = useState(0);

  const tabBaseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setError(false);
    import('../../data/midlightAndSecrets')
      .then((m) => {
        if (!alive) return;
        setFloors(m.MIDLIGHT_FLOORS);
        setRecruits(m.SECRET_RECRUITS);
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
    if (targetId?.startsWith('recruit-')) setActiveTab('recruits');
    else if (targetId?.startsWith('midlight-')) setActiveTab('midlight');
  }, [subTab, targetId, navNonce]);

  useTargetHighlight(targetId, navNonce, !loading && !error);

  const floorsDone = useMemo(
    () => (floors ? floors.filter((f) => checked[f.checkId] === true).length : 0),
    [floors, checked],
  );
  const recruitsDone = useMemo(
    () => (recruits ? recruits.filter((r) => checked[r.checkId] === true).length : 0),
    [recruits, checked],
  );

  const tabs: readonly { id: SecretsTab; label: string }[] = [
    { id: 'midlight', label: `Midlight’s Deep 10 Floors (${floorsDone}/10)` },
    { id: 'recruits', label: `Secret Characters (${recruitsDone}/${recruits?.length ?? 7})` },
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
                MIDLIGHT’S DEEP (40 TREASURES) · NELVESKA PILLARS · SECRET RECRUITS
              </p>
              <h1 className="font-display text-2xl font-bold text-ink dark:text-white">
                Midlight’s Deep &amp; Secret Characters
              </h1>
            </div>
            <span className="fft-pill fft-pill-lion">
              NEVER Dismiss Mustadio — Unlocks Entire Ch. 4 Chain!
            </span>
          </div>
        </div>
        <div role="tablist" aria-label="Midlight and Secrets sections" className="flex flex-wrap gap-2 p-4">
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

      {loading ? (
        <div className="fft-window flex items-center justify-center gap-2 p-10 text-sm text-ink-muted">
          <Loader2 className="h-4 w-4 animate-spin text-zodiac" aria-hidden="true" />
          <span>Loading Midlight’s Deep &amp; Secret Characters...</span>
        </div>
      ) : error ? (
        <div className="fft-window flex flex-col items-center gap-3 p-8 text-sm">
          <p className="text-ponr">Could not load Midlight’s Deep &amp; Secret Characters.</p>
          <button type="button" onClick={() => setReloadTick((n) => n + 1)} className="fft-btn text-xs">
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Retry</span>
          </button>
        </div>
      ) : (
        <>
          {activeTab === 'midlight' && (
            <div
              id={`${tabBaseId}-panel-midlight`}
              role="tabpanel"
              aria-labelledby={`${tabBaseId}-tab-midlight`}
              className="space-y-4"
            >
              <div className="fft-window p-4">
                <MidlightDeepAndNelveskaSchematic
                  checked={checked}
                  spoilerSafe={spoilerSafe}
                  onNavigate={onNavigate}
                />
              </div>

              <p className="fft-panel px-3.5 py-2 font-mono text-[11px] leading-relaxed text-ink-muted">
                {TILE_DIRECTIONS}
              </p>

              <div className="grid gap-3 lg:grid-cols-2">
                {(floors ?? []).map((fl) => {
                  const route = MIDLIGHT_ROUTE_BY_ID.get(fl.id);
                  return (
                    <article
                      key={fl.id}
                      id={fl.id}
                      className="fft-window scroll-mt-36 space-y-2 p-4 text-xs lg:scroll-mt-24"
                    >
                      <CheckBoxRow
                        id={`chk-${fl.checkId}`}
                        checked={checked[fl.checkId] === true}
                        onToggle={() => onToggleChecked(fl.checkId)}
                        monoTag={`FLOOR ${String(fl.floorNo).padStart(2, '0')} / 10`}
                        label={
                          editionMode === 'wotl'
                            ? `${fl.wotlName} (The Ivalice Chronicles: ${fl.icName})`
                            : editionMode === 'ps1'
                              ? `${fl.ps1Name} (War of the Lions: ${fl.wotlName})`
                              : `${fl.icName} (War of the Lions: ${fl.wotlName} · PS1: ${fl.ps1Name})`
                        }
                        badge={<RecoveryBadge status={fl.recovery} compact />}
                      />
                      <div className="flex flex-wrap gap-1.5">
                        {fl.rareTreasures.map((tr, i) => (
                          <span key={`${fl.id}-tr-${i}`} className="fft-pill fft-pill-zodiac">
                            <Sparkles className="h-3 w-3" aria-hidden="true" />
                            {tr}
                          </span>
                        ))}
                      </div>
                      <p className="text-ink-secondary">{fl.specialNote}</p>
                      {route && (
                        <p className="rounded border fft-divider bg-canvas px-2.5 py-1.5 font-mono text-[11px] leading-relaxed text-ink-muted">
                          {describeMidlightTiles(route)}
                        </p>
                      )}
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'recruits' && (
            <div
              id={`${tabBaseId}-panel-recruits`}
              role="tabpanel"
              aria-labelledby={`${tabBaseId}-tab-recruits`}
              className="grid gap-4 lg:grid-cols-2"
            >
              {(recruits ?? []).map((rec) => {
                const wotlOnly = rec.editionAvailability === 'War of the Lions ONLY';
                return (
                  <article
                    key={rec.id}
                    id={rec.id}
                    className="fft-window scroll-mt-36 space-y-2.5 p-4 text-xs lg:scroll-mt-24"
                  >
                    <CheckBoxRow
                      id={`chk-${rec.checkId}`}
                      checked={checked[rec.checkId] === true}
                      onToggle={() => onToggleChecked(rec.checkId)}
                      monoTag={rec.chapterWindow}
                      label={rec.name}
                      badge={
                        <span className="flex items-center gap-1.5">
                          <span
                            className={`fft-pill ${
                              wotlOnly ? 'fft-pill-violet' : 'fft-pill-azure'
                            }`}
                          >
                            <Users className="h-3 w-3" aria-hidden="true" />
                            {wotlOnly ? 'War of the Lions Only' : rec.uniqueJob}
                          </span>
                          <RecoveryBadge status={rec.recovery} compact />
                        </span>
                      }
                      subtitle={`Prerequisites: ${rec.prerequisites}`}
                    />
                    <ol className="list-decimal space-y-1 pl-4 text-ink-secondary">
                      {rec.steps.map((st, idx) => (
                        <li key={idx}>{st}</li>
                      ))}
                    </ol>
                    {rec.trapWarning && (
                      <p className="rounded border border-red-600/50 bg-red-500/10 p-2 font-semibold text-ponr">
                        <AlertTriangle className="mr-1 inline h-3.5 w-3.5" aria-hidden="true" />
                        {rec.trapWarning}
                      </p>
                    )}
                  </article>
                );
              })}

              <div className="fft-window flex flex-wrap items-center justify-between gap-2 p-4 text-xs lg:col-span-2">
                <p className="text-ink-secondary">
                  Getting ready for Nelveska Temple? Open its walkthrough stop and checklist before
                  you start the battle.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate({ view: 'walkthrough', targetId: 'gate-nelveska' })}
                  className="fft-btn-secondary py-1.5 text-xs"
                >
                  <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Open Nelveska Gate</span>
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
