type Offset = readonly [left: number, up: number];

export type MidlightRoute = {
  readonly floorId: string;
  readonly floorNo: number;
  readonly icName: string;
  readonly wotlName: string;
  readonly ps1Name: string;
  readonly anchor: string;
  readonly approach: string;
  readonly treasures: readonly (readonly [item: string, ...tile: Offset])[];
  readonly exits: readonly Offset[];
};

export const TILE_DIRECTIONS = 'How to read buried item tiles: rotate the named corner to the bottom of the screen. (L, U) counts Left and Up cursor steps from that corner, starting at (0, 0). Lists show the rare item on each tile unless marked guaranteed.';

export const MIDLIGHT_ROUTES: readonly MidlightRoute[] = [
  {
    floorId: 'midlight-01',
    floorNo: 1,
    icName: 'NOISSIM',
    wotlName: 'The Crevasse',
    ps1Name: 'NOGIAS',
    anchor: 'height-0 Moss corner at the foot of the cliff',
    approach: 'Start on the cliff and work down the switchbacks. A ranged unit can cover the descent; keep a Goblin alive for the exit search if that formation spawns.',
    treasures: [['Glacial Gun (PS1: Blaze Gun)', 2, 2], ['Blaze Gun (PS1: Glacier Gun)', 9, 0], ['Kiyomori', 4, 9], ['Elixir', 6, 0]],
    exits: [[6, 9], [3, 8], [0, 9], [1, 3], [1, 1]],
  },
  {
    floorId: 'midlight-02',
    floorNo: 2,
    icName: 'TERMINATION',
    wotlName: 'The Stair',
    ps1Name: 'TERMINATE',
    anchor: 'height-2 Stalactite corner at the low end',
    approach: 'Enemies start closer than on the first floor. Disable Archers or petrify undead with Seal Evil before sending the hunter downhill.',
    treasures: [['Blood Sword', 2, 7], ['Save the Queen', 8, 1], ['Elixir', 6, 10], ['Elixir', 4, 0]],
    exits: [[8, 9], [7, 4], [2, 1], [8, 0], [0, 0]],
  },
  {
    floorId: 'midlight-03',
    floorNo: 3,
    icName: 'DELTA',
    wotlName: 'The Hollow',
    ps1Name: 'DELTA',
    anchor: 'walkable height-0 Stone Outcropping corner',
    approach: 'Shoot across the chasm from the starting island. For the height-6 exit at (2, 8), climb the height-2.5 step or send a unit with Ignore Elevation.',
    treasures: [['Zeus Mace', 8, 6], ['Yoichi Bow', 2, 9], ['Elixir', 4, 3], ['Elixir', 7, 15]],
    exits: [[6, 11], [1, 8], [2, 8], [8, 1], [1, 2]],
  },
  {
    floorId: 'midlight-04',
    floorNo: 4,
    icName: 'VALKYRIES',
    wotlName: 'The Catacombs',
    ps1Name: 'VALKYRIES',
    anchor: 'height-9 Stone Outcropping corner at the starting end',
    approach: 'Take the zigzag stairs down rather than trying to step across the chasms. Clear flying threats and Mystics first; stay outside Malboro breath range.',
    treasures: [['Rod of Faith', 11, 2], ['Kaiser Shield', 10, 0], ['Faerie Harp', 10, 1], ['Elixir', 3, 8]],
    exits: [[8, 0], [11, 7], [13, 8], [14, 6], [15, 4]],
  },
  {
    floorId: 'midlight-05',
    floorNo: 5,
    icName: 'YROTCIV',
    wotlName: 'The Oubliette',
    ps1Name: 'MLAPAN',
    anchor: 'height-7 Stalactite corner',
    approach: 'Get Excalibur on the starting hill, then follow the trail down to the two-tile pass. Stop White Mages from reviving the group. Most exits are below; (3, 7) is on a ledge.',
    treasures: [['Excalibur', 2, 3], ['Iga Blade', 0, 0], ['Elixir', 6, 0], ['Elixir', 0, 11]],
    exits: [[3, 7], [1, 9], [4, 9], [6, 7], [6, 11]],
  },
  {
    floorId: 'midlight-06',
    floorNo: 6,
    icName: 'TIGER',
    wotlName: 'The Palings',
    ps1Name: 'TIGER',
    anchor: 'height-5 Stalactite corner opposite the starting loot cluster',
    approach: 'The four loot tiles cluster by deployment; move off any tile you start on, then land back on it. Follow the gaps between ridges or Teleport across with the exit scout. Bring Petrify protection against Vampire Cats.',
    treasures: [['Blaster (PS1: Blast Gun)', 0, 8], ['Cursed Ring', 1, 8], ['Ninja Gear', 1, 9], ['Elixir', 0, 9]],
    exits: [[5, 7], [8, 2], [10, 0], [9, 7], [10, 9]],
  },
  {
    floorId: 'midlight-07',
    floorNo: 7,
    icName: 'BRIDGE',
    wotlName: 'The Crossing',
    ps1Name: 'BRIDGE',
    anchor: 'height-2 Stone Outcropping corner',
    approach: 'Move into the gap in the central ridge and climb up with Jump 5 (or use Construct 8 or a large monster as a stepping stone, or an Ivalice Chronicles Enhanced Chemist with Ignore Elevation) for the ridge loot; a separate unit can search at ground level beyond it.',
    treasures: [['Staff of the Magi', 4, 10], ['Koga Blade', 4, 12], ['Elixir', 4, 4], ['Elixir', 4, 14]],
    exits: [[3, 6], [4, 2], [6, 8], [6, 13], [8, 14]],
  },
  {
    floorId: 'midlight-08',
    floorNo: 8,
    icName: 'VOYAGE',
    wotlName: 'The Switchback',
    ps1Name: 'VOYAGE',
    anchor: 'height-5 Stalactite corner',
    approach: 'Cross the upper tier, descend the stairs and double back on the lower tier for loot. An Archer formation can carry a stealable Artemis Bow and Yoichi Bow; prioritize survival against a Hydra pack.',
    treasures: [['Perseus Bow', 4, 6], ['Lordly Robe', 6, 7], ['Ragnarok', 9, 8], ['Elixir', 10, 10]],
    exits: [[2, 10], [4, 5], [11, 10], [11, 13], [12, 13]],
  },
  {
    floorId: 'midlight-09',
    floorNo: 9,
    icName: 'HORROR',
    wotlName: 'The Interstice',
    ps1Name: 'HORROR',
    anchor: 'height-0 Darkness corner when the starting squad faces lower-left',
    approach: 'Use the small step between pillars, then descend to the plateau and take the stairs to the floor. Protect the exit scout if warping straight down. High-level Ninjas can throw rare weapons to a unit with Sticky Fingers.',
    treasures: [['Grand Helm', 3, 4], ['Venetian Shield', 3, 5], ['Maximillian', 9, 0], ['Elixir', 10, 3]],
    exits: [[9, 1], [11, 3], [9, 5], [11, 8], [1, 7]],
  },
  {
    floorId: 'midlight-10',
    floorNo: 10,
    icName: 'END',
    wotlName: 'Terminus',
    ps1Name: 'END',
    anchor: 'height-0 Darkness corner when the starting squad faces lower-left',
    approach: 'All four tiles are on the height-15 top landing of the spiral path. On the first visit, prioritize Byblos and Zodiark; the tiles can be collected on a return visit if still unclaimed.',
    treasures: [['Chirijiraden', 5, 12], ['Chaos Blade', 7, 10], ['Elixir', 5, 10], ['Elixir', 7, 12]],
    exits: [],
  },
];

export const MIDLIGHT_ROUTE_BY_ID: ReadonlyMap<string, MidlightRoute> = new Map(
  MIDLIGHT_ROUTES.map((route) => [route.floorId, route]),
);

export function formatMidlightFloorLabel({ icName, wotlName, ps1Name }: MidlightRoute): string {
  return ps1Name !== icName
    ? `${icName} / ${wotlName} (PS1: ${ps1Name})`
    : `${icName} / ${wotlName}`;
}

export function describeMidlightTiles({ anchor, treasures, exits }: MidlightRoute): string {
  const loot = treasures.map(([name, left, up]) => `${name} (${left}, ${up})`).join(' · ');
  const exit = exits.length > 0
    ? `Exit candidates: ${exits.map(([left, up]) => `(${left}, ${up})`).join(', ')}.`
    : 'No exit tile.';
  return `Anchor: ${anchor}. Rare finds: ${loot}. ${exit}`;
}
