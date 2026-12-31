export type GuideTheme = 'dark' | 'light';
export type PlaystyleMode = 'story' | 'platinum' | '100%';
export type EditionMode = 'ivalice-chronicles' | 'wotl' | 'ps1';

export type ViewId =
  | 'hub'
  | 'walkthrough'
  | 'jobs'
  | 'secrets'
  | 'errands'
  | 'codex'
  | 'trophies';

export type RecoveryStatus =
  | 'permanent-missable'
  | 'episode-gated'
  | 'revisitable'
  | 'automatic'
  | 'version-specific';

export type StoryChapterId = 'ch-1' | 'ch-2' | 'ch-3' | 'ch-4' | 'ch-end';

export interface GuidePreferences {
  theme: GuideTheme;
  spoilerSafe: boolean;
  editionMode: EditionMode;
}

export interface GuideState {
  schemaVersion: 2;
  guideSlug: 'fft';
  checked: Record<string, boolean>;
  notes: string;
  preferences: GuidePreferences;
  updatedAt: number;
}

export type PersistedGuideState = GuideState;

export interface CompanionState {
  playstyle: PlaystyleMode;
  focusMode: boolean;
  currentLabel: string;
  nextCutoff: string;
  updatedAt: number;
}

export type SyncStatus =
  | 'local-only'
  | 'signed-out'
  | 'syncing'
  | 'synced'
  | 'conflict'
  | 'error';

export interface SyncConflict {
  localState: GuideState;
  cloudState: GuideState;
  onlyLocalIds: string[];
  onlyCloudIds: string[];
}

export interface NavigationTarget {
  view: ViewId;
  subTab?: string;
  targetId?: string;
  searchQuery?: string;
}

export interface StepPickup {
  readonly id: string;
  readonly label: string;
  readonly spoilerLabel?: string;
  readonly location: string;
  readonly category:
    | 'missable-steal'
    | 'secret-recruit'
    | 'move-find'
    | 'ability-learn'
    | 'soft-lock-save'
    | 'story-flag';
  readonly recovery: RecoveryStatus;
  readonly note?: string;
}

export interface StepBoss {
  readonly id: string;
  readonly name: string;
  readonly spoilerName?: string;
  readonly zodiac: string;
  readonly keyThreat: string;
  readonly stealOrLearn?: string;
  readonly recommendedSetup: string;
  readonly tactics: string;
  readonly spoilerTactics?: string;
  readonly recovery: RecoveryStatus;
}

export interface StepPonrGate {
  readonly id: string;
  readonly title: string;
  readonly spoilerTitle?: string;
  readonly warning: string;
  readonly spoilerWarning?: string;
  readonly recovery: RecoveryStatus;
  readonly isPermanentPonr: boolean;
  readonly requiredCheckIds: readonly string[];
}

export interface GateEvaluation {
  readonly gateId: string;
  readonly remainingIds: readonly string[];
  readonly completedIds: readonly string[];
  readonly totalScoped: number;
  readonly isSafe: boolean;
}

export interface WalkthroughStepMeta {
  readonly id: string;
  readonly order: number;
  readonly chapter: StoryChapterId;
  readonly chapterTitle: string;
  readonly title: string;
  readonly spoilerTitle?: string;
  readonly location: string;
  readonly ps1Location?: string;
  readonly recommendedLevel: string;
  readonly summary: string;
  readonly spoilerSummary?: string;
  readonly pickups: readonly StepPickup[];
  readonly gate?: StepPonrGate;
  readonly linkedRecruitIds?: readonly string[];
  readonly linkedEnemyIds?: readonly string[];
  readonly checkId: string;
}

export interface WalkthroughStepDetail {
  readonly directions: readonly string[];
  readonly bosses?: readonly StepBoss[];
}

export interface WalkthroughStep extends WalkthroughStepMeta, WalkthroughStepDetail {}

export interface FftJobEntry {
  readonly id: string;
  readonly name: string;
  readonly ps1Name?: string;
  readonly tier: number;
  readonly prerequisites: string;
  readonly sexLimit: 'Any' | 'Female' | 'Male';
  readonly availability: 'All Versions' | 'War of the Lions ONLY';
  readonly commandSkill: string;
  readonly standoutAbilities: string;
  readonly buildTip: string;
  readonly checkId: string;
}

export interface MetaComboEntry {
  readonly id: string;
  readonly name: string;
  readonly jobs: string;
  readonly setup: string;
  readonly whyItBreaks: string;
}

export interface BraveFaithRule {
  readonly id: string;
  readonly topic: string;
  readonly formula: string;
  readonly detail: string;
}

export interface MidlightFloorEntry {
  readonly id: string;
  readonly floorNo: number;
  readonly icName: string;
  readonly wotlName: string;
  readonly ps1Name: string;
  readonly rareTreasures: readonly string[];
  readonly specialNote: string;
  readonly recovery: RecoveryStatus;
  readonly checkId: string;
}

export interface SecretRecruitEntry {
  readonly id: string;
  readonly name: string;
  readonly uniqueJob: string;
  readonly editionAvailability: 'All Versions' | 'War of the Lions ONLY';
  readonly chapterWindow: string;
  readonly prerequisites: string;
  readonly steps: readonly string[];
  readonly trapWarning?: string;
  readonly recovery: RecoveryStatus;
  readonly checkId: string;
}

export interface ZodiacSignEntry {
  readonly id: string;
  readonly sign: string;
  readonly dateRange: string;
  readonly oppositeSign: string;
  readonly goodSigns: string;
  readonly badSigns: string;
  readonly bossRelevance?: string;
}

export interface ErrandGroupEntry {
  readonly id: string;
  readonly windowLabel: string;
  readonly count: number;
  readonly keyNotes: string;
  readonly notableRewards: string;
  readonly checkId: string;
}

export interface MonsterFamilyEntry {
  readonly id: string;
  readonly family: string;
  readonly tier1: { readonly name: string; readonly commonPoach: string; readonly rarePoach: string };
  readonly tier2: { readonly name: string; readonly commonPoach: string; readonly rarePoach: string };
  readonly tier3: { readonly name: string; readonly commonPoach: string; readonly rarePoach: string };
  readonly beastmasterSkill: string;
}

export type BestiaryCategory = 'human-unit' | 'boss' | 'lucavi' | 'monster';

export interface BestiaryEntry {
  readonly id: string;
  readonly name: string;
  readonly spoilerSafeName?: string;
  readonly category: BestiaryCategory;
  readonly location: string;
  readonly zodiac?: string;
  readonly keySkills: string;
  readonly stealOrPoach?: string;
  readonly tactics?: string;
  readonly recovery: RecoveryStatus;
}

export type GearCategory =
  | 'knightsword'
  | 'katana'
  | 'magick-gun'
  | 'nelveska-rare'
  | 'poach-exclusive'
  | 'accessory-armor';

export interface GearItemEntry {
  readonly id: string;
  readonly name: string;
  readonly ps1Name?: string;
  readonly category: GearCategory;
  readonly stats: string;
  readonly specialEffect: string;
  readonly acquisition: string;
  readonly editionNote?: string;
  readonly recovery: RecoveryStatus;
}

export type AchievementGrade = 'platinum' | 'gold' | 'silver' | 'bronze';

export interface AchievementEntry {
  readonly id: string;
  readonly no: number;
  readonly name: string;
  readonly description: string;
  readonly grade: AchievementGrade;
  readonly xboxGamerscore?: number;
  readonly hidden?: boolean;
  readonly scope: 'story' | 'jobs-combat' | 'errands-poach' | 'endgame-chronicle';
  readonly recovery: RecoveryStatus;
  readonly cutoffNote?: string;
  readonly roadmapTip: string;
  readonly spoilerSafeTip?: string;
  readonly linkedView?: ViewId;
  readonly checkId: string;
}

export interface EditionDeltaEntry {
  readonly id: string;
  readonly topic: string;
  readonly ivaliceChronicles: string;
  readonly warOfTheLions: string;
  readonly ps1Classic: string;
  readonly impact: string;
}

export type SearchDocumentKind =
  | 'step'
  | 'job'
  | 'combo'
  | 'midlight'
  | 'recruit'
  | 'zodiac'
  | 'errand'
  | 'monster-family'
  | 'bestiary'
  | 'gear'
  | 'achievement'
  | 'edition';

export interface SearchDocument {
  readonly id: string;
  readonly kind: SearchDocumentKind;
  readonly title: string;
  readonly spoilerTitle?: string;
  readonly subtitle: string;
  readonly spoilerSubtitle?: string;
  readonly view: ViewId;
  readonly subTab?: string;
  readonly targetId?: string;
  readonly badge?: string;
  readonly keywords: string;
}
