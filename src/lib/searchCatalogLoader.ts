import { registerExtraSearchDocuments } from './search';

let loadPromise: Promise<void> | null = null;

export function ensureSearchCatalogsLoaded(): Promise<void> {
  if (loadPromise) return loadPromise;
  loadPromise = Promise.all([
    import('../data/jobsAndMechanics').then((m) =>
      registerExtraSearchDocuments(m.buildJobsAndMechanicsSearchDocs()),
    ),
    import('../data/midlightAndSecrets').then((m) =>
      registerExtraSearchDocuments(m.buildMidlightAndSecretsSearchDocs()),
    ),
    import('../data/errandsAndZodiac').then((m) =>
      registerExtraSearchDocuments(m.buildErrandsAndZodiacSearchDocs()),
    ),
    import('../data/bestiaryEncyclopedia').then((m) => {
      const res = m.buildBestiarySearchDocs();
      registerExtraSearchDocuments(res.docs, res.spoilerKeywordsMap);
    }),
    import('../data/itemsAndPoachingEncyclopedia').then((m) =>
      registerExtraSearchDocuments(m.buildGearSearchDocs()),
    ),
  ]).then(() => undefined);

  loadPromise.catch(() => {
    loadPromise = null;
  });
  return loadPromise;
}
