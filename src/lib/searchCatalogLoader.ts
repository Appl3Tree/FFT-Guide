import { registerExtraSearchDocuments } from './search';

interface CatalogLoader {
  readonly key: string;
  readonly load: () => Promise<void>;
}

const CATALOG_LOADERS: readonly CatalogLoader[] = [
  {
    key: 'jobs',
    load: () =>
      import('../data/jobsAndMechanics').then((m) => {
        registerExtraSearchDocuments(m.buildJobsAndMechanicsSearchDocs());
      }),
  },
  {
    key: 'midlight',
    load: () =>
      import('../data/midlightAndSecrets').then((m) => {
        registerExtraSearchDocuments(m.buildMidlightAndSecretsSearchDocs());
      }),
  },
  {
    key: 'errands',
    load: () =>
      import('../data/errandsAndZodiac').then((m) => {
        registerExtraSearchDocuments(m.buildErrandsAndZodiacSearchDocs());
      }),
  },
  {
    key: 'bestiary',
    load: () =>
      import('../data/bestiaryEncyclopedia').then((m) => {
        const res = m.buildBestiarySearchDocs();
        registerExtraSearchDocuments(res.docs, res.spoilerKeywordsMap);
      }),
  },
  {
    key: 'items',
    load: () =>
      import('../data/itemsAndPoachingEncyclopedia').then((m) => {
        registerExtraSearchDocuments(m.buildGearSearchDocs());
      }),
  },
  {
    key: 'mechanicsDeep',
    load: () =>
      import('../data/battleMechanicsDeep').then((m) => {
        registerExtraSearchDocuments(m.buildBattleMechanicsDeepSearchDocs());
      }),
  },
];

const loadedCatalogs = new Set<string>();
let loadPromise: Promise<void> | null = null;

export function ensureSearchCatalogsLoaded(): Promise<void> {
  if (loadedCatalogs.size === CATALOG_LOADERS.length) return Promise.resolve();
  if (loadPromise) return loadPromise;

  loadPromise = Promise.allSettled(
    CATALOG_LOADERS.map((entry) =>
      loadedCatalogs.has(entry.key)
        ? Promise.resolve()
        : entry.load().then(() => {
            loadedCatalogs.add(entry.key);
          }),
    ),
  )
    .then((results) => {
      const firstErr = results.find((r) => r.status === 'rejected');
      if (firstErr && firstErr.status === 'rejected') {
        loadPromise = null;
        throw firstErr.reason;
      }
    })
    .catch((err: unknown) => {
      loadPromise = null;
      throw err;
    });

  return loadPromise;
}
