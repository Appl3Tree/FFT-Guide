import type { KeyboardEvent } from 'react';
import {
  NELVESKA_ANCHOR,
  NELVESKA_ESCUTCHEON,
  NELVESKA_JAVELIN,
} from '../../data/walkthroughMeta';
import type { NavigationTarget } from '../../types/guide';

export interface MidlightDeepAndNelveskaSchematicProps {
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
 * Verified Node Schematic (NOT fake terrain):
 * Left: Midlight's Deep 10-Floor Descent & Rare Move-Find Treasures (Warjilis Ch. 4).
 * Right: Nelveska Temple One-Time Pillar Coordinates (Escutcheon II & Javelin II) + Elidibus Zodiark Rules.
 */
export function MidlightDeepAndNelveskaSchematic({
  checked,
  spoilerSafe = true,
  onNavigate,
}: MidlightDeepAndNelveskaSchematicProps) {
  const floorsDone = Array.from({ length: 10 }, (_, idx) => {
    const id = `midlight-${String(idx + 1).padStart(2, '0')}`;
    return checked[id] === true;
  }).filter(Boolean).length;

  const nelveskaDone =
    checked['pickup-nelveska-escutcheon2'] === true &&
    checked['pickup-nelveska-javelin2'] === true;

  const jump = (target: NavigationTarget) => onNavigate?.(target);

  const floorBands = [
    {
      id: 'midlight-01',
      y: 90,
      label: 'F1–F3 · NOISSIM / TERMINATION / DELTA',
      loot: 'Blaze & Glacial Guns · Kiyomori · Save the Queen · Zeus Mace',
    },
    {
      id: 'midlight-04',
      y: 162,
      label: 'F4–F6 · VALKYRIES / YROTCIV / TIGER',
      loot: 'Rod of Faith · Faerie Harp · Excalibur · Iga Blade · Blaster',
    },
    {
      id: 'midlight-07',
      y: 234,
      label: 'F7–F9 · BRIDGE / VOYAGE / HORROR',
      loot: 'Staff of Magi · Koga Blade · Ragnarok · Venetian · Grand Helm',
    },
    {
      id: 'midlight-10',
      y: 306,
      label: spoilerSafe
        ? 'F10 · END (TERMINUS) · SERPENTARIUS & BYBLOS'
        : 'F10 · END (TERMINUS) · ELIDIBUS & BYBLOS',
      loot: 'Chaos Blade (WP 40) · Chirijiraden (WP 25) · Zodiark Summon!',
      ponr: true,
    },
  ];

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox="0 0 980 400"
        className="h-auto w-full min-w-[700px] select-none"
        role="group"
        aria-label={`Verified Schematic of Midlight's Deep 10 Floors and Nelveska Temple One-Time Pillar Treasures. ${floorsDone} of 10 floors cleared.`}
      >
        <rect x="4" y="4" width="972" height="392" rx="10" strokeWidth="1.5" className="svg-bg" />

        <text x="20" y="30" fontSize="14.5" className="svg-title">
          VERIFIED SCHEMATIC · MIDLIGHT’S DEEP (10 FLOORS) &amp; NELVESKA PILLARS
        </text>
        <text x="20" y="48" fontSize="10.2" className="svg-sublabel">
          Step on 1 random exit tile BEFORE killing the last foe · Bring ~16 Brave Treasure Hunter!
        </text>
        <text x="958" y="30" textAnchor="end" fontSize="11.2" className="svg-mono">
          FLOORS: {floorsDone}/10 CLEARED
        </text>
        <line x1="18" y1="58" x2="962" y2="58" strokeWidth="1" className="svg-accent-stroke" />

        {/* Left: Midlight's Deep 10 Floors */}
        <text x="22" y="79" fontSize="11" className="svg-mono">
          MIDLIGHT’S DEEP (UNLOCKS AT PORT CITY OF WARJILIS IN CH. 4)
        </text>
        {floorBands.map((fb) => (
          <g
            key={fb.id}
            role="button"
            tabIndex={0}
            aria-label={`${fb.label}: ${fb.loot}. Open Midlight's Deep tracker.`}
            onClick={() => jump({ view: 'secrets', subTab: 'midlight', targetId: fb.id })}
            onKeyDown={(e) =>
              onSvgKey(e, () => jump({ view: 'secrets', subTab: 'midlight', targetId: fb.id }))
            }
            className="cursor-pointer"
          >
            <rect
              x="18"
              y={fb.y}
              width="474"
              height="62"
              rx="7"
              strokeWidth="1.5"
              className={fb.ponr ? 'svg-card-ponr' : 'svg-card'}
            />
            <text x="32" y={fb.y + 24} fontSize="11.5" className="svg-title">
              {fb.label}
            </text>
            <text x="32" y={fb.y + 46} fontSize="10.2" className="svg-sublabel">
              {fb.loot}
            </text>
          </g>
        ))}

        {/* Right Top: Nelveska Temple One-Time Pillars */}
        <text x="514" y="79" fontSize="11" className="svg-mono">
          NELVESKA TEMPLE · ONE-TIME BATTLE (MISSABLE!)
        </text>
        <g
          role="button"
          tabIndex={0}
          aria-label={`Nelveska Temple one-time pillar treasures: Left pillar ${NELVESKA_ESCUTCHEON} Escutcheon II and Right pillar ${NELVESKA_JAVELIN} Javelin II from ${NELVESKA_ANCHOR}. Open Walkthrough.`}
          onClick={() => jump({ view: 'walkthrough', targetId: 'gate-nelveska' })}
          onKeyDown={(e) =>
            onSvgKey(e, () => jump({ view: 'walkthrough', targetId: 'gate-nelveska' }))
          }
          className="cursor-pointer"
        >
          <rect
            x="510"
            y="90"
            width="452"
            height="134"
            rx="8"
            strokeWidth="1.6"
            className={nelveskaDone ? 'svg-card-done' : 'svg-card-ponr'}
          />
          <text x="524" y="114" fontSize="12.5" className="svg-title">
            Escutcheon (II) &amp; Javelin “II” Pillar Setup
          </text>
          <text x="524" y="136" fontSize="9.6" className="svg-mono">
            {`Left ${NELVESKA_ESCUTCHEON} Escutcheon II [75/50] · Right ${NELVESKA_JAVELIN} Javelin II [WP 30]`}
          </text>
          <text x="524" y="156" fontSize="9.8" className="svg-sublabel">
            {`Anchor: ${NELVESKA_ANCHOR} (L,U) · (1,1) Sasuke · (3,3) Nagnarok`}
          </text>
          <text x="524" y="178" fontSize="10.0" className="svg-sublabel">
            Stall 0-Faith C7 w/ Rend Speed + Items · Jump 4 + C8/Dragon step
          </text>
          <text x="524" y="197" fontSize="9.6" className="svg-mono">
            IC ENHANCED: Chemist’s innate Treasure Hunter + Ignore Elevation
          </text>
          <text x="524" y="212" fontSize="10" className="svg-sublabel">
            Verify both drops with Reequip before the second KO.
          </text>
        </g>

        {/* Right Bottom: Elidibus Zodiark & Mustadio Chain */}
        <g
          role="button"
          tabIndex={0}
          aria-label="Zodiark Summon and Byblos recruitment rules on Floor 10 END. Open Secret Recruits."
          onClick={() => jump({ view: 'secrets', subTab: 'recruits' })}
          onKeyDown={(e) =>
            onSvgKey(e, () => jump({ view: 'secrets', subTab: 'recruits' }))
          }
          className="cursor-pointer"
        >
          <rect x="510" y="238" width="452" height="130" rx="8" strokeWidth="1.5" className="svg-card" />
          <text x="524" y="262" fontSize="12.5" className="svg-title">
            Zodiark Summon &amp; Byblos Survival (Floor 10 END)
          </text>
          <text x="524" y="284" fontSize="10.0" className="svg-sublabel">
            {spoilerSafe
              ? 'High-Brave Summoner w/ Mana Shield + Manafont (>=1 MP) tanks Zodiark!'
              : 'High-Brave Summoner w/ Mana Shield + Manafont (>=1 MP) tanks Elidibus!'}
          </text>
          <text x="524" y="304" fontSize="10.0" className="svg-sublabel">
            90% learn roll (1 per cast; no Reraise KO) · Keep Guest Byblos ALIVE!
          </text>
          <text x="524" y="328" fontSize="9.8" className="svg-mono">
            END LOOT (h0 Darkness): Chaos Blade (7,10) · Chirijiraden (5,12)
          </text>
          <text x="524" y="348" fontSize="9.8" className="svg-mono">
            PS1/CLASSIC: 1-battle missable · IC ENHANCED: END Summoner fallback!
          </text>
        </g>

        <line x1="500" y1="74" x2="500" y2="372" strokeWidth="1" strokeDasharray="4 4" className="svg-lion-stroke" />
      </svg>
    </div>
  );
}
