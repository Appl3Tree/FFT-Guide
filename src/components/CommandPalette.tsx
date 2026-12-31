import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react';
import { ArrowRight, Loader2, Search, X } from 'lucide-react';
import { useModalDialog } from '../hooks/useModalDialog';
import { getSearchCatalogCount, searchDocuments } from '../lib/search';
import { ensureSearchCatalogsLoaded } from '../lib/searchCatalogLoader';
import { resolveSpoilerText } from '../lib/spoiler';
import type { SearchDocument, SearchDocumentKind } from '../types/guide';

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  spoilerSafe: boolean;
  catalogTotalEntries: number;
  onSelect: (doc: SearchDocument) => void;
}

const KIND_LABELS: Record<SearchDocumentKind, string> = {
  step: 'WALKTHROUGH',
  job: 'JOB',
  combo: 'META COMBO',
  midlight: 'MIDLIGHT’S DEEP',
  recruit: 'SECRET RECRUIT',
  zodiac: 'ZODIAC',
  errand: 'ERRANDS',
  'monster-family': 'MONSTER / POACH',
  bestiary: 'BESTIARY',
  gear: 'GEAR / POACH',
  achievement: 'TROPHY',
  edition: 'EDITION',
};

export function CommandPalette({
  open,
  onClose,
  spoilerSafe,
  catalogTotalEntries,
  onSelect,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const [catalogVersion, setCatalogVersion] = useState(0);
  const [loadingCatalogs, setLoadingCatalogs] = useState(false);

  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listboxId = useId();

  useModalDialog({
    open,
    containerRef: dialogRef,
    initialFocusRef: inputRef,
    onClose,
  });

  useEffect(() => {
    if (!open) return;
    let alive = true;
    setLoadingCatalogs(true);
    ensureSearchCatalogsLoaded()
      .then(() => {
        if (!alive) return;
        setCatalogVersion(getSearchCatalogCount());
        setLoadingCatalogs(false);
      })
      .catch(() => {
        if (alive) setLoadingCatalogs(false);
      });
    return () => {
      alive = false;
    };
  }, [open]);

  const results = useMemo(() => {
    void catalogVersion;
    return searchDocuments(query, spoilerSafe, 24);
  }, [query, spoilerSafe, catalogVersion]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query, open]);

  const clampedIdx =
    results.length === 0 ? -1 : Math.min(activeIdx, results.length - 1);
  const activeOptionId =
    clampedIdx >= 0 ? `${listboxId}-opt-${clampedIdx}` : undefined;

  useEffect(() => {
    if (!open || !activeOptionId) return;
    document.getElementById(activeOptionId)?.scrollIntoView({ block: 'nearest' });
  }, [open, activeOptionId]);

  if (!open) return null;

  function handleInputKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (results.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx((i) => (i + 1) % results.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx((i) => (i - 1 + results.length) % results.length);
    } else if (e.key === 'Enter' && clampedIdx >= 0) {
      e.preventDefault();
      const chosen = results[clampedIdx];
      onSelect(chosen);
      onClose();
    }
  }

  return (
    <div
      className="fft-modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Global guide search"
        tabIndex={-1}
        className="fft-window flex max-h-[82vh] w-full max-w-2xl flex-col overflow-hidden"
      >
        <div className="fft-window-header flex items-center gap-2.5 px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-zodiac dark:text-amber-300" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            role="combobox"
            aria-expanded={results.length > 0}
            aria-controls={listboxId}
            aria-autocomplete="list"
            aria-activedescendant={activeOptionId}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder="Search Riovanes, Genji, Nelveska, Zodiark, Cloud, Chantage, Arithmetician..."
            className="w-full bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none dark:text-white dark:placeholder:text-stone-400"
          />
          {loadingCatalogs && (
            <Loader2
              className="h-4 w-4 shrink-0 animate-spin text-zodiac dark:text-amber-300"
              aria-hidden="true"
            />
          )}
          <button
            type="button"
            onClick={onClose}
            className="fft-rail-btn px-2 py-1"
            aria-label="Close search"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex items-center justify-between border-b fft-divider px-4 py-1.5 text-[11px] text-ink-muted">
          <span>
            {loadingCatalogs
              ? `Indexing full ${catalogTotalEntries}-entry Durai Chronicle catalogs...`
              : `${results.length} matching entries`}
          </span>
          <span className="font-mono">↑↓ Navigate · Enter Jump · Esc Close</span>
        </div>

        <div
          id={listboxId}
          role="listbox"
          aria-label="Search results"
          className="divide-y fft-divider overflow-y-auto"
        >
          {results.length === 0 ? (
            <p className="p-6 text-center text-xs text-ink-muted">
              No guide entries matched “{query}”. Try searching Riovanes, Elmdore, Nelveska,
              Zodiark, Beowulf, or Chantage.
            </p>
          ) : (
            results.map((doc, idx) => {
              const active = idx === clampedIdx;
              const title = resolveSpoilerText(doc.title, doc.spoilerTitle, spoilerSafe, false);
              const subtitle = resolveSpoilerText(
                doc.subtitle,
                doc.spoilerSubtitle,
                spoilerSafe,
                false,
              );
              return (
                <button
                  key={`${doc.kind}-${doc.id}`}
                  id={`${listboxId}-opt-${idx}`}
                  type="button"
                  role="option"
                  tabIndex={-1}
                  aria-selected={active}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => {
                    onSelect(doc);
                    onClose();
                  }}
                  className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left transition-colors ${
                    active ? 'bg-rose-500/15 dark:bg-amber-400/15' : 'hover:bg-rose-500/5'
                  }`}
                >
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="fft-pill fft-pill-zodiac text-[10px]">
                        {KIND_LABELS[doc.kind]}
                      </span>
                      <span className="truncate font-display text-sm font-bold text-ink">
                        {title}
                      </span>
                      {doc.badge && (
                        <span className="font-mono text-[11px] font-semibold text-azure">
                          {doc.badge}
                        </span>
                      )}
                    </div>
                    <p className="truncate text-xs text-ink-secondary">{subtitle}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-zodiac" aria-hidden="true" />
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
