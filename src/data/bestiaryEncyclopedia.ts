import type { BestiaryEntry, SearchDocument } from '../types/guide';

/**
 * Pure leaf encyclopedia (ZERO runtime imports) — isolated into 0 B cold-load `encyclopedia-bestiary` chunk.
 * 100% inline-linked across all 20 chronological walkthrough stops.
 */
export const BESTIARY_ENCYCLOPEDIA: readonly BestiaryEntry[] = [
  {
    "id": "en-boss-dorter-slums",
    "name": "Dorter Slums Ambush (Black Mages & High-Ground Archer)",
    "category": "boss",
    "location": "Merchant City of Dorter -> Sand Rat's Sietch -> Brigands' Den",
    "zodiac": "Mixed",
    "keySkills": "Instant-cast rooftop Archer sniping and multi-target Black Magick.",
    "tactics": "Send Ramza and a fast melee unit up the stairs to silence the rooftop Archer while your mage counters the alley casters.",
    "recovery": "episode-gated"
  },
  {
    "id": "en-boss-ch1-wiegraf",
    "name": "Wiegraf Folles (White Knight)",
    "category": "boss",
    "location": "Lenalian Plateau -> Fovoham Windflats -> Ziekden Fortress",
    "zodiac": "Virgo",
    "keySkills": "Swordskill Judgment Blade (Stop) and Hallowed Bolt from range.",
    "tactics": "Focus exclusively on Wiegraf; reducing him to critical HP ends the battle immediately.",
    "recovery": "episode-gated"
  },
  {
    "id": "en-boss-ch1-argath",
    "name": "Argath Thadalfus",
    "category": "boss",
    "location": "Lenalian Plateau -> Fovoham Windflats -> Ziekden Fortress",
    "zodiac": "Virgo",
    "keySkills": "High-ground Black Mages and Crossbow focus fire.",
    "tactics": "Defeating Argath ends the battle immediately; push up the central ramp with Haste or ranged spells.",
    "recovery": "episode-gated"
  },
  {
    "id": "en-boss-golgollada-gaffgarion",
    "name": "Gaffgarion (Fell Knight)",
    "category": "boss",
    "location": "Clockwork City of Goug -> Balias Swale -> Golgollada Gallows",
    "zodiac": "Virgo",
    "keySkills": "Shadowblade (HP drain) from range while your squad is split; retreats at critical HP.",
    "stealOrPoach": "Steal his rare Blood Sword here before critical HP (or use Rend Weapon to fully disable Shadowblade; stealing leaves weaker swordskills in PS1 and War of the Lions).",
    "tactics": "Collapse toward the scaffolding, steal/break his Blood Sword, then clear the Archers, Knights, and Time Mages.",
    "recovery": "episode-gated"
  },
  {
    "id": "en-boss-lionel-gaffgarion",
    "name": "Gaffgarion (Lionel Castle Gates)",
    "category": "boss",
    "location": "Lionel Castle, Castle Gates -> Lionel Castle, Oratory",
    "zodiac": "Virgo",
    "keySkills": "Traps Ramza in a 1v1 duel behind the closed castle gate (carries Ancient Sword, not Blood Sword).",
    "stealOrPoach": "Rend his Ancient Sword to shut down Shadowblade completely.",
    "tactics": "Hold with Chakra/Auto-Potion or step on the ground-level interior gate lever (3, 1 from height-5 Grassland) to let allies flood in.",
    "recovery": "episode-gated"
  },
  {
    "id": "en-boss-lionel-guardian",
    "name": "Cúchulainn, the Impure (Cardinal Delacroix)",
    "spoilerSafeName": "Lionel Castle Boss (Lucavi Guardian)",
    "category": "lucavi",
    "location": "Lionel Castle, Castle Gates -> Lionel Castle, Oratory",
    "zodiac": "Scorpio",
    "keySkills": "Area Bio spells (Toad/Petrify/Poison) and Nightmare (Sleep/Doom).",
    "tactics": "Spread your formation so area Bio/Nightmare only hits one target; hit hard with Holy, high-PA Monks, or Agrias Holy Sword.",
    "recovery": "episode-gated"
  },
  {
    "id": "en-boss-lesalia-zalmour",
    "name": "Inquisitor Zalmour Lucianada",
    "category": "boss",
    "location": "Mining Town of Gollund -> Royal City of Lesalia, Postern",
    "zodiac": "Sagittarius",
    "keySkills": "Arise/Cura support and flanking Knights/Monks (and bell-tower Curaga at Outlying Church).",
    "stealOrPoach": "White Robe at Lesalia Postern; guaranteed Angel Ring spoil at Outlying Church.",
    "tactics": "Focus fire or Silence Zalmour; KO'ing him ends the fight immediately.",
    "recovery": "episode-gated"
  },
  {
    "id": "en-boss-orbonne-izlude",
    "name": "Isilud Tengille (Nightblade; PS1: Izlude Tingel)",
    "category": "boss",
    "location": "Monastery Vaults 3F (2F -> 3F -> 1F sequence)",
    "zodiac": "Gemini",
    "keySkills": "Vaults 3F: long-range Jump, Counter, and innate Safeguard/Concentration.",
    "tactics": "Climb the shelves (Jump 5), optionally grab Catskin Bag (War of the Lions: Croakadile Bag, 10, 0 from height-9 Book), and reduce Isilud to critical HP (<20%) to end 3F.",
    "recovery": "episode-gated"
  },
  {
    "id": "en-boss-riovanes-wiegraf",
    "name": "Wiegraf Folles (1v1 Duel)",
    "category": "boss",
    "location": "Riovanes Castle, Castle Gates -> Keep -> Roof",
    "zodiac": "Virgo",
    "keySkills": "High-damage Swordskills in an isolated 1v1 duel with no allies.",
    "tactics": "Keep distance from Wiegraf while stacking Tailwind to 50 Speed, then stack Focus to finish him in one hit so your stats carry into Phase 2.",
    "recovery": "episode-gated"
  },
  {
    "id": "en-boss-riovanes-guardian",
    "name": "Belias, the Gigas (Wiegraf Lucavi)",
    "spoilerSafeName": "Riovanes Keep Boss (Lucavi Guardian)",
    "category": "lucavi",
    "location": "Riovanes Castle, Castle Gates -> Keep -> Roof",
    "zodiac": "Virgo",
    "keySkills": "Wide-area Cyclops summon (3 clock ticks with Swiftspell and ~1,085 HP in The Ivalice Chronicles Enhanced) + three Archaeodaemon escorts.",
    "tactics": "Carry Ramza's stacked Speed/PA from Phase 1 and finish the boss before Cyclops lands—defeating it ends the fight.",
    "recovery": "episode-gated"
  },
  {
    "id": "en-boss-riovanes-roof",
    "name": "Marquis Elmdore, Celia & Lettie (Rooftop)",
    "category": "boss",
    "location": "Riovanes Castle, Castle Gates -> Keep -> Roof",
    "zodiac": "Gemini / Virgo / Sagittarius",
    "keySkills": "Assassins inflict Stop or instant-KO (The Ivalice Chronicles Enhanced gives Virgo Celia 150% Best compatibility against Pisces Rapha!).",
    "stealOrPoach": "Optional steals: Hairband (PS1: Cachusha, Celia) & Barrette (PS1/War of the Lions: Barette, Lettie); War of the Lions Game Hunter Luso can learn Ultima here.",
    "tactics": "Bring high-Speed units to protect Rapha and reduce any ONE boss to critical HP (<20%) immediately.",
    "recovery": "episode-gated"
  },
  {
    "id": "en-boss-bervenia-meliadoul",
    "name": "Meliadoul Tengille (Divine Knight)",
    "category": "boss",
    "location": "Dugeura Pass -> Free City of Bervenia -> Finnath Creek",
    "zodiac": "Capricorn",
    "keySkills": "Unyielding Blade shatters equipped gear and deals HP damage (Safeguard blocks BOTH break and damage!).",
    "stealOrPoach": "Steal Defender (Weapon) and Chantage (Accessory — permanent Reraise + Regen!) before critical HP.",
    "tactics": "Equip Safeguard on frontliners, lure her down to steal Chantage & Defender, then drop her to critical HP.",
    "recovery": "episode-gated"
  },
  {
    "id": "en-boss-beddha-barich",
    "name": "Barich Fendsor (Machinist)",
    "category": "boss",
    "location": "Beddha Sandwaste & Lost Halidom (Endgame)",
    "zodiac": "Sagittarius",
    "keySkills": "Beddha auto-Poisons your party at battle start; fires Ice Glacial Gun (Beddha) / Lightning Blaster (Lost Halidom) + Arm/Leg Shot.",
    "stealOrPoach": "Steal Glacial Gun (PS1: Blaze Gun) at Beddha Sandwaste; Blaster at Lost Halidom.",
    "tactics": "Cure Poison with Purification/Esuna, wear Guardian Bracelets or Thief's Caps, kill the Black Mage, steal his gun, and KO Barich.",
    "recovery": "episode-gated"
  },
  {
    "id": "en-boss-nelveska-construct7",
    "name": "Construct 7 (Worker 7)",
    "category": "boss",
    "location": "Nelveska Temple",
    "zodiac": "Random",
    "keySkills": "0 Faith (immune to magick & all negative statuses except Confuse), self-damaging Dispose beam, and one 1-HP revive.",
    "tactics": "Chicken and Disable CANNOT work! Stall with Knight Rend Speed/Power plus Items or Chakra healing until you confirm Left Pillar (5, 9) Escutcheon II and Right Pillar (1, 9) Javelin II (from the height-4 Grassland corner) via Reequip.",
    "recovery": "permanent-missable"
  },
  {
    "id": "en-boss-limberry-elmdore",
    "name": "Marquis Messam Elmdore (Arc Knight)",
    "category": "boss",
    "location": "Mount Germinas -> Lake Poescas -> Limberry Castle (Gates -> Keep -> Undercroft)",
    "zodiac": "Gemini",
    "keySkills": "Shirahadori (Blade Grasp) blocks steals; Muramasa/Vampire inflicts Blood Suck & Confuse.",
    "stealOrPoach": "Steal Genji Gloves, Genji Armor, Genji Helm, Genji Shield, and Masamune (NA PS1 & The Ivalice Chronicles Enhanced ONLY; War of the Lions Elmdore has Safeguard). Learn Ultima on Ramza from Celia or Lettie.",
    "tactics": "Drop Elmdore's Bravery with Chicken/Intimidate so Shirahadori stops blocking steals, strip all 5 Genji/Masamune pieces, and let Ramza survive one Ultima cast.",
    "recovery": "permanent-missable"
  },
  {
    "id": "en-boss-limberry-guardian",
    "name": "Zalera, the Death Seraph (Elmdore Lucavi)",
    "spoilerSafeName": "Limberry Undercroft Boss (Lucavi Guardian)",
    "category": "lucavi",
    "location": "Mount Germinas -> Lake Poescas -> Limberry Castle (Gates -> Keep -> Undercroft)",
    "zodiac": "Gemini",
    "keySkills": "Status-heavy Ja/Nightmare spells and Skeleton reinforcements.",
    "tactics": "Ignore the undead escorts and focus all Swordskills and Holy casts directly on the boss.",
    "recovery": "episode-gated"
  },
  {
    "id": "en-boss-eagrose-guardian",
    "name": "Adrammelech, the Wroth (Dycedarg Lucavi)",
    "spoilerSafeName": "Eagrose Keep Boss (Lucavi Guardian)",
    "category": "lucavi",
    "location": "Eagrose Castle Keep -> Mullonde Cathedral",
    "zodiac": "Scorpio",
    "keySkills": "Confuse/Petrify statuses + Odin (3 clock ticks) / Bahamut (4 clock ticks) and ~3,000 HP in The Ivalice Chronicles Enhanced.",
    "stealOrPoach": "Steal Defender from the Phase 1 boss; Move-Find Blood Sword (3, 4) & Healing Staff (6, 3) from height-8 Flagstone.",
    "tactics": "Retains Phase 1's Scorpio sign despite the Capricorn stone! Wear Nu Khai Armbands/Ribbons, spread out, and Silence or finish quickly.",
    "recovery": "episode-gated"
  },
  {
    "id": "en-boss-midlight-serpentarius",
    "name": "Elidibus (Serpentarius Lucavi)",
    "spoilerSafeName": "Floor 10 END Boss (Serpentarius)",
    "category": "lucavi",
    "location": "Midlight's Deep (NOISSIM / The Crevasse -> END / Terminus)",
    "zodiac": "Serpentarius",
    "keySkills": "Huge-area Zodiark summon, Midgar Swarm, Poisonous Frog, and 6 Reaver (Apanda) escorts.",
    "stealOrPoach": "90% chance to learn Zodiark per qualifying hit when a Summoner survives it (1 learner per cast; Reraise KO does not count).",
    "tactics": "Keep Byblos alive, draw Zodiark onto a high-Brave Mana Shield + Manafont Summoner (>=1 MP), verify Zodiark learned before KO, then collect Chaos Blade (7, 10) & Chirijiraden (5, 12).",
    "recovery": "version-specific"
  },
  {
    "id": "en-boss-mullonde-guardian",
    "name": "Hashmal, Bringer of Order (Folmarv Lucavi)",
    "spoilerSafeName": "Airship Graveyard Guardian",
    "category": "lucavi",
    "location": "Airship Graveyard (first battle, Necrohol of Mullonde)",
    "zodiac": "Leo",
    "keySkills": "Bind (Stop), Quake, Melt, Tornado, and Meteor (~3,840 HP in The Ivalice Chronicles Enhanced, with no manual save before the Final Boss).",
    "stealOrPoach": "Guaranteed Ragnarok Knight's Sword Battle Trophy upon victory (Airship Graveyard Fight 1; past the Point of No Return, so not kept in inventory afterward).",
    "tactics": "Spread units, ward Stop (or leave 1 decoy), and finish with percentage damage or Swordskills.",
    "recovery": "episode-gated"
  },
  {
    "id": "en-boss-airship-final",
    "name": "Ultima / Altima, the High Seraph (Saint Ajora)",
    "spoilerSafeName": "Final Boss (Phases 1–2)",
    "category": "lucavi",
    "location": "Orbonne Vaults 4F–5F -> Necrohol of Mullonde -> Airship Graveyard",
    "zodiac": "Virgo",
    "keySkills": "Grand Cross (multi-status area attack), Ultima, and Divine/All-Ultima across two phases (The Ivalice Chronicles Enhanced: ~4,650 HP / ~5,500 HP; Tactician Speed 13 / 20).",
    "tactics": "Heal 1-HP Guest immediately, clear the 4 demons before the boss eats their crystals, equip Ribbons/Japa Mala, and use Disable (Phase 1) or Immobilize (Phase 2) + high-speed attacks.",
    "recovery": "episode-gated"
  },
  {
    "id": "en-mon-chocobo",
    "name": "Chocobo (Chocobo T1)",
    "category": "monster",
    "location": "Chapter 1–4 Random Maps & Story Skirmishes",
    "keySkills": "Beastmaster adjacent skill: Choco Esuna (Chocobo) / Choco Meteor (Black/Red Chocobo)",
    "stealOrPoach": "Common Poach: Phoenix Down · Rare Poach: Hi-Potion",
    "recovery": "revisitable"
  },
  {
    "id": "en-mon-black-chocobo",
    "name": "Black Chocobo (Chocobo T2)",
    "category": "monster",
    "location": "Chapter 2–4 Random Maps & Story Skirmishes",
    "keySkills": "Beastmaster adjacent skill: Choco Esuna (Chocobo) / Choco Meteor (Black/Red Chocobo)",
    "stealOrPoach": "Common Poach: Eye Drops · Rare Poach: X-Potion",
    "recovery": "revisitable"
  },
  {
    "id": "en-mon-red-chocobo",
    "name": "Red Chocobo (Chocobo T3)",
    "category": "monster",
    "location": "Chapter 3–4 Random Maps / Midlight’s Deep / Breeding",
    "keySkills": "Beastmaster adjacent skill: Choco Esuna (Chocobo) / Choco Meteor (Black/Red Chocobo)",
    "stealOrPoach": "Common Poach: Remedy · Rare Poach: Barrette (Rare Ware)",
    "recovery": "revisitable"
  },
  {
    "id": "en-mon-goblin",
    "name": "Goblin (Goblin T1)",
    "category": "monster",
    "location": "Chapter 1–4 Random Maps & Story Skirmishes",
    "keySkills": "Beastmaster adjacent skill: Goblin Punch / Mutilate",
    "stealOrPoach": "Common Poach: Potion · Rare Poach: Hi-Potion",
    "recovery": "revisitable"
  },
  {
    "id": "en-mon-black-goblin",
    "name": "Black Goblin (Goblin T2)",
    "category": "monster",
    "location": "Chapter 2–4 Random Maps & Story Skirmishes",
    "keySkills": "Beastmaster adjacent skill: Goblin Punch / Mutilate",
    "stealOrPoach": "Common Poach: Hi-Potion · Rare Poach: Antidote",
    "recovery": "revisitable"
  },
  {
    "id": "en-mon-gobbledygook",
    "name": "Gobbledygook (Goblin T3)",
    "category": "monster",
    "location": "Chapter 3–4 Random Maps / Midlight’s Deep / Breeding",
    "keySkills": "Beastmaster adjacent skill: Goblin Punch / Mutilate",
    "stealOrPoach": "Common Poach: Mage Masher · Rare Poach: Ancient Sword",
    "recovery": "revisitable"
  },
  {
    "id": "en-mon-bomb",
    "name": "Bomb (Bomb T1)",
    "category": "monster",
    "location": "Chapter 1–4 Random Maps & Story Skirmishes",
    "keySkills": "Beastmaster adjacent skill: Spark / Flame Attack / Self-Destruct",
    "stealOrPoach": "Common Poach: Flameburst Bomb · Rare Poach: Flame Rod",
    "recovery": "revisitable"
  },
  {
    "id": "en-mon-grenade",
    "name": "Grenade (Bomb T2)",
    "category": "monster",
    "location": "Chapter 2–4 Random Maps & Story Skirmishes",
    "keySkills": "Beastmaster adjacent skill: Spark / Flame Attack / Self-Destruct",
    "stealOrPoach": "Common Poach: Snowmelt Bomb (87.5% / 7/8) · Rare Poach: Flail of Flame (12.5% / 1/8; Flame Mace in War of the Lions, Flame Whip on PS1)",
    "recovery": "revisitable"
  },
  {
    "id": "en-mon-exploder",
    "name": "Exploder (Bomb T3)",
    "category": "monster",
    "location": "Chapter 3–4 Random Maps / Midlight’s Deep / Breeding",
    "keySkills": "Beastmaster adjacent skill: Spark / Flame Attack / Self-Destruct",
    "stealOrPoach": "Common Poach: Spark Bomb · Rare Poach: Flame Shield",
    "recovery": "revisitable"
  },
  {
    "id": "en-mon-red-panther",
    "name": "Red Panther (Panther T1)",
    "category": "monster",
    "location": "Chapter 1–4 Random Maps & Story Skirmishes",
    "keySkills": "Beastmaster adjacent skill: Blaster (Petrify/Stop) / Blood Suck",
    "stealOrPoach": "Common Poach: Antidote · Rare Poach: Battle Boots",
    "recovery": "revisitable"
  },
  {
    "id": "en-mon-coeurl",
    "name": "Coeurl (Panther T2)",
    "category": "monster",
    "location": "Chapter 2–4 Random Maps & Story Skirmishes",
    "keySkills": "Beastmaster adjacent skill: Blaster (Petrify/Stop) / Blood Suck",
    "stealOrPoach": "Common Poach: Gold Needle · Rare Poach: Germinas Boots",
    "recovery": "revisitable"
  },
  {
    "id": "en-mon-vampire-cat",
    "name": "Vampire Cat (Panther T3)",
    "category": "monster",
    "location": "Chapter 3–4 Random Maps / Midlight’s Deep / Breeding",
    "keySkills": "Beastmaster adjacent skill: Blaster (Petrify/Stop) / Blood Suck",
    "stealOrPoach": "Common Poach: Holy Water (87.5% / 7/8) · Rare Poach: Catskin Bag (12.5% / 1/8; Croakadile Bag in War of the Lions, C Bag on PS1)",
    "recovery": "revisitable"
  },
  {
    "id": "en-mon-piscodaemon",
    "name": "Piscodaemon (Mindflayer T1)",
    "category": "monster",
    "location": "Chapter 1–4 Random Maps & Story Skirmishes",
    "keySkills": "Beastmaster adjacent skill: Mind Blast / Level Blast (drops target 1 Level!)",
    "stealOrPoach": "Common Poach: Echo Herbs · Rare Poach: Hi-Potion",
    "recovery": "revisitable"
  },
  {
    "id": "en-mon-squidraken",
    "name": "Squidraken (Mindflayer T2)",
    "category": "monster",
    "location": "Chapter 2–4 Random Maps & Story Skirmishes",
    "keySkills": "Beastmaster adjacent skill: Mind Blast / Level Blast (drops target 1 Level!)",
    "stealOrPoach": "Common Poach: Shoulder Cape · Rare Poach: Sleep Blade",
    "recovery": "revisitable"
  },
  {
    "id": "en-mon-mindflayer",
    "name": "Mindflayer (Mindflayer T3)",
    "category": "monster",
    "location": "Chapter 3–4 Random Maps / Midlight’s Deep / Breeding",
    "keySkills": "Beastmaster adjacent skill: Mind Blast / Level Blast (drops target 1 Level!)",
    "stealOrPoach": "Common Poach: High Ether · Rare Poach: Vampire Cape",
    "recovery": "revisitable"
  },
  {
    "id": "en-mon-skeleton",
    "name": "Skeleton (Skeleton T1)",
    "category": "monster",
    "location": "Chapter 1–4 Random Maps & Story Skirmishes",
    "keySkills": "Beastmaster adjacent skill: Soulbind / Aqua Soul / Ice Soul",
    "stealOrPoach": "Common Poach: Holy Water · Rare Poach: Ether",
    "recovery": "revisitable"
  },
  {
    "id": "en-mon-bonesnatch",
    "name": "Bonesnatch (Skeleton T2)",
    "category": "monster",
    "location": "Chapter 2–4 Random Maps & Story Skirmishes",
    "keySkills": "Beastmaster adjacent skill: Soulbind / Aqua Soul / Ice Soul",
    "stealOrPoach": "Common Poach: Hi-Potion · Rare Poach: Partisan",
    "recovery": "revisitable"
  },
  {
    "id": "en-mon-skeletal-fiend",
    "name": "Skeletal Fiend (Skeleton T3)",
    "category": "monster",
    "location": "Chapter 3–4 Random Maps / Midlight’s Deep / Breeding",
    "keySkills": "Beastmaster adjacent skill: Soulbind / Aqua Soul / Ice Soul",
    "stealOrPoach": "Common Poach: Mage's Cloak · Rare Poach: Elven Cloak",
    "recovery": "revisitable"
  },
  {
    "id": "en-mon-ghoul",
    "name": "Ghoul (Ghost T1)",
    "category": "monster",
    "location": "Chapter 1–4 Random Maps & Story Skirmishes",
    "keySkills": "Beastmaster adjacent skill: Zombie Touch / Sleep Touch / Drain Touch",
    "stealOrPoach": "Common Poach: Ether · Rare Poach: Kunai",
    "recovery": "revisitable"
  },
  {
    "id": "en-mon-ghast",
    "name": "Ghast (Ghost T2)",
    "category": "monster",
    "location": "Chapter 2–4 Random Maps & Story Skirmishes",
    "keySkills": "Beastmaster adjacent skill: Zombie Touch / Sleep Touch / Drain Touch",
    "stealOrPoach": "Common Poach: Hi-Potion · Rare Poach: Main Gauche",
    "recovery": "revisitable"
  },
  {
    "id": "en-mon-revenant",
    "name": "Revenant (Ghost T3)",
    "category": "monster",
    "location": "Chapter 3–4 Random Maps / Midlight’s Deep / Breeding",
    "keySkills": "Beastmaster adjacent skill: Zombie Touch / Sleep Touch / Drain Touch",
    "stealOrPoach": "Common Poach: High Ether · Rare Poach: Mythril Gun",
    "recovery": "revisitable"
  },
  {
    "id": "en-mon-floating-eye",
    "name": "Floating Eye (Ahriman T1)",
    "category": "monster",
    "location": "Chapter 1–4 Random Maps & Story Skirmishes",
    "keySkills": "Beastmaster adjacent skill: Death Sentence / Circle / Devil's Gaze",
    "stealOrPoach": "Common Poach: Shuriken · Rare Poach: Platinum Dagger",
    "recovery": "revisitable"
  },
  {
    "id": "en-mon-ahriman",
    "name": "Ahriman (Ahriman T2)",
    "category": "monster",
    "location": "Chapter 2–4 Random Maps & Story Skirmishes",
    "keySkills": "Beastmaster adjacent skill: Death Sentence / Circle / Devil's Gaze",
    "stealOrPoach": "Common Poach: Fuma Shuriken · Rare Poach: Air Knife",
    "recovery": "revisitable"
  },
  {
    "id": "en-mon-plague-horror",
    "name": "Plague Horror (Ahriman T3)",
    "category": "monster",
    "location": "Chapter 3–4 Random Maps / Midlight’s Deep / Breeding",
    "keySkills": "Beastmaster adjacent skill: Death Sentence / Circle / Devil's Gaze",
    "stealOrPoach": "Common Poach: Yagyu Darkrood · Rare Poach: Zwill Straightblade (Rare Ware)",
    "recovery": "revisitable"
  },
  {
    "id": "en-mon-jura-aevis",
    "name": "Jura Aevis (Aevis T1)",
    "category": "monster",
    "location": "Chapter 1–4 Random Maps & Story Skirmishes",
    "keySkills": "Beastmaster adjacent skill: Feather Bomb / Beak (Petrify)",
    "stealOrPoach": "Common Poach: Potion · Rare Poach: Rubber Boots",
    "recovery": "revisitable"
  },
  {
    "id": "en-mon-steelhawk",
    "name": "Steelhawk (Aevis T2)",
    "category": "monster",
    "location": "Chapter 2–4 Random Maps & Story Skirmishes",
    "keySkills": "Beastmaster adjacent skill: Feather Bomb / Beak (Petrify)",
    "stealOrPoach": "Common Poach: Phoenix Down · Rare Poach: Hunting Crossbow",
    "recovery": "revisitable"
  },
  {
    "id": "en-mon-cockatrice",
    "name": "Cockatrice (Aevis T3)",
    "category": "monster",
    "location": "Chapter 3–4 Random Maps / Midlight’s Deep / Breeding",
    "keySkills": "Beastmaster adjacent skill: Feather Bomb / Beak (Petrify)",
    "stealOrPoach": "Common Poach: Gold Needle · Rare Poach: Featherweave Cloak",
    "recovery": "revisitable"
  },
  {
    "id": "en-mon-dryad",
    "name": "Dryad (Treant T1)",
    "category": "monster",
    "location": "Chapter 1–4 Random Maps & Story Skirmishes",
    "keySkills": "Beastmaster adjacent skill: Calm Spirit / Spirit of Life",
    "stealOrPoach": "Common Poach: Eye Drops · Rare Poach: Healing Staff (Rare Ware)",
    "recovery": "revisitable"
  },
  {
    "id": "en-mon-treant",
    "name": "Treant (Treant T2)",
    "category": "monster",
    "location": "Chapter 2–4 Random Maps & Story Skirmishes",
    "keySkills": "Beastmaster adjacent skill: Calm Spirit / Spirit of Life",
    "stealOrPoach": "Common Poach: Golden Staff · Rare Poach: Faerie Harp (Rare Ware)",
    "recovery": "revisitable"
  },
  {
    "id": "en-mon-elder-treant",
    "name": "Elder Treant (Treant T3)",
    "category": "monster",
    "location": "Chapter 3–4 Random Maps / Midlight’s Deep / Breeding",
    "keySkills": "Beastmaster adjacent skill: Calm Spirit / Spirit of Life",
    "stealOrPoach": "Common Poach: Protect Ring · Rare Poach: Defender (Rare Ware)",
    "recovery": "revisitable"
  },
  {
    "id": "en-mon-wisenkin",
    "name": "Wisenkin (Minotaur T1)",
    "category": "monster",
    "location": "Chapter 1–4 Random Maps & Story Skirmishes",
    "keySkills": "Beastmaster adjacent skill: Titan Crush / Blow Fire",
    "stealOrPoach": "Common Poach: Battle Axe · Rare Poach: Giant's Axe",
    "recovery": "revisitable"
  },
  {
    "id": "en-mon-minotaur",
    "name": "Minotaur (Minotaur T2)",
    "category": "monster",
    "location": "Chapter 2–4 Random Maps & Story Skirmishes",
    "keySkills": "Beastmaster adjacent skill: Titan Crush / Blow Fire",
    "stealOrPoach": "Common Poach: Coral Sword · Rare Poach: Slasher",
    "recovery": "revisitable"
  },
  {
    "id": "en-mon-sekhret",
    "name": "Sekhret (Minotaur T3)",
    "category": "monster",
    "location": "Chapter 3–4 Random Maps / Midlight’s Deep / Breeding",
    "keySkills": "Beastmaster adjacent skill: Titan Crush / Blow Fire",
    "stealOrPoach": "Common Poach: Holy Lance (Rare Ware) · Rare Poach: Ivory Pole (Rare Ware)",
    "recovery": "revisitable"
  },
  {
    "id": "en-mon-malboro",
    "name": "Malboro (Malboro T1)",
    "category": "monster",
    "location": "Chapter 1–4 Random Maps & Story Skirmishes",
    "keySkills": "Beastmaster adjacent skill: Bad Breath (multi-status area attack) / Malboro Virus",
    "stealOrPoach": "Common Poach: Platinum Dagger · Rare Poach: Ice Shield",
    "recovery": "revisitable"
  },
  {
    "id": "en-mon-ochu",
    "name": "Ochu (Malboro T2)",
    "category": "monster",
    "location": "Chapter 2–4 Random Maps & Story Skirmishes",
    "keySkills": "Beastmaster adjacent skill: Bad Breath (multi-status area attack) / Malboro Virus",
    "stealOrPoach": "Common Poach: Nu Khai Armband · Rare Poach: Chameleon Robe",
    "recovery": "revisitable"
  },
  {
    "id": "en-mon-greater-malboro",
    "name": "Greater Malboro (Malboro T3)",
    "category": "monster",
    "location": "Chapter 3–4 Random Maps / Midlight’s Deep / Breeding",
    "keySkills": "Beastmaster adjacent skill: Bad Breath (multi-status area attack) / Malboro Virus",
    "stealOrPoach": "Common Poach: Elixir (Rare Ware) · Rare Poach: Omnilex (Rare Ware)",
    "recovery": "revisitable"
  },
  {
    "id": "en-mon-behemoth",
    "name": "Behemoth (Behemoth T1)",
    "category": "monster",
    "location": "Chapter 1–4 Random Maps & Story Skirmishes",
    "keySkills": "Beastmaster adjacent skill: Almagest / Hurricane / Gigaflare",
    "stealOrPoach": "Common Poach: Guardian Bracelet · Rare Poach: Proudhide Bag",
    "recovery": "revisitable"
  },
  {
    "id": "en-mon-behemoth-king",
    "name": "Behemoth King (Behemoth T2)",
    "category": "monster",
    "location": "Chapter 2–4 Random Maps & Story Skirmishes",
    "keySkills": "Beastmaster adjacent skill: Almagest / Hurricane / Gigaflare",
    "stealOrPoach": "Common Poach: Envoûtement (Rare Ware) · Rare Poach: Artemis Bow (Rare Ware)",
    "recovery": "revisitable"
  },
  {
    "id": "en-mon-dark-behemoth",
    "name": "Dark Behemoth (Behemoth T3)",
    "category": "monster",
    "location": "Chapter 3–4 Random Maps / Midlight’s Deep / Breeding",
    "keySkills": "Beastmaster adjacent skill: Almagest / Hurricane / Gigaflare",
    "stealOrPoach": "Common Poach: Wizard's Rod · Rare Poach: Stoneshooter (Rare Ware)",
    "recovery": "revisitable"
  },
  {
    "id": "en-mon-dragon",
    "name": "Dragon (Dragon T1)",
    "category": "monster",
    "location": "Chapter 1–4 Random Maps & Story Skirmishes",
    "keySkills": "Beastmaster adjacent skill: Ice Breath / Thunder Breath / Fire Breath (plus Nelveska stepping stone!)",
    "stealOrPoach": "Common Poach: Jade Armlet · Rare Poach: Hardscale Bag",
    "recovery": "revisitable"
  },
  {
    "id": "en-mon-blue-dragon",
    "name": "Blue Dragon (Dragon T2)",
    "category": "monster",
    "location": "Chapter 2–4 Random Maps & Story Skirmishes",
    "keySkills": "Beastmaster adjacent skill: Ice Breath / Thunder Breath / Fire Breath (plus Nelveska stepping stone!)",
    "stealOrPoach": "Common Poach: Cashmere · Rare Poach: Dragon Rod (Rare Ware)",
    "recovery": "revisitable"
  },
  {
    "id": "en-mon-red-dragon",
    "name": "Red Dragon (Dragon T3)",
    "category": "monster",
    "location": "Chapter 3–4 Random Maps / Midlight’s Deep / Breeding",
    "keySkills": "Beastmaster adjacent skill: Ice Breath / Thunder Breath / Fire Breath (plus Nelveska stepping stone!)",
    "stealOrPoach": "Common Poach: Sortilège (Rare Ware) · Rare Poach: Dragon Whisker (Rare Ware)",
    "recovery": "revisitable"
  },
  {
    "id": "en-mon-hydra",
    "name": "Hydra (Hydra T1)",
    "category": "monster",
    "location": "Chapter 1–4 Random Maps & Story Skirmishes",
    "keySkills": "Beastmaster adjacent skill: Tri-Breath / Dark Whisper / Tri-Flame",
    "stealOrPoach": "Common Poach: Blood Sword (Rare Ware) · Rare Poach: Scorpion Tail (Rare Ware)",
    "recovery": "revisitable"
  },
  {
    "id": "en-mon-greater-hydra",
    "name": "Greater Hydra (Hydra T2)",
    "category": "monster",
    "location": "Chapter 2–4 Random Maps & Story Skirmishes",
    "keySkills": "Beastmaster adjacent skill: Tri-Breath / Dark Whisper / Tri-Flame",
    "stealOrPoach": "Common Poach: Septième Sens (Rare Ware) · Rare Poach: Rubber Suit (Rare Ware)",
    "recovery": "revisitable"
  },
  {
    "id": "en-mon-tiamat",
    "name": "Tiamat (Hydra T3)",
    "category": "monster",
    "location": "Chapter 3–4 Random Maps / Midlight’s Deep / Breeding",
    "keySkills": "Beastmaster adjacent skill: Tri-Breath / Dark Whisper / Tri-Flame",
    "stealOrPoach": "Common Poach: Wyrmweave Silk (Rare Ware) · Rare Poach: Whale Whisker (Rare Ware)",
    "recovery": "revisitable"
  },
  {
    "id": "en-mon-pig",
    "name": "Pig (Pig T1)",
    "category": "monster",
    "location": "Chapter 1–4 Random Maps & Story Skirmishes",
    "keySkills": "Beastmaster adjacent skill: Beasts' Whisper (revives ally with full HP at the cost of the Pig's life)",
    "stealOrPoach": "Common Poach: Maiden's Kiss · Rare Poach: Hairband (Rare Ware)",
    "recovery": "revisitable"
  },
  {
    "id": "en-mon-swine",
    "name": "Swine (Pig T2)",
    "category": "monster",
    "location": "Chapter 2–4 Random Maps & Story Skirmishes",
    "keySkills": "Beastmaster adjacent skill: Beasts' Whisper (revives ally with full HP at the cost of the Pig's life)",
    "stealOrPoach": "Common Poach: Chantage (Rare Ware) · Rare Poach: Nagnarok (Rare Ware)",
    "recovery": "revisitable"
  },
  {
    "id": "en-mon-wild-boar",
    "name": "Wild Boar (Pig T3)",
    "category": "monster",
    "location": "Chapter 3–4 Random Maps / Midlight’s Deep / Breeding",
    "keySkills": "Beastmaster adjacent skill: Beasts' Whisper (revives ally with full HP at the cost of the Pig's life)",
    "stealOrPoach": "Common Poach: Ribbon (Rare Ware) · Rare Poach: Fallingstar Bag (Rare Ware)",
    "recovery": "revisitable"
  },
  {
    "id": "en-job-squire",
    "name": "Enemy Squire",
    "category": "human-unit",
    "location": "Ch. 1–4 (Gariland / Mandalia)",
    "keySkills": "Stone, Rush, Focus",
    "tactics": "Early gear steals",
    "recovery": "revisitable"
  },
  {
    "id": "en-job-chemist",
    "name": "Enemy Chemist",
    "category": "human-unit",
    "location": "Ch. 1–4 (Gariland / Dorter)",
    "keySkills": "Throw Item (Potion/Phoenix Down)",
    "tactics": "Eliminate first to stop revives!",
    "recovery": "revisitable"
  },
  {
    "id": "en-job-archer",
    "name": "Enemy Archer",
    "category": "human-unit",
    "location": "Ch. 1–4 (Dorter / Ziekden)",
    "keySkills": "Aim +2..+7 from high ground",
    "tactics": "Dorter rooftop archers are Ch. 1’s first wall!",
    "recovery": "revisitable"
  },
  {
    "id": "en-job-black-mage",
    "name": "Enemy Black Mage",
    "category": "human-unit",
    "location": "Ch. 1–4 (Dorter / Zaland)",
    "keySkills": "Fire/Blizzard/Thunder/Fira/Firaga",
    "tactics": "Interrupt slow charge times with high speed!",
    "recovery": "revisitable"
  },
  {
    "id": "en-job-knight",
    "name": "Enemy Knight",
    "category": "human-unit",
    "location": "Ch. 1–4 (Ziekden / Golgollada)",
    "keySkills": "Arts of War (Rend Armor/Weapon/Shield)",
    "tactics": "Equip Safeguard or defeat them before gear breaks.",
    "recovery": "revisitable"
  },
  {
    "id": "en-job-thief",
    "name": "Enemy Thief",
    "category": "human-unit",
    "location": "Ch. 1–4 (Brigands’ Den / Dorter)",
    "keySkills": "Steal Heart (Charm!), Steal Equipment",
    "tactics": "Watch Steal Heart on opposite-sex units!",
    "recovery": "revisitable"
  },
  {
    "id": "en-job-white-mage",
    "name": "Enemy White Mage",
    "category": "human-unit",
    "location": "Ch. 1–4 (Lenalian / Lionel)",
    "keySkills": "Cure/Cura/Protect/Shell/Raise",
    "tactics": "Focus down or Silence before Raise fires.",
    "recovery": "revisitable"
  },
  {
    "id": "en-job-monk",
    "name": "Enemy Monk",
    "category": "human-unit",
    "location": "Ch. 2–4 (Balias / Riovanes)",
    "keySkills": "Aurablast, Shockwave, Revive, Chakra",
    "tactics": "Dangerous melee + ranged Earth/Shockwave.",
    "recovery": "revisitable"
  },
  {
    "id": "en-job-time-mage",
    "name": "Enemy Time Mage",
    "category": "human-unit",
    "location": "Ch. 2–4 (Lionel / Orbonne)",
    "keySkills": "Haste, Slow, Stop, Immobilize, Meteor",
    "tactics": "Dispel Haste or defeat them before Stop lands.",
    "recovery": "revisitable"
  },
  {
    "id": "en-job-mystic",
    "name": "Enemy Mystic",
    "category": "human-unit",
    "location": "Ch. 2–4 (Golgollada / Yuguewood)",
    "keySkills": "Induration (Petrify), Silence, Sleep, Invigoration",
    "tactics": "Bring Jade Armlet / Esuna against Petrify!",
    "recovery": "revisitable"
  },
  {
    "id": "en-job-geomancer",
    "name": "Enemy Geomancer",
    "category": "human-unit",
    "location": "Ch. 2–4 (Orbonne / Yardrow)",
    "keySkills": "Instant status Geomancy (Stop/Silence/Toad)",
    "tactics": "Zero-charge range-5 status pokes.",
    "recovery": "revisitable"
  },
  {
    "id": "en-job-dragoon",
    "name": "Enemy Dragoon",
    "category": "human-unit",
    "location": "Ch. 3–4 (Grogh / Fort Besselat)",
    "keySkills": "Jump (invulnerable while airborne)",
    "tactics": "Check CT list to step out of Jump landing tile!",
    "recovery": "revisitable"
  },
  {
    "id": "en-job-orator",
    "name": "Enemy Orator",
    "category": "human-unit",
    "location": "Ch. 3–4 (Yardrow / Bervenia)",
    "keySkills": "Entice, Mimic Darlavon (Sleep), Guns",
    "tactics": "Watch for Mythril/Magick Guns at range 8!",
    "recovery": "revisitable"
  },
  {
    "id": "en-job-summoner",
    "name": "Enemy Summoner",
    "category": "human-unit",
    "location": "Ch. 3–4 & Midlight’s Deep END",
    "keySkills": "Bahamut, Odin, Lich, Cyclops (The Ivalice Chronicles Enhanced Floor 10 END: Zodiark backup!)",
    "tactics": "In The Ivalice Chronicles Enhanced, random Summoners on Floor 10 END can teach Zodiark!",
    "recovery": "revisitable"
  },
  {
    "id": "en-job-samurai",
    "name": "Enemy Samurai",
    "category": "human-unit",
    "location": "Ch. 3–4 & Midlight’s Deep",
    "keySkills": "Iaido (instant area skills), Shirahadori",
    "tactics": "Use Magick/Guns to bypass Shirahadori!",
    "recovery": "revisitable"
  },
  {
    "id": "en-job-ninja",
    "name": "Enemy Ninja",
    "category": "human-unit",
    "location": "Ch. 3–4 & Midlight’s Deep (Lv.95+ Catch!)",
    "keySkills": "Dual Wield, Throw (Masamune/Chirijiraden/Chaos Blade!)",
    "tactics": "Equip Sticky Fingers on high-Brave unit at Lv.95+!",
    "recovery": "revisitable"
  },
  {
    "id": "en-job-arithmetician",
    "name": "Enemy Arithmetician",
    "category": "human-unit",
    "location": "Ch. 4 Random Maps & Midlight’s Deep",
    "keySkills": "Instant map-wide CT/Lv/Prime spells",
    "tactics": "High priority target if paired with Black/White!",
    "recovery": "revisitable"
  },
  {
    "id": "en-job-dancer",
    "name": "Enemy Dancer",
    "category": "human-unit",
    "location": "Ch. 4 & Midlight’s Deep",
    "keySkills": "Forbidden Dance (map-wide status!), Nameless Dance",
    "tactics": "Ribbon or Barrette blocks repeated status ailments.",
    "recovery": "revisitable"
  },
  {
    "id": "en-job-bard",
    "name": "Enemy Bard",
    "category": "human-unit",
    "location": "Ch. 4 & Midlight’s Deep",
    "keySkills": "Seraph Song, Nameless Song (party buffs)",
    "tactics": "Defeat early before party buffs stack up.",
    "recovery": "revisitable"
  },
  {
    "id": "en-job-ultima-demon",
    "name": "Ultima Demon / Archaic Demon",
    "category": "human-unit",
    "location": "Ch. 4 & Midlight’s Deep END (The Ivalice Chronicles Enhanced!)",
    "keySkills": "Unholy Darkness, Nanoflare, Ultima (The Ivalice Chronicles Enhanced END!)",
    "tactics": "Teaches Ramza Ch. 4 Ultima!",
    "recovery": "revisitable"
  }
];

export function buildBestiarySearchDocs(): {
  docs: SearchDocument[];
  spoilerKeywordsMap: Record<string, string>;
} {
  const spoilerKeywordsMap: Record<string, string> = {};
  const docs: SearchDocument[] = BESTIARY_ENCYCLOPEDIA.map((en) => {
    const safeName = en.spoilerSafeName ?? en.name;
    if (en.spoilerSafeName) {
      spoilerKeywordsMap[en.id] = `${en.id} ${en.name}`.toLowerCase();
    }
    return {
      id: en.id,
      kind: 'bestiary',
      title: safeName,
      spoilerTitle: en.spoilerSafeName ? en.name : undefined,
      subtitle: `${en.location} · ${en.keySkills}`,
      view: 'codex',
      subTab: 'bestiary',
      targetId: en.id,
      badge: en.category.toUpperCase(),
      keywords: `${en.id} bestiary ${safeName} ${en.location} ${en.zodiac ?? ''} ${en.keySkills} ${en.stealOrPoach ?? ''}`.toLowerCase(),
    };
  });
  return { docs, spoilerKeywordsMap };
}
