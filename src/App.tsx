import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Cloud,
  CloudOff,
  Compass,
  Download,
  Eye,
  EyeOff,
  Home,
  Layers,
  Menu,
  Moon,
  ScrollText,
  Search,
  ShieldAlert,
  Sun,
  Swords,
  Trophy,
  X,
} from 'lucide-react';
import { AuthModal } from './components/AuthModal';
import { BackupModal } from './components/BackupModal';
import { CommandPalette } from './components/CommandPalette';
import { SyncConflictModal } from './components/SyncConflictModal';
import { ViewBoundary } from './components/ui/ViewBoundary';
import { WarOfTheLionsCrest } from './components/ui/WarOfTheLionsCrest';
import { DuraiHubView } from './components/views/DuraiHubView';
import { BESTIARY_META } from './data/bestiaryMeta';
import { ITEMS_META } from './data/itemsMeta';
import {
  evaluateGate,
  getPlaystyleSummary,
  getProgressLabel,
  PLAYSTYLE_META,
} from './data/progressIds';
import {
  COMBO_COUNT,
  ERRAND_META,
  JOB_META,
  MIDLIGHT_META,
  MONSTER_FAMILY_COUNT,
  RECRUIT_META,
  ZODIAC_SIGN_COUNT,
} from './data/referenceMeta';
import { ACHIEVEMENTS } from './data/trophiesAndEditions';
import { WALKTHROUGH_STEPS_META } from './data/walkthroughMeta';
import { useCompanion } from './hooks/useCompanion';
import { useGuideProgress } from './hooks/useGuideProgress';
import { useModalDialog } from './hooks/useModalDialog';
import { getScrollBehavior } from './lib/scroll';
import { SEARCH_DOCUMENTS } from './lib/search';
import { resolveSpoilerText } from './lib/spoiler';
import type {
  NavigationTarget,
  PlaystyleMode,
  SearchDocument,
  ViewId,
} from './types/guide';

const WalkthroughView = lazy(() =>
  import('./components/views/WalkthroughView').then((m) => ({
    default: m.WalkthroughView,
  })),
);
const JobsAndMechanicsView = lazy(() =>
  import('./components/views/JobsAndMechanicsView').then((m) => ({
    default: m.JobsAndMechanicsView,
  })),
);
const SecretsAndMidlightView = lazy(() =>
  import('./components/views/SecretsAndMidlightView').then((m) => ({
    default: m.SecretsAndMidlightView,
  })),
);
const ErrandsAndZodiacView = lazy(() =>
  import('./components/views/ErrandsAndZodiacView').then((m) => ({
    default: m.ErrandsAndZodiacView,
  })),
);
const CodexAndPoachView = lazy(() =>
  import('./components/views/CodexAndPoachView').then((m) => ({
    default: m.CodexAndPoachView,
  })),
);
const TrophiesAndEditionsView = lazy(() =>
  import('./components/views/TrophiesAndEditionsView').then((m) => ({
    default: m.TrophiesAndEditionsView,
  })),
);

interface DeepLinkState {
  targetId?: string;
  subTab?: string;
  searchQuery?: string;
  nonce: number;
}

interface NavItem {
  readonly id: ViewId;
  readonly label: string;
  readonly badge: string;
}

function ViewFallback() {
  return (
    <div className="fft-window p-10 text-center text-sm text-ink-muted">
      Loading Durai Chronicle section...
    </div>
  );
}

export function App() {
  const [activeView, setActiveView] = useState<ViewId>('hub');
  const [deepLink, setDeepLink] = useState<DeepLinkState>({ nonce: 0 });
  const [searchOpen, setSearchOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [backupOpen, setBackupOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const shellRef = useRef<HTMLDivElement>(null);
  const mobileDrawerRef = useRef<HTMLDivElement>(null);

  const {
    state,
    user,
    firebaseEnabled,
    syncStatus,
    syncError,
    conflict,
    toggleChecked,
    updatePreferences,
    updateNotes,
    replaceState,
    resetProgress,
    resolveConflict,
    signInWithGoogle,
    signInWithEmail,
    createAccount,
    sendResetEmail,
    signOutUser,
  } = useGuideProgress();

  const { companion, setPlaystyle, toggleFocusMode, publishTelemetry } =
    useCompanion();

  const anyModalOpen =
    searchOpen || authOpen || backupOpen || mobileMenuOpen || conflict !== null;

  useEffect(() => {
    const el = shellRef.current as (HTMLDivElement & { inert?: boolean }) | null;
    if (!el) return;
    el.inert = anyModalOpen;
    return () => {
      el.inert = false;
    };
  }, [anyModalOpen]);

  // Apply Light / Dark theme class & data-theme attribute whenever preferences change
  useEffect(() => {
    const theme = state.preferences.theme;
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.remove('dark');
      root.dataset.theme = 'light';
    } else {
      root.classList.add('dark');
      root.dataset.theme = 'dark';
    }
  }, [state.preferences.theme]);

  const closeMobileMenu = useCallback(() => setMobileMenuOpen(false), []);

  useModalDialog({
    open: mobileMenuOpen,
    containerRef: mobileDrawerRef,
    onClose: closeMobileMenu,
  });

  // Close mobile drawer automatically if viewport crosses lg (1024px) so shellRef.inert never freezes tablet landscape!
  useEffect(() => {
    if (!mobileMenuOpen || typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(min-width: 1024px)');
    if (mq.matches) {
      setMobileMenuOpen(false);
      return;
    }
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setMobileMenuOpen(false);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [mobileMenuOpen]);

  useEffect(() => {
    function handleGlobalKeyDown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        if (authOpen || backupOpen || conflict !== null) return;
        e.preventDefault();
        setMobileMenuOpen(false);
        setSearchOpen((prev) => !prev);
      }
    }
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [authOpen, backupOpen, conflict]);

  const orderedSteps = useMemo(
    () => [...WALKTHROUGH_STEPS_META].sort((a, b) => a.order - b.order),
    [],
  );

  const spoilerSafe = state.preferences.spoilerSafe;
  const editionMode = state.preferences.editionMode;

  const activeSummary = useMemo(
    () => getPlaystyleSummary(companion.playstyle, state.checked),
    [companion.playstyle, state.checked],
  );

  const currentStep = useMemo(
    () => orderedSteps.find((s) => state.checked[s.checkId] !== true) ?? null,
    [orderedSteps, state.checked],
  );

  const nextGate = useMemo(() => {
    for (const step of orderedSteps) {
      if (!step.gate) continue;
      const res = evaluateGate(step.gate, companion.playstyle, state.checked);
      if (!res.isSafe) {
        return {
          gateId: step.gate.id,
          stepOrder: step.order,
          title: resolveSpoilerText(step.gate.title, step.gate.spoilerTitle, spoilerSafe, false),
          remaining: res.remainingIds.length,
          isPermanentPonr: step.gate.isPermanentPonr,
        };
      }
    }
    return null;
  }, [orderedSteps, companion.playstyle, state.checked, spoilerSafe]);

  useEffect(() => {
    const currentLabel = currentStep
      ? `Stop #${String(currentStep.order).padStart(2, '0')}: ${currentStep.title}`
      : `Campaign Complete (${orderedSteps.length}/${orderedSteps.length})`;
    const nextCutoff = nextGate
      ? `${nextGate.title} (${nextGate.remaining} remaining)`
      : 'All Soft-Lock & Missable Gates Safe';
    publishTelemetry(currentLabel, nextCutoff);
  }, [currentStep, nextGate, orderedSteps.length, publishTelemetry]);

  const navItems: readonly NavItem[] = useMemo(() => {
    const stopsDone = orderedSteps.filter((s) => state.checked[s.checkId] === true).length;
    const jobsDone = JOB_META.filter((j) => state.checked[j.checkId] === true).length;
    const secDone =
      MIDLIGHT_META.filter((m) => state.checked[m.checkId] === true).length +
      RECRUIT_META.filter((r) => state.checked[r.checkId] === true).length;
    const errDone = ERRAND_META.filter((e) => state.checked[e.checkId] === true).length;
    const achDone = ACHIEVEMENTS.filter((a) => state.checked[a.checkId] === true).length;

    return [
      { id: 'hub', label: 'Durai Chronicle Hub', badge: `${activeSummary.percent}%` },
      { id: 'walkthrough', label: 'Chapters 1–4 Route', badge: `${stopsDone}/${orderedSteps.length}` },
      { id: 'jobs', label: '20+2 Jobs & Mechanics', badge: `${jobsDone}/${JOB_META.length}` },
      { id: 'secrets', label: 'Midlight & Recruits', badge: `${secDone}/17` },
      { id: 'errands', label: 'Errands & Zodiac', badge: `${errDone}/6` },
      {
        id: 'codex',
        label: 'Bestiary & Armory',
        badge: `${BESTIARY_META.totalEntries + ITEMS_META.totalEntries}`,
      },
      { id: 'trophies', label: '50 Trophies & Editions', badge: `${achDone}/${ACHIEVEMENTS.length}` },
    ];
  }, [orderedSteps, state.checked, activeSummary.percent]);

  const handleNavigate = useCallback((target: NavigationTarget) => {
    setActiveView(target.view);
    setMobileMenuOpen(false);

    if (target.targetId || target.subTab || target.searchQuery) {
      setDeepLink((prev) => ({
        targetId: target.targetId,
        subTab: target.subTab,
        searchQuery: target.searchQuery,
        nonce: prev.nonce + 1,
      }));
      if (!target.targetId) {
        window.scrollTo({ top: 0, behavior: getScrollBehavior() });
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            document.getElementById('main-content')?.focus({ preventScroll: true });
          });
        });
      }
    } else {
      setDeepLink((prev) => ({ nonce: prev.nonce + 1 }));
      window.scrollTo({ top: 0, behavior: getScrollBehavior() });
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          document.getElementById('main-content')?.focus({ preventScroll: true });
        });
      });
    }
  }, []);

  const handleSearchSelect = useCallback(
    (doc: SearchDocument) => {
      handleNavigate({
        view: doc.view,
        subTab: doc.subTab,
        targetId: doc.targetId,
      });
    },
    [handleNavigate],
  );

  function renderNavIcon(id: ViewId) {
    switch (id) {
      case 'hub':
        return <Home className="h-4 w-4 shrink-0" aria-hidden="true" />;
      case 'walkthrough':
        return <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />;
      case 'jobs':
        return <Layers className="h-4 w-4 shrink-0" aria-hidden="true" />;
      case 'secrets':
        return <Swords className="h-4 w-4 shrink-0" aria-hidden="true" />;
      case 'errands':
        return <ScrollText className="h-4 w-4 shrink-0" aria-hidden="true" />;
      case 'codex':
        return <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />;
      case 'trophies':
        return <Trophy className="h-4 w-4 shrink-0" aria-hidden="true" />;
    }
  }

  const syncBadgeLabel = !firebaseEnabled
    ? 'Local'
    : syncStatus === 'synced'
      ? 'Synced'
      : syncStatus === 'syncing'
        ? 'Syncing'
        : syncStatus === 'conflict'
          ? 'Conflict'
          : syncStatus === 'error'
            ? 'Sync Err'
            : user
              ? 'Cloud'
              : 'Sign In';

  const totalSearchableEntries =
    SEARCH_DOCUMENTS.length +
    JOB_META.length +
    COMBO_COUNT +
    MIDLIGHT_META.length +
    RECRUIT_META.length +
    ZODIAC_SIGN_COUNT +
    ERRAND_META.length +
    MONSTER_FAMILY_COUNT +
    BESTIARY_META.totalEntries +
    ITEMS_META.totalEntries;

  const editionBadge =
    editionMode === 'ivalice-chronicles'
      ? 'Ivalice Chronicles'
      : editionMode === 'wotl'
        ? 'War of the Lions'
        : 'PS1 Classic';

  const renderSidebar = (idPrefix: string) => (
    <div className="space-y-3">
      <div className="fft-window space-y-2.5 p-3.5">
        <div className="flex items-center justify-between text-xs">
          <label
            htmlFor={`${idPrefix}-playstyle`}
            className="font-mono text-[11px] font-bold uppercase tracking-wider text-zodiac"
          >
            Playstyle Scope
          </label>
          <span className="font-mono text-xs font-bold text-ink">{activeSummary.percent}%</span>
        </div>
        <select
          id={`${idPrefix}-playstyle`}
          value={companion.playstyle}
          onChange={(e) => setPlaystyle(e.target.value as PlaystyleMode)}
          className="fft-input py-1.5 text-xs font-semibold"
        >
          {(['story', 'platinum', '100%'] as const).map((m) => {
            const sum = getPlaystyleSummary(m, state.checked);
            return (
              <option key={m} value={m}>
                {PLAYSTYLE_META[m].shortLabel} — {sum.completed}/{sum.total}
              </option>
            );
          })}
        </select>
        <div className="flex items-center justify-between text-[11px] text-ink-muted">
          <span>{PLAYSTYLE_META[companion.playstyle].shortLabel}</span>
          <span className="font-mono font-bold text-ink">
            {activeSummary.completed}/{activeSummary.total}
          </span>
        </div>
        <progress
          value={activeSummary.completed}
          max={Math.max(1, activeSummary.total)}
          aria-label="Guide completion progress"
          className="fft-progress"
        />
        <div className="flex items-center justify-between border-t fft-divider pt-2 text-[11px]">
          <span className="text-ink-muted">Edition</span>
          <span className="font-mono font-bold text-zodiac">{editionBadge}</span>
        </div>
      </div>

      <nav aria-label="Guide sections" className="fft-window space-y-1 p-2.5">
        <p className="px-2 pb-1 pt-0.5 font-mono text-[10px] font-bold uppercase tracking-widest text-ink-muted">
          Durai Chronicle
        </p>
        {navItems.map((item) => {
          const active = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-current={active ? 'page' : undefined}
              onClick={() => handleNavigate({ view: item.id })}
              className={`fft-nav-item w-full text-xs ${active ? 'fft-nav-item-active' : ''}`}
            >
              <span className="flex items-center gap-2 truncate">
                {renderNavIcon(item.id)}
                <span className="truncate">{item.label}</span>
              </span>
              <span className="font-mono text-[11px] opacity-85">{item.badge}</span>
            </button>
          );
        })}
      </nav>

      <div className="fft-window space-y-2 p-3.5">
        <p className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-ponr">
          <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Next Soft-Lock / Cutoff Gate</span>
        </p>
        {nextGate ? (
          <>
            <p className="text-xs font-bold leading-snug text-ink">{nextGate.title}</p>
            <p className="font-mono text-[11px] text-ink-muted">
              Stop #{String(nextGate.stepOrder).padStart(2, '0')} · {nextGate.remaining} left
            </p>
            <button
              type="button"
              onClick={() => handleNavigate({ view: 'walkthrough', targetId: nextGate.gateId })}
              className="fft-btn w-full py-1.5 text-xs"
            >
              <AlertTriangle className="h-3.5 w-3.5 text-ponr" aria-hidden="true" />
              <span>Jump to Gate</span>
            </button>
          </>
        ) : (
          <p className="flex items-center gap-1.5 text-xs font-semibold text-emerald-acc">
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>All Soft-Lock &amp; Cutoff Gates Safe</span>
          </p>
        )}
      </div>
    </div>
  );

  return (
    <>
      <div ref={shellRef} className="min-h-screen bg-canvas text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-md focus:bg-amber-400 focus:px-3 focus:py-2 focus:text-xs focus:font-bold focus:text-stone-950"
        >
          Skip to main content
        </a>

        <header className="fft-rail sticky top-0 z-40">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-3 py-2.5 sm:px-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open navigation menu"
                className="fft-rail-btn px-2 lg:hidden"
              >
                <Menu className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href="https://appl3tree.github.io/FF-Guides/"
                rel="noopener noreferrer"
                className="fft-rail-btn hidden sm:inline-flex"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>All Guides</span>
              </a>
              <button
                type="button"
                onClick={() => handleNavigate({ view: 'hub' })}
                className="flex items-center gap-2 text-left"
              >
                <WarOfTheLionsCrest className="h-8 w-8 shrink-0" />
                <div className="leading-tight">
                  <span className="block font-display text-sm font-bold text-white sm:text-base">
                    Final Fantasy Tactics
                  </span>
                  <span className="hidden font-mono text-[11px] text-amber-200/85 sm:block">
                    {editionBadge} · {activeSummary.completed}/{activeSummary.total}
                  </span>
                </div>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="fft-rail-btn"
                aria-label="Open global guide search (Ctrl+K)"
              >
                <Search className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                <span className="hidden sm:inline">Search</span>
                <kbd className="hidden rounded border border-amber-300/35 bg-stone-950/70 px-1 py-0.5 font-mono text-[10px] md:inline">
                  Ctrl K
                </kbd>
              </button>

              <button
                type="button"
                aria-pressed={spoilerSafe}
                onClick={() => updatePreferences({ spoilerSafe: !spoilerSafe })}
                className="fft-rail-btn"
                title={
                  spoilerSafe
                    ? 'Spoiler-Safe Mode ON (click to reveal Lucavi & plot identities)'
                    : 'Spoilers Revealed (click to enable Spoiler-Safe Mode)'
                }
              >
                {spoilerSafe ? (
                  <EyeOff className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                ) : (
                  <Eye className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                )}
                <span className="hidden md:inline">
                  {spoilerSafe ? 'Spoiler-Safe' : 'Spoilers ON'}
                </span>
              </button>

              <button
                type="button"
                onClick={() =>
                  updatePreferences({
                    theme: state.preferences.theme === 'dark' ? 'light' : 'dark',
                  })
                }
                className="fft-rail-btn"
                aria-label={
                  state.preferences.theme === 'dark'
                    ? 'Switch to Durai Papers Light mode'
                    : 'Switch to Orbonne Vault Dark mode'
                }
              >
                {state.preferences.theme === 'dark' ? (
                  <Sun className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                ) : (
                  <Moon className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                )}
                <span className="hidden lg:inline">
                  {state.preferences.theme === 'dark' ? 'Light' : 'Dark'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setBackupOpen(true)}
                className="fft-rail-btn"
                aria-label="Open backup, restore, and run notes"
              >
                <Download className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                <span className="hidden lg:inline">Backup</span>
              </button>

              <button
                type="button"
                onClick={() => setAuthOpen(true)}
                className="fft-rail-btn"
                aria-label={`Cloud sync status: ${syncBadgeLabel}`}
              >
                {firebaseEnabled ? (
                  <Cloud className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                ) : (
                  <CloudOff className="h-3.5 w-3.5 text-stone-300" aria-hidden="true" />
                )}
                <span className="hidden sm:inline">{syncBadgeLabel}</span>
              </button>
            </div>
          </div>
        </header>

        <div className="mx-auto flex max-w-7xl gap-5 px-3 py-5 sm:px-4">
          {!(companion.focusMode && activeView === 'walkthrough') && (
            <aside className="hidden w-64 shrink-0 lg:block">
              <div className="sticky top-20">{renderSidebar('desktop')}</div>
            </aside>
          )}

          <main id="main-content" tabIndex={-1} className="min-w-0 flex-1 focus:outline-none">
            {activeView === 'hub' && (
              <ViewBoundary viewName="Durai Chronicle Hub">
                <DuraiHubView
                  checked={state.checked}
                  spoilerSafe={spoilerSafe}
                  editionMode={editionMode}
                  onChangeEdition={(mode) => updatePreferences({ editionMode: mode })}
                  playstyle={companion.playstyle}
                  onChangePlaystyle={setPlaystyle}
                  notesPreview={state.notes}
                  onOpenBackup={() => setBackupOpen(true)}
                  onNavigate={handleNavigate}
                />
              </ViewBoundary>
            )}

            {activeView === 'walkthrough' && (
              <ViewBoundary viewName="Chapters 1–4 Walkthrough">
                <Suspense fallback={<ViewFallback />}>
                  <WalkthroughView
                    checked={state.checked}
                    onToggleChecked={toggleChecked}
                    spoilerSafe={spoilerSafe}
                    editionMode={editionMode}
                    playstyle={companion.playstyle}
                    focusMode={companion.focusMode}
                    onToggleFocusMode={toggleFocusMode}
                    onNavigate={handleNavigate}
                    targetId={deepLink.targetId}
                    navNonce={deepLink.nonce}
                  />
                </Suspense>
              </ViewBoundary>
            )}

            {activeView === 'jobs' && (
              <ViewBoundary viewName="Jobs & Mechanics">
                <Suspense fallback={<ViewFallback />}>
                  <JobsAndMechanicsView
                    checked={state.checked}
                    onToggleChecked={toggleChecked}
                    spoilerSafe={spoilerSafe}
                    editionMode={editionMode}
                    onNavigate={handleNavigate}
                    targetId={deepLink.targetId}
                    subTab={deepLink.subTab}
                    navNonce={deepLink.nonce}
                  />
                </Suspense>
              </ViewBoundary>
            )}

            {activeView === 'secrets' && (
              <ViewBoundary viewName="Midlight’s Deep & Secret Recruits">
                <Suspense fallback={<ViewFallback />}>
                  <SecretsAndMidlightView
                    checked={state.checked}
                    onToggleChecked={toggleChecked}
                    spoilerSafe={spoilerSafe}
                    editionMode={editionMode}
                    onNavigate={handleNavigate}
                    targetId={deepLink.targetId}
                    subTab={deepLink.subTab}
                    navNonce={deepLink.nonce}
                  />
                </Suspense>
              </ViewBoundary>
            )}

            {activeView === 'errands' && (
              <ViewBoundary viewName="Errands, Zodiac & Monsters">
                <Suspense fallback={<ViewFallback />}>
                  <ErrandsAndZodiacView
                    checked={state.checked}
                    onToggleChecked={toggleChecked}
                    targetId={deepLink.targetId}
                    subTab={deepLink.subTab}
                    navNonce={deepLink.nonce}
                  />
                </Suspense>
              </ViewBoundary>
            )}

            {activeView === 'codex' && (
              <ViewBoundary viewName="Bestiary & Armory">
                <Suspense fallback={<ViewFallback />}>
                  <CodexAndPoachView
                    spoilerSafe={spoilerSafe}
                    targetId={deepLink.targetId}
                    subTab={deepLink.subTab}
                    searchQuery={deepLink.searchQuery}
                    navNonce={deepLink.nonce}
                  />
                </Suspense>
              </ViewBoundary>
            )}

            {activeView === 'trophies' && (
              <ViewBoundary viewName="50 Trophies & Editions">
                <Suspense fallback={<ViewFallback />}>
                  <TrophiesAndEditionsView
                    checked={state.checked}
                    onToggleChecked={toggleChecked}
                    spoilerSafe={spoilerSafe}
                    onNavigate={handleNavigate}
                    targetId={deepLink.targetId}
                    subTab={deepLink.subTab}
                    navNonce={deepLink.nonce}
                  />
                </Suspense>
              </ViewBoundary>
            )}
          </main>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          className="fft-modal-backdrop justify-start p-0 lg:hidden"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeMobileMenu();
          }}
        >
          <div
            ref={mobileDrawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Guide navigation"
            tabIndex={-1}
            className="h-full w-80 max-w-[88vw] overflow-y-auto border-r fft-divider bg-canvas p-4 shadow-2xl"
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="font-display text-sm font-bold text-ink">Final Fantasy Tactics</span>
              <button
                type="button"
                onClick={closeMobileMenu}
                aria-label="Close navigation menu"
                className="fft-btn p-1.5"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            {renderSidebar('mobile')}
          </div>
        </div>
      )}

      <CommandPalette
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        spoilerSafe={spoilerSafe}
        catalogTotalEntries={totalSearchableEntries}
        onSelect={handleSearchSelect}
      />

      <AuthModal
        open={authOpen && conflict === null}
        onClose={() => setAuthOpen(false)}
        firebaseEnabled={firebaseEnabled}
        user={user}
        syncStatus={syncStatus}
        syncError={syncError}
        onSignInGoogle={signInWithGoogle}
        onSignInEmail={signInWithEmail}
        onCreateAccount={createAccount}
        onSendReset={sendResetEmail}
        onSignOut={signOutUser}
      />

      <BackupModal
        open={backupOpen && conflict === null}
        onClose={() => setBackupOpen(false)}
        state={state}
        sessionUid={user?.uid ?? null}
        onUpdateNotes={updateNotes}
        onReplaceState={replaceState}
        onResetProgress={resetProgress}
      />

      <SyncConflictModal
        conflict={conflict}
        spoilerSafe={spoilerSafe}
        syncError={syncError}
        resolveLabel={getProgressLabel}
        onResolve={resolveConflict}
        onSignOut={signOutUser}
      />
    </>
  );
}
