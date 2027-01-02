export interface CheckIdLabelMeta {
  readonly checkId: string;
  readonly label: string;
}

export const JOB_META: readonly CheckIdLabelMeta[] = [
  {
    "checkId": "job-squire",
    "label": "Job: Squire"
  },
  {
    "checkId": "job-chemist",
    "label": "Job: Chemist"
  },
  {
    "checkId": "job-knight",
    "label": "Job: Knight"
  },
  {
    "checkId": "job-archer",
    "label": "Job: Archer"
  },
  {
    "checkId": "job-white-mage",
    "label": "Job: White Mage"
  },
  {
    "checkId": "job-black-mage",
    "label": "Job: Black Mage"
  },
  {
    "checkId": "job-monk",
    "label": "Job: Monk"
  },
  {
    "checkId": "job-thief",
    "label": "Job: Thief"
  },
  {
    "checkId": "job-time-mage",
    "label": "Job: Time Mage"
  },
  {
    "checkId": "job-mystic",
    "label": "Job: Mystic"
  },
  {
    "checkId": "job-geomancer",
    "label": "Job: Geomancer"
  },
  {
    "checkId": "job-dragoon",
    "label": "Job: Dragoon"
  },
  {
    "checkId": "job-orator",
    "label": "Job: Orator"
  },
  {
    "checkId": "job-summoner",
    "label": "Job: Summoner"
  },
  {
    "checkId": "job-samurai",
    "label": "Job: Samurai"
  },
  {
    "checkId": "job-ninja",
    "label": "Job: Ninja"
  },
  {
    "checkId": "job-arithmetician",
    "label": "Job: Arithmetician"
  },
  {
    "checkId": "job-dancer",
    "label": "Job: Dancer"
  },
  {
    "checkId": "job-bard",
    "label": "Job: Bard"
  },
  {
    "checkId": "job-mime",
    "label": "Job: Mime"
  },
  {
    "checkId": "job-dark-knight",
    "label": "Job: Dark Knight"
  },
  {
    "checkId": "job-onion-knight",
    "label": "Job: Onion Knight"
  }
];

export const MIDLIGHT_META: readonly CheckIdLabelMeta[] = [
  {
    "checkId": "midlight-01",
    "label": "Midlight’s Deep F1: NOISSIM (The Crevasse)"
  },
  {
    "checkId": "midlight-02",
    "label": "Midlight’s Deep F2: TERMINATION (The Stair)"
  },
  {
    "checkId": "midlight-03",
    "label": "Midlight’s Deep F3: DELTA (The Hollow)"
  },
  {
    "checkId": "midlight-04",
    "label": "Midlight’s Deep F4: VALKYRIES (The Catacombs)"
  },
  {
    "checkId": "midlight-05",
    "label": "Midlight’s Deep F5: YROTCIV (The Oubliette)"
  },
  {
    "checkId": "midlight-06",
    "label": "Midlight’s Deep F6: TIGER (The Palings)"
  },
  {
    "checkId": "midlight-07",
    "label": "Midlight’s Deep F7: BRIDGE (The Crossing)"
  },
  {
    "checkId": "midlight-08",
    "label": "Midlight’s Deep F8: VOYAGE (The Switchback)"
  },
  {
    "checkId": "midlight-09",
    "label": "Midlight’s Deep F9: HORROR (The Interstice)"
  },
  {
    "checkId": "midlight-10",
    "label": "Midlight’s Deep F10: END (Terminus)"
  }
];

export const RECRUIT_META: readonly CheckIdLabelMeta[] = [
  {
    "checkId": "recruit-beowulf",
    "label": "Secret Recruit: Beowulf Cadmus"
  },
  {
    "checkId": "recruit-reis",
    "label": "Secret Recruit: Reis Duelar"
  },
  {
    "checkId": "recruit-construct8",
    "label": "Secret Recruit: Construct 8 (Worker 8)"
  },
  {
    "checkId": "recruit-cloud",
    "label": "Secret Recruit: Cloud Strife"
  },
  {
    "checkId": "recruit-byblos",
    "label": "Secret Recruit: Byblos"
  },
  {
    "checkId": "recruit-luso",
    "label": "Secret Recruit: Luso Clemens"
  },
  {
    "checkId": "recruit-balthier",
    "label": "Secret Recruit: Balthier"
  }
];

export const ERRAND_META: readonly CheckIdLabelMeta[] = [
  {
    "checkId": "errand-ch2",
    "label": "Errands: Chapter 2 Tavern Errands"
  },
  {
    "checkId": "errand-ch3",
    "label": "Errands: Chapter 3 Tavern Errands (15 Pre-Orbonne + 5 Post-Orbonne)"
  },
  {
    "checkId": "errand-ch4-pre",
    "label": "Errands: Chapter 4 Tavern Errands (Pre-Limberry)"
  },
  {
    "checkId": "errand-ch4-post",
    "label": "Errands: Chapter 4 Tavern Errands (Post-Limberry)"
  },
  {
    "checkId": "errand-seasonal",
    "label": "Errands: Seasonal Zodiac-Month Errands (4 Calendar-Gated)"
  },
  {
    "checkId": "errand-titles",
    "label": "Errands: Chronicle Milestones: 16 Wonders, 31 Treasures & 4 Sound Novels"
  }
];

export const COMBO_COUNT = 6 as const;
export const BRAVE_FAITH_RULE_COUNT = 7 as const;
export const DEEP_MECHANICS_DOC_COUNT = 18 as const;
export const ZODIAC_SIGN_COUNT = 13 as const;
export const MONSTER_FAMILY_COUNT = 16 as const;
