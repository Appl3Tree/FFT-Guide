import { describe, expect, it } from 'vitest';
import { getSearchCatalogCount, searchDocuments } from '../src/lib/search';
import { ensureSearchCatalogsLoaded } from '../src/lib/searchCatalogLoader';

describe('FFT Global Search & Spoiler Safety', () => {
  it('loads all lazy encyclopedia catalogs and matches canonical FFT queries', async () => {
    const before = getSearchCatalogCount();
    await ensureSearchCatalogsLoaded();
    const after = getSearchCatalogCount();
    expect(after).toBeGreaterThan(before + 180);

    expect(searchDocuments('Riovanes', true).length).toBeGreaterThan(0);
    expect(searchDocuments('Nelveska', true).length).toBeGreaterThan(0);
    expect(searchDocuments('Chantage', true).length).toBeGreaterThan(0);
    expect(searchDocuments('Chaos Blade', true).length).toBeGreaterThan(0);
    expect(searchDocuments('Zodiark', true).length).toBeGreaterThan(0);
  });

  it('strictly hides Lucavi reveals when spoilerSafe=true and reveals them when false', async () => {
    await ensureSearchCatalogsLoaded();
    for (const secret of ['Belias', 'Cúchulainn', 'Zalera', 'Adrammelech', 'Hashmal', 'Altima', 'Elidibus']) {
      expect(searchDocuments(secret, true)).toHaveLength(0);
      expect(searchDocuments(secret, false).length).toBeGreaterThan(0);
    }
  });
});
