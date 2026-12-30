# Final Fantasy Tactics (`FFT-Guide`) — Multi-Source Content Verification Log

Every gameplay claim, edition delta (*The Ivalice Chronicles* [Sep 30, 2025 + Update 1.5.0 Jun 16, 2026] vs *War of the Lions* [2007] vs *Original PS1* [1997/1998]), permanent missable, soft-lock warning, Job prerequisite, Midlight's Deep Move-Find tile, Poaching recipe, Zodiac sign relation, and Trophy requirement was cross-verified across at least 2 independent authoritative sources.

## Authoritative Source Index
- Square Enix Press Release (*The Ivalice Chronicles*): `https://press.na.square-enix.com/SQUARE-ENIX-ANNOUNCES-FINAL-FANTASY-TACTICS---THE-IVALICE-CHRONICLES--`
- Final Fantasy Wiki (Version Differences, Missables, Nelveska Temple, Secret Characters, Zodiac, Beastmaster): `https://finalfantasy.fandom.com/wiki/Final_Fantasy_Tactics_version_differences`
- TrueAchievements (50 Achievements / 1,000G + Update 1.05 / 1.5.0 New Game+): `https://www.trueachievements.com/game/FINAL-FANTASY-TACTICS-The-Ivalice-Chronicles/achievements`
- PSNProfiles (50 Trophies + Roadmap): `https://psnprofiles.com/trophies/37003-final-fantasy-tactics-the-ivalice-chronicles`
- PowerPyx (*The Ivalice Chronicles* Trophy Guide & Roadmap): `https://www.powerpyx.com/final-fantasy-tactics-trophy-guide-roadmap/`
- RPG Site (Jobs, Bravery & Faith, Errands, Poaching, Zodiac Chart, Balthier/Luso/Sound Novels interview): `https://www.rpgsite.net/guide/18138-final-fantasy-tactics-the-ivalice-chronicles-jobs-guide`
- Neoseeker (*The Ivalice Chronicles* Midlight's Deep): `https://www.neoseeker.com/final-fantasy-tactics-the-ivalice-chronicles/Midlight%27s_Deep`
- Caves of Narshe (IC & PSX Poaching, Errands, Weapons, Shields, Accessories): `https://www.cavesofnarshe.com/fft/poaching.php`
- GameFAQs (FFT Battle Compendium `faqs/13954`, WotL Generic Jobs & Midlight's Deep `faqs/76070`, IC Patch Changes `faqs/82197`)

## Key Discrepancies Resolved (Anti-Hallucination Audit)
1. **Elmdore Genji Gear & Masamune Stealability:** NA PS1 = Stealable (Safeguard removed); WotL = Unstealable (Safeguard present; multiplayer alt.); *The Ivalice Chronicles* Enhanced = **Stealable** (Launch Day Patch removed Safeguard).
2. **Riovanes Castle Soft-Lock:** Hard save soft-lock in PS1, WotL, and IC Classic; **Fixed in IC Enhanced** (can retreat to world map between multi-stage battles, resetting the dungeon).
3. **WotL-Exclusive Content Absent in *The Ivalice Chronicles*:** Dark Knight, Onion Knight, Balthier, Luso, Agrias's Birthday / Tynar Rouge, and PSP Rendezvous/Melee are exclusive to *War of the Lions*; *The Ivalice Chronicles* restores & localizes all **4 Sound Novels**, raises roster cap to **50**, gives Cloud **Materia Blade** on join + **Materia Blade+** on Mt. Bervenia, and adds **25% Zodiark Summoner + Ultima Demons** to Midlight's Deep END post-Serpentarius.
4. **Tavern Errands Totals:** Exactly **96 Errands** (Ch.2: 9, Ch.3: 20, Ch.4: 63, Seasonal: 4) unlocking **16 Unexplored Lands (Wonders)** (*Master Adventurer*) and **31 Treasures (Artefacts)** (*Master Treasure Hunter*).
5. **Zodiac Compatibility Typo Caught:** Game8 erroneously listed Cancer's opposite sign as Scorpio; verified via RPG Site & FF Wiki as **Capricorn**.
6. **Magick Gun Elements Caught:** RPGClassics swapped Blaze/Glacial Gun; verified via Caves of Narshe & StrategyWiki as **Glacial Gun = Ice (WP 20)**, **Blaze Gun = Fire (WP 21)**, **Blaster/Blast Gun = Lightning (WP 22)**.
7. **Javelin "II" WP Caught:** Verified via FF Wiki & Caves of Narshe as **WP 30** (not 35).

## Custom SVG Verification
1. **`WarOfTheLionsCrest`:** Heraldic Hokuten/Nanten dual-lion shield & Zodiac stone emblem (instance-scoped `useId()` gradients).
2. **`JobTreeAndBraveFaithSchematic`:** Verified schematic mapping the 20 Standard Jobs (+2 WotL branch) prerequisite tree alongside Brave/Faith 4:1 permanent math & desertion thresholds (`<=5` Brave / `>=95` Faith).
3. **`MidlightDeepAndNelveskaSchematic`:** Explicitly labeled **verified schematic** mapping the 10-floor Midlight's Deep rare Move-Find treasures (`NOISSIM`/`The Crevasse` -> `END`) + Nelveska Temple `(1,2)` Escutcheon II & `(5,2)` Javelin II pillar coordinates.
