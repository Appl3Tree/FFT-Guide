import type { KeyboardEvent } from 'react';
import type { NavigationTarget } from '../../types/guide';

export interface JobTreeAndBraveFaithSchematicProps {
  checked: Record<string, boolean>;
  spoilerSafe?: boolean;
  onNavigate?: (target: NavigationTarget) => void;
}

function onSvgKey(e: KeyboardEvent<SVGGElement>, fn: () => void) {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    fn();
  }
}

/**
 * Verified Node-Connection Schematic: FFT 20 Standard Jobs (+2 WotL-Only Branch) Prerequisite Tree
 * and Brave/Faith 4:1 Permanent Math + Desertion Thresholds.
 */
export function JobTreeAndBraveFaithSchematic({
  checked,
  spoilerSafe = true,
  onNavigate,
}: JobTreeAndBraveFaithSchematicProps) {
  const stdJobsDone = [
    'job-squire', 'job-chemist', 'job-knight', 'job-archer', 'job-white-mage', 'job-black-mage',
    'job-monk', 'job-thief', 'job-time-mage', 'job-mystic', 'job-geomancer', 'job-dragoon',
    'job-orator', 'job-summoner', 'job-samurai', 'job-ninja', 'job-arithmetician',
    'job-dancer', 'job-bard', 'job-mime',
  ].filter((id) => checked[id] === true).length;

  const jump = (target: NavigationTarget) => onNavigate?.(target);

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox="0 0 980 410"
        className="h-auto w-full min-w-[700px] select-none"
        role="group"
        aria-label={`Final Fantasy Tactics 20 Standard Jobs plus 2 War of the Lions Jobs prerequisite tree and Brave Faith mechanics. ${stdJobsDone} of 20 standard jobs mastered.`}
      >
        <rect x="4" y="4" width="972" height="402" rx="10" strokeWidth="1.5" className="svg-bg" />

        <text x="20" y="30" fontSize="14.5" className="svg-title">
          FFT JOB UNLOCK TREE &amp; BRAVERY / FAITH RULES
        </text>
        <text x="20" y="48" fontSize="10.2" className="svg-sublabel">
          20 Standard Jobs (All Editions) · Dark Knight &amp; Onion Knight are War of the Lions only
        </text>
        <text x="958" y="30" textAnchor="end" fontSize="11.2" className="svg-mono">
          STANDARD JOBS: {stdJobsDone}/20
        </text>
        <line x1="18" y1="58" x2="962" y2="58" strokeWidth="1" className="svg-accent-stroke" />

        {/* Physical Branch (Squire -> Knight/Archer -> Monk/Thief -> Geomancer/Dragoon -> Samurai/Ninja/Dancer) */}
        <g
          role="button"
          tabIndex={0}
          aria-label="Physical Job Branch starting from Squire. Open Jobs."
          onClick={() => jump({ view: 'jobs', subTab: 'jobs', targetId: 'job-squire' })}
          onKeyDown={(e) => onSvgKey(e, () => jump({ view: 'jobs', subTab: 'jobs', targetId: 'job-squire' }))}
          className="cursor-pointer"
        >
          <rect x="18" y="74" width="460" height="148" rx="8" strokeWidth="1.5" className="svg-card" />
          <text x="32" y="96" fontSize="12.5" className="svg-title">
            PHYSICAL BRANCH · SQUIRE ROOT
          </text>
          <text x="32" y="118" fontSize="10.4" className="svg-sublabel">
            Squire Lv.2 → Knight (Lv.3 → Monk Lv.4 → Geomancer)
          </text>
          <text x="32" y="138" fontSize="10.4" className="svg-sublabel">
            Squire Lv.2 → Archer (Lv.3 → Thief Lv.4 → Dragoon)
          </text>
          <line x1="32" y1="152" x2="464" y2="152" strokeWidth="1" className="svg-accent-stroke" />
          <text x="32" y="172" fontSize="10.2" className="svg-mono">
            Samurai: Kni 4 · Mnk 5 · Drg 2   |   Ninja: Arc 4 · Thf 5 · Geo 2
          </text>
          <text x="32" y="192" fontSize="9.0" className="svg-mono">
            Dancer (F): Geo 5, Drg 5 · Dark Knight (War of the Lions): Kni/BM Max, 20 KOs
          </text>
          <text x="32" y="210" fontSize="9.8" className="svg-sublabel">
            Top Skills: Shirahadori (Samurai) · Dual Wield (Ninja) · Auto-Potion (Chemist)
          </text>
        </g>

        {/* Magick Branch (Chemist -> White/Black -> Mystic/Time -> Orator/Summoner -> Arithmetician/Bard) */}
        <g
          role="button"
          tabIndex={0}
          aria-label="Magick Job Branch starting from Chemist. Open Jobs."
          onClick={() => jump({ view: 'jobs', subTab: 'jobs', targetId: 'job-chemist' })}
          onKeyDown={(e) => onSvgKey(e, () => jump({ view: 'jobs', subTab: 'jobs', targetId: 'job-chemist' }))}
          className="cursor-pointer"
        >
          <rect x="498" y="74" width="464" height="148" rx="8" strokeWidth="1.5" className="svg-card" />
          <text x="512" y="96" fontSize="12.5" className="svg-title">
            MAGICK BRANCH · CHEMIST ROOT
          </text>
          <text x="512" y="118" fontSize="10.4" className="svg-sublabel">
            Chemist Lv.2 → White Mage (Lv.3 → Mystic Lv.3 → Orator)
          </text>
          <text x="512" y="138" fontSize="10.4" className="svg-sublabel">
            Chemist Lv.2 → Black Mage (Lv.3 → Time Mage Lv.3 → Summoner)
          </text>
          <line x1="512" y1="152" x2="948" y2="152" strokeWidth="1" className="svg-accent-stroke" />
          <text x="512" y="172" fontSize="10.2" className="svg-mono">
            Arithmetician: WM 5 · BM 5 · TM 4 · Mys 4   |   Bard (M): Sum 5 · Ora 5
          </text>
          <text x="512" y="192" fontSize="10.2" className="svg-mono">
            Mime: Sq 8 · Chm 8 · Sum 5 · Ora 5 · Geo 5 · Drg 5
          </text>
          <text x="512" y="210" fontSize="9.8" className="svg-sublabel">
            Top Combos: CT5 Holy + Chameleon Robe · Magick-Scaled Iaido on Black Mage
          </text>
        </g>

        {/* Bottom Left: Brave & Faith 4:1 Permanent Math */}
        <g
          role="button"
          tabIndex={0}
          aria-label="Brave and Faith 4 to 1 permanent mechanics and desertion warnings. Open Mechanics."
          onClick={() => jump({ view: 'jobs', subTab: 'mechanics' })}
          onKeyDown={(e) => onSvgKey(e, () => jump({ view: 'jobs', subTab: 'mechanics' }))}
          className="cursor-pointer"
        >
          <rect x="18" y="238" width="460" height="154" rx="8" strokeWidth="1.6" className="svg-card-ponr" />
          <text x="32" y="262" fontSize="12.5" className="svg-title">
            BRAVERY &amp; FAITH · 4:1 PERMANENT DESERTION RULES
          </text>
          <text x="32" y="284" fontSize="10.4" className="svg-sublabel">
            Every ±4 temporary change in battle = ±1 permanent change (Range: 3–97)
          </text>
          <text x="32" y="305" fontSize="10.4" className="svg-mono">
            LOW BRAVE DESERTION: Warn ≤15 · Leaves permanently at ≤5 Brave!
          </text>
          <text x="32" y="325" fontSize="9.6" className="svg-mono">
            HIGH FAITH: Warn ≥85 · Leaves ≥95 (94 in some PS1 guides; cap ≤93!)
          </text>
          <text x="32" y="348" fontSize="10.2" className="svg-sublabel">
            Ramza NEVER deserts (safe at 97/97) · Keep others ≤84 (quiet) / ≤93 safe
          </text>
          <text x="32" y="374" fontSize="10.2" className="svg-mono">
            TREASURE HUNTER RARE ODDS = (100 - BRAVE)% (Use ~16 Brave!)
          </text>
        </g>

        {/* Bottom Right: Level-Down/Up & Zodiac Birthday */}
        <g
          role="button"
          tabIndex={0}
          aria-label="Zeklaus Desert Degenerator stat growth trick and best Ramza Zodiac birthday. Open Zodiac."
          onClick={() => jump({ view: 'errands', subTab: 'zodiac' })}
          onKeyDown={(e) => onSvgKey(e, () => jump({ view: 'errands', subTab: 'zodiac' }))}
          className="cursor-pointer"
        >
          <rect x="498" y="238" width="464" height="154" rx="8" strokeWidth="1.5" className="svg-card" />
          <text x="512" y="262" fontSize="12.5" className="svg-title">
            RAMZA ZODIAC BIRTHDAY &amp; DEGENERATOR GROWTH
          </text>
          <text x="512" y="284" fontSize="10.4" className="svg-sublabel">
            {spoilerSafe
              ? 'Key bosses (Wiegraf, Gaffgarion, Riovanes & Final Boss) share VIRGO!'
              : 'Key bosses (Wiegraf, Belias, Gaffgarion, Ultima) share VIRGO sign!'}
          </text>
          <text x="512" y="305" fontSize="9.8" className="svg-mono">
            BEST RAMZA: Capricorn (Dec 23–Jan 19) · 125% Virgo / 150% Agrias
          </text>
          <text x="512" y="325" fontSize="9.3" className="svg-sublabel">
            Opposite sign: 150% Best (opp. sex PS1 / War of the Lions; any 2 humans in Enhanced)
          </text>
          <text x="512" y="348" fontSize="10.2" className="svg-sublabel">
            Stat Maxing: Level DOWN on Zeklaus Trap as Bard (M) / Chemist (F)
          </text>
          <text x="512" y="374" fontSize="10.2" className="svg-mono">
            Level UP as Mime (HP/PA/MA) · Ninja (SPD/PA) · Summoner (MP)
          </text>
        </g>
      </svg>
    </div>
  );
}
