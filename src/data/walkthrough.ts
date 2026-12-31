import type { WalkthroughStep, WalkthroughStepDetail } from '../types/guide';
import {
  describeMidlightTiles,
  formatMidlightFloorLabel,
  MIDLIGHT_ROUTES,
} from './treasureRoutes';
import {
  NELVESKA_ANCHOR,
  NELVESKA_ESCUTCHEON,
  NELVESKA_JAVELIN,
  WALKTHROUGH_STEPS_META,
  type WalkthroughStepId,
} from './walkthroughMeta';

const WALKTHROUGH_STEP_DETAILS: Readonly<Record<WalkthroughStepId, WalkthroughStepDetail>> = {
  'step-01': {
    directions: [
      'New game: Capricorn (Dec 23–Jan 19) or Taurus (Apr 20–May 20) gives Ramza Good (125%) compatibility with human and monster Virgo bosses; remember incoming hits are also stronger. Capricorn has Best compatibility with Agrias. IC Enhanced treats opposite-sign humans as Best regardless of gender; PS1/WotL do not.',
      'Orbonne prologue: fixed formation, Ramza is your only controllable unit. Let Agrias and Gaffgarion hit the Knight and Archers from range, and use Ramza to pressure the Chemist from the flank or finish wounded foes. Defeat all five; there is no treasure-hunting setup or steal opportunity here.',
      'Gariland: deploy Ramza and four recruits alongside Delita. Put two Squires on the open street, two Chemists behind them, and advance along the outside of the houses. Hit the Chemist before the four Squires can get healed. Your Chemists throw Potions without buying Throw Items; use rear/side attacks and face the next attacker before ending turns.',
      'After Gariland, equip the Mythril Knife from battle spoils and use the Outfitter to restock Potions (learn for 30 Chemist JP) and Phoenix Downs (90 JP). In the Warriors’ Guild, aim for 65+ Bravery for fighters and roughly 65–84 Faith for casters; high Faith also increases the magick damage taken. Learn Focus (300 Squire JP) and JP Boost (200 JP in PS1, 250 in WotL/Enhanced) as JP permits. Travel west toward Mandalia; select it again after the flashback.',
    ],
  },
  'step-02': {
    directions: [
      'Mandalia: choose “Our first duty is to defeat the Brigade” (fight the enemy rather than rescue Argath). The deployed squad gets +10 battle Bravery (+2 permanent if otherwise unchanged), and Argath being KO’d does not fail the fight. “We must rescue their captive” gives no Bravery and makes Argath’s KO a loss. He joins as a guest either way. In IC Enhanced the Brigade choice later costs Ramza −10 battle Bravery at Ziekden through mandatory dialogue; the other deployed recruits keep their gain.',
      'Deploy Ramza and three allies with Delita and Argath. Let the Thief and four Squires come around the rocks, and hit the Red Panther at range to avoid Counter. If you chose rescue, put a Chemist in the forward row and move to heal Argath immediately. Pick up human crystals for offered abilities if safe; revive any core unit before its KO counter runs out.',
      'Mandalia tiles (height-1 Stone Outcropping): Broadsword (4, 8), Dagger (0, 12), Oak Staff (8, 6), Rod (4, 0). Treasure Hunter costs 100 Chemist JP; in IC Enhanced Chemists already have it innately.',
      'Go to Eagrose after Mandalia, buy Longswords and a Knight’s shield/armor, then pass Gariland (Plumed Hats and Leather Clothing) toward Siedge Weald. Work toward Squire Lv. 2 for Knight and Chemist Lv. 2 for Black Mage; save 350 Chemist JP for Throw Items only on non-Chemists using Items.',
      'Siedge Weald: deploy Ramza and three, with both guests. Stay on the near bank and thin the Goblins with Blizzard and the two Bombs with non-Fire attacks before you cross. Finish a low-HP Bomb before it can Self-Destruct. Loot from the height-4.5 Grassland corner: Bowgun (0, 10), Leather Cap (6, 5), Escutcheon (1, 3), Leather Helm (5, 0). Return to Gariland to rearm or continue east to Dorter.',
    ],
  },
  'step-03': {
    directions: [
      'Before Dorter, train in Mandalia or the Weald if needed. Take a Knight with a Longsword, a Chemist with Potion and Phoenix Down, and a high-Faith Black Mage with Thunder (50 JP). Move +1 (200 Squire JP) or Battle Boots help close gaps. Check the turn list before locking a spell to a tile or unit.',
      'Dorter Slums: Ramza and three deploy with Delita and Argath against three Archers, two Black Mages and a Knight. Put a caster on the elevated deployment tile if available. Let the guests climb toward the rooftop Archer; send the main group down the street for the Black Mages. Spread out, and move a unit targeted by a charged spell beside an enemy if it can do so safely. Equip the Iron Sword from the spoils.',
      'Dorter Slums tiles (height-1.5 Soil corner; Left, Up): Leather Armor (0, 4), Mythril Knife (6, 1), Clothing (4, 12), Longsword (7, 14).',
      'Sand Rat’s Sietch: split Ramza and Delita with one ally, and Argath with two. Put a Chemist and a durable fighter by Argath’s entrance, let the three Knights and two Monks come through the choke, and use Ramza’s group to pressure the lone Archer from the other door. Defeat all six. From height-3 Soil: Leather Clothing (9, 10), Bronze Helm (4, 5), Plumed Hat (2, 6), Linen Cuirass (0, 10).',
      'After the Sietch, report to Eagrose. Upgrade to Iron Swords/ Bronze Armor there and pick up an elemental rod and Red Hood in Gariland or Dorter. Learn Hi-Potion (200 Chemist JP) and stock it for the next fights. Optional Zeklaus Desert skirmish uses a different board: height-1 Sand corner → Blind Knife (2, 7), Battle Boots / Degenerator (0, 11), Thunder Rod (6, 8), Iron Sword (6, 17).',
      'Brigands’ Den: bring Ramza, both guests and three allies. Take the raised ground to flank the fort, use Thunder in the storm, and stop the two White Mages from healing or casting Black Magick. Watch the two Thieves’ Charm and gear steals. Loot before KO’ing Milleuda: height-2 Wooden Floor corner → Longbow (0, 0), Flame Rod (8, 10), White Staff (4, 9), Ice Rod (7, 10; Jump 4). Remove any gear you lent Argath before returning to Eagrose; he leaves during the visit.',
    ],
    bosses: [
      {
        id: 'boss-dorter-slums',
        name: 'Dorter Slums Ambush (Black Mages & High-Ground Archer)',
        zodiac: 'Mixed',
        keyThreat: 'Instant-cast rooftop Archer sniping and multi-target Black Magick.',
        recommendedSetup: 'Black Mage + Chemist + Knight/Monk with Potions and Phoenix Downs.',
        tactics: 'Let the guests climb while your main group pushes the street and interrupts the Black Mages. Put a caster forward if you want to hit the rooftop Archer yourself.',
        recovery: 'episode-gated',
      },
    ],
  },
  'step-04': {
    directions: [
      'From Eagrose, go back through Gariland to Lenalian Plateau. Run Ramza, Delita and four allies; secure the ridge for your ranged units, interrupt the two Black Mages and Time Mage, then KO Milleuda to end the fight. Attack from range to avoid Counter in older editions; IC Enhanced gives her Parry instead. From height-7.5 Grassland: Iron Helm (6, 6), Buckler (4, 8), Bronze Armor (4, 0), Red Hood (0, 5).',
      'Buy Mythril Swords and Chainmail in Eagrose before the mill; upgrade a caster to Thundara (200 Black Mage JP) if needed. Fovoham Windflats: Ramza, Delita and three allies approach below the cliff. Keep clear of Boco’s healing range while focusing Wiegraf with ranged magick or Rend Weapon (400 Knight JP); critical HP is enough. From height-1 Grassland: Mage Masher (6, 9), Hempen Robe (3, 5), Leather Plate (0, 0), Shoulder Cape (5, 1). Returning later uses a different map; its Degenerator is (11, 4) from height-10.5 Grassland.',
      'Ziekden Fortress: put your strongest caster or attacker with Ramza and Delita in squad one, and a durable pair in squad two. Block Argath’s path up the stairs; hit hard enough to outpace his Auto-Potion, and spread out against the Black Mages. KO Argath after any pickups. From height-1 Snow: Silken Robe (0, 0), Chainmail (2, 6), Ringmail (5, 4), Bronze Shield (9, 5). The IC Enhanced Mandalia dialogue penalty happens here even if you rush Argath. Save after the chapter transition.',
    ],
    bosses: [
      {
        id: 'boss-ch1-wiegraf',
        name: 'Wiegraf Folles (White Knight)',
        zodiac: 'Virgo',
        keyThreat: 'Northswain’s Strike and splash damage/Stop from Judgment Blade.',
        recommendedSetup: 'High-damage Black Mage or Monk; spread out to prevent AoE.',
        tactics: 'Focus exclusively on Wiegraf; reducing him to critical HP ends the battle immediately.',
        recovery: 'episode-gated',
      },
      {
        id: 'boss-ch1-argath',
        name: 'Argath Thadalfus',
        zodiac: 'Virgo',
        keyThreat: 'High-ground Black Mages and Crossbow focus fire.',
        recommendedSetup: 'Equip Auto-Potion and bring ranged magic or Monks.',
        tactics: 'Block the stairs so he can’t reach the roof. Use concentrated swings or spells instead of chip damage he can cancel with Auto-Potion.',
        recovery: 'episode-gated',
      },
    ],
  },
  'step-05': {
    directions: [
      'Chapter 2 roster: accept Alicia and Lavian. In WotL, keep both (plus Agrias and Mustadio once hired) for Agrias’s Birthday in Chapter 4. Learn Ramza’s Steel (200 JP; +5 battle Bravery, so repeated casts can build permanent Bravery from the net 4:1 conversion) and keep a separate low-Bravery treasure hunter.',
      'Dorter Street: deploy Ramza and three allies with Agrias and Gaffgarion. Advance along the street while the guests engage; take out the two Black Mages before the two Archers and two Thieves. Height-16 Chimney anchor: Barbut (0, 0; Jump 5 to get back down), Round Shield (6, 0), Shuriken (4, 6), Ice Bow (9, 8; Jump 4). After clearing the city, start errands for spare generics; shops add Headgear, Mythril gear and Spiked Boots.',
      'Araguay Woods: take Ramza and three allies with both guests and choose to rescue Boco. Declining rescue gives the deployed party −10 in-battle Bravery (−2 permanent if unchanged); rescue is neutral but Boco must not be KO’d. Advance on dry ground, use Ice against the Goblins and intercept the Black Goblin pursuing Boco. Accept Boco afterward, and leave roster slots free if breeding. Height-17 Cross Section corner: Headgear (5, 3), Mythril Armor (2, 4), Mythril Vest (5, 8), Spiked Boots (9, 11).',
      'Before Zeirchele Falls, remove Gaffgarion’s weapon, armor and Power Gauntlet. Where guest job changes are allowed (PS1/WotL), a weak alternate job further reduces the threat. At the falls deploy Ramza and three allies with a healer near the bridge; protect Ovelia from KO and hold the bridge while Delita takes the opposite side. Defeat the enemy Knights and Gaffgarion. From height-7 Stone Outcropping: Leather Cloak (1, 3), Platinum Dagger (5, 2), Coral Sword (7, 4), Poison Rod (8, 4).',
      'On the world map, take Ovelia’s Wizard’s Hat and Wizard’s Robe while she is still in the guest roster; she doesn’t deploy with Ramza again before leaving. Outfit your caster with the robe and buy any missing gear in Dorter/Eagrose before continuing south to Zaland.',
    ],
  },
  'step-06': {
    directions: [
      'Zaland: protecting Mustadio gives the deployed allies +10 battle Bravery (+2 permanent) but losing him to KO fails the battle. Prioritizing the enemy gives +5 (+1 permanent) without that loss condition. He becomes a guest after either choice. Deploy Ramza and three allies on the row nearest the gate with Agrias; use jump boosts or the gate and use White Magick through the wall. Take out the two Black Mages before the two Archers and Knights. From height-0 Grassland: Serpent Staff (2, 0), Mythril Helm (6, 7), Cypress Pole (9, 0), Mythril Shield (12, 4).',
      'Balias Tor: after the Zaland scene, select the Tor again if returned to the map. Put a fast attacker opposite Mustadio to deal with the Summoner on that flank; the other attackers pin the two Knights and two Archers on the hill. From height-3.5 Stone Outcropping: Wizard’s Hat (6, 3), Plate Mail (0, 8), Adamant Vest (6, 11), Power Gauntlet (2, 13). Enter Lionel for the audience and shop first; the party now has five regular deployment slots. Remove Ovelia’s gear before entering Lionel if you have not yet done so.',
      'Tchigolith Fenlands: deploy Ramza and four with Mustadio. Stay on dry land; standing in Depth 2 blocks actions without water movement protection. Petrify the Skeletons, Bonesnatch and Ghouls with Seal Evil if available, or use Phoenix Down and finish before undead revive. A Pig can replace the Floating Eye/Malboro only in this story encounter. If it spawns, recruit it before the last KO with Orator Entice (100 JP; Beast Tongue on other jobs for monster Speechcraft) or Tame at critical HP. Breed Pig → Swine (Chantage) → Wild Boar (Ribbon).',
      'Fenland tiles (height-2.5 Wasteland): Ashura (1, 11), Kotetsu (4, 8), Giant’s Axe (6, 0), Romandan Pistol (11, 10). Before Goug, circle back and report every running northern errand to reclaim your units; the route will close.',
    ],
  },
  'step-07': {
    directions: [
      'Before Goug: return to northern taverns for any dispatched units, and buy needed heavy gear in Lionel. Entering Goug commits you to the southern route; access returns at Chapter 3 (PS1/WotL can pass Lionel after the Gallows to reach towns beyond it). Do not invest in guest Mustadio or leave gear with him; the Goug battle resets his guest setup.',
      'Goug Lowtown: deploy Ramza and four; leave the unarmed guest Mustadio’s rescue to the story, since his KO does not fail this fight. Claim your roof and use guns or magick to hit the Summoners opposite it before they cast, then defeat the two Archers and two Thieves. From height-0.5 Wooden Floor: Battle Folio (0, 2), Lamia’s Harp (6, 4), Crossbow (8, 5), Lightning Bow (8, 8). ACCEPT Mustadio immediately after the battle and re-equip him; keep him permanently for Goug’s Chapter 4 chain and the IC Chronicle scene.',
      'Cross to Warjilis, then enter Balias Swale. Place a healer in Ramza’s three-unit squad near Agrias, and ranged attackers in the two-unit squad that faces the back Archer and Mage. Protect Agrias from KO while you clear all six. From height-8 Grassland: Battle Bamboo (2, 1), Javelin (11, 0), Flameburst Bomb (7, 11), Snowmelt Bomb (11, 11). Accept Agrias here, not after Lionel.',
      'Backtrack to Warjilis for Diamond Bracelets (Slow immunity), Hi-Potions and Phoenix Downs. For a steal, use Steal Weapon (600 Thief JP), ideally with Tailwind and Concentration (400 Archer JP); for a clean break use Rend Weapon (400 Knight JP). Keep Hi-Potions as the weakest stocked potion if using Auto-Potion.',
      'Golgollada Gallows: put Agrias or a strong fighter in squad two, with Ramza and two in squad one. Move toward the scaffolding instead of standing surrounded; use ranged pressure or Disable on Archers and handle Time Mages once the immediate threats are down. Steal Gaffgarion’s Blood Sword while he is standing; he retreats at critical HP and you still have to clear the other enemies. In legacy versions theft can leave him using weak swordskills; Rend/break shuts them down but destroys the sword.',
      'Gallows tiles (height-1 Brick): Golden Helm (2, 7), Golden Shield (3, 4), Green Beret (8, 7), Spark Bomb (8, 0). Save outside Lionel and resupply before selecting the castle itself.',
    ],
    bosses: [
      {
        id: 'boss-golgollada-gaffgarion',
        name: 'Gaffgarion (Fell Knight)',
        zodiac: 'Virgo',
        keyThreat: 'Shadowblade (HP drain) from range while your squad is split.',
        stealOrLearn: 'Steal the Blood Sword here before he reaches critical HP. Rend Weapon instead if you want to disable Shadowblade completely.',
        recommendedSetup: 'Steal Weapon (600 Thief JP) or Rend Weapon (400 Knight JP), Auto-Potion, and Diamond Bracelets.',
        tactics: 'If theft leaves him using low-damage Shadowblade, use Disable or finish him. Then defeat the remaining Archers, Knights and Time Mages.',
        recovery: 'episode-gated',
      },
    ],
  },
  'step-08': {
    directions: [
      'Before selecting Lionel, keep a separate world-map save. PS1/WotL can pass through Lionel by selecting a destination beyond it (e.g., Zaland en route to Eagrose) after the Gallows; IC Enhanced cannot. Bring Rubber Boots for the outside squad against Lightning Bows/Coral Swords, status wards for the second fight, and healing for Ramza (Monk Chakra, 350 JP, or Chemist Auto-Potion, 400 JP).',
      'Castle Gate: Ramza starts inside; the second squad faces the enemy from the rear of the placement grid. Put melee units in the top-right/rear row and casters toward the bottom-left. Disable the lone Summoner before its cast, then remove the Knights and Archers. Ramza can hold with Chakra or run to the ground-level lever inside the gate (3, 1 from height-5 Grassland) to let the others in. Gaffgarion carries an Ancient Sword in PS1/WotL, not a second Blood Sword. Win by defeating all foes.',
      'Gate loot (same height-5 Grassland anchor): Wizard’s Robe (2, 6), Rubber Boots (7, 5), Golden Armor (7, 7), Wizard Clothing (13, 6). WotL only: between gate and Oratory, control Delita with Ovelia at Zeirchele Falls; cross the bridge and use Holy Sword on the Knight, Mage and Archer before Ovelia can fall. No treasure hunter is deployable there.',
      'Oratory: spread Ramza and four allies across the start area; let the boss come down, cut off the stairs, and burst it with Agrias and your strongest attackers. Keep someone outside the Nightmare area for recovery and swap out Rubber Boots for Protect Rings (Sleep/Doom) or Jade Armlets (Petrify/Stop) as needed. From height-1 Flagstone (Ramza’s left at start): Guardian Bracelet (6, 3), Mage’s Cloak (6, 4), Protect Ring (8, 3), Osafune (8, 4). Chapter 3 reopens the northern routes after the Oratory; the Goug–Warjilis sea link closes.',
    ],
    bosses: [
      {
        id: 'boss-lionel-gaffgarion',
        name: 'Gaffgarion (Lionel Castle Gates)',
        zodiac: 'Virgo',
        keyThreat: 'Traps Ramza in a 1v1 duel behind the closed castle gate.',
        stealOrLearn: 'Rend Weapon stops his swordskills. The Blood Sword steal is in the earlier Gallows fight.',
        recommendedSetup: 'Ramza with Auto-Potion (Hi-Potions), Tailwind, and Knight/Monk damage.',
        tactics: 'Pull the gate switch to let allies flood in, or disarm Gaffgarion and burst him down.',
        recovery: 'episode-gated',
      },
      {
        id: 'boss-lionel-guardian',
        name: 'Lionel Castle Boss (Lucavi Guardian)',
        spoilerName: 'Cúchulainn, the Impure (Cardinal Delacroix)',
        zodiac: 'Scorpio',
        keyThreat: 'Bio spells (Toad/Petrify/Poison) and Nightmare (Sleep/Doom) in AoE.',
        recommendedSetup: 'Equip status wards (Jade Armlet / White Mage Esuna / Chemist Remedy) + Auto-Potion.',
        tactics: 'Spread your formation so AoE Bio/Nightmare only hits one target; burst with Holy, high-PA Monks, or Agrias Holy Sword.',
        spoilerTactics: 'Agrias (Cancer) has Good compatibility with Cúchulainn (Scorpio). Spread out against Bio/Nightmare and burst with her swordskills and high-PA melee.',
        recovery: 'episode-gated',
      },
    ],
  },
  'step-09': {
    directions: [
      'At Chapter 3 start, reclaim any trapped errand units in Lionel and start new tavern errands. Dens at Dorter/Warjilis become available now; Sal Ghidos opens in Chapter 4. For PS1/WotL, equip Poach (200 Thief JP) and buy the resulting items from the Den. In IC Enhanced the Den opens without a previous poach: bring pelts from monster finishing blows with Poach and look for the sparkle icon on rare pelts.',
      'Gollund: deploy Ramza and four with one healer on the side nearest Orran. Send the healer up the low steps to the right and the rest around the other side. Keep Orran alive while he casts Celestial Stasis; disable the gun Chemists and put Safeguard (250 Chemist JP) on anyone protecting rare gear from Thieves. Steal Mythril Guns from the Chemists or an Orichalcum Dirk/Germinas Boots from the rear Orator before ending the fight. From height-1.5 Snow: Close Helmet (2, 2), Iron Flail (5, 1), Spear (5, 6), Mage’s Staff (9, 9).',
      'Lesalia Postern: the fight starts on leaving town after the audience. Use Ramza’s pair to hold the upper stairs with Alma and place two mobile allies in the second group behind the gate. Let the three Knights and two Monks climb into ranged attacks; aim from the railing, not behind it. Steal Zalmour’s White Robe if desired, then KO him to end the fight. From height-0 Soil: Brigandine (9, 10), Ancient Sword (0, 10), Ninja Blade (0, 8), Diamond Bracelet (1, 0).',
      'Back on the map, take Alma’s Healing Staff, Barette and Red Shoes before Orbonne. Buy Aegis Shields or Sleep Blades in Lesalia and Chameleon Robes, Jujitsu Gis, Jade Armlets and X-Potions in the city shops as needed. Keep a world-map save before continuing south to Orbonne.',
    ],
    bosses: [
      {
        id: 'boss-lesalia-zalmour',
        name: 'Inquisitor Zalmour Lucianada',
        zodiac: 'Sagittarius',
        keyThreat: 'Arise/Cura support and flanking Knights/Monks.',
        recommendedSetup: 'High-mobility Monk or Ninja + Black Mage.',
        tactics: 'Focus fire on Zalmour; his defeat ends the fight immediately.',
        recovery: 'episode-gated',
      },
    ],
  },
  'step-10': {
    directions: [
      'Before Orbonne: keep a world-map backup; the order is 2F → 3F → 1F with no shopping between them. Take Alma’s Healing Staff, Barette and Red Shoes now if you haven’t. Bring Throw Items/Hi-Potions or X-Potions and Jump 5 mobility (e.g., Monk/Thief plus Germinas Boots), and buy a Chameleon Robe in Dorter for each unit you want protected on 1F.',
      'Vaults 2F: deploy Ramza and four; put your melee in front, caster/healer behind. Move targeted units off Jump panels when the turn list gives you time. Take out the Chemist before it revives the three Dragoons; intercept Haste from the two Time Mages or finish them last. From the height-9 Brick corner by the lower open door: Murasame (9, 0), Musk Pole (4, 9), Poison Bow (3, 4), Mythril Bow (0, 5).',
      'Vaults 3F: send a ranged attacker down the hall for the Summoner; put the others up the shelf stairs or jump straight to the bookcase with Jump 5. Isilud has Safeguard, so no weapon steal/rend. Get the Croakadile Bag before bringing him to critical HP, which ends the battle. Height-9 Book anchor: Croakadile Bag (10, 0), Ice Shield (6, 5), Flame Shield (9, 9), Headband (7, 11).',
      'Vaults 1F: Wiegraf comes through the central doorway. Equip Chameleon Robes on the whole squad to make his AI avoid Holy Sword (the strikes themselves are not Holy), or spread the formation and wear Jade Armlets for Stop. KO Wiegraf; critical alone will not finish this encounter. From height-0 Brick on Ramza’s left: Nu Khai Armband (0, 0), Reflect Ring (2, 6), Magepower Glove (6, 0; far wooden platform), Winged Boots (7, 11).',
      'Read the Scriptures of Germonique in the Chronicle for the IC trophy and visit Dorter for the next route. WotL only: cross Zeklaus Desert after Orbonne. Set Ramza and four at the near/upper-left edge of the deployment tiles, rush a healer to Luso, and keep him standing against three Behemoths, two Behemoth Kings and a Dark Behemoth. Entice/Tame or poach the rare tiers before the last KO. Accept Luso afterward with his Icebrand; the tiles are shared with the desert skirmish described in Stop 3. Skip this encounter on PS1/IC.',
    ],
    bosses: [
      {
        id: 'boss-orbonne-izlude',
        name: 'Isilud Tengille (Nightblade; PS1: Izlude Tingel)',
        zodiac: 'Gemini',
        keyThreat: 'Vaults 3F: long-range Jump, Counter and Safeguard.',
        recommendedSetup: 'Jump 5 to mount the shelves; use ranged spells or Holy Sword.',
        tactics: 'Bring Isilud to critical HP to end 3F. Don’t try to steal or rend his gear.',
        recovery: 'episode-gated',
      },
    ],
  },
  'step-11': {
    directions: [
      'Grogh Heights: deploy Ramza and four. Move up both sides of the narrow passes with a durable lead; Disable or KO the two gun Chemists before pursuing the Thief, Archer and Squires. Safeguard helps protect gear; claim a Mythril Gun from the battle spoils. Height-8.5 Grassland anchor: Sleep Blade (11, 1), Main Gauche (11, 10), Ame-no-Murakumo (4, 1), Kunai (0, 10).',
      'Yardrow: keep Rapha from being KO’d. Put your fastest healer and a melee blocker near the gate. Stop the three Ninjas before they swarm her and pressure the two Summoners through the wall; Marach’s retreat alone does not win. One Ninja may carry Japa Mala and a Summoner a Magick Ring. From height-1.5 Grassland: Mythril Gun (0, 4), Slasher (5, 7), Flame Mace (5, 11), Hunting Bow (0, 9); bring Jump 5 for the last two. WotL only: when leaving Yardrow, Delita and Ovelia face two Ninjas at the Chapel Ruins. Use Holy Sword to finish each before Ovelia is KO’d.',
      'Yuguewood: bring Ramza and four with Rapha. Use Mustadio’s Seal Evil to petrify the undead Black/Time Mages and ghosts so they cannot revive; Phoenix Downs KO them but do not prevent revival. Prioritize the Black Mages and stay close enough to finish the rest before their countdowns. From height-2 Grassland: Damask Cloth (2, 5), Iron Fan (4, 5), Mythril Spear (7, 2), Bestiary (11, 1).',
      'Before Riovanes, shop at Yardrow for a Green Beret, Hermes Shoes, Chameleon Robe and X-Potions. Learn Tailwind (200 Squire JP), Focus (300), Auto-Potion (400 Chemist JP), or Mana Shield (400 Time Mage) with Manafont (350 Mystic). For Auto-Potion, sell weaker potions only after stocking X-Potions. Raise Ramza’s Bravery with Steel for reaction reliability; keep his Faith modest if he’s taking magick rather than casting it. Retrieve your errands and save separately before the castle.',
    ],
  },
  'step-12': {
    directions: [
      'Keep a world-map backup before entering. In PS1/WotL/IC Classic, an inside save can trap you without supplies or the right jobs; IC Enhanced can retreat and reset the sequence. Before deploying at the gate, remove Rapha’s equipment if you want to trigger her early withdrawal there; do not confuse that fight with the rooftop rescue.',
      'Castle Gate: put a fast armored attacker with Ramza and Rapha, and three allies in the follow-up squad. Reach the stairs beyond the drawbridge while ranged allies pressure the Archers overhead; Golem, Archer’s Bane or Shirahadori can buy time. Bringing either Rapha or Marach to critical causes both to leave, but you must still defeat the Knights and Archers. Height-3 Grassland: Celebrant’s Miter (0, 11), Diamond Helm (4, 4), Aegis Shield (8, 3), Fuma Shuriken (11, 11).',
      'Keep duel: only Ramza deploys at first. Chameleon Robe makes Wiegraf’s AI avoid Holy Sword, not Martial Arts. Kite while using Tailwind and Focus; take only one action when safe to get your next turn sooner. Use X-Potion Auto-Potion, or Mana Shield with at least 1 MP and Chakra/Manafont to restore it. Drop Wiegraf to critical HP, not necessarily zero. IC Enhanced’s transition is below 25% (~258 damage against a 343-HP roll); don’t rely on that exact number in older editions.',
      'If trapped without a robe, look for a Chameleon Robe (or common Ether) on the height-4 tile by the torch: (4, 5) from the height-3 Flagstone corner to Ramza’s left. To wear it during the duel, put Ramza in a robe-capable job such as his Squire and equip both Treasure Hunter and Reequip. An IC Enhanced Chemist can find it with innate Treasure Hunter but cannot wear robes; retreat to buy one before retrying if needed. The other tiles are Jujitsu Gi (6, 2), Diamond Armor (9, 0) and Germinas Boots (9, 7).',
      'Keep second phase: bring one supporting ally near Ramza and three on the other side. Ramza’s stacked Speed/PA carries over, so close in and hit the guardian before Cyclops resolves. In IC Enhanced, Swiftspell cuts Cyclops to three clockticks and the guardian averages roughly 1,085 HP outside patched Squire difficulty. Spread out, protect against Stone, and focus the boss rather than its three Archaeodaemons.',
      'Roof: Ramza starts on a fixed tile; put the other three as far forward in deployment as possible. Use Green Beret/Hermes Shoes/fast jobs to get a turn, and Jade Armlet with Jujitsu Gi or a Barette for Stop/instant KO on a decoy. In IC Enhanced, Virgo Celia has Best (150%) compatibility with Pisces Rapha, not Worst (50%) as in PS1/WotL. Screen Rapha and bring any one of the three enemies to critical HP. Keep the finishing hit back if stealing Celia’s Cachusha or Lettie’s Barette. WotL only: Game Hunter Luso can learn Ultima if hit and left standing; Ramza cannot learn it until Chapter 4.',
      'Roof tiles (height-1.5 Stone Wall to Ramza’s left): Elven Cloak (3, 3), Orichalcum Dirk (3, 5), Kodachi (3, 7), Jade Armlet (10, 3). Accept Rapha and Marach after the roof; Rapha’s starting 31 Bravery makes her a good candidate for the Nelveska/Midlight hunter role.',
    ],
    bosses: [
      {
        id: 'boss-riovanes-wiegraf',
        name: 'Wiegraf Folles (1v1 Duel)',
        zodiac: 'Virgo',
        keyThreat: 'High-damage Swordskills in an isolated 1v1 duel with no allies.',
        recommendedSetup: 'Ramza with Chameleon Robe, Auto-Potion (X-Potions only), Squire Tailwind + Focus, and Ninja/Monk or Dual Wield.',
        tactics: 'Kite Wiegraf while stacking Tailwind and Focus, heal while you keep your distance, then push him into critical HP. Ramza’s buffs carry forward.',
        recovery: 'episode-gated',
      },
      {
        id: 'boss-riovanes-guardian',
        name: 'Riovanes Keep Boss (Lucavi Guardian)',
        spoilerName: 'Belias, the Gigas (Wiegraf Lucavi)',
        zodiac: 'Virgo',
        keyThreat: 'Cyclops AoE summon + three Archaeodaemon escorts.',
        recommendedSetup: 'Carry Ramza\'s stacked Speed/PA from Phase 1; bring Auto-Potion and ranged burst.',
        tactics: 'Focus all fire on the boss—defeating it ends the fight even if the escorts survive.',
        spoilerTactics: 'Belias uses monster Zodiac rules (Capricorn/Taurus Ramza deals +25%). Rush Belias down immediately with Ramza\'s carried-over Speed.',
        recovery: 'episode-gated',
      },
      {
        id: 'boss-riovanes-roof',
        name: 'Marquis Elmdore, Celia & Lettie (Rooftop)',
        zodiac: 'Gemini / Virgo / Sagittarius',
        keyThreat: 'Assassins can Stop, Shadowstitch, or instant-KO Rapha before you act.',
        recommendedSetup: 'High-Speed Ninja/Monk with Germinas Boots or Sprint Shoes; equip Ribbon/Japa Mala if available.',
        tactics: 'Reducing Elmdore, Celia, OR Lettie to critical HP ends the battle immediately—burst Celia or Lettie on turn 1.',
        recovery: 'episode-gated',
      },
    ],
  },
  'step-13': {
    directions: [
      'At Chapter 4 start, learn Shout (500 JP) in Ramza’s base job. Start the early Chapter 4 errands and begin the Goug quest whenever ready (Stop 15). WotL only: with Agrias, Mustadio, Alicia and Lavian in your roster and at least 500,000 gil, arrive at Gollund or Lesalia on Cancer 1 (after Gemini 32) for Tynar Rouge. Walk between the two towns to land on the date; it costs 50,000 gil and the date recurs next year if missed.',
      'Dugeura Pass: Ramza and four. Send two mobile units up the pass while the main group ties up the two Dragoons and Knight. Disable the Black Mages before they cast; KO all six. From height-1 Grassland: Diamond Sword (4, 0), Wizard’s Rod (1, 5), Golden Staff (7, 6), Windslash Bow (0, 9).',
      'Bervenia: stack the first squad with slower units and deploy a quick fighter in the second to intercept the Ninja. Lure Meliadoul down; use the crate to reach the two Summoners but don’t KO one on it and block the climb. Chemist Safeguard (250 JP) prevents both equipment destruction and the associated HP damage. Steal the Defender (Steal Weapon, 600 JP) and Chantage (Steal Accessory, 500 JP) before critical HP ends the battle. Chantage grants Regen and recurring Reraise. Height-1.5 Grassland: Partisan (2, 7), Bloodstring Harp (8, 0), Papyrus Codex (7, 5), Gokuu Pole (10, 9).',
      'WotL only, after Bervenia: read “Rash of Thefts” in Gollund or Lesalia, then “A Call for Guards” at Dorter. Try to leave Dorter to start the Slums fight. Ramza and three deploy with Balthier; keep him from KO as he shoots from range, regroup and take down the Thief/Monk, three Archers and White Mage. Accept Balthier for his Ras Algethi and Mirage Vest; Slums tiles are shared with Stop 3. No version of IC has this encounter.',
      'Finnath Creek: two squads; leave the isolated deep-water deployment tile empty. Focus the Red Chocobos before instant Choco Meteor stacks up; finish one yellow Chocobo at a time so Choco Cure cannot undo your damage. A random Pig can spawn in this story fight; bring Entice/Tame if you still need a breeder. From height-2 Grassland: Pantherskin Bag (5, 1; height 3.5 by a tree), Black Cowl (14, 3), Power Garb (4, 9), Diamond Shield (1, 2). Continue to Zeltennia.',
    ],
    bosses: [
      {
        id: 'boss-bervenia-meliadoul',
        name: 'Meliadoul Tengille (Divine Knight)',
        zodiac: 'Capricorn',
        keyThreat: 'Unyielding Blade can break gear. Safeguard blocks the corresponding HP damage too.',
        stealOrLearn: 'Steal Defender and Chantage before she reaches critical HP.',
        recommendedSetup: 'Safeguard on the front line; a fast Thief with Steal Weapon and Steal Accessory.',
        tactics: 'Lure her off the high ground to steal. When ready, knock her into critical HP to finish the fight.',
        recovery: 'episode-gated',
      },
    ],
  },
  'step-14': {
    directions: [
      'Outlying Church: deploy Ramza and four with Delita, favoring the right-side tiles nearest the bell tower. Target Zalmour above the start with vertical-range magick or swordskills; Silence stops his healing. KO him to win an Angel Ring. Before the finishing hit, check the height-1.5 Grassland anchor: Magick Ring (5, 4), Assassin’s Dagger (2, 4), White Robe (6, 8), Japa Mala (5, 5; height-19 tower).',
      'Beddha Sandwaste: the opening scene inflicts Poison on the deployed party regardless of gear. Cure it with Purification (200 Monk JP), Esuna or Antidote; Guardian Bracelets or Thief’s Caps block Arm/Leg Shot, and Ice Shields counter his ice-elemental shots. Deploy a fast Thief if you want Barich’s Glacial Gun (PS1: Blaze Gun). Keep the group spread, eliminate the rear Black Mage and steal before KO’ing Barich. Four Yagyu Darkroods, height-1 Sand: (3, 4), (3, 8), (7, 3), (8, 8).',
      'Fort Besselat: save outside. Pick one wall; the other route’s fight and treasure tiles aren’t part of this siege. South Wall: split Ramza and four across the two side ramps, secure high ground and KO the Ninja, Thief, three Knights and two Archers. Height-10 Brick: Carabineer Mail (2, 7), Platinum Shield (4, 2), Gold Hairpin (7, 4), Yagyu Darkrood (11, 1); Circlet in spoils.',
      'North Wall: send your quickest high-Jump unit over the first wall to stop the Summoner; use the crate if you can’t clear it from the ground. Finish the Monk, two Dragoons and two Archers. Height-1 Grassland: Kiku-ichimonji (1, 0), Air Knife (9, 3), Runeblade (2, 7), Angel Ring (12, 10); Carabineer Mail in spoils.',
      'Sluice: deploy 3/2, one group per path up the dam. Remove the Black Mages uphill and watch the two Knights standing on switches. PS1/IC Classic: move Ramza onto both lever tiles to win; knock the guards off or allow their bodies to clear. IC Enhanced: pull both switches OR defeat all foes. WotL: defeat all foes; no switch action required. From height-1 Flagstone, levers are (8, 2) and (8, 7); treasure tiles are Crystal Shield (1, 4), Crystal Helm (5, 7), Lambent Hat (8, 5), Crystal Mail (11, 0).',
      'Accept Orlandeau with Excalibur (Auto-Haste). The route toward Sal Ghidos is open; when offered a flower on your FIRST visit, buy it for 1 gil. Declining blocks the WotL Nelveska/Cloud chain and can lock out the Cloud route in the older editions. Follow Stops 15–16 for Goug before continuing toward Limberry.',
    ],
    bosses: [
      {
        id: 'boss-beddha-barich',
        name: 'Barich Fendsor (Machinist)',
        zodiac: 'Sagittarius',
        keyThreat: 'Scripted opening Poison, ice gunshots, Immobilize and Disable.',
        stealOrLearn: 'Steal Glacial Gun (PS1: Blaze Gun) before KO.',
        recommendedSetup: 'Guardian Bracelets (or Thief’s Caps), Ice Shields, and a Monk with Purification.',
        tactics: 'Clear Poison, keep the Black Mage from casting, and rush Barich directly once any desired steal is done.',
        recovery: 'episode-gated',
      },
    ],
  },
  'step-15': {
    directions: [
      'Any time in Chapter 4, visit Goug with Mustadio still in the roster for the metallic-sphere scene. Read “The Haunted Mine” at Gollund’s Tavern (PS1: “Ghost of Colliery”), then enter Lesalia. Accept Beowulf’s offer to come along (second choice in WotL); refusing permanently blocks this chain. Save before re-entering Gollund and buy Ice Shields/White Robes for the slope, a non-Ice weapon for the ridge and Stone protection for the shaft.',
      'Colliery Floor: split Ramza and two from Beowulf and two. Close quickly on the five gun Chemists, including one under the near stairs, and interrupt their Phoenix Down loop with grouped kills. From height-0 Snow: Mythril Knife (2, 2), Mythril Sword (5, 3), Mythril Gun (6, 9), Mythril Bow (1, 10).',
      'Colliery Slope: Ramza and four with Beowulf. The Chemist uphill has a stealable Glacial Gun (PS1: Blaze Gun) unless he rolled Safeguard; cover the approach with Ice Shields and watch the Behemoth King behind the near Thief. Recruit or poach it before clearing if needed. From height-18.5 Snow: Mythril Shield (11, 9), Mythril Armor (7, 1), Mythril Helm (2, 5), Mythril Vest (1, 1).',
      'Colliery Ridge: use Ramza, Beowulf and two allies in the first group, two in the second. Blue Dragons absorb Ice, so remove Icebrands/Glacial Guns and use Fire. There’s a guaranteed Pig here; recruit it with Entice/Tame unless you already have a breeder. From height-2 Snow: Mythril Gun (8, 2), Mythril Knife (11, 0), Mythril Sword (10, 5), Mythril Bow (3, 6).',
      'Coal Shaft: Ramza and three with Beowulf. Reach Reis through the narrow door (Jump 4 to shortcut the ledge), heal her immediately and use Ice against the two Ochus and three Plague Horrors. Poach a Plague Horror for a chance at Zwill Straightblade; KO the Archaeodaemon and remaining enemies without letting Reis fall. From height-0 Soil: Mythril Vest (0, 0), Mythril Shield (4, 3), Mythril Armor (1, 7), Mythril Helm (3, 15).',
      'Accept both Beowulf and Reis along with Aquarius, then go back to Goug with Mustadio to activate and accept Construct 8. Keep all three recruits. The second device needs the Cancer stone, so proceed to Nelveska Temple before trying to summon Cloud.',
    ],
  },
  'step-16': {
    directions: [
      'After Fort Besselat and Gollund Colliery, buy the 1-gil flower on your first visit to Sal Ghidos; don’t decline. With Mustadio, Beowulf, dragon Reis and the activated Construct 8, return to Goug to see the device that needs Cancer. Read “The Cursed Isle of Nelveska” in Zeltennia’s Tavern, then save before taking the new route to the temple.',
      'Nelveska is a one-time battle. Deploy Ramza and four, with a Jade Armlet healer, a low-Bravery hunter, and Construct 8 or a Dragon next to the intended approach to the pillar. Use Treasure Hunter (100 Chemist JP) on a roughly 10–16 Brave unit with Jump 4, e.g. Rapha with Spiked/Germinas Boots as needed. The large ally makes a step up to height 7. In IC Enhanced, innate Chemist Treasure Hunter can pair with Dragoon Ignore Elevation (700 JP) instead. In PS1/WotL/Classic the two movement abilities compete for one slot.',
      'Remove the Cockatrices first. Let the two Hydras leave the tops (or get them to flee in critical) so their KO’d bodies do not block the loot. Construct 7 has 0 Faith and resists all negative statuses except Confuse; Chicken and Disable do not work. Rend Speed and Rend Power (250 Knight JP each) to buy time. Turn off counterattacks that might finish it, and heal it with Items or Chakra if Dispose’s self-damage threatens to end the fight. White Magick won’t heal it.',
      `Facing the temple, the right pillar is Javelin II ${NELVESKA_JAVELIN} (WP 30), the left pillar Escutcheon II ${NELVESKA_ESCUTCHEON} (75% physical / 50% magick evade). Counts are (Left, Up) from the ${NELVESKA_ANCHOR} rotated to screen bottom. Also: Nagnarok (3, 3), at the back of the entrance passage, and Sasuke’s Blade (1, 1), behind the temple. Preview your inventory with Reequip (cancel without swapping to keep your turn); reload if either pillar gave the starter version.`,
      'After all desired loot, KO Construct 7 twice (its one revival is at 1 HP), take Cancer and leave the island to restore Reis to Dragonkin. Return to Goug with Cancer and Mustadio to summon Cloud. WotL/IC Enhanced can finish now; PS1 players must clear Eagrose Keep before the Sal Ghidos rescue. Keep the world-map save and return at Stop 18 if needed.',
      'Sal Ghidos rescue: deploy Ramza and three with a long-range healer to keep Cloud from being KO’d. Use Safeguard against the three Thieves; finish the Monk and two Squires as well. From height-0 Flagstone: Reflect Ring (9, 2), Protect Ring (9, 9), Magick Ring (9, 10), Angel Ring (0, 12; height-13 roof). Accept Cloud after winning.',
      'Mount Bervenia, optional random battle: enter from Riovanes and use Jump 4 and Treasure Hunter on the height-18 Basalt peak at (1, 9) from the height-3 Basalt corner. The blade is guaranteed regardless of Bravery. Equip Materia Blade for Limits in PS1/WotL/IC Classic. In IC Enhanced Cloud starts with Materia Blade and the peak holds Materia Blade+ (WP 16, MA +4). Flameburst Bomb/X-Potion tiles: (4, 1) and (6, 10); Enhanced only, use a Chemist’s innate Treasure Hunter plus Geomancer Lavawalking to reach (5, 11), the lava/degenerator tile. Avoid stepping onto the peak before your hunter if you lack Treasure Hunter; it’s a Death Trap tile.',
    ],
    bosses: [
      {
        id: 'boss-nelveska-construct7',
        name: 'Construct 7 (Worker 7)',
        zodiac: 'Random',
        keyThreat: 'Dispose’s self-damage can end the fight early. Construct 7 has 0 Faith and revives once.',
        recommendedSetup: 'Low-Brave Treasure Hunter, Jump 4 plus a large ally, Jade Armlets, Knight Arts of War, and Items or Chakra.',
        tactics: 'Rend Speed and Power, then keep the automaton standing with Items/Chakra until both pillar finds are verified. Chicken and Disable won’t work on it.',
        recovery: 'permanent-missable',
      },
    ],
  },
  'step-17': {
    directions: [
      'Mount Germinas: put Orlandeau or a fast unit with Ramza’s squad and a Thief with movement help in the other. Defeat the Ninja and two Thieves, but leave the rear Archer alive until you’ve stolen his Artemis Bow and picked up the cloak. Anchor height-1 Grassland: Invisibility Cloak (5, 5), the Ninja’s height-15 Stone Outcropping; Platinum Sword (0, 6), Morning Star (7, 2), Ninja Longblade (8, 6). If the cloak tile gives Ether or an enemy loots it, reload; unclaimed tiles are accessible in random battles.',
      'Lake Poescas: Ramza and four deploy below the wooden platform. Use Seal Evil on undead (two Archers, Mystic, Summoner, two Revenants) to stop their revival cycle. Climb away from the edge to avoid Counter Tackle knockback; inspect Archers for an Artemis Bow before KO. Height-1.5 Salt Flat: Circlet (5, 6), Cashmere (13, 3), Platinum Helm (12, 5), Platinum Armor (13, 8). Shop at Sal Ghidos/Zeltennia and save before Limberry: three fights, or four in WotL.',
      'Limberry Gate: deploy Ramza in Gallant Knight (Ch. 4 Squire in legacy editions) with Jujitsu Gi and Jade Armlet. He starts apart from the other four. Stop/instant-KO immunity encourages Celia to cast Ultima; check the turn list, get hit as the correct job, survive and confirm the prompt before pushing either Assassin to critical. WotL Game Hunter Luso can learn it here too. From height-1 Grassland: Hermes Shoes (4, 7), Gaia Gear (6, 2), Bracer (10, 7), Black Robe (13, 3).',
      'Limberry Keep: equip Japa Mala/Ribbon against Vampire and spread out against Muramasa. Don’t KO Celia or Lettie; each transforms into a stronger demon. NA PS1 and IC Enhanced with the launch-day patch: use Chicken or Intimidate to lower Elmdore’s Bravery against Shirahadori, then steal Masamune and all four Genji pieces before critical HP. WotL Elmdore has Safeguard; use the optional Lionel quest for Genji Armor/Masamune instead. Height-4 Flagstone on Ramza’s left: Icebrand (2, 6), Spellbinder (4, 3), Muramasa (0, 9), Vampire Cape (10, 0).',
      'Inner Court (WotL only): Ramza and four face a Deathknight and five Ultima Demons. Clear most demons using ranged attacks or Ignore Elevation across the gap; leave one with at least 10 MP if still learning Ultima. The Deathknight has Mirror Mail, Safeguard and Critical: Recover HP; Disable with Mustadio’s Arm Shot or Beowulf before the finishing burst, not a reflectable spell. Only one loot tile: Hi-Potion (0, 0) at the height-10 Brick corner.',
      'Undercroft: bring Ramza and four with guest Meliadoul. Petrify the undead Knights with Seal Evil, ward off Sleep/Doom with Protect Rings, then focus the guardian (roughly 2,334 HP in IC Enhanced). From height-4 Flagstone to Ramza’s left: Eight-fluted Pole (3, 1), Obelisk (3, 4), Gastrophetes (1, 4), Hydrascale Bag (10, 5). Accept Meliadoul and check the new errands. Optional: approach Dorvauldar Marsh from Fort Besselat to look for a Pig/Swine, or get four Elixirs at (7, 12), (7, 2), (0, 3), (0, 0) from height-1 Soil.',
    ],
    bosses: [
      {
        id: 'boss-limberry-elmdore',
        name: 'Marquis Messam Elmdore (Arc Knight)',
        zodiac: 'Gemini',
        keyThreat: 'Shirahadori hampers physical attacks and steals; Muramasa and Vampire can disable your team.',
        stealOrLearn: 'Genji Gloves, Armor, Helm and Shield, plus Masamune (NA PS1 and patched IC Enhanced only). The Gate is the easier Ultima learn.',
        recommendedSetup: 'Beowulf or Orator to lower Brave, a fast Thief with Concentration, and Japa Mala against Vampire or Nu Khai Armband against Confuse.',
        tactics: 'Lower his Bravery while he’s still standing, spread out, and confirm each steal before putting him into critical. Leave the Assassins in human form.',
        recovery: 'permanent-missable',
      },
      {
        id: 'boss-limberry-guardian',
        name: 'Limberry Undercroft Boss (Lucavi Guardian)',
        spoilerName: 'Zalera, the Death Seraph (Elmdore Lucavi)',
        zodiac: 'Gemini',
        keyThreat: 'Status-heavy Ja/Nightmare spells and Skeleton reinforcements.',
        recommendedSetup: 'Orlandeau + Ribbon/status immunity + Holy burst.',
        tactics: 'Ignore the undead escorts and focus all Swordskills and Holy casts directly on the boss.',
        spoilerTactics: 'Zalera counts as male for Zodiac rules; rush him down with Orlandeau and Ramza before his status loops stack.',
        recovery: 'episode-gated',
      },
    ],
  },
  'step-18': {
    directions: [
      'WotL only, BEFORE Eagrose: accept and keep Meliadoul after Limberry, then enter Dorter Street for Cletienne’s optional ambush. He and five casters take the roofs; deploy Ramza and three with guest Meliadoul, stop the Summoners, and use non-reflectable ranged damage. Steal Cletienne’s Dragon Rod before dropping him to critical. Dorter Street shares the tiles in Stop 5. Entering Eagrose first removes this one-time fight.',
      'Eagrose Keep: deploy Ramza and four at the foot of the arch with a fast Thief (Ignore Elevation helps), ranged swordskills and Nu Khai Armbands for Confuse. Steal Defender from the Phase 1 knight before the first KO, or Rend it if you don’t need the sword. Loot either phase, height-8 Flagstone: Thief’s Cap (0, 6), Blood Sword (3, 4; floor), Healing Staff (6, 3; height-10 bridge spur), Featherweave Cloak (6, 9).',
      'Keep phase two: spread out and use Silence/Duskblade if needed. In IC Enhanced the guardian has roughly 3,000 HP and can land Odin in 3 clockticks or Bahamut in 4, so don’t leave the party in one summon radius. PS1/IC Classic: return to Sal Ghidos now for the Cloud rescue if you already summoned him at Goug (Stop 16).',
      'Mullonde Cathedral exterior: take Ramza and two with a high-Jump or Ignore Elevation lead to the roof for the White Mage and Summoner (Dragon Rod steal); the second pair handles the two Orators before regrouping against the Geomancers. Height-7 Tree corner: Elixirs (11, 1), (9, 7), (10, 7); Hi-Potion (2, 1).',
      'Nave: equip Safeguard before deploying Ramza and four. The battle ends when any one of the three Templars reaches critical HP; get the desired loot and then focus Cletienne rather than splitting damage. Four rare Elixirs on the center carpet, from the height-11 Cross Section left of Ramza: (0, 4), (4, 4), (8, 4), (12, 4).',
      'Sanctuary: use Japa Mala or Holy Water against Vampire; disable the enemy’s Lifefont retreat with Immobilize. Remove the two Archaeodaemons, but leave the Ultima Demon alive if learning Ultima. This is the last PS1/WotL single-player chance to learn and keep it on Chapter 4 Squire Ramza (or Game Hunter Luso in WotL); let the demon cast with at least 10 MP and confirm the learn before you KO the boss. There are no treasure tiles; victory awards an Elixir.',
      'After Sanctuary, visit Warjilis for the Midlight’s Deep scene. The new Mullonde–Goug route is a shortcut for unfinished recruit quests. Finish your errands and side trips before final Orbonne; IC Enhanced can return via a clear save after victory.',
      'WotL only, Disorder in the Order: keep Agrias, visit Zeltennia for her scene, then read the rumor at Gariland or Eagrose and go to Brigands’ Den. Use Jump 5 or Ignore Elevation to reach the Knights on the roof. Steal the Venetian/Kaiser Shields from the Knights, Blaze/Glacial Guns from the Squires, Ninja Gear and Barette from the Monk, and Sasuke’s Blade from the Ninja. Leave one enemy standing until done; the treasure tiles are the same as Stop 3.',
      'WotL only, Lionel’s New Liege Lord: after Sanctuary and Nelveska, keep Beowulf and human Reis, read the rumor that appears after Bervenia, then select Lionel with a prepared Thief and healer. At the Gate keep guest Beowulf alive and defeat Aliste twice for Genji Armor (Safeguard prevents stealing his set). In the Oratory phase one, steal Masamune from the Samurai on the boss’s right (screen left at start) and Chantage/Barette from the Mystic opposite her before KO’ing the boss. Save after the Gate and use non-Faith damage for the Oratory guardian. Win Zeus Mace, receive Beowulf’s gear gifts, and accept the two recruits back. Both fights share Lionel’s tiles from Stop 8.',
    ],
    bosses: [
      {
        id: 'boss-eagrose-guardian',
        name: 'Eagrose Keep Boss (Lucavi Guardian)',
        spoilerName: 'Adrammelech, the Wroth (Dycedarg Lucavi)',
        zodiac: 'Scorpio',
        keyThreat: 'Confuse, Petrify and fast area summons in IC Enhanced.',
        recommendedSetup: 'Nu Khai Armband or Ribbon, an MP drain user, and ranged swordskills.',
        tactics: 'Spread out and attack from below the arch; if it comes down, move under the arch to stay in range.',
        spoilerTactics: 'Adrammelech retains Dycedarg’s Scorpio Zodiac despite the Capricorn stone. Silence or drain MP to prevent the dangerous summons.',
        recovery: 'episode-gated',
      },
    ],
  },
  'step-19': {
    directions: [
      'From Warjilis after Mullonde, travel to the island and select it a second time. Floors 1–9 are random battles: deploy up to five units, without Ramza if desired. Keep one enemy harmless (Toad or Disable), land on the active exit out of the five candidates, then clear the battle and choose the next floor on the world map. Once registered, an exit need not be found again.',
      'Train a hunter with Chemist Treasure Hunter (100 JP) and 10–16 Brave; use Germinas Boots or Dismount from a Black Chocobo to reach high tiles. A second unit can scout exits via Time Mage Teleport (600 JP PS1, 650 WotL, 3,000 IC Enhanced) and preview the dark map without taking the action. Only IC Enhanced Chemist can pair innate Treasure Hunter with Teleport. Leave some crystals unclaimed for light; treat treasure tiles as traps for non-hunters.',
      'SAVE BEFORE EACH LOOT RUN. Inspect enemy humans for Treasure Hunter (and watch IC Enhanced Chemists). Immobilize or KO them before they land on a rare tile. If an enemy claims the tile or you roll its common Phoenix Down, reload before saving the result; later battles don’t restore a consumed tile.',
      ...MIDLIGHT_ROUTES.slice(0, 9).map(
        (route) =>
          `Floor ${route.floorNo} (${formatMidlightFloorLabel(route)}): ${route.approach} ${describeMidlightTiles(route)}`,
      ),
      `Floor 10 (${formatMidlightFloorLabel(MIDLIGHT_ROUTES[9])}) first visit: save separately, deploy Ramza and four with guest Byblos. Push up the spiral stair, use Fire and swordskills on the six Reavers (PS1: Apandas), and heal Byblos before the final blow. Do not target the purple guest. Prepare a Summoner in the primary job (Time Mage Lv. 3 WotL/IC; Lv. 2 PS1), Mana Shield (400 Time Mage JP), and Manafont (350 Mystic JP). High Brave makes Mana Shield more reliable; leave at least 1 MP, spread everyone else out, and don’t use Atheist on your learner.`,
      'Let the Summoner take and survive Zodiark (90% learn chance on an eligible hit, not guaranteed; Reraise after a KO does not count). Restore MP with movement, Chakra or Ether if the attempt fails. Confirm the spell before KO’ing the boss, then accept Byblos and take Serpentarius. WotL PSP has a Rendezvous fallback; PS1/IC Classic and WotL mobile should treat this as the single-player cutoff. In IC Enhanced, another END formation can include Summoners casting Zodiark, or Ultima Demons to teach Ramza Ultima.',
      `Floor 10 (${formatMidlightFloorLabel(MIDLIGHT_ROUTES[9])}) return: ${MIDLIGHT_ROUTES[9].approach} ${describeMidlightTiles(MIDLIGHT_ROUTES[9])} Clear the boss battle for Ruler of the Abyss in IC Enhanced.`,
    ],
    bosses: [
      {
        id: 'boss-midlight-serpentarius',
        name: 'Floor 10 END Boss (Serpentarius)',
        spoilerName: 'Elidibus (Serpentarius Lucavi)',
        zodiac: 'Serpentarius',
        keyThreat: 'Massive-AoE Zodiark summon, Midgar Swarm, and Apanda escorts.',
        stealOrLearn: 'A Summoner who takes and survives Zodiark has a 90% learn roll; only one learner can get it per cast.',
        recommendedSetup: 'High-Brave Summoner with Mana Shield + Manafont, and a healer to protect Byblos.',
        tactics: 'Bait Zodiark with at least 1 MP on the Summoner, confirm it was learned, and finish with Byblos standing. Return for unclaimed loot if the fight is too risky.',
        recovery: 'version-specific',
      },
    ],
  },
  'step-20': {
    directions: [
      'Commitment point: save on the world map before selecting Orbonne. Finish Cloud/Materia Blade, errands and Midlight’s Deep first if following the route to 100%. Stock X-Potions, Phoenix Downs, Remedies and spare equipment. For this run, bring Safeguard for 5F and Thief’s Caps/Guardian Bracelets plus Shirahadori (700 Samurai JP) for Lost Halidom. If training Shirahadori late, its Samurai unlock is Knight 3/Monk 4/Dragoon 2 in PS1 or Knight 4/Monk 5/Dragoon 2 in WotL/Enhanced. Keep high Bravery on reaction users.',
      'Vaults 4F: Ramza and four. Lead over the book ridge with two strong attackers, use ranged attacks on the Monks below, and hit the approaching Knights in a line. Steal a Yoichi Bow from the Archer if usable in this run. Four guaranteed Elixirs, height-7 Book: (0, 0), (5, 4), (0, 13), (0, 15).',
      'Vaults 5F: spread across the books with Safeguard and magick protection. Winged Boots/Teleport or high Jump cross the Darkness gaps; ranged swordskills can hit from your side. Interrupt the Summoners and steal or break Loffrey’s Save the Queen before defeating him. Four guaranteed Elixirs, height-3 Book: (0, 14), (11, 14), (5, 6), (6, 6). The portal leads to the Necrohol with no normal world-map exit.',
      'Necrohol (Capitoline): place your ranged units in the separated second squad. Use Duskblade or heavy burst on Cletienne; weak hits feed his Magick Boost. Steal Zeus Mace before the KO if you want it for the remaining battles. Four guaranteed Elixirs, only walkable height-0 Wasteland corner: (4, 2), (0, 0), (0, 8), (3, 11).',
      'Lost Halidom (PS1: Lost Sacred Precincts): first squad uses swordskills across the gap, second squad takes long-range attacks and can advance to the wooden bridge. Barich carries the Blaster (PS1: Blast Gun); the Chemist has Blaze Gun (PS1: Glacier Gun). Put on Thief’s Caps or Guardian Bracelets against both Aimed Shot statuses and Shirahadori against shots. Don’t jump into Tiamat, Greater Hydra, Hydra and Dark Behemoth together. Draw them across, or use Dragonkin Reis’s Dragon’s Charm on Tiamat, then KO Barich. Four guaranteed Elixirs, height-1.5 Flagstone: (4, 0), (0, 6), (5, 11), (7, 8).',
      'Airship Graveyard, first battle: Ramza and four face the guardian alone. Ward off Stop and spread against Quake/Melt/Tornado; Float and high-speed attacks help. In IC Enhanced it has roughly 3,840 HP, so plan to heal and mitigate more than once. The battle spoil is Ragnarok; older editions allow a save/gear break afterward, but Enhanced goes on without a manual between-battle save.',
      'Airship Graveyard, final battle: deploy Ramza and four at the stern; heal the guest who starts at 1 HP so she can cast Aegis. Bring Ribbons and status cures; remove or control the four demons so they can’t surround you and don’t let the boss take their crystals. IC Enhanced phase 1 is about 4,650 HP and advances near one-eighth HP; phase 2 is roughly 5,500 HP. On Tactician the forms have 13 and 20 Speed respectively. Spread against Grand Cross, keep healers free, and use percentage damage or quick swordskills instead of chasing a teleporting boss with slow casts.',
      'Both Airship fights share four guaranteed Elixir tiles: height-0 Darkness corner left of Ramza at the first battle’s start → (0, 4) and (1, 4) at the bow, (15, 1) and (15, 7) at the stern. You only get one pickup per tile across both fights. After the ending, IC Enhanced’s clear save returns to the world map; in PS1/WotL/Classic use your separate world-map save for anything you left behind.',
    ],
    bosses: [
      {
        id: 'boss-mullonde-guardian',
        name: 'Airship Graveyard Guardian',
        spoilerName: 'Hashmal, Bringer of Order (Folmarv Lucavi)',
        zodiac: 'Leo',
        keyThreat: 'Quake, Meteor, and Tornado AoE spells.',
        recommendedSetup: 'Auto-Haste (Excalibur/Septième Sens) + Float/Feather Boots or high-Speed Swordskills.',
        tactics: 'Spread units to avoid multi-target Meteor/Quake and focus-fire with Orlandeau and Ramza.',
        recovery: 'episode-gated',
      },
      {
        id: 'boss-airship-final',
        name: 'Final Boss (Phases 1–2)',
        spoilerName: 'Ultima / Altima, the High Seraph (Saint Ajora)',
        zodiac: 'Virgo',
        keyThreat: 'Grand Cross (random multi-status AoE), Ultima, and All-Ultima across two consecutive phases.',
        recommendedSetup: 'Ribbons / Chantage / Auto-Potion (X-Potions), Chaos Blade / Excalibur, and Shout-buffed Ramza + Orlandeau.',
        tactics: 'Protect the guest, control the demons, and spread out. Ribbons help against Grand Cross; keep a backup healer in case it disables your lead.',
        spoilerTactics: 'Both Ultima forms are Virgo; Capricorn and Taurus are Good matches. Use Arm Shot for Disable on the first form or Leg Shot to contain the second while you finish it.',
        recovery: 'episode-gated',
      },
    ],
  },
};

export const WALKTHROUGH_STEPS: readonly WalkthroughStep[] = WALKTHROUGH_STEPS_META.map(
  (meta) => ({
    ...meta,
    ...WALKTHROUGH_STEP_DETAILS[meta.id],
  }),
);
