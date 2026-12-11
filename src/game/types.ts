export type GamePhase =
  | 'TITLE'
  | 'PROLOGUE'
  | 'PLAYING'
  | 'PAUSED'
  | 'GAME_OVER'
  | 'VICTORY';

export type AbilityId =
  | 'salto_espectral'
  | 'passo_eco'
  | 'lamina_memoria'
  | 'ultima_lembranca'
  | 'lanca_abissal'
  | 'explosao_abismo'
  | 'salto_ascensional'
  | 'pulso_raizes'
  | 'lanterna_abismo'
  | 'bencao_tres_mares';

export interface AbilityInfo {
  id: AbilityId;
  name: string;
  subtitle: string;
  description: string;
  cost: number;
  icon: 'feather' | 'wind' | 'sword' | 'heart' | 'lance' | 'pulse' | 'ascend' | 'roots' | 'lantern' | 'tides';
}

export interface LoreMemory {
  id: string;
  title: string;
  region: string;
  text: string;
}

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface Platform extends Rect {
  kind: 'stone' | 'wood' | 'bridge' | 'floating' | 'oneway';
  ornate?: boolean;
  requiresLantern?: boolean;
}

export interface BouncyMushroom {
  id: string;
  x: number;
  y: number;
  w?: number;
  boost?: number;
  color?: string;
}

export interface SwayPlant {
  x: number;
  y: number;
  h?: number;
  kind?: 'fern' | 'vine' | 'spore_reed';
}

export interface DestructibleProp extends Rect {
  id: string;
  kind: 'cage' | 'urn' | 'spore_pod';
  hp: number;
  rewardFragments: number;
}

export interface ShortcutGate extends Rect {
  id: string;
  flag: string;
  switchX: number;
  switchY: number;
  label: string;
}

export interface MovingPlatform {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  endX: number;
  endY: number;
  speed: number;
  kind?: 'vine' | 'floating' | 'lift';
}

export interface RootGate extends Rect {
  id: string;
  switchId: string;
  invert?: boolean;
  label?: string;
  requiresRootPower?: boolean;
}

export interface RootSwitch {
  id: string;
  x: number;
  y: number;
  label: string;
  requiresRootPower?: boolean;
}

export interface SoundChimeNode {
  id: string;
  x: number;
  y: number;
  toneIndex: number;
  freq: number;
  label: string;
  color?: string;
}

export interface WhisperZone {
  id: string;
  x: number;
  y: number;
  radius: number;
  text: string;
  speaker?: string;
}

export interface WaterReflectionZone extends Rect {
  id: string;
  secretText?: string;
  kind?: 'reflection' | 'acid' | 'submerged';
}

export interface WaterCurrent extends Rect {
  id: string;
  vx: number;
  vy: number;
  label?: string;
}

export interface BreakableWall extends Rect {
  id: string;
  hp: number;
  maxHp: number;
}

export interface AbyssalBarrier extends Rect {
  id: string;
  label?: string;
}

export interface CrystalCluster {
  id: string;
  x: number;
  y: number;
  size: 'sm' | 'md' | 'lg';
  value: number;
  hp: number;
}

export interface Chest {
  id: string;
  x: number;
  y: number;
  rewardFragments: number;
  loreId?: string;
  hpBonus?: number;
}

export interface Shrine {
  id: string;
  x: number;
  y: number;
  abilityId: AbilityId;
  title: string;
  loreWhisper: string;
}

export interface LorePickup {
  id: string;
  x: number;
  y: number;
  loreId: string;
}

export interface SaveLantern {
  id: string;
  x: number;
  y: number;
  label: string;
}

export interface RoomExit {
  id: string;
  rect: Rect;
  targetRoomId: string;
  spawnX: number;
  spawnY: number;
  direction: 'left' | 'right' | 'up' | 'down';
  hint?: string;
  requiresAbility?: AbilityId;
}

export type EnemyType =
  | 'ruin_sentinel'
  | 'abyss_wisp'
  | 'abyss_stalker'
  | 'crystal_golem'
  | 'corrupted_commander'
  | 'abyss_king'
  | 'spectral_moth'
  | 'wandering_root'
  | 'hollow_stag'
  | 'lost_echo'
  | 'ancient_fungus'
  | 'root_guardian'
  | 'mother_of_echoes'
  | 'mine_crawler'
  | 'spore_drifter'
  | 'drowned_knight'
  | 'royal_automaton'
  | 'sunken_warden'
  | 'spore_matriarch'
  | 'excavator_colossus'
  | 'tower_sentinel'
  | 'abyss_vessel'
  | 'crystal_eel'
  | 'ruins_octopus'
  | 'forgotten_leviathan'
  | 'siren_nerissa'
  | 'siren_meliora'
  | 'siren_thalassa'
  | 'pitch_beetle'
  | 'spore_leaper'
  | 'pale_bat'
  | 'ash_crow'
  | 'moss_slug'
  | 'crystal_watcher_miniboss'
  | 'memory_herald_miniboss'
  | 'runic_sentinel_miniboss'
  | 'root_guardian_phase1'
  | 'pitch_mite'
  | 'ash_moth';

export interface EnemySpawn {
  id: string;
  type: EnemyType;
  x: number;
  y: number;
  patrolMinX?: number;
  patrolMaxX?: number;
  friendly?: boolean;
  whispers?: string[];
  guardChestId?: string;
  behavior?: 'patrol' | 'ambush' | 'guard';
  detectRange?: number;
}

export interface NpcData {
  id: 'eren' | 'miral' | 'vespera' | 'kael' | 'triss' | 'kuro';
  name: string;
  title: string;
  x: number;
  y: number;
}

export interface RoomDecoration {
  kind:
    | 'pillar'
    | 'arch'
    | 'lamp'
    | 'scaffold'
    | 'chain'
    | 'orb'
    | 'tree'
    | 'tombstone'
    | 'rose_window'
    | 'cathedral_gate'
    | 'throne'
    | 'ancient_tree_shrine'
    | 'ruined_cottage'
    | 'vine_arch'
    | 'glowing_mushroom'
    | 'echo_mirror'
    | 'hanging_cage'
    | 'mine_track'
    | 'royal_banner'
    | 'abyss_monolith'
    | 'gothic_ruin_wall'
    | 'gnarled_roots'
    | 'broken_pillar';
  x: number;
  y: number;
  w?: number;
  h?: number;
  scale?: number;
}

export interface RoomData {
  id: string;
  name: string;
  region: string;
  width: number;
  height: number;
  theme:
    | 'awakening_valley'
    | 'silent_ruins'
    | 'abandoned_village'
    | 'ancient_passage_p1'
    | 'subterranean_roots'
    | 'forgotten_library'
    | 'memory_sanctuary'
    | 'memory_lake'
    | 'guardian_chamber'
    | 'cartographer_tower'
    | 'cavern'
    | 'crystal_passage'
    | 'cartographer_ruins'
    | 'abyss_bridge'
    | 'secret_vault'
    | 'cathedral_atrium'
    | 'abyss_throne'
    | 'corrupted_forest'
    | 'root_cavern'
    | 'whispering_woods'
    | 'root_trail'
    | 'reflection_lake'
    | 'moth_sanctuary'
    | 'silenced_village'
    | 'ancestral_tree'
    | 'sunken_city'
    | 'spore_gardens'
    | 'silence_mines'
    | 'royal_tower'
    | 'deep_abyss';
  backdropImage?: string;
  mapGrid: { gx: number; gy: number; gw: number; gh: number };
  isSecretRoom?: boolean;
  platforms: Platform[];
  movingPlatforms?: MovingPlatform[];
  bouncyMushrooms?: BouncyMushroom[];
  swayPlants?: SwayPlant[];
  destructibles?: DestructibleProp[];
  shortcuts?: ShortcutGate[];
  rootGates?: RootGate[];
  rootSwitches?: RootSwitch[];
  soundNodes?: SoundChimeNode[];
  whisperZones?: WhisperZone[];
  waterZones?: WaterReflectionZone[];
  currents?: WaterCurrent[];
  hazards?: Rect[];
  breakableWalls: BreakableWall[];
  barriers: AbyssalBarrier[];
  crystals: CrystalCluster[];
  chests: Chest[];
  shrines: Shrine[];
  lorePickups: LorePickup[];
  saveLanterns: SaveLantern[];
  npcs: NpcData[];
  exits: RoomExit[];
  enemies: EnemySpawn[];
  decorations: RoomDecoration[];
  mechanisms?: MechanismProp[];
  clues?: ClueNode[];
  lockedGates?: LockedGate[];
  ambientDarkness: number; // 0 to 0.88
}

export interface MechanismProp {
  id: string;
  x: number;
  y: number;
  kind:
    | 'ancient_gear'
    | 'cathedral_altar'
    | 'corruption_core'
    | 'sanctuary_bell'
    | 'mine_elevator'
    | 'abyss_seal';
  label: string;
}

export interface ClueNode {
  id: string;
  x: number;
  y: number;
  clueId: string;
  traceId?: string;
  label: string;
  kind: 'inscription' | 'cocoon' | 'journal' | 'reflection' | 'echo_stone';
}

export interface LockedGate extends Rect {
  id: string;
  exitId: string;
  flag:
    | 'ruinsGateOpen'
    | 'cathedralGateOpen'
    | 'defeatedAbyssKing'
    | 'towerShortcutOpen'
    | 'minesLiftOpen'
    | 'sunkenGateOpen';
  label: string;
}

export type DialogueExpression =
  | 'neutral'
  | 'surprised'
  | 'wise'
  | 'somber'
  | 'wrath'
  | 'pleased'
  | 'curious';

export interface DialogueChoice {
  label: string;
  consequenceId: string;
  openShop?: boolean;
  nextLines?: DialogueLine[];
}

export interface DialogueLine {
  speaker: string;
  portrait:
    | 'eren'
    | 'triss'
    | 'kuro'
    | 'nox'
    | 'memory'
    | 'abyss_king'
    | 'miral'
    | 'mother_echoes'
    | 'vespera'
    | 'kael'
    | 'nerissa'
    | 'meliora'
    | 'thalassa'
    | 'leviathan';
  expression?: DialogueExpression;
  text: string;
  choices?: DialogueChoice[];
}

export type EcoArcanoId =
  | 'eco_chama_viva'
  | 'eco_lamina_fendida'
  | 'eco_passos_sombrios'
  | 'eco_seiva_eterna'
  | 'eco_cristal_ressonante'
  | 'eco_olho_cartografo'
  | 'eco_esporo_espinho'
  | 'eco_coroa_abismo';

export interface EcoArcanoDef {
  id: EcoArcanoId;
  name: string;
  slots: number;
  cost: number;
  summary: string;
  effectText: string;
  unlockHint: string;
  accent: string;
}

export interface EcoSynergyDef {
  id: string;
  pair: [EcoArcanoId, EcoArcanoId];
  name: string;
  description: string;
  accent: string;
}

export type BladeColorId = 'violet' | 'amethyst' | 'crimson' | 'emerald' | 'gold';

export interface SwordColorDef {
  id: BladeColorId;
  name: string;
  primary: string;
  glow: string;
  cost: number;
  unlockHint: string;
}

export interface MissionState {
  title: string;
  objective: string;
  completed: boolean;
}

export interface QuestStepDef {
  id: string;
  label: string;
  done: boolean;
  revealed: boolean;
}

export interface QuestEntry {
  id: string;
  title: string;
  kind: 'main' | 'side';
  region: string;
  summary: string;
  hint: string;
  completed: boolean;
  unlocked: boolean;
  steps: QuestStepDef[];
}

export interface ClueDef {
  id: string;
  title: string;
  region: string;
  source: string;
  text: string;
}

export interface SavedProgress {
  roomId: string;
  spawnX: number;
  spawnY: number;
  fragments: number;
  maxHpBonus?: number;
  abilities: AbilityId[];
  discoveredRooms: string[];
  hasMap: boolean;
  talkedToEren: boolean;
  openedChests: string[];
  brokenWalls: string[];
  brokenProps?: string[];
  unlockedShortcuts?: string[];
  collectedLore: string[];
  discoveredClues?: string[];
  inspectedTraces?: string[];
  hasRootRune?: boolean;
  forestPurified?: boolean;
  ruinsGateOpen?: boolean;
  cathedralGateOpen?: boolean;
  towerShortcutOpen?: boolean;
  minesLiftOpen?: boolean;
  sunkenGateOpen?: boolean;
  erenCreatureRewardClaimed?: boolean;
  rootSwitchesOpen?: string[];
  mothPuzzleSolved?: boolean;
  talkedToMiral?: boolean;
  miralQuestDone?: boolean;
  talkedToVespera?: boolean;
  vesperaQuestDone?: boolean;
  talkedToKael?: boolean;
  kaelQuestDone?: boolean;
  defeatedRootGuardian?: boolean;
  defeatedMotherOfEchoes?: boolean;
  defeatedSunkenWarden?: boolean;
  defeatedSporeMatriarch?: boolean;
  defeatedExcavatorColossus?: boolean;
  defeatedTowerSentinel?: boolean;
  defeatedAbyssVessel?: boolean;
  defeatedThreeSisters?: boolean;
  defeatedForgottenLeviathan?: boolean;
  hasFirstRootFragment?: boolean;
  echoesHeard?: string[];
  lanternRevealing?: boolean;
  activeQuestId?: string;
  defeatedBoss: boolean;
  defeatedAbyssKing?: boolean;
  defeatedCrystalWatcher?: boolean;
  defeatedMemoryHerald?: boolean;
  defeatedRunicSentinel?: boolean;
  defeatedPhase1RootGuardian?: boolean;
  phase2Unlocked?: boolean;
  talkedToTriss?: boolean;
  talkedToKuro?: boolean;
  unlockedEcos?: EcoArcanoId[];
  equippedEcos?: EcoArcanoId[];
  maxEcoSlots?: number;
  swordLevel?: 1 | 2 | 3;
  swordColor?: BladeColorId;
  unlockedSwordColors?: BladeColorId[];
  endingChoice?: 'free_memories' | 'seal_abyss';
  erenGiftClaimed?: boolean;
  playTimeSeconds?: number;
  hp?: number;
  energy?: number;
  checkpointRoomId?: string;
  checkpointX?: number;
  checkpointY?: number;
  mission: MissionState;
  savedAt: string;
}

export type SaveSlotId = 1 | 2 | 3 | 4;
export type SaveSlotsMap = Partial<Record<SaveSlotId, SavedProgress>>;

export type LocaleCode = 'pt-BR' | 'en-US';

export type ResolutionOption = 'auto' | '1920x1080' | '1600x900' | '1280x720' | '960x540';
export type DisplayModeOption = 'windowed' | 'fullscreen';
export type FpsCapOption = 0 | 120 | 60 | 30;

export type GraphicsQualityPreset = 'low' | 'medium' | 'high' | 'ultra' | 'custom';
export type ShadowQualityOption = 'off' | 'medium' | 'high';
export type ParticleIntensityOption = 'low' | 'medium' | 'high' | 'ultra';
export type LightingQualityOption = 'low' | 'high';
export type VisualEffectsOption = 'low' | 'medium' | 'high';
export type PostProcessingOption = 'off' | 'subtle' | 'high';
export type BlurQualityOption = 'low' | 'medium' | 'high';
export type DitheringQualityOption = 'off' | 'low' | 'high';
export type ScreenShakeOption = 'off' | 'reduced' | 'full';

export type KeybindAction =
  | 'up'
  | 'down'
  | 'left'
  | 'right'
  | 'jump'
  | 'attack'
  | 'dash'
  | 'lance'
  | 'pulse'
  | 'heal'
  | 'interact'
  | 'lanternReveal'
  | 'inventory'
  | 'journal'
  | 'map';

export type KeybindsMap = Record<KeybindAction, string>;

export interface GameOptions {
  // Audio
  muted: boolean;
  masterVolume: number; // 0..10
  musicVolume: number; // 0..10
  sfxVolume: number; // 0..10
  ambientVolume: number; // 0..10

  // Video
  resolution: ResolutionOption;
  displayMode: DisplayModeOption;
  fpsCap: FpsCapOption;
  brightness: number;
  screenScale: number;
  calibrated?: boolean;

  // Graphics & Advanced Video
  graphicsQuality: GraphicsQualityPreset;
  shadowQuality: ShadowQualityOption;
  particleIntensity: ParticleIntensityOption;
  lightingQuality: LightingQualityOption;
  visualEffects: VisualEffectsOption;
  postProcessing: PostProcessingOption;
  blurQuality: BlurQualityOption;
  ditheringQuality: DitheringQualityOption;
  filmGrain: boolean;
  highParticles: boolean;
  volumetricLight: boolean;

  // Controls
  keybinds: KeybindsMap;
  gamepadVibration: boolean;

  // Accessibility
  screenShake: boolean;
  screenShakeLevel: ScreenShakeOption;
  reduceFlashes: boolean;
  highReadability: boolean;

  // Language
  language: LocaleCode;
}

export interface AchievementDef {
  id: string;
  title: string;
  description: string;
  hint: string;
}
