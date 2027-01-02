import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronDown,
  Compass,
  Eye,
  Loader2,
  Sparkles,
  Swords,
  Users,
} from 'lucide-react';
import { evaluateGate, getProgressLabel } from '../../data/progressIds';
import { TILE_DIRECTIONS } from '../../data/treasureRoutes';
import { WALKTHROUGH_STEPS } from '../../data/walkthrough';
import { useTargetHighlight } from '../../hooks/useTargetHighlight';
import { useWakeLock } from '../../hooks/useWakeLock';
import { getScrollBehavior } from '../../lib/scroll';
import type {
  BestiaryEntry,
  EditionMode,
  NavigationTarget,
  PlaystyleMode,
  StoryChapterId,
  WalkthroughStep,
} from '../../types/guide';
import { SpoilerText } from '../SpoilerText';
import { CheckBoxRow } from '../ui/CheckBoxRow';
import { PreCutoffGateCard } from '../ui/PreCutoffGateCard';
import { RecoveryBadge } from '../ui/RecoveryBadge';

const WOTL_ONLY_RECRUIT_IDS: Record<string, true> = {
  'recruit-luso': true,
  'recruit-balthier': true,
};

export interface WalkthroughViewProps {
  checked: Record<string, boolean>;
  onToggleChecked: (id: string, value?: boolean) => void;
  spoilerSafe: boolean;
  editionMode: EditionMode;
  playstyle: PlaystyleMode;
  focusMode: boolean;
  onToggleFocusMode: () => void;
  onNavigate: (target: NavigationTarget) => void;
  targetId?: string;
  navNonce?: number;
}

const CHAPTERS: readonly { id: 'all' | StoryChapterId; label: string }[] = [
  { id: 'all', label: 'All 20 Stops' },
  { id: 'ch-1', label: 'Ch. 1 · The Meager' },
  { id: 'ch-2', label: 'Ch. 2 · Manipulative' },
  { id: 'ch-3', label: 'Ch. 3 · The Valiant' },
  { id: 'ch-4', label: 'Ch. 4 · Name of Love' },
  { id: 'ch-end', label: 'Endgame' },
];

export function WalkthroughView({
  checked,
  onToggleChecked,
  spoilerSafe,
  editionMode,
  playstyle,
  focusMode,
  onToggleFocusMode,
  onNavigate,
  targetId,
  navNonce,
}: WalkthroughViewProps) {
  const orderedSteps = useMemo(
    () => [...WALKTHROUGH_STEPS].sort((a, b) => a.order - b.order),
    [],
  );

  const resolveStopForTarget = useCallback(
    (tid?: string) =>
      tid
        ? orderedSteps.find(
            (s) =>
              s.id === tid ||
              s.gate?.id === tid ||
              s.pickups.some((p) => p.id === tid),
          )
        : undefined,
    [orderedSteps],
  );

  const [chapterFilter, setChapterFilter] = useState<'all' | StoryChapterId>('all');
  const [activeStopId, setActiveStopId] = useState<string>(() => {
    const matched = targetId
      ? orderedSteps.find(
          (s) =>
            s.id === targetId ||
            s.gate?.id === targetId ||
            s.pickups.some((p) => p.id === targetId),
        )
      : undefined;
    if (matched) return matched.id;
    const firstUnchecked = orderedSteps.find((s) => checked[s.checkId] !== true);
    return firstUnchecked?.id ?? orderedSteps[0].id;
  });

  const [enemiesOpen, setEnemiesOpen] = useState(false);
  const [bestiaryMap, setBestiaryMap] = useState<Map<string, BestiaryEntry> | null>(null);
  const [bestiaryLoading, setBestiaryLoading] = useState(false);

  const wakeLock = useWakeLock(focusMode);
  const targetStep = resolveStopForTarget(targetId);
  const stopStripRef = useRef<HTMLDivElement | null>(null);
  const stopArticleRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (targetStep) {
      setChapterFilter('all');
      setActiveStopId(targetStep.id);
    }
  }, [targetStep, navNonce]);

  useTargetHighlight(targetId, navNonce, !targetStep || activeStopId === targetStep.id);

  useEffect(() => {
    const strip = stopStripRef.current;
    const activeBtn = strip?.querySelector<HTMLButtonElement>('button[aria-current="step"]');
    if (!strip || !activeBtn) return;
    const stripRect = strip.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    if (btnRect.left < stripRect.left) {
      strip.scrollBy({
        left: btnRect.left - stripRect.left - 8,
        behavior: getScrollBehavior(),
      });
    } else if (btnRect.right > stripRect.right) {
      strip.scrollBy({
        left: btnRect.right - stripRect.right + 8,
        behavior: getScrollBehavior(),
      });
    }
  }, [activeStopId, chapterFilter]);

  const visibleSteps = useMemo(
    () =>
      chapterFilter === 'all'
        ? orderedSteps
        : orderedSteps.filter((s) => s.chapter === chapterFilter),
    [orderedSteps, chapterFilter],
  );

  const activeStep = useMemo(
    () =>
      orderedSteps.find((s) => s.id === activeStopId) ??
      visibleSteps[0] ??
      orderedSteps[0],
    [orderedSteps, visibleSteps, activeStopId],
  );

  const isChapterOne = activeStep.chapter === 'ch-1';
  const hasPoachersDen = !isChapterOne && activeStep.chapter !== 'ch-2';
  const showExclusiveRecruits = editionMode === 'wotl';
  const hasRecruitLinks = activeStep.linkedRecruitIds?.some(
    (id) => showExclusiveRecruits || !WOTL_ONLY_RECRUIT_IDS[id],
  );

  const activeIdx = orderedSteps.findIndex((s) => s.id === activeStep.id);
  const prevStep = activeIdx > 0 ? orderedSteps[activeIdx - 1] : null;
  const nextStep =
    activeIdx >= 0 && activeIdx < orderedSteps.length - 1
      ? orderedSteps[activeIdx + 1]
      : null;

  const gateEval = useMemo(
    () => (activeStep.gate ? evaluateGate(activeStep.gate, playstyle, checked) : null),
    [activeStep, playstyle, checked],
  );

  const ensureBestiaryLoaded = useCallback(() => {
    if (bestiaryMap !== null || bestiaryLoading) return;
    setBestiaryLoading(true);
    import('../../data/bestiaryEncyclopedia')
      .then((m) => {
        setBestiaryMap(new Map(m.BESTIARY_ENCYCLOPEDIA.map((e) => [e.id, e])));
        setBestiaryLoading(false);
      })
      .catch(() => setBestiaryLoading(false));
  }, [bestiaryMap, bestiaryLoading]);

  const inlineEnemies = useMemo(() => {
    if (!bestiaryMap || !activeStep.linkedEnemyIds?.length) return [];
    const out: BestiaryEntry[] = [];
    for (const id of activeStep.linkedEnemyIds) {
      const en = bestiaryMap.get(id);
      if (en) out.push(en);
    }
    return out;
  }, [bestiaryMap, activeStep]);

  function selectStop(step: WalkthroughStep, fromFooter = false) {
    if (chapterFilter !== 'all' && step.chapter !== chapterFilter) {
      setChapterFilter(step.chapter);
    }
    setActiveStopId(step.id);
    setEnemiesOpen(false);
    if (fromFooter) {
      window.requestAnimationFrame(() => {
        const article = stopArticleRef.current;
        article?.scrollIntoView({ behavior: getScrollBehavior(), block: 'start' });
        article?.focus({ preventScroll: true });
      });
    } else {
      window.scrollTo({ top: 0, behavior: getScrollBehavior() });
    }
  }

  return (
    <div className="space-y-4">
      <section className="fft-window overflow-hidden">
        <div className="fft-window-header flex flex-wrap items-center justify-between gap-3 px-5 py-4">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-zodiac dark:text-amber-300">
              Chapters 1–4 · Battle Tips &amp; Enemy Details
            </p>
            <h1 className="font-display text-2xl font-bold text-ink dark:text-white">
              {editionMode === 'wotl'
                ? 'War of the Lions'
                : editionMode === 'ps1'
                  ? 'PS1 Classic'
                  : 'The Ivalice Chronicles'}{' '}
              Campaign &amp; Endgame (20 Stops)
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              aria-pressed={focusMode}
              onClick={onToggleFocusMode}
              className={focusMode ? 'fft-btn-primary py-1.5 text-xs' : 'fft-rail-btn'}
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{focusMode ? 'Turn Off Focus Mode' : 'Turn On Focus Mode'}</span>
            </button>
            {focusMode && wakeLock.status === 'active' && (
              <span className="fft-pill fft-pill-azure font-mono">Screen Awake</span>
            )}
          </div>
        </div>

        <div className="space-y-3 p-4">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter story chapter">
            {CHAPTERS.map((ch) => (
              <button
                key={ch.id}
                type="button"
                aria-pressed={chapterFilter === ch.id}
                onClick={() => {
                  setChapterFilter(ch.id);
                  if (ch.id !== 'all') {
                    const first = orderedSteps.find((s) => s.chapter === ch.id);
                    if (first) {
                      setActiveStopId(first.id);
                      setEnemiesOpen(false);
                    }
                  }
                }}
                className={
                  chapterFilter === ch.id ? 'fft-btn-primary py-1 text-xs' : 'fft-btn py-1 text-xs'
                }
              >
                {ch.label}
              </button>
            ))}
          </div>

          <div
            ref={stopStripRef}
            className="flex gap-1.5 overflow-x-auto pb-1"
            role="navigation"
            aria-label="Walkthrough stop selector"
          >
            {visibleSteps.map((step) => {
              const selected = step.id === activeStep.id;
              const done = checked[step.checkId] === true;
              return (
                <button
                  key={step.id}
                  type="button"
                  aria-current={selected ? 'step' : undefined}
                  onClick={() => selectStop(step)}
                  title={step.order <= activeStep.order ? `Stop #${String(step.order).padStart(2, '0')}: ${step.title}` : undefined}
                  className={`shrink-0 rounded-md border px-2.5 py-1.5 font-mono text-xs font-bold transition-colors ${
                    selected
                      ? 'border-rose-700 bg-rose-500/15 text-ink dark:border-amber-300 dark:bg-amber-400/20'
                      : done
                        ? 'border-emerald-600/50 bg-emerald-500/10 text-emerald-acc'
                        : 'fft-panel text-ink-secondary hover:border-rose-500/60'
                  }`}
                >
                  #{String(step.order).padStart(2, '0')}
                  {done ? ' ✓' : ''}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <article
        ref={stopArticleRef}
        id={activeStep.id}
        tabIndex={-1}
        aria-label={`Stop ${activeStep.order}: ${activeStep.title}`}
        className="fft-window scroll-mt-36 space-y-5 p-5 lg:scroll-mt-24"
      >
        <div className="space-y-2 border-b fft-divider pb-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`fft-pill ${activeStep.chapter}`}>{activeStep.chapterTitle}</span>
              <span className="font-mono text-xs font-bold text-zodiac">
                STOP #{String(activeStep.order).padStart(2, '0')} / {orderedSteps.length}
              </span>
              <span className="font-mono text-xs text-ink-muted">
                Recommended {activeStep.recommendedLevel}
              </span>
            </div>
            <span className="font-mono text-xs text-azure">
              {editionMode === 'ps1' && activeStep.ps1Location
                ? `${activeStep.ps1Location} (The Ivalice Chronicles / War of the Lions: ${activeStep.location})`
                : activeStep.location}
            </span>
          </div>

          <CheckBoxRow
            id={`step-chk-${activeStep.checkId}`}
            checked={checked[activeStep.checkId] === true}
            onToggle={() => onToggleChecked(activeStep.checkId)}
            monoTag={`STOP ${String(activeStep.order).padStart(2, '0')}`}
            label={
              <SpoilerText
                safeText={activeStep.title}
                spoilerText={activeStep.spoilerTitle}
                spoilerSafe={spoilerSafe}
              />
            }
            subtitle={
              <SpoilerText
                safeText={activeStep.summary}
                spoilerText={activeStep.spoilerSummary}
                spoilerSafe={spoilerSafe}
              />
            }
          />
        </div>

        {activeStep.gate && gateEval && (
          <div id={activeStep.gate.id} className="scroll-mt-36 lg:scroll-mt-24">
            <PreCutoffGateCard
              gate={activeStep.gate}
              evaluation={gateEval}
              playstyle={playstyle}
              spoilerSafe={spoilerSafe}
              checked={checked}
              onToggleChecked={onToggleChecked}
              resolveLabel={(id) => getProgressLabel(id, spoilerSafe)}
            />
          </div>
        )}

        <section className="space-y-2">
          <h2 className="flex items-center gap-2 font-display text-base font-bold text-ink">
            <Compass className="h-4 w-4 text-zodiac" aria-hidden="true" />
            <span>Where to Go &amp; How to Win</span>
          </h2>
          <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed text-ink-secondary">
            {activeStep.directions.map((dir, idx) => (
              <li key={idx}>{dir}</li>
            ))}
          </ol>
          {activeStep.order > 2 && (
            <p className="rounded-md border fft-divider bg-canvas px-3 py-2 text-xs leading-relaxed text-ink-muted">
              {TILE_DIRECTIONS}
            </p>
          )}

        </section>

        {activeStep.pickups.length > 0 && (
          <section className="space-y-2.5 border-t fft-divider pt-4">
            <h2 className="flex items-center gap-2 font-display text-base font-bold text-ink">
              <Sparkles className="h-4 w-4 text-zodiac" aria-hidden="true" />
              <span>Stop Checklist</span>
            </h2>
            <div className="grid gap-2.5 md:grid-cols-2">
              {activeStep.pickups.map((p) => (
                <div key={p.id} id={p.id} className="fft-panel scroll-mt-36 p-3 text-xs lg:scroll-mt-24">
                  <CheckBoxRow
                    id={`pickup-chk-${p.id}`}
                    checked={checked[p.id] === true}
                    onToggle={() => onToggleChecked(p.id)}
                    label={
                      <SpoilerText
                        safeText={p.label}
                        spoilerText={p.spoilerLabel}
                        spoilerSafe={spoilerSafe}
                      />
                    }
                    badge={<RecoveryBadge status={p.recovery} compact />}
                    subtitle={`${p.location}${p.note ? ` · ${p.note}` : ''}`}
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        {activeStep.bosses && activeStep.bosses.length > 0 && (
          <section className="space-y-2.5 border-t fft-divider pt-4">
            <h2 className="flex items-center gap-2 font-display text-base font-bold text-ink">
              <Swords className="h-4 w-4 text-lion" aria-hidden="true" />
              <span>Boss Tips</span>
            </h2>
            <div className="grid gap-3 lg:grid-cols-2">
              {activeStep.bosses.map((boss) => (
                <div key={boss.id} className="fft-panel space-y-1.5 p-3.5 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-sm font-bold text-ink">
                      <SpoilerText
                        safeText={boss.name}
                        spoilerText={boss.spoilerName}
                        spoilerSafe={spoilerSafe}
                      />
                    </h3>
                    <span className="fft-pill fft-pill-violet">{boss.zodiac}</span>
                  </div>
                  <p className="text-ink-secondary">
                    <strong className="text-lion">Key Threat:</strong> {boss.keyThreat}
                  </p>
                  {boss.stealOrLearn && (
                    <p className="text-ink-secondary">
                      <strong className="text-zodiac">Steal / Learn:</strong> {boss.stealOrLearn}
                    </p>
                  )}
                  <p className="text-ink-secondary">
                    <strong className="text-ink">Recommended Setup:</strong> {boss.recommendedSetup}
                  </p>
                  <p className="text-ink-secondary">
                    <SpoilerText
                      safeText={boss.tactics}
                      spoilerText={boss.spoilerTactics}
                      spoilerSafe={spoilerSafe}
                    />
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeStep.linkedEnemyIds && activeStep.linkedEnemyIds.length > 0 && (
          <section className="border-t fft-divider pt-4">
            <button
              type="button"
              aria-expanded={enemiesOpen}
              onClick={() => {
                const next = !enemiesOpen;
                setEnemiesOpen(next);
                if (next) ensureBestiaryLoaded();
              }}
              className="fft-btn w-full justify-between text-xs"
            >
              <span className="flex items-center gap-2 font-display text-sm font-bold">
                <BookOpen className="h-4 w-4 text-zodiac" aria-hidden="true" />
                <span>Enemy Details ({activeStep.linkedEnemyIds.length})</span>
              </span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${enemiesOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>

            {enemiesOpen && (
              <div className="mt-3 space-y-2">
                {bestiaryLoading ? (
                  <div className="flex items-center justify-center gap-2 p-4 text-xs text-ink-muted">
                    <Loader2 className="h-4 w-4 animate-spin text-zodiac" aria-hidden="true" />
                    <span>Loading enemy details...</span>
                  </div>
                ) : (
                  <div className="grid gap-2.5 md:grid-cols-2">
                    {inlineEnemies.map((en) => (
                      <div key={en.id} className="fft-panel space-y-1 p-3 text-xs">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display font-bold text-ink">
                            <SpoilerText
                              safeText={en.spoilerSafeName ?? en.name}
                              spoilerText={en.spoilerSafeName ? en.name : undefined}
                              spoilerSafe={spoilerSafe}
                            />
                          </span>
                          {en.zodiac && (
                            <span className="font-mono text-[11px] font-bold text-zodiac">
                              {en.zodiac}
                            </span>
                          )}
                        </div>
                        {(!isChapterOne || en.category !== 'monster') && (
                          <p className="text-[11px] text-ink-secondary">{en.keySkills}</p>
                        )}
                        {en.stealOrPoach && (hasPoachersDen || en.category !== 'monster') && (
                          <p className="text-[11px] text-ink-muted">{en.stealOrPoach}</p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </section>
        )}

        {hasRecruitLinks && (
          <section className="flex flex-wrap items-center gap-2 border-t fft-divider pt-4 text-xs">
            <span className="font-mono text-[11px] font-bold uppercase text-ink-muted">
              Who Can Join:
            </span>
            {activeStep.linkedRecruitIds?.map((rid) => {
              const isWotlOnly = WOTL_ONLY_RECRUIT_IDS[rid] === true;
              if (isWotlOnly && !showExclusiveRecruits) return null;
              return (
                <button
                  key={rid}
                  type="button"
                  onClick={() =>
                    onNavigate({ view: 'secrets', subTab: 'recruits', targetId: rid })
                  }
                  className="fft-btn py-1 text-[11px]"
                >
                  <Users className="h-3 w-3 text-azure" aria-hidden="true" />
                  <span>
                    {getProgressLabel(rid, spoilerSafe)}
                    {isWotlOnly ? ' (War of the Lions Only)' : ''}
                  </span>
                </button>
              );
            })}
          </section>
        )}

        <footer className="flex flex-wrap items-center justify-between gap-2 border-t fft-divider pt-4">
          <button
            type="button"
            disabled={!prevStep}
            onClick={() => prevStep && selectStop(prevStep, true)}
            className="fft-btn text-xs"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {prevStep
                ? `Previous (#${String(prevStep.order).padStart(2, '0')})`
                : 'First Stop'}
            </span>
          </button>

          {gateEval && !gateEval.isSafe && (
            <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-ponr">
              <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
              {gateEval.remainingIds.length} left to check
            </span>
          )}

          <button
            type="button"
            disabled={!nextStep}
            onClick={() => nextStep && selectStop(nextStep, true)}
            className="fft-btn-primary text-xs"
          >
            <span>
              {nextStep
                ? `Next Stop (#${String(nextStep.order).padStart(2, '0')})`
                : 'Final Stop'}
            </span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </footer>
      </article>
    </div>
  );
}
