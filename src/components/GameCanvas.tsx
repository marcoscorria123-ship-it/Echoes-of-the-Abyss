import React, { useEffect, useRef } from 'react';
import { audioEngine, CombatIntensity, mapRegionToBiomeKey } from '../game/audio';
import {
  AbyssPillar,
  drawAbyssPillar,
  drawBouncyMushrooms,
  drawClueNode,
  drawCrystalCluster,
  drawDestructibles,
  drawEnemy,
  drawErenNpc,
  drawExitPortals,
  drawForegroundDepth,
  drawKaelNpc,
  drawKuroNpc,
  drawLockedGate,
  drawMechanismProp,
  drawMiralNpc,
  drawMovingPlatforms,
  drawNox,
  drawPlatforms,
  drawRoomBackground,
  drawRoomDecorations,
  drawRootGates,
  drawRootSwitches,
  drawShortcutGates,
  drawSoundChimeNodes,
  drawSwayPlants,
  drawTrissNpc,
  drawVesperaNpc,
  drawWaterReflectionZones,
  drawWhirlpools,
  drawWhisperCaption,
  EnemyRenderState,
  FloatingPickup,
  Particle,
  PlayerRenderState,
  Projectile,
  setRendererQuality,
  WhirlpoolZone,
} from '../game/renderer';
import { formatKeyCode, GamepadSnapshot, getResolutionCap, pollGamepadState } from '../game/controls';
import { getT } from '../game/i18n';
import { AbilityId, EnemyType, GameOptions, RoomData, SavedProgress, SoundChimeNode } from '../game/types';
import {
  ABILITIES_CATALOG,
  getActiveSynergies,
  getDiscoveryLevel,
  LORE_MEMORIES,
  SWORD_COLORS,
  WORLD_ROOMS,
} from '../game/worldData';

export interface BossHudEntry {
  id: string;
  name: string;
  subtitle: string;
  hp: number;
  maxHp: number;
  phase?: 1 | 2 | 3;
  accent?: string;
}

export interface HudSnapshot {
  hp: number;
  maxHp: number;
  energy: number;
  maxEnergy: number;
  fragments: number;
  roomId: string;
  roomName: string;
  region: string;
  playerNormX: number;
  playerNormY: number;
  interactPrompt: string | null;
  bossState: {
    name: string;
    subtitle: string;
    hp: number;
    maxHp: number;
    phase?: 1 | 2 | 3;
  } | null;
  bosses?: BossHudEntry[];
  combatIntensity?: CombatIntensity;
  isSubmerged?: boolean;
  lastDamagedAt?: number;
  lastHealedAt?: number;
}

type NewBossType =
  | 'sunken_warden'
  | 'spore_matriarch'
  | 'excavator_colossus'
  | 'tower_sentinel'
  | 'abyss_vessel';

export type Phase1MiniBossType =
  | 'crystal_watcher_miniboss'
  | 'memory_herald_miniboss'
  | 'runic_sentinel_miniboss';

interface GameCanvasProps {
  paused: boolean;
  progress: SavedProgress;
  options: GameOptions;
  onHudUpdate: (hud: HudSnapshot) => void;
  onEnterRoom: (roomId: string) => void;
  onCollectFragments: (amount: number) => void;
  onUnlockAbility: (abilityId: AbilityId, whisper: string) => void;
  onOpenChest: (chestId: string, fragments: number, loreId?: string, hpBonus?: number) => void;
  onBreakWall: (wallId: string) => void;
  onBreakProp?: (propId: string, fragments: number) => void;
  onUnlockShortcut?: (flag: string, label: string) => void;
  onToggleLanternReveal?: () => void;
  onCollectLore: (loreId: string) => void;
  onSaveAtLantern: (roomId: string, x: number, y: number, label: string) => void;
  onTalkToEren: () => void;
  onTalkToMiral?: () => void;
  onTalkToVespera?: () => void;
  onTalkToKael?: () => void;
  onTalkToTriss?: () => void;
  onTalkToKuro?: () => void;
  onPlayerDeath: () => void;
  onBossDefeated: () => void;
  onAbyssKingDefeated: () => void;
  onRootGuardianDefeated?: () => void;
  onMotherOfEchoesDefeated?: () => void;
  onThreeSistersDefeated?: () => void;
  onForgottenLeviathanDefeated?: () => void;
  onMiniBossDefeated?: (bossType: NewBossType) => void;
  onPhase1MiniBossDefeated?: (bossType: Phase1MiniBossType) => void;
  onPhase1RootGuardianDefeated?: () => void;
  onToggleRootSwitch?: (switchId: string) => void;
  onSolveMothPuzzle?: () => void;
  onHearEcho?: (whisperId: string) => void;
  onInspectClue: (clueId: string, traceId?: string) => void;
  onActivateMechanism: (
    mechId: string,
    kind: 'ancient_gear' | 'cathedral_altar' | 'corruption_core' | 'sanctuary_bell' | 'mine_elevator' | 'abyss_seal',
    guardiansAlive: boolean
  ) => void;
  onInspectLockedGate: (
    flag:
      | 'ruinsGateOpen'
      | 'cathedralGateOpen'
      | 'defeatedAbyssKing'
      | 'towerShortcutOpen'
      | 'minesLiftOpen'
      | 'sunkenGateOpen'
  ) => void;
  onToast: (message: string) => void;
  onPositionSync?: (roomId: string, x: number, y: number, hp: number, energy: number) => void;
  onRoomEntryRecorded?: (roomId: string, x: number, y: number) => void;
  onPauseRequested?: () => void;
  healTriggerRef: React.MutableRefObject<(() => void) | null>;
  respawnTriggerRef: React.MutableRefObject<((roomId: string, x: number, y: number) => void) | null>;
}

const VIRTUAL_H = 660;

const isEchoForestTheme = (theme: RoomData['theme']): boolean =>
  theme === 'whispering_woods' ||
  theme === 'root_trail' ||
  theme === 'reflection_lake' ||
  theme === 'moth_sanctuary' ||
  theme === 'silenced_village' ||
  theme === 'ancestral_tree' ||
  theme === 'spore_gardens';

const isBossEnemyType = (type: EnemyType): boolean =>
  type === 'corrupted_commander' ||
  type === 'abyss_king' ||
  type === 'root_guardian' ||
  type === 'mother_of_echoes' ||
  type === 'sunken_warden' ||
  type === 'spore_matriarch' ||
  type === 'excavator_colossus' ||
  type === 'tower_sentinel' ||
  type === 'abyss_vessel' ||
  type === 'forgotten_leviathan' ||
  type === 'siren_nerissa' ||
  type === 'siren_meliora' ||
  type === 'siren_thalassa' ||
  type === 'crystal_watcher_miniboss' ||
  type === 'memory_herald_miniboss' ||
  type === 'runic_sentinel_miniboss' ||
  type === 'root_guardian_phase1';

const isAquaticEnemyType = (type: EnemyType): boolean =>
  type === 'crystal_eel' ||
  type === 'ruins_octopus' ||
  type === 'drowned_knight' ||
  type === 'sunken_warden' ||
  type === 'forgotten_leviathan' ||
  type === 'siren_nerissa' ||
  type === 'siren_meliora' ||
  type === 'siren_thalassa';

export const GameCanvas: React.FC<GameCanvasProps> = ({
  paused,
  progress,
  options,
  onHudUpdate,
  onEnterRoom,
  onCollectFragments,
  onUnlockAbility,
  onOpenChest,
  onBreakWall,
  onBreakProp,
  onUnlockShortcut,
  onToggleLanternReveal,
  onCollectLore,
  onSaveAtLantern,
  onTalkToEren,
  onTalkToMiral,
  onTalkToVespera,
  onTalkToKael,
  onTalkToTriss,
  onTalkToKuro,
  onPlayerDeath,
  onBossDefeated,
  onAbyssKingDefeated,
  onRootGuardianDefeated,
  onMotherOfEchoesDefeated,
  onThreeSistersDefeated,
  onForgottenLeviathanDefeated,
  onMiniBossDefeated,
  onPhase1MiniBossDefeated,
  onPhase1RootGuardianDefeated,
  onToggleRootSwitch,
  onSolveMothPuzzle,
  onHearEcho,
  onInspectClue,
  onActivateMechanism,
  onInspectLockedGate,
  onToast,
  onPositionSync,
  onRoomEntryRecorded,
  onPauseRequested,
  healTriggerRef,
  respawnTriggerRef,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const grainPatternRef = useRef<CanvasPattern | null>(null);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  const progressRef = useRef(progress);
  progressRef.current = progress;

  const optionsRef = useRef(options);
  optionsRef.current = options;

  const callbacksRef = useRef({
    onHudUpdate,
    onEnterRoom,
    onCollectFragments,
    onUnlockAbility,
    onOpenChest,
    onBreakWall,
    onBreakProp,
    onUnlockShortcut,
    onToggleLanternReveal,
    onCollectLore,
    onSaveAtLantern,
    onTalkToEren,
    onTalkToMiral,
    onTalkToVespera,
    onTalkToKael,
    onTalkToTriss,
    onTalkToKuro,
    onPlayerDeath,
    onBossDefeated,
    onAbyssKingDefeated,
    onRootGuardianDefeated,
    onMotherOfEchoesDefeated,
    onThreeSistersDefeated,
    onForgottenLeviathanDefeated,
    onMiniBossDefeated,
    onPhase1MiniBossDefeated,
    onPhase1RootGuardianDefeated,
    onToggleRootSwitch,
    onSolveMothPuzzle,
    onHearEcho,
    onInspectClue,
    onActivateMechanism,
    onInspectLockedGate,
    onToast,
    onPositionSync,
    onRoomEntryRecorded,
    onPauseRequested,
  });
  callbacksRef.current = {
    onHudUpdate,
    onEnterRoom,
    onCollectFragments,
    onUnlockAbility,
    onOpenChest,
    onBreakWall,
    onBreakProp,
    onUnlockShortcut,
    onToggleLanternReveal,
    onCollectLore,
    onSaveAtLantern,
    onTalkToEren,
    onTalkToMiral,
    onTalkToVespera,
    onTalkToKael,
    onTalkToTriss,
    onTalkToKuro,
    onPlayerDeath,
    onBossDefeated,
    onAbyssKingDefeated,
    onRootGuardianDefeated,
    onMotherOfEchoesDefeated,
    onThreeSistersDefeated,
    onForgottenLeviathanDefeated,
    onMiniBossDefeated,
    onPhase1MiniBossDefeated,
    onPhase1RootGuardianDefeated,
    onToggleRootSwitch,
    onSolveMothPuzzle,
    onHearEcho,
    onInspectClue,
    onActivateMechanism,
    onInspectLockedGate,
    onToast,
    onPositionSync,
    onRoomEntryRecorded,
    onPauseRequested,
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const keys: Record<string, boolean> = {};
    let jumpPressedBuffer = 0;
    let lastJumpKeyCode = '';
    let jumpHeld = false;
    let dashPressed = false;
    let attackHoldTime = 0;
    let attackHeld = false;
    let interactPressed = false;
    let healPressed = false;
    let lancePressed = false;
    let pulsePressed = false;
    let specialCooldown = 0;

    let currentRoomId = progressRef.current.roomId;
    let room: RoomData = WORLD_ROOMS[currentRoomId] ?? WORLD_ROOMS.room_0;
    const computedMaxHp = 5 + (progressRef.current.maxHpBonus ?? 0);

    // Enlarged clear Nox proportions: 44x68 hitbox
    const player: PlayerRenderState & {
      hp: number;
      maxHp: number;
      energy: number;
      maxEnergy: number;
      coyoteTimer: number;
      airJumpsLeft: number;
      dashTimer: number;
      dashCooldown: number;
      attackCooldown: number;
      healTimer: number;
      comboResetTimer: number;
      inWater: boolean;
      wasInWater: boolean;
      swimStrokeTimer: number;
      lastSafeX: number;
      lastSafeY: number;
      lastDamagedAt: number;
      lastHealedAt: number;
    } = {
      x: progressRef.current.spawnX,
      y: progressRef.current.spawnY,
      w: 44,
      h: 68,
      vx: 0,
      vy: 0,
      facing: 1,
      onGround: false,
      isDashing: false,
      hasEchoDash: progressRef.current.abilities.includes('passo_eco'),
      hasMemoryBlade: progressRef.current.abilities.includes('lamina_memoria'),
      hasTideBlessing: progressRef.current.abilities.includes('bencao_tres_mares'),
      invulnTimer: 0,
      attackTimer: 0,
      attackDir: 'right',
      chargeRatio: 0,
      isHealing: false,
      isDying: false,
      deathTimer: 0,
      isSwimming: false,
      comboStep: 0,
      doubleJumpTimer: 0,
      boundTimer: 0,
      discoveryLevel: getDiscoveryLevel(progressRef.current),
      swordLevel: (progressRef.current.swordLevel ?? 1) as 1 | 2 | 3,
      swordColor: (SWORD_COLORS[progressRef.current.swordColor ?? 'violet'] ?? SWORD_COLORS.violet).primary,
      swordGlow: (SWORD_COLORS[progressRef.current.swordColor ?? 'violet'] ?? SWORD_COLORS.violet).glow,
      hasFlameEco: (progressRef.current.equippedEcos ?? []).includes('eco_chama_viva'),
      hasStepsLumSynergy: getActiveSynergies(progressRef.current.equippedEcos ?? []).some(
        (s) => s.id === 'syn_passo_luminoso'
      ),
      animTime: 0,
      afterimages: [],
      cloakPoints: [],
      hp:
        typeof progressRef.current.hp === 'number' && progressRef.current.hp > 0
          ? Math.min(computedMaxHp, Math.max(1, Math.round(progressRef.current.hp)))
          : computedMaxHp,
      maxHp: computedMaxHp,
      energy:
        typeof progressRef.current.energy === 'number' && Number.isFinite(progressRef.current.energy)
          ? Math.min(100, Math.max(0, Math.round(progressRef.current.energy)))
          : 60,
      maxEnergy: 100,
      coyoteTimer: 0,
      airJumpsLeft: 0,
      dashTimer: 0,
      dashCooldown: 0,
      attackCooldown: 0,
      healTimer: 0,
      comboResetTimer: 0,
      inWater: false,
      wasInWater: false,
      swimStrokeTimer: 0,
      lastSafeX: progressRef.current.spawnX,
      lastSafeY: progressRef.current.spawnY,
      lastDamagedAt: 0,
      lastHealedAt: 0,
    };

    const dashHitIds = new Set<string>();
    const killedCommonEnemyIds = new Set<string>();
    let destructibleHp: Record<string, number> = {};
    let mushroomBounceTimers: Record<string, number> = {};
    let enemies: EnemyRenderState[] = [];
    let activeCrystals: Array<{ id: string; x: number; y: number; size: 'sm' | 'md' | 'lg'; value: number; hp: number }> = [];
    let movingPlatformStates: Array<{
      id: string;
      startX: number;
      startY: number;
      endX: number;
      endY: number;
      x: number;
      y: number;
      w: number;
      h: number;
      speed: number;
      kind?: 'vine' | 'floating' | 'lift';
      t: number;
      dx: number;
      dy: number;
    }> = [];
    let ridingPlatformId: string | null = null;
    let chimeSequence: number[] = [];
    let chimeFlash: Record<string, number> = {};
    let activeWhisper: { text: string; speaker?: string; timer: number } | null = null;
    let triggeredRoomWhispers = new Set<string>();
    let snareTimer = 0;
    let whirlpools: WhirlpoolZone[] = [];
    let sistersStage: 1 | 2 | 3 | 4 | 5 = 1;
    let combatEngagementTimer = 0;
    let particles: Particle[] = [];
    let projectiles: Projectile[] = [];
    let pillars: AbyssPillar[] = [];
    let pickups: FloatingPickup[] = [];
    let hitStopTimer = 0;
    let shakeTimer = 0;
    let shakeIntensity = 0;
    let roomFadeAlpha = 0;
    let camLookAheadX = 0;
    let camX = 0;
    let camY = 0;
    let time = 0;
    let lastHudSent = 0;
    let gateLockToastCooldown = 0;

    const getParticleMultiplier = () => {
      const pInt = optionsRef.current.particleIntensity;
      const pScale = pInt === 'low' ? 0.45 : pInt === 'medium' ? 0.75 : pInt === 'ultra' ? 1.45 : 1.0;
      const vfxScale =
        optionsRef.current.visualEffects === 'low'
          ? 0.55
          : optionsRef.current.visualEffects === 'medium'
          ? 0.8
          : 1.0;
      return pScale * vfxScale;
    };

    const spawnParticles = (
      x: number,
      y: number,
      count: number,
      color: string,
      speed = 180,
      kind: Particle['kind'] = 'spark'
    ) => {
      const scaledCount =
        kind === 'ring' ? count : Math.max(1, Math.round(count * getParticleMultiplier()));
      for (let i = 0; i < scaledCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const mag = (0.3 + Math.random() * 0.7) * speed;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * mag,
          vy: Math.sin(angle) * mag - 40,
          size: kind === 'ring' ? 10 : 2 + Math.random() * 3.5,
          color,
          alpha: 1,
          life: 0.35 + Math.random() * 0.35,
          maxLife: 0.65,
          kind,
        });
      }
    };

    const resolveSafeSpawn = (targetRoom: RoomData, rawX: number, rawY: number) => {
      const pw = player.w;
      const ph = player.h;
      const hasLanternRevealed =
        progressRef.current.abilities.includes('lanterna_abismo') &&
        (progressRef.current.lanternRevealing ?? true);
      const solidPlatforms = targetRoom.platforms.filter(
        (p) => p.kind !== 'oneway' && (!p.requiresLantern || hasLanternRevealed)
      );

      const hasSupportUnder = (sx: number, sy: number) => {
        const cx = sx + pw / 2;
        const cy = sy + ph / 2;
        const insideSubmergedWater = (targetRoom.waterZones ?? []).some(
          (wz) => wz.kind === 'submerged' && cx >= wz.x && cx <= wz.x + wz.w && cy >= wz.y && cy <= wz.y + wz.h
        );
        if (insideSubmergedWater) return true;
        return targetRoom.platforms.some(
          (p) =>
            (!p.requiresLantern || hasLanternRevealed) &&
            p.y >= sy + ph - 4 &&
            p.y <= targetRoom.height - 20 &&
            cx >= p.x + 6 &&
            cx <= p.x + p.w - 6 &&
            !(targetRoom.hazards ?? []).some((hz) => cx >= hz.x && cx <= hz.x + hz.w && hz.y <= p.y)
        );
      };

      const overlapsSolid = (sx: number, sy: number) =>
        solidPlatforms.some(
          (p) => sx < p.x + p.w && sx + pw > p.x && sy < p.y + p.h && sy + ph > p.y
        ) ||
        targetRoom.barriers.some(
          (b) => sx < b.x + b.w && sx + pw > b.x && sy < b.y + b.h && sy + ph > b.y
        );

      const overlapsEnemySpawn = (sx: number, sy: number) =>
        targetRoom.enemies.some(
          (sp) =>
            !sp.friendly &&
            sx < sp.x + 64 &&
            sx + pw > sp.x - 10 &&
            sy < sp.y + 68 &&
            sy + ph > sp.y - 10
        );

      let sx = Number.isFinite(rawX) ? rawX : 160;
      let sy = Number.isFinite(rawY) ? rawY : 400;
      sx = Math.max(55, Math.min(targetRoom.width - pw - 55, sx));

      if (!Number.isFinite(rawY) || sy < 70 || sy > targetRoom.height - ph - 30 || overlapsSolid(sx, sy) || !hasSupportUnder(sx, sy)) {
        const floorPlatforms = targetRoom.platforms
          .filter((p) => (!p.requiresLantern || hasLanternRevealed) && p.y > 140 && p.y < targetRoom.height - 30 && p.w >= 140)
          .sort((a, b) => Math.abs(a.x + a.w / 2 - sx) - Math.abs(b.x + b.w / 2 - sx));
        const fallback = floorPlatforms[0];
        if (fallback) {
          sx = Math.max(fallback.x + 24, Math.min(fallback.x + fallback.w - pw - 24, sx));
          sy = fallback.y - ph - 2;
        } else if (targetRoom.saveLanterns[0]) {
          sx = targetRoom.saveLanterns[0].x - pw / 2;
          sy = targetRoom.saveLanterns[0].y - ph - 2;
        } else {
          sx = 160;
          sy = 500;
        }
      }
      if (overlapsEnemySpawn(sx, sy)) {
        for (const shift of [-90, 90, -150, 150]) {
          const candX = Math.max(55, Math.min(targetRoom.width - pw - 55, sx + shift));
          if (!overlapsSolid(candX, sy) && hasSupportUnder(candX, sy) && !overlapsEnemySpawn(candX, sy)) {
            sx = candX;
            break;
          }
        }
      }
      return { sx, sy };
    };

    const loadRoomEntities = (targetRoomId: string, spawnX: number, spawnY: number) => {
      currentRoomId = targetRoomId;
      room = WORLD_ROOMS[targetRoomId] ?? WORLD_ROOMS.room_0;
      const safe = resolveSafeSpawn(room, spawnX, spawnY);
      player.x = safe.sx;
      player.y = safe.sy;
      player.vx = 0;
      player.vy = 0;
      player.isDying = false;
      player.deathTimer = 0;
      player.boundTimer = 0;
      player.lastSafeX = safe.sx;
      player.lastSafeY = safe.sy;
      callbacksRef.current.onRoomEntryRecorded?.(targetRoomId, Math.round(safe.sx), Math.round(safe.sy));
      roomFadeAlpha = 0.72;
      projectiles = [];
      pillars = [];
      pickups = [];
      particles = [];
      whirlpools = [];
      destructibleHp = {};
      for (const dp of room.destructibles ?? []) {
        destructibleHp[dp.id] = dp.hp;
      }
      mushroomBounceTimers = {};
      audioEngine.setBiome(mapRegionToBiomeKey(room.region));
      audioEngine.setSubmerged(false);

      // Snap camera immediately so Nox is centered on frame 1
      const initViewW = window.innerWidth / (window.innerHeight / VIRTUAL_H);
      const initCx = player.x + player.w / 2;
      const initCy = player.y + player.h / 2;
      camX = Math.max(0, Math.min(room.width - initViewW, initCx - initViewW * 0.5));
      camY = Math.max(0, Math.min(room.height - VIRTUAL_H, initCy - VIRTUAL_H * 0.54));

      activeCrystals = room.crystals.map((c) => ({ ...c }));
      movingPlatformStates = (room.movingPlatforms ?? []).map((mp) => ({
        id: mp.id,
        startX: mp.x,
        startY: mp.y,
        endX: mp.endX,
        endY: mp.endY,
        x: mp.x,
        y: mp.y,
        w: mp.w,
        h: mp.h,
        speed: mp.speed,
        kind: mp.kind,
        t: 0,
        dx: 0,
        dy: 0,
      }));
      ridingPlatformId = null;
      chimeSequence = [];
      chimeFlash = {};
      activeWhisper = null;
      triggeredRoomWhispers = new Set<string>();
      snareTimer = 0;

      sistersStage =
        targetRoomId === 'room_23' && !progressRef.current.defeatedThreeSisters ? 1 : 5;

      enemies = room.enemies
        .filter((sp) => {
          if (sp.type === 'corrupted_commander' && progressRef.current.defeatedBoss) return false;
          if (sp.type === 'abyss_king' && progressRef.current.defeatedAbyssKing) return false;
          if (sp.type === 'root_guardian' && progressRef.current.defeatedRootGuardian) return false;
          if (sp.type === 'mother_of_echoes' && progressRef.current.defeatedMotherOfEchoes) return false;
          if (sp.type === 'sunken_warden' && progressRef.current.defeatedSunkenWarden) return false;
          if (sp.type === 'spore_matriarch' && progressRef.current.defeatedSporeMatriarch) return false;
          if (sp.type === 'excavator_colossus' && progressRef.current.defeatedExcavatorColossus) return false;
          if (sp.type === 'tower_sentinel' && progressRef.current.defeatedTowerSentinel) return false;
          if (sp.type === 'abyss_vessel' && progressRef.current.defeatedAbyssVessel) return false;
          if (sp.type === 'forgotten_leviathan' && progressRef.current.defeatedForgottenLeviathan) return false;
          if (sp.type === 'crystal_watcher_miniboss' && progressRef.current.defeatedCrystalWatcher) return false;
          if (sp.type === 'memory_herald_miniboss' && progressRef.current.defeatedMemoryHerald) return false;
          if (sp.type === 'runic_sentinel_miniboss' && progressRef.current.defeatedRunicSentinel) return false;
          if (sp.type === 'root_guardian_phase1' && progressRef.current.defeatedPhase1RootGuardian) return false;
          if (
            (sp.type === 'siren_nerissa' || sp.type === 'siren_meliora' || sp.type === 'siren_thalassa') &&
            progressRef.current.defeatedThreeSisters
          ) {
            return false;
          }
          if (!isBossEnemyType(sp.type) && killedCommonEnemyIds.has(sp.id)) return false;
          return true;
        })
        .map((sp) => {
          const isBoss = isBossEnemyType(sp.type);
          const isMiniBoss = sp.type === 'corrupted_commander';
          const isRootBoss = sp.type === 'root_guardian';
          const isMotherBoss = sp.type === 'mother_of_echoes';
          const isKing = sp.type === 'abyss_king';
          const isVessel = sp.type === 'abyss_vessel';
          const isSunkenBoss = sp.type === 'sunken_warden';
          const isSporeBoss = sp.type === 'spore_matriarch';
          const isColossusBoss = sp.type === 'excavator_colossus';
          const isTowerBoss = sp.type === 'tower_sentinel';
          const isLeviathan = sp.type === 'forgotten_leviathan';
          const isSiren =
            sp.type === 'siren_nerissa' || sp.type === 'siren_meliora' || sp.type === 'siren_thalassa';
          const isCrystalWatcher = sp.type === 'crystal_watcher_miniboss';
          const isMemoryHerald = sp.type === 'memory_herald_miniboss';
          const isRunicSentinel = sp.type === 'runic_sentinel_miniboss';
          const isP1RootGuardian = sp.type === 'root_guardian_phase1';

          const isWisp = sp.type === 'abyss_wisp';
          const isStalker = sp.type === 'abyss_stalker';
          const isGolem = sp.type === 'crystal_golem';
          const isMoth = sp.type === 'spectral_moth';
          const isRoot = sp.type === 'wandering_root';
          const isStag = sp.type === 'hollow_stag';
          const isEcho = sp.type === 'lost_echo';
          const isFungus = sp.type === 'ancient_fungus';
          const isCrawler = sp.type === 'mine_crawler';
          const isDrifter = sp.type === 'spore_drifter';
          const isKnight = sp.type === 'drowned_knight';
          const isAutomaton = sp.type === 'royal_automaton';
          const isEel = sp.type === 'crystal_eel';
          const isOcto = sp.type === 'ruins_octopus';
          const isBeetle = sp.type === 'pitch_beetle';
          const isLeaper = sp.type === 'spore_leaper';
          const isPaleBat = sp.type === 'pale_bat';
          const isMossSlug = sp.type === 'moss_slug';
          const isAshCrow = sp.type === 'ash_crow';
          const isPitchMite = sp.type === 'pitch_mite';
          const isAshMoth = sp.type === 'ash_moth';

          const w = isLeviathan
            ? 178
            : isP1RootGuardian
            ? 148
            : isKing
            ? 112
            : isMotherBoss
            ? 138
            : isVessel
            ? 124
            : isColossusBoss
            ? 134
            : isSporeBoss
            ? 128
            : isRootBoss
            ? 126
            : isCrystalWatcher
            ? 124
            : isSunkenBoss
            ? 116
            : isTowerBoss || isRunicSentinel
            ? 114
            : isMemoryHerald
            ? 112
            : isMiniBoss
            ? 92
            : isStag
            ? 84
            : isFungus
            ? 78
            : isGolem || isMoth
            ? 72
            : isSiren || isEel
            ? 68
            : isKnight || isOcto
            ? 64
            : isAutomaton || isAshCrow
            ? 62
            : isEcho || isDrifter || isMossSlug
            ? 58
            : isStalker || isCrawler || isBeetle || isPaleBat
            ? 56
            : isWisp || isRoot
            ? 48
            : isPitchMite || isAshMoth
            ? 40
            : 54;
          const h = isKing || isMotherBoss
            ? 204
            : isVessel
            ? 196
            : isP1RootGuardian
            ? 192
            : isTowerBoss || isSporeBoss
            ? 168
            : isColossusBoss
            ? 162
            : isRootBoss
            ? 160
            : isSunkenBoss
            ? 158
            : isRunicSentinel
            ? 152
            : isMemoryHerald
            ? 136
            : isMiniBoss
            ? 126
            : isCrystalWatcher
            ? 108
            : isLeviathan || isSiren
            ? 98
            : isGolem || isEcho || isKnight
            ? 86
            : isStag || isFungus || isAutomaton
            ? 84
            : isAshCrow
            ? 78
            : isOcto
            ? 66
            : isMoth
            ? 60
            : isDrifter
            ? 58
            : isRoot
            ? 56
            : isStalker
            ? 54
            : isWisp || isCrawler || isLeaper || isBeetle
            ? 48
            : isPaleBat
            ? 44
            : isMossSlug
            ? 38
            : isEel
            ? 36
            : isAshMoth
            ? 34
            : isPitchMite
            ? 30
            : 72;
          const hp = isVessel
            ? 48
            : isLeviathan
            ? 46
            : isMotherBoss
            ? 42
            : isP1RootGuardian
            ? 38
            : isKing || isColossusBoss || isTowerBoss
            ? 34
            : isSunkenBoss
            ? 32
            : isSporeBoss
            ? 30
            : isRunicSentinel || isMemoryHerald
            ? 28
            : isRootBoss || isCrystalWatcher
            ? 26
            : isMiniBoss || isSiren
            ? 22
            : isGolem || isKnight || isAutomaton
            ? 7
            : isOcto || isFungus
            ? 5
            : isStag || isEel || isAshCrow
            ? 5
            : isStalker || isRoot || isCrawler || isDrifter || isBeetle
            ? 4
            : isWisp || isEcho || isPaleBat || isLeaper
            ? 3
            : isPitchMite || isAshMoth || isMossSlug || isMoth
            ? 2
            : 4;

          const sirenWaiting =
            isSiren && sistersStage === 1 && (sp.type === 'siren_meliora' || sp.type === 'siren_thalassa');

          if (isBoss && !sirenWaiting) {
            audioEngine.playBossRoar();
            spawnParticles(
              sp.x + w / 2,
              sp.y + h / 2,
              24,
              isLeviathan || isSiren || isCrystalWatcher ? '#22D3EE' : '#8B5CF6',
              200
            );
          }

          const defaultDetectRange = isBoss ? 500 : 275;
          const detectRange = sp.detectRange ?? defaultDetectRange;

          return {
            id: sp.id,
            type: sp.type,
            x: sp.x,
            y: sp.y,
            w,
            h,
            vx:
              isBoss || isRoot
                ? 0
                : isEel
                ? 145
                : isBeetle
                ? 135
                : isAshCrow
                ? 120
                : isPitchMite
                ? 110
                : isPaleBat
                ? 105
                : isAshMoth || isLeaper
                ? 95
                : isMossSlug
                ? 52
                : isGolem || isFungus
                ? 55
                : isKnight || isAutomaton || isOcto
                ? 70
                : isStalker || isStag || isCrawler
                ? 125
                : 75,
            vy: 0,
            hp,
            maxHp: hp,
            facing: -1,
            state: sirenWaiting
              ? 'wait_stage'
              : isBoss
              ? 'intro'
              : isRoot
              ? 'burrowed'
              : isStag && sp.friendly
              ? 'guiding'
              : 'patrol',
            phase: 1,
            stateTimer: isKing || isMotherBoss || isVessel || isLeviathan || isP1RootGuardian ? 1.25 : isBoss ? 1.0 : 1.2,
            hitFlash: 0,
            dead: false,
            friendly: sp.friendly,
            whisperText: sp.whispers?.[0],
            isGuarding: false,
            guardTimer: 0,
            evadeCooldown: 0,
            alerted: false,
            behavior: sp.behavior ?? 'patrol',
            detectRange,
            leashRange: detectRange + 170,
          };
        });

      const isEchoForestRoom = isEchoForestTheme(room.theme);
      const forestButterflyPalette = ['#A3E635', '#6EE7B7', '#D9F99D', '#67E8F9'];

      for (const lantern of room.saveLanterns) {
        for (let i = 0; i < 3; i++) {
          particles.push({
            x: lantern.x + (Math.random() - 0.5) * 60,
            y: lantern.y - 40 - Math.random() * 40,
            vx: (Math.random() - 0.5) * 20,
            vy: (Math.random() - 0.5) * 15,
            size: 4,
            color: isEchoForestRoom ? forestButterflyPalette[i % forestButterflyPalette.length] : '#E9DFFF',
            alpha: 0.9,
            life: 9999,
            maxLife: 9999,
            kind: 'butterfly',
          });
        }
      }

      if (
        progressRef.current.forestPurified &&
        (targetRoomId === 'room_7' || targetRoomId === 'room_8' || targetRoomId === 'room_2')
      ) {
        const count = targetRoomId === 'room_7' ? 10 : 7;
        for (let i = 0; i < count; i++) {
          particles.push({
            x: 180 + Math.random() * (room.width - 360),
            y: 220 + Math.random() * (room.height - 380),
            vx: (Math.random() - 0.5) * 28,
            vy: (Math.random() - 0.5) * 20,
            size: 4.5,
            color: isEchoForestRoom ? forestButterflyPalette[i % forestButterflyPalette.length] : '#E9DFFF',
            alpha: 0.92,
            life: 9999,
            maxLife: 9999,
            kind: 'butterfly',
          });
        }
      }

      callbacksRef.current.onEnterRoom(targetRoomId);
      callbacksRef.current.onPositionSync?.(
        targetRoomId,
        Math.round(player.x),
        Math.round(player.y),
        player.hp,
        Math.round(player.energy)
      );
    };

    loadRoomEntities(progressRef.current.roomId, progressRef.current.spawnX, progressRef.current.spawnY);

    respawnTriggerRef.current = (rId: string, sx: number, sy: number) => {
      killedCommonEnemyIds.clear();
      player.maxHp = 5 + (progressRef.current.maxHpBonus ?? 0);
      player.hp = player.maxHp;
      player.energy = 60;
      player.invulnTimer = 1.0;
      player.isDying = false;
      player.deathTimer = 0;
      loadRoomEntities(rId, sx, sy);
    };

    const tryHeal = () => {
      const hasSkill = progressRef.current.abilities.includes('ultima_lembranca');
      if (!hasSkill) {
        callbacksRef.current.onToast('Desbloqueie "Última Lembrança" com Eren para curar.');
        return;
      }
      if (player.hp >= player.maxHp) {
        callbacksRef.current.onToast('Sua vida já está completa.');
        return;
      }
      const equippedEcos = progressRef.current.equippedEcos ?? [];
      const activeSynergies = getActiveSynergies(equippedEcos);
      const healEnergyCost = equippedEcos.includes('eco_seiva_eterna') ? 34 : 45;
      const hasSteadfastSyn = activeSynergies.some((s) => s.id === 'syn_coracao_inabalavel');

      if (player.energy >= healEnergyCost) {
        player.energy -= healEnergyCost;
        player.hp = Math.min(player.maxHp, player.hp + 1);
        player.healTimer = 0.45;
        player.lastHealedAt = performance.now();
        audioEngine.playHeal();
        spawnParticles(player.x + player.w / 2, player.y + player.h / 2, 18, '#E9DFFF', 140);
        if (hasSteadfastSyn) {
          player.energy = Math.min(player.maxEnergy, player.energy + 12);
          const hx = player.x + player.w / 2;
          const hy = player.y + player.h / 2;
          particles.push({
            x: hx,
            y: hy,
            vx: 0,
            vy: 0,
            size: 16,
            color: '#F472B6',
            alpha: 0.9,
            life: 0.3,
            maxLife: 0.3,
            kind: 'ring',
          });
          for (const e of enemies) {
            if (!e.dead && !e.friendly && e.state !== 'dying' && Math.hypot(e.x + e.w / 2 - hx, e.y + e.h / 2 - hy) < 150) {
              damageEnemy(e, 1.5, hx, true, 0);
            }
          }
        }
      } else if (progressRef.current.fragments >= 12) {
        callbacksRef.current.onCollectFragments(-12);
        player.hp = Math.min(player.maxHp, player.hp + 1);
        player.healTimer = 0.45;
        player.lastHealedAt = performance.now();
        audioEngine.playHeal();
        spawnParticles(player.x + player.w / 2, player.y + player.h / 2, 18, '#C4B5FD', 140);
        callbacksRef.current.onToast('Última Lembrança: -12 Fragmentos, +1 Vida');
      } else {
        callbacksRef.current.onToast('Energia insuficiente (ataque inimigos ou junte 12 Fragmentos).');
      }
    };
    healTriggerRef.current = tryHeal;

    const damagePlayer = (amount: number, knockDir: number) => {
      if (player.invulnTimer > 0 || player.isDashing || player.isDying) return;
      player.hp = Math.max(0, player.hp - amount);
      player.lastDamagedAt = performance.now();
      player.invulnTimer = 1.15;
      player.vx = knockDir * 290;
      player.vy = -310;
      shakeTimer = 0.22;
      shakeIntensity = 7;
      hitStopTimer = 0.05;
      audioEngine.playHurt();
      const px = player.x + player.w / 2;
      const py = player.y + player.h / 2;
      spawnParticles(px, py, 14, '#8B5CF6', 210);

      if ((progressRef.current.equippedEcos ?? []).includes('eco_esporo_espinho')) {
        particles.push({
          x: px,
          y: py,
          vx: 0,
          vy: 0,
          size: 18,
          color: '#34D399',
          alpha: 0.9,
          life: 0.3,
          maxLife: 0.3,
          kind: 'ring',
        });
        for (const e of enemies) {
          if (
            !e.dead &&
            !e.friendly &&
            e.state !== 'dying' &&
            e.state !== 'intro' &&
            e.state !== 'phase_transition' &&
            Math.hypot(e.x + e.w / 2 - px, e.y + e.h / 2 - py) < 155
          ) {
            damageEnemy(e, 2, px, true, 0);
          }
        }
      }

      if (player.hp <= 0) {
        player.isDying = true;
        player.deathTimer = 0;
        spawnParticles(px, py, 26, '#E9DFFF', 240);
      }
    };

    const rectsOverlap = (ax: number, ay: number, aw: number, ah: number, bx: number, by: number, bw: number, bh: number) =>
      ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by;

    const triggerRootSwitch = (swId: string) => {
      const sw = (room.rootSwitches ?? []).find((item) => item.id === swId);
      if (sw?.requiresRootPower && !progressRef.current.abilities.includes('pulso_raizes')) {
        callbacksRef.current.onToast(
          'Selo Vivo: requer Vínculo das Raízes.'
        );
        return;
      }
      audioEngine.playUnlock();
      if (sw) {
        spawnParticles(sw.x, sw.y - 24, 18, '#6EE7B7', 180);
      }
      callbacksRef.current.onToggleRootSwitch?.(swId);
    };

    const triggerSoundNode = (node: SoundChimeNode) => {
      audioEngine.playChime(node.freq);
      chimeFlash[node.id] = 0.65;
      spawnParticles(node.x, node.y - 34, 14, '#E9DFFF', 170);
      if (!progressRef.current.mothPuzzleSolved) {
        chimeSequence.push(node.toneIndex);
        if (chimeSequence.length > 4) chimeSequence.shift();
        if (chimeSequence.join(',') === '1,3,2,4') {
          audioEngine.playPuzzleSolved();
          const vaultChest = room.chests.find((ch) => ch.id === 'chest_12_moth');
          if (vaultChest) {
            spawnParticles(vaultChest.x, vaultChest.y - 20, 34, '#E9DFFF', 260);
          }
          callbacksRef.current.onSolveMothPuzzle?.();
        }
      }
    };

    const handleEnemyKill = (e: EnemyRenderState) => {
      if (e.dead || e.state === 'dying') return;
      if (e.isDecoy) {
        e.dead = true;
        spawnParticles(e.x + e.w / 2, e.y + e.h / 2, 16, '#C084FC', 180);
        return;
      }
      e.state = 'dying';
      e.stateTimer = isBossEnemyType(e.type) ? 0.55 : 0.34;
      e.isGuarding = false;
      e.vx = 0;
      e.vy = 0;
      if (!isBossEnemyType(e.type)) {
        killedCommonEnemyIds.add(e.id);
      }
      if (player.hasTideBlessing && isAquaticEnemyType(e.type) && player.hp < player.maxHp) {
        player.hp = Math.min(player.maxHp, player.hp + 1);
        player.lastHealedAt = performance.now();
        audioEngine.playHeal();
        spawnParticles(player.x + player.w / 2, player.y + player.h / 2, 14, '#38BDF8', 150);
      }
      spawnParticles(e.x + e.w / 2, e.y + e.h / 2, 26, isAquaticEnemyType(e.type) ? '#22D3EE' : '#8B5CF6', 250);
      const dropCount =
        e.type === 'abyss_vessel' || e.type === 'forgotten_leviathan'
          ? 60
          : e.type === 'root_guardian_phase1'
          ? 50
          : e.type === 'mother_of_echoes'
          ? 45
          : e.type === 'abyss_king' || e.type === 'excavator_colossus' || e.type === 'tower_sentinel'
          ? 40
          : e.type === 'sunken_warden'
          ? 38
          : e.type === 'spore_matriarch'
          ? 36
          : e.type === 'runic_sentinel_miniboss'
          ? 32
          : e.type === 'root_guardian' || e.type === 'memory_herald_miniboss'
          ? 30
          : e.type === 'siren_nerissa' || e.type === 'siren_meliora' || e.type === 'siren_thalassa'
          ? 28
          : e.type === 'crystal_watcher_miniboss'
          ? 26
          : e.type === 'corrupted_commander'
          ? 25
          : e.type === 'crystal_golem' || e.type === 'ancient_fungus' || e.type === 'drowned_knight' || e.type === 'royal_automaton'
          ? 11
          : e.type === 'abyss_stalker' || e.type === 'hollow_stag' || e.type === 'mine_crawler' || e.type === 'spore_drifter' || e.type === 'ruins_octopus' || e.type === 'crystal_eel' || e.type === 'pitch_beetle' || e.type === 'spore_leaper' || e.type === 'ash_crow'
          ? 8
          : e.type === 'pitch_mite' || e.type === 'ash_moth'
          ? 4
          : 6;
      for (let k = 0; k < dropCount; k++) {
        pickups.push({
          id: `${e.id}_drop_${k}_${Math.random()}`,
          x: e.x + e.w / 2,
          y: e.y + e.h / 2,
          vx: (Math.random() - 0.5) * 220,
          vy: -180 - Math.random() * 160,
          value: 1,
          age: 0,
        });
      }
      if (e.type === 'corrupted_commander') {
        audioEngine.playBossRoar();
        callbacksRef.current.onBossDefeated();
      } else if (e.type === 'abyss_king') {
        audioEngine.playBossRoar();
        pillars = [];
        projectiles = [];
        callbacksRef.current.onAbyssKingDefeated();
      } else if (e.type === 'root_guardian') {
        audioEngine.playBossRoar();
        pillars = [];
        projectiles = [];
        callbacksRef.current.onRootGuardianDefeated?.();
      } else if (e.type === 'mother_of_echoes') {
        audioEngine.playBossRoar();
        pillars = [];
        projectiles = [];
        callbacksRef.current.onMotherOfEchoesDefeated?.();
      } else if (e.type === 'forgotten_leviathan') {
        audioEngine.playBossRoar();
        pillars = [];
        projectiles = [];
        whirlpools = [];
        callbacksRef.current.onForgottenLeviathanDefeated?.();
      } else if (e.type === 'siren_nerissa' || e.type === 'siren_meliora' || e.type === 'siren_thalassa') {
        audioEngine.playBossRoar();
        const remainingSisters = enemies.filter(
          (other) =>
            !other.dead &&
            !other.isDecoy &&
            (other.type === 'siren_nerissa' || other.type === 'siren_meliora' || other.type === 'siren_thalassa')
        );
        if (remainingSisters.length === 0) {
          sistersStage = 5;
          pillars = [];
          projectiles = [];
          whirlpools = [];
          enemies = enemies.filter((other) => !other.isDecoy);
          callbacksRef.current.onThreeSistersDefeated?.();
        }
      } else if (
        e.type === 'sunken_warden' ||
        e.type === 'spore_matriarch' ||
        e.type === 'excavator_colossus' ||
        e.type === 'tower_sentinel' ||
        e.type === 'abyss_vessel'
      ) {
        audioEngine.playBossRoar();
        pillars = [];
        projectiles = [];
        callbacksRef.current.onMiniBossDefeated?.(e.type);
      } else if (
        e.type === 'crystal_watcher_miniboss' ||
        e.type === 'memory_herald_miniboss' ||
        e.type === 'runic_sentinel_miniboss'
      ) {
        audioEngine.playBossRoar();
        pillars = [];
        projectiles = [];
        callbacksRef.current.onPhase1MiniBossDefeated?.(e.type);
      } else if (e.type === 'root_guardian_phase1') {
        audioEngine.playBossRoar();
        pillars = [];
        projectiles = [];
        callbacksRef.current.onPhase1RootGuardianDefeated?.();
      }
    };

    const damageEnemy = (
      e: EnemyRenderState,
      dmg: number,
      sourceX: number,
      heavy: boolean,
      energyGain = 0
    ) => {
      if (e.friendly || e.dead || e.state === 'wait_stage' || e.state === 'dying') return;

      if (e.isDecoy) {
        e.dead = true;
        audioEngine.playHit(false);
        spawnParticles(e.x + e.w / 2, e.y + e.h / 2, 18, '#C084FC', 210);
        return;
      }

      combatEngagementTimer = 4.5;

      // Frontal Guard / Parry check
      const hitFromFront = (sourceX >= e.x + e.w / 2 ? 1 : -1) === e.facing;
      if (e.isGuarding && hitFromFront && !heavy) {
        audioEngine.playParry();
        hitStopTimer = Math.max(hitStopTimer, 0.045);
        spawnParticles(e.x + e.w / 2 + e.facing * 20, e.y + e.h * 0.42, 14, '#FDE68A', 220);
        e.hp -= Math.max(0.3, Math.round(dmg * 0.25 * 10) / 10);
        e.isGuarding = false;
        e.state = 'windup';
        e.stateTimer = 0.28;
        e.attackKind = 'lunge';
        return;
      }
      if (e.isGuarding && (!hitFromFront || heavy)) {
        e.isGuarding = false;
        audioEngine.playParry();
        spawnParticles(e.x + e.w / 2, e.y + e.h * 0.4, 16, '#67E8F9', 230);
      }

      e.hp -= dmg;
      e.hitFlash = optionsRef.current.reduceFlashes ? 0 : 0.16;
      e.alerted = true;
      if (energyGain > 0) {
        player.energy = Math.min(player.maxEnergy, player.energy + energyGain);
      }
      hitStopTimer = Math.max(hitStopTimer, heavy ? 0.055 : 0.035);
      shakeTimer = Math.max(shakeTimer, 0.12);
      shakeIntensity = Math.max(shakeIntensity, heavy ? 6 : 3.5);
      audioEngine.playHit(heavy);
      spawnParticles(e.x + e.w / 2, e.y + e.h / 2, 12, '#E9DFFF', 200);

      if (!isBossEnemyType(e.type)) {
        const kb =
          e.type === 'crystal_golem' ||
          e.type === 'ancient_fungus' ||
          e.type === 'drowned_knight' ||
          e.type === 'royal_automaton' ||
          e.type === 'ruins_octopus'
            ? 105
            : 195;
        e.vx = (e.x + e.w / 2 >= sourceX ? 1 : -1) * kb;
      }

      // Three Sisters 4-Stage Choreography (Room 23)
      if (currentRoomId === 'room_23') {
        if (sistersStage === 1 && e.type === 'siren_nerissa' && e.hp <= e.maxHp * 0.38) {
          e.hp = Math.ceil(e.maxHp * 0.38);
          e.state = 'wait_stage';
          e.vx = 0;
          e.vy = 0;
          sistersStage = 2;
          projectiles = [];
          const meliora = enemies.find((m) => m.type === 'siren_meliora' && !m.isDecoy);
          if (meliora) {
            meliora.state = 'intro';
            meliora.stateTimer = 0.95;
            meliora.x = player.x + player.w / 2 < 1050 ? 1420 : 540;
            meliora.y = 480;
            spawnParticles(meliora.x + meliora.w / 2, meliora.y + meliora.h / 2, 26, '#C084FC', 220);
          }
          audioEngine.playSonicSong();
          callbacksRef.current.onToast('Etapa II: Meliora, a Voz do Abismo, entra em cena!');
          return;
        }
        if (sistersStage === 2 && e.type === 'siren_meliora' && !e.isDecoy && e.hp <= e.maxHp * 0.38) {
          e.hp = Math.ceil(e.maxHp * 0.38);
          e.state = 'wait_stage';
          e.vx = 0;
          e.vy = 0;
          sistersStage = 3;
          projectiles = [];
          enemies = enemies.filter((other) => !other.isDecoy);
          const thalassa = enemies.find((t) => t.type === 'siren_thalassa');
          if (thalassa) {
            thalassa.state = 'intro';
            thalassa.stateTimer = 0.95;
            thalassa.x = player.x + player.w / 2 < 1050 ? 1460 : 520;
            thalassa.y = 540;
            spawnParticles(thalassa.x + thalassa.w / 2, thalassa.y + thalassa.h / 2, 26, '#38BDF8', 220);
          }
          audioEngine.playWhirlpool();
          callbacksRef.current.onToast('Etapa III: Thalassa, Guardiã das Correntes, assume o combate!');
          return;
        }
        if (sistersStage === 3 && e.type === 'siren_thalassa' && e.hp <= e.maxHp * 0.38) {
          e.hp = Math.ceil(e.maxHp * 0.38);
          sistersStage = 4;
          projectiles = [];
          whirlpools = [];
          const stage4Positions: Record<string, { x: number; y: number }> = {
            siren_nerissa: { x: 460, y: 520 },
            siren_meliora: { x: 1020, y: 420 },
            siren_thalassa: { x: 1580, y: 540 },
          };
          for (const sister of enemies) {
            if (
              !sister.isDecoy &&
              (sister.type === 'siren_nerissa' ||
                sister.type === 'siren_meliora' ||
                sister.type === 'siren_thalassa')
            ) {
              sister.dead = false;
              sister.phase = 2;
              sister.hp = Math.max(Math.ceil(sister.hp), Math.ceil(sister.maxHp * 0.52));
              sister.state = 'phase_transition';
              sister.stateTimer = 1.15;
              const pos = stage4Positions[sister.type];
              if (pos) {
                sister.x = pos.x;
                sister.y = pos.y;
              }
              spawnParticles(sister.x + sister.w / 2, sister.y + sister.h / 2, 24, '#22D3EE', 240);
            }
          }
          shakeTimer = 0.45;
          shakeIntensity = 9;
          audioEngine.playBossRoar();
          callbacksRef.current.onToast('Etapa Final: As Três Irmãs das Profundezas unem seus poderes!');
          return;
        }
      }

      if (e.type === 'forgotten_leviathan' && e.phase === 1 && e.hp > 0 && e.hp <= e.maxHp * 0.5) {
        e.phase = 2;
        e.state = 'phase_transition';
        e.stateTimer = 1.35;
        shakeTimer = 0.45;
        shakeIntensity = 9;
        audioEngine.playBossRoar();
        spawnParticles(e.x + e.w / 2, e.y + e.h / 2, 34, '#38BDF8', 290);
        callbacksRef.current.onToast('O Leviatã Esquecido desperta a fúria das profundezas — Fase II!');
      }

      if ((e.type === 'abyss_king' || e.type === 'abyss_vessel') && e.phase === 1 && e.hp > 0 && e.hp <= e.maxHp * 0.5) {
        e.phase = 2;
        e.state = 'phase_transition';
        e.stateTimer = 1.5;
        pillars = [];
        projectiles = [];
        shakeTimer = 0.45;
        shakeIntensity = 9;
        audioEngine.playBossRoar();
        spawnParticles(e.x + e.w / 2, e.y + e.h / 2, 34, '#E9DFFF', 290);
        callbacksRef.current.onToast(
          e.type === 'abyss_vessel'
            ? 'O Receptáculo do Abismo rompe as correntes — Fase II!'
            : 'O Rei do Abismo rompe sua coroa — Fase II!'
        );
      }

      if (e.type === 'mother_of_echoes') {
        if (e.phase === 1 && e.hp > 0 && e.hp <= e.maxHp * 0.67) {
          e.phase = 2;
          e.state = 'phase_transition';
          e.stateTimer = 1.4;
          pillars = [];
          projectiles = [];
          shakeTimer = 0.45;
          shakeIntensity = 8;
          audioEngine.playBossRoar();
          spawnParticles(e.x + e.w / 2, e.y + e.h / 2, 36, '#E9DFFF', 290);
          callbacksRef.current.onToast('A Mãe dos Ecos desperta lembranças antigas — Fase II!');
        } else if (e.phase === 2 && e.hp > 0 && e.hp <= e.maxHp * 0.34) {
          e.phase = 3;
          e.state = 'phase_transition';
          e.stateTimer = 1.5;
          pillars = [];
          projectiles = [];
          shakeTimer = 0.55;
          shakeIntensity = 10;
          audioEngine.playBossRoar();
          spawnParticles(e.x + e.w / 2, e.y + e.h / 2, 46, '#F0ABFC', 320);
          callbacksRef.current.onToast('A casca se estilhaça revelando o núcleo — Fase III!');
        }
      }

      if (
        (e.type === 'root_guardian_phase1' ||
          e.type === 'crystal_watcher_miniboss' ||
          e.type === 'memory_herald_miniboss' ||
          e.type === 'runic_sentinel_miniboss') &&
        e.phase === 1 &&
        e.hp > 0 &&
        e.hp <= e.maxHp * 0.5
      ) {
        e.phase = 2;
        e.state = 'phase_transition';
        e.stateTimer = e.type === 'root_guardian_phase1' ? 1.35 : 0.95;
        pillars = [];
        projectiles = [];
        shakeTimer = 0.42;
        shakeIntensity = 8;
        audioEngine.playBossRoar();
        spawnParticles(e.x + e.w / 2, e.y + e.h / 2, 32, e.type === 'root_guardian_phase1' ? '#C084FC' : '#C4B5FD', 270);
        if (e.type === 'root_guardian_phase1') {
          spawnParticles(e.x + e.w / 2, e.y + e.h / 2, 22, '#E879F9', 240);
          callbacksRef.current.onToast('O Colosso Esquecido desperta sua fúria cristalina — Fase II!');
        }
      }

      if (e.hp <= 0) {
        handleEnemyKill(e);
      }
    };

    const hitEnvironmentInRect = (
      rx: number,
      ry: number,
      rw: number,
      rh: number,
      dmg: number,
      triggerMechanisms = true
    ) => {
      let crystalHit = false;
      for (let i = activeCrystals.length - 1; i >= 0; i--) {
        const c = activeCrystals[i];
        if (rectsOverlap(rx, ry, rw, rh, c.x - 18, c.y - 36, 36, 36)) {
          c.hp -= dmg;
          crystalHit = true;
          audioEngine.playHit(false);
          spawnParticles(c.x, c.y - 16, 8, '#C4B5FD', 170);
          if (c.hp <= 0) {
            if ((progressRef.current.equippedEcos ?? []).includes('eco_cristal_ressonante')) {
              player.energy = Math.min(player.maxEnergy, player.energy + 4);
            }
            for (let k = 0; k < c.value; k++) {
              pickups.push({
                id: `${c.id}_p_${k}_${Math.random()}`,
                x: c.x,
                y: c.y - 14,
                vx: (Math.random() - 0.5) * 170,
                vy: -160 - Math.random() * 140,
                value: 1,
                age: 0,
              });
            }
            activeCrystals.splice(i, 1);
          }
        }
      }

      for (const wall of room.breakableWalls) {
        if (progressRef.current.brokenWalls.includes(wall.id)) continue;
        if (rectsOverlap(rx, ry, rw, rh, wall.x, wall.y, wall.w, wall.h)) {
          wall.hp -= dmg;
          audioEngine.playHit(true);
          shakeTimer = Math.max(shakeTimer, 0.14);
          shakeIntensity = Math.max(shakeIntensity, 5);
          spawnParticles(wall.x + wall.w / 2, wall.y + wall.h / 2, 14, '#C4B5FD', 220);
          if (wall.hp <= 0) {
            callbacksRef.current.onBreakWall(wall.id);
            callbacksRef.current.onToast('Passagem secreta revelada!');
          }
        }
      }

      for (const prop of room.destructibles ?? []) {
        if ((progressRef.current.brokenProps ?? []).includes(prop.id)) continue;
        if (rectsOverlap(rx, ry, rw, rh, prop.x, prop.y, prop.w, prop.h)) {
          const curHp = (destructibleHp[prop.id] ?? prop.hp) - dmg;
          destructibleHp[prop.id] = curHp;
          crystalHit = true;
          audioEngine.playHit(false);
          spawnParticles(
            prop.x + prop.w / 2,
            prop.y + prop.h / 2,
            10,
            prop.kind === 'spore_pod' ? '#6EE7B7' : '#FCD34D',
            180
          );
          if (curHp <= 0) {
            for (let k = 0; k < prop.rewardFragments; k++) {
              pickups.push({
                id: `${prop.id}_drop_${k}_${Math.random()}`,
                x: prop.x + prop.w / 2,
                y: prop.y + prop.h / 2,
                vx: (Math.random() - 0.5) * 165,
                vy: -155 - Math.random() * 120,
                value: 1,
                age: 0,
              });
            }
            callbacksRef.current.onBreakProp?.(prop.id, prop.rewardFragments);
          }
        }
      }

      if (triggerMechanisms) {
        for (const sw of room.rootSwitches ?? []) {
          if (rectsOverlap(rx, ry, rw, rh, sw.x - 18, sw.y - 48, 36, 48)) {
            triggerRootSwitch(sw.id);
          }
        }
        for (const node of room.soundNodes ?? []) {
          if (rectsOverlap(rx, ry, rw, rh, node.x - 20, node.y - 56, 40, 56)) {
            triggerSoundNode(node);
          }
        }
      }
      return crystalHit;
    };

    const tryCastAbyssLance = () => {
      if (player.isDying || specialCooldown > 0) return;
      if (!progressRef.current.abilities.includes('lanca_abissal')) {
        callbacksRef.current.onToast('Desbloqueie "Lança Etérea" na Câmara Subterrânea ou com Eren.');
        return;
      }
      if (player.energy < 22) {
        callbacksRef.current.onToast('Energia insuficiente para Lança Etérea (22).');
        return;
      }
      const equippedEcos = progressRef.current.equippedEcos ?? [];
      const hasCrownEco = equippedEcos.includes('eco_coroa_abismo');
      const hasCartographerEye = equippedEcos.includes('eco_olho_cartografo');
      const swordDef = SWORD_COLORS[progressRef.current.swordColor ?? 'violet'] ?? SWORD_COLORS.violet;
      const dmg = hasCrownEco ? 4.2 : 3;
      const speed = hasCartographerEye ? 990 : 760;

      player.energy -= 22;
      specialCooldown = 0.38;
      player.attackDir = player.facing === 1 ? 'right' : 'left';
      player.attackTimer = 0.14;
      audioEngine.playSwing(true);
      const cx = player.x + player.w / 2 + player.facing * 20;
      const cy = player.y + player.h * 0.48;
      spawnParticles(cx, cy, 12, swordDef.primary, 180);
      projectiles.push({
        x: cx,
        y: cy,
        vx: player.facing * speed,
        vy: 0,
        radius: 14,
        fromPlayer: true,
        damage: dmg,
        life: 0.72,
        color: swordDef.primary,
        piercing: true,
        hitEnemyIds: [],
      });
    };

    const tryCastAbyssPulse = () => {
      if (player.isDying || specialCooldown > 0) return;
      if (!progressRef.current.abilities.includes('explosao_abismo')) {
        callbacksRef.current.onToast('Desbloqueie "Pulso do Abismo" no Santuário das Memórias ou na Gruta das Raízes.');
        return;
      }
      if (player.energy < 32) {
        callbacksRef.current.onToast('Energia insuficiente para Pulso do Abismo (32).');
        return;
      }
      const equippedEcos = progressRef.current.equippedEcos ?? [];
      const hasCrownEco = equippedEcos.includes('eco_coroa_abismo');
      const pulseDmg = hasCrownEco ? 4.2 : 3;

      player.energy -= 32;
      specialCooldown = 0.6;
      const cx = player.x + player.w / 2;
      const cy = player.y + player.h / 2;
      const pulseRadius = hasCrownEco ? 195 : 175;
      audioEngine.playHit(true);
      shakeTimer = 0.24;
      shakeIntensity = 7.5;
      spawnParticles(cx, cy, 26, '#C084FC', 310);
      particles.push({
        x: cx,
        y: cy,
        vx: 0,
        vy: 0,
        size: 24,
        color: '#E9DFFF',
        alpha: 0.95,
        life: 0.34,
        maxLife: 0.34,
        kind: 'ring',
      });

      hitEnvironmentInRect(cx - pulseRadius, cy - pulseRadius, pulseRadius * 2, pulseRadius * 2, pulseDmg);
      for (const e of enemies) {
        if (e.dead || e.friendly || e.state === 'dying' || e.state === 'intro' || e.state === 'phase_transition') continue;
        const eCx = e.x + e.w / 2;
        const eCy = e.y + e.h / 2;
        if (Math.hypot(eCx - cx, eCy - cy) <= pulseRadius) {
          damageEnemy(e, pulseDmg, cx, true, 0);
        }
      }
    };

    const isDirectionHeld = (dir: 'up' | 'down' | 'left' | 'right'): boolean => {
      const kb = optionsRef.current.keybinds;
      if (keys[kb[dir]]) return true;
      const boundSet = new Set(Object.values(kb));
      const arrowCode =
        dir === 'up'
          ? 'ArrowUp'
          : dir === 'down'
          ? 'ArrowDown'
          : dir === 'left'
          ? 'ArrowLeft'
          : 'ArrowRight';
      if (!boundSet.has(arrowCode) && keys[arrowCode]) return true;
      if (dir === 'up' && padState.moveY < -0.5) return true;
      if (dir === 'down' && padState.moveY > 0.5) return true;
      if (dir === 'left' && padState.moveX < -0.35) return true;
      if (dir === 'right' && padState.moveX > 0.35) return true;
      return false;
    };

    const matchesActionCode = (
      action: keyof typeof optionsRef.current.keybinds,
      code: string
    ): boolean => {
      const kb = optionsRef.current.keybinds;
      if (code === kb[action]) return true;
      const boundSet = new Set(Object.values(kb));
      if (action === 'up' && code === 'ArrowUp' && !boundSet.has('ArrowUp')) return true;
      if (action === 'down' && code === 'ArrowDown' && !boundSet.has('ArrowDown')) return true;
      if (action === 'left' && code === 'ArrowLeft' && !boundSet.has('ArrowLeft')) return true;
      if (action === 'right' && code === 'ArrowRight' && !boundSet.has('ArrowRight')) return true;
      if (action === 'interact' && code === 'Enter' && !boundSet.has('Enter')) return true;
      if (action === 'dash' && kb.dash === 'ShiftLeft' && code === 'ShiftRight' && !boundSet.has('ShiftRight')) {
        return true;
      }
      return false;
    };

    let padState: GamepadSnapshot = pollGamepadState();
    let prevPadState: GamepadSnapshot = padState;

    const executeAttack = (charged: boolean) => {
      if (player.isDying) return;
      const upHeld = isDirectionHeld('up');
      const downHeld = isDirectionHeld('down');

      let dir: PlayerRenderState['attackDir'] = player.facing === 1 ? 'right' : 'left';
      if (upHeld) dir = 'up';
      else if (downHeld && (!player.onGround || player.inWater)) dir = 'down';

      if (!charged) {
        player.comboStep = ((player.comboStep ?? 0) % 3) + 1;
        player.comboResetTimer = 0.72;
      } else {
        player.comboStep = 3;
        player.comboResetTimer = 0.5;
      }

      player.attackDir = dir;
      player.attackTimer = player.comboStep === 3 ? 0.22 : 0.17;
      player.attackCooldown = player.comboStep === 3 ? 0.3 : 0.21;
      audioEngine.playComboSwing(player.comboStep, dir, charged);

      const hasBlade = progressRef.current.abilities.includes('lamina_memoria');
      const hasBlessing = progressRef.current.abilities.includes('bencao_tres_mares');
      const equippedEcos = progressRef.current.equippedEcos ?? [];
      const activeSynergies = getActiveSynergies(equippedEcos);
      const swordLevel = progressRef.current.swordLevel ?? 1;
      const swordDef = SWORD_COLORS[progressRef.current.swordColor ?? 'violet'] ?? SWORD_COLORS.violet;
      const hasSplitBladeEco = equippedEcos.includes('eco_lamina_fendida');
      const hasResonantEco = equippedEcos.includes('eco_cristal_ressonante');
      const hasCartographerEye = equippedEcos.includes('eco_olho_cartografo');
      const hasSeivaEco = equippedEcos.includes('eco_seiva_eterna');
      const hasPrismFurySyn = activeSynergies.some((s) => s.id === 'syn_furia_prismatica');
      const hasRuinsVisionSyn = activeSynergies.some((s) => s.id === 'syn_visao_ruinas');

      const comboBonus = !charged && player.comboStep === 3 ? 1 : 0;
      const rawDmg =
        (hasBlade ? 2 : 1) +
        (swordLevel - 1) +
        (hasSplitBladeEco ? 1 : 0) +
        (charged ? 2 : 0) +
        comboBonus;
      const baseDmg = hasBlessing ? Math.round(rawDmg * 1.3 * 10) / 10 : rawDmg;
      const reach =
        (hasBlade ? 92 : 74) +
        (swordLevel - 1) * 12 +
        (hasSplitBladeEco ? 16 : 0) +
        (charged ? 22 : 0) +
        (player.comboStep === 3 ? 10 : 0);

      const cx = player.x + player.w / 2;
      const cy = player.y + player.h / 2;
      let hitX = cx;
      let hitY = cy;
      let hitW = reach;
      let hitH = 64;

      if (dir === 'right') {
        hitX = cx;
        hitY = cy - 32;
      } else if (dir === 'left') {
        hitX = cx - reach;
        hitY = cy - 32;
      } else if (dir === 'up') {
        hitX = cx - 34;
        hitY = cy - reach;
        hitW = 68;
        hitH = reach;
      } else {
        hitX = cx - 34;
        hitY = cy;
        hitW = 68;
        hitH = reach;
      }

      if (charged || (hasPrismFurySyn && player.comboStep === 3)) {
        const waveSpeed = (charged ? 520 : 470) * (hasCartographerEye ? 1.35 : 1);
        const pvx = dir === 'left' ? -waveSpeed : dir === 'right' ? waveSpeed : 0;
        const pvy = dir === 'up' ? -waveSpeed : dir === 'down' ? waveSpeed : 0;
        const projBaseDmg = charged ? (hasBlade ? 3 : 2) + (swordLevel - 1) : 2;
        projectiles.push({
          x: cx,
          y: cy,
          vx: pvx || player.facing * waveSpeed,
          vy: pvy,
          radius: charged ? 16 : 12,
          fromPlayer: true,
          damage: hasBlessing ? Math.round(projBaseDmg * 1.3 * 10) / 10 : projBaseDmg,
          life: charged ? 0.65 : 0.3,
          color: swordDef.primary,
        });
      }

      let pogoTriggered = false;
      const hitCrystal = hitEnvironmentInRect(hitX, hitY, hitW, hitH, baseDmg);
      if (hitCrystal && dir === 'down') {
        pogoTriggered = true;
      }

      if (dir === 'down') {
        for (const m of room.bouncyMushrooms ?? []) {
          const mw = m.w ?? 64;
          if (rectsOverlap(hitX, hitY, hitW, hitH, m.x - mw / 2, m.y - 34, mw, 34)) {
            mushroomBounceTimers[m.id] = 0.35;
            pogoTriggered = true;
            audioEngine.playJump();
            spawnParticles(m.x, m.y - 24, 14, m.color ?? '#A78BFA', 175);
          }
        }
      }

      const energyPerHit = hasResonantEco ? 22 : 14;
      for (const e of enemies) {
        if (e.dead || e.friendly || e.state === 'dying' || e.state === 'intro' || e.state === 'phase_transition' || e.state === 'wait_stage') continue;
        if (rectsOverlap(hitX, hitY, hitW, hitH, e.x, e.y, e.w, e.h)) {
          damageEnemy(e, baseDmg, cx, charged || player.comboStep === 3, energyPerHit);
          if (dir === 'down') {
            pogoTriggered = true;
          }
        }
      }

      if (pogoTriggered) {
        player.vy = player.inWater ? -380 : -540;
        if (progressRef.current.abilities.includes('salto_espectral')) {
          player.airJumpsLeft = 1;
        }
        if (hasSeivaEco) {
          player.energy = Math.min(player.maxEnergy, player.energy + 10);
        }
        if (hasRuinsVisionSyn) {
          particles.push({
            x: cx,
            y: cy + 20,
            vx: 0,
            vy: 0,
            size: 16,
            color: swordDef.primary,
            alpha: 0.85,
            life: 0.25,
            maxLife: 0.25,
            kind: 'ring',
          });
          for (const e of enemies) {
            if (!e.dead && !e.friendly && e.state !== 'dying' && Math.hypot(e.x + e.w / 2 - cx, e.y + e.h / 2 - cy) < 120) {
              damageEnemy(e, 1.5, cx, false, 0);
            }
          }
        }
      }
    };

    const handleKeyDown = (ev: KeyboardEvent) => {
      if (pausedRef.current) return;
      audioEngine.startAmbient();
      if (!keys[ev.code]) {
        if (matchesActionCode('jump', ev.code) || matchesActionCode('up', ev.code)) {
          jumpPressedBuffer = 0.13;
          lastJumpKeyCode = ev.code;
          jumpHeld = true;
        }
        if (matchesActionCode('dash', ev.code)) {
          dashPressed = true;
        }
        if (matchesActionCode('attack', ev.code)) {
          attackHeld = true;
          attackHoldTime = 0;
          if (player.attackCooldown <= 0) {
            executeAttack(false);
          }
        }
        if (matchesActionCode('interact', ev.code)) {
          interactPressed = true;
        }
        if (matchesActionCode('heal', ev.code)) {
          healPressed = true;
        }
        if (matchesActionCode('lance', ev.code)) {
          lancePressed = true;
        }
        if (matchesActionCode('pulse', ev.code)) {
          pulsePressed = true;
        }
        if (matchesActionCode('lanternReveal', ev.code)) {
          if (progressRef.current.abilities.includes('lanterna_abismo')) {
            audioEngine.playChime(659.25);
            spawnParticles(player.x + player.w / 2, player.y + 24, 16, '#E9DFFF', 160);
            callbacksRef.current.onToggleLanternReveal?.();
          } else {
            const keyLbl = formatKeyCode(optionsRef.current.keybinds.lanternReveal, optionsRef.current.language);
            callbacksRef.current.onToast(
              optionsRef.current.language === 'en-US'
                ? `Awaken the Revealing Flame in the Forgotten Forges to use [${keyLbl}].`
                : `Desperte a Chama Reveladora nas Forjas Esquecidas para usar [${keyLbl}].`
            );
          }
        }
      }
      keys[ev.code] = true;
    };

    const handleKeyUp = (ev: KeyboardEvent) => {
      keys[ev.code] = false;
      if (matchesActionCode('jump', ev.code) || matchesActionCode('up', ev.code)) {
        jumpHeld = false;
      }
      if (matchesActionCode('attack', ev.code)) {
        if (attackHeld && attackHoldTime >= 0.45 && player.attackCooldown <= 0.1) {
          executeAttack(true);
        }
        attackHeld = false;
        attackHoldTime = 0;
        player.chargeRatio = 0;
      }
    };

    const handleMouseDown = (ev: MouseEvent) => {
      if (pausedRef.current || ev.button !== 0) return;
      audioEngine.startAmbient();
      attackHeld = true;
      attackHoldTime = 0;
      if (player.attackCooldown <= 0) {
        executeAttack(false);
      }
    };

    const handleMouseUp = () => {
      if (attackHeld && attackHoldTime >= 0.45 && player.attackCooldown <= 0.1) {
        executeAttack(true);
      }
      attackHeld = false;
      attackHoldTime = 0;
      player.chargeRatio = 0;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    canvas.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    let rafId = 0;
    let prevTs = performance.now();

    const step = (now: number) => {
      rafId = requestAnimationFrame(step);

      const fpsCap = optionsRef.current.fpsCap ?? 0;
      if (fpsCap > 0) {
        const minInterval = 1000 / fpsCap;
        if (now - prevTs < minInterval - 1.5) {
          return;
        }
      }

      const rawDt = Math.min(0.05, Math.max(0.001, (now - prevTs) / 1000));
      prevTs = now;

      const nativeDpr = Math.min(window.devicePixelRatio || 1, 2);
      const cssW = window.innerWidth;
      const cssH = window.innerHeight;
      const resCap = getResolutionCap(optionsRef.current.resolution);
      let renderScaleX = nativeDpr;
      let renderScaleY = nativeDpr;
      let targetW = Math.floor(cssW * nativeDpr);
      let targetH = Math.floor(cssH * nativeDpr);
      if (resCap) {
        const fitRatio = Math.min(resCap.w / Math.max(1, cssW), resCap.h / Math.max(1, cssH));
        const clampedRatio = Math.min(nativeDpr, Math.max(0.35, fitRatio));
        targetW = Math.max(320, Math.floor(cssW * clampedRatio));
        targetH = Math.max(180, Math.floor(cssH * clampedRatio));
        renderScaleX = targetW / Math.max(1, cssW);
        renderScaleY = targetH / Math.max(1, cssH);
      }
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      const scale = cssH / VIRTUAL_H;
      const viewW = cssW / scale;
      const viewH = VIRTUAL_H;

      const curOpts = optionsRef.current;
      const shadowScale =
        curOpts.shadowQuality === 'off' ? 0 : curOpts.shadowQuality === 'medium' ? 0.55 : 1;
      const particleScale =
        curOpts.particleIntensity === 'low'
          ? 0.45
          : curOpts.particleIntensity === 'medium'
          ? 0.75
          : curOpts.particleIntensity === 'ultra'
          ? 1.45
          : 1;
      setRendererQuality({
        shadowScale,
        blurQuality: curOpts.blurQuality,
        particleScale,
        lightingQuality: curOpts.lightingQuality,
        visualEffects: curOpts.visualEffects,
        reduceFlashes: curOpts.reduceFlashes,
      });

      // Poll connected gamepad each frame
      prevPadState = padState;
      padState = pollGamepadState();
      if (padState.connected && padState.pause && !prevPadState.pause) {
        callbacksRef.current.onPauseRequested?.();
      }
      if (!pausedRef.current && padState.connected) {
        if (padState.jump && !prevPadState.jump) {
          jumpPressedBuffer = 0.13;
          lastJumpKeyCode = optionsRef.current.keybinds.jump;
          jumpHeld = true;
        } else if (!padState.jump && prevPadState.jump && !keys[optionsRef.current.keybinds.jump]) {
          jumpHeld = false;
        }
        if (padState.dash && !prevPadState.dash) dashPressed = true;
        if (padState.attack && !prevPadState.attack) {
          attackHeld = true;
          attackHoldTime = 0;
          if (player.attackCooldown <= 0) executeAttack(false);
        } else if (!padState.attack && prevPadState.attack) {
          if (attackHeld && attackHoldTime >= 0.45 && player.attackCooldown <= 0.1) {
            executeAttack(true);
          }
          attackHeld = false;
          attackHoldTime = 0;
          player.chargeRatio = 0;
        }
        if (padState.interact && !prevPadState.interact) interactPressed = true;
        if (padState.heal && !prevPadState.heal) healPressed = true;
        if (padState.lance && !prevPadState.lance) lancePressed = true;
        if (padState.pulse && !prevPadState.pulse) pulsePressed = true;
      }

      if (!pausedRef.current) {
        time += rawDt;
        if (gateLockToastCooldown > 0) gateLockToastCooldown -= rawDt;
        if (roomFadeAlpha > 0) roomFadeAlpha = Math.max(0, roomFadeAlpha - rawDt * 2.6);

        if (player.isDying) {
          player.deathTimer = (player.deathTimer ?? 0) + rawDt;
          if (player.deathTimer >= 0.65) {
            player.isDying = false;
            callbacksRef.current.onPlayerDeath();
          }
        } else if (hitStopTimer > 0) {
          hitStopTimer -= rawDt;
        } else {
          const dt = rawDt;
          const equippedEcos = progressRef.current.equippedEcos ?? [];
          const activeSynergies = getActiveSynergies(equippedEcos);
          const swordLevel = (progressRef.current.swordLevel ?? 1) as 1 | 2 | 3;
          const swordDef = SWORD_COLORS[progressRef.current.swordColor ?? 'violet'] ?? SWORD_COLORS.violet;

          player.maxHp = 5 + (progressRef.current.maxHpBonus ?? 0);
          player.hasEchoDash = progressRef.current.abilities.includes('passo_eco');
          player.hasMemoryBlade = progressRef.current.abilities.includes('lamina_memoria');
          player.hasTideBlessing = progressRef.current.abilities.includes('bencao_tres_mares');
          player.discoveryLevel = getDiscoveryLevel(progressRef.current);
          player.swordLevel = swordLevel;
          player.swordColor = swordDef.primary;
          player.swordGlow = swordDef.glow;
          player.hasFlameEco = equippedEcos.includes('eco_chama_viva');
          player.hasStepsLumSynergy = activeSynergies.some((s) => s.id === 'syn_passo_luminoso');

          if (jumpPressedBuffer > 0) jumpPressedBuffer -= dt;
          if (player.invulnTimer > 0) player.invulnTimer -= dt;
          if (player.dashCooldown > 0) player.dashCooldown -= dt;
          if (player.attackCooldown > 0) player.attackCooldown -= dt;
          if (specialCooldown > 0) specialCooldown -= dt;
          if (player.attackTimer > 0) player.attackTimer -= dt;
          if ((player.doubleJumpTimer ?? 0) > 0) player.doubleJumpTimer = Math.max(0, (player.doubleJumpTimer ?? 0) - dt);
          if ((player.boundTimer ?? 0) > 0) player.boundTimer = Math.max(0, (player.boundTimer ?? 0) - dt);
          if (player.comboResetTimer > 0) {
            player.comboResetTimer -= dt;
            if (player.comboResetTimer <= 0) player.comboStep = 0;
          }
          if (combatEngagementTimer > 0) combatEngagementTimer = Math.max(0, combatEngagementTimer - dt);
          if (player.healTimer > 0) {
            player.healTimer -= dt;
            player.isHealing = true;
          } else {
            player.isHealing = false;
          }
          if (shakeTimer > 0) shakeTimer -= dt;

          if (attackHeld) {
            attackHoldTime += dt;
            player.chargeRatio = Math.min(1, Math.max(0, (attackHoldTime - 0.12) / 0.43));
          }

          if (healPressed) {
            healPressed = false;
            tryHeal();
          }

          if (lancePressed) {
            lancePressed = false;
            tryCastAbyssLance();
          }

          if (pulsePressed) {
            pulsePressed = false;
            tryCastAbyssPulse();
          }

          if (snareTimer > 0) snareTimer = Math.max(0, snareTimer - dt);
          if (activeWhisper) {
            activeWhisper.timer -= dt;
            if (activeWhisper.timer <= 0) activeWhisper = null;
          }
          for (const key of Object.keys(chimeFlash)) {
            chimeFlash[key] = Math.max(0, chimeFlash[key] - dt);
          }
          for (const key of Object.keys(mushroomBounceTimers)) {
            mushroomBounceTimers[key] = Math.max(0, mushroomBounceTimers[key] - dt);
          }
          for (const mp of movingPlatformStates) {
            const oldX = mp.x;
            const oldY = mp.y;
            mp.t += dt * mp.speed;
            const factor = 0.5 - 0.5 * Math.cos(mp.t);
            mp.x = mp.startX + (mp.endX - mp.startX) * factor;
            mp.y = mp.startY + (mp.endY - mp.startY) * factor;
            mp.dx = mp.x - oldX;
            mp.dy = mp.y - oldY;
          }
          if (ridingPlatformId) {
            const ridden = movingPlatformStates.find((mp) => mp.id === ridingPlatformId);
            if (ridden) {
              player.x += ridden.dx;
              player.y += ridden.dy;
            }
          }

          // Check submerged water status
          const submergedZone = (room.waterZones ?? []).find(
            (wz) =>
              wz.kind === 'submerged' &&
              rectsOverlap(player.x + 8, player.y + 12, player.w - 16, player.h - 18, wz.x, wz.y, wz.w, wz.h)
          );
          player.wasInWater = player.inWater;
          player.inWater = Boolean(submergedZone);
          player.isSwimming = player.inWater;
          if (player.inWater !== player.wasInWater) {
            audioEngine.playSplash(player.inWater);
            audioEngine.setSubmerged(player.inWater);
            spawnParticles(player.x + player.w / 2, player.y + 16, 14, '#67E8F9', 160);
            if (progressRef.current.abilities.includes('salto_espectral')) {
              player.airJumpsLeft = 1;
            }
          }

          if (dashPressed) {
            dashPressed = false;
            if (player.dashCooldown <= 0 && !player.isDashing) {
              const hasShadowSteps = equippedEcos.includes('eco_passos_sombrios');
              dashHitIds.clear();
              snareTimer = 0;
              player.boundTimer = 0;
              player.isDashing = true;
              player.dashTimer = 0.2;
              player.dashCooldown = hasShadowSteps ? 0.36 : 0.55;
              const upInput = isDirectionHeld('up');
              const downInput = isDirectionHeld('down');
              if (player.inWater && (upInput || downInput)) {
                const dy = (downInput ? 1 : 0) - (upInput ? 1 : 0);
                const dx = (isDirectionHeld('right') ? 1 : 0) - (isDirectionHeld('left') ? 1 : 0);
                const len = Math.max(1, Math.hypot(dx, dy));
                player.vx = (dx / len) * 560;
                player.vy = (dy / len) * 560;
              } else {
                player.vy = 0;
                player.vx = player.facing * (player.inWater ? 560 : 630);
              }
              audioEngine.playDash();
              spawnParticles(
                player.x + player.w / 2,
                player.y + player.h / 2,
                8,
                player.inWater ? '#38BDF8' : player.hasEchoDash ? '#E9DFFF' : '#8B5CF6',
                150
              );
            }
          }

          const moveLeft = isDirectionHeld('left');
          const moveRight = isDirectionHeld('right');
          const moveUp = isDirectionHeld('up');
          const moveDown = isDirectionHeld('down');
          const moveInput =
            Math.abs(padState.moveX) > 0.35
              ? padState.moveX
              : (moveRight ? 1 : 0) - (moveLeft ? 1 : 0);
          const vertInput =
            Math.abs(padState.moveY) > 0.35
              ? padState.moveY
              : (moveDown ? 1 : 0) - (moveUp ? 1 : 0);

          if (player.isDashing) {
            player.dashTimer -= dt;
            if (equippedEcos.includes('eco_passos_sombrios')) {
              const dashDmg = 1 + (swordLevel - 1) * 0.5;
              for (const e of enemies) {
                if (
                  !e.dead &&
                  !e.friendly &&
                  e.state !== 'dying' &&
                  !dashHitIds.has(e.id) &&
                  rectsOverlap(player.x - 6, player.y, player.w + 12, player.h, e.x, e.y, e.w, e.h)
                ) {
                  dashHitIds.add(e.id);
                  damageEnemy(e, dashDmg, player.x + player.w / 2, false, 6);
                }
              }
            }
            if (optionsRef.current.visualEffects !== 'low') {
              player.afterimages.push({
                x: player.x,
                y: player.y,
                facing: player.facing,
                alpha: 0.9,
              });
            }
            if (player.dashTimer <= 0) {
              player.isDashing = false;
              player.vx *= 0.45;
              if (player.inWater) player.vy *= 0.45;
            }
          } else if (player.inWater) {
            const boundMul = (player.boundTimer ?? 0) > 0 ? 0.34 : 1;
            const snareMul = snareTimer > 0 ? 0.42 : 1;
            const swimSpeed = 278 * boundMul * snareMul;
            if (moveInput !== 0) {
              player.facing = moveInput > 0 ? 1 : -1;
              player.vx += (moveInput * swimSpeed - player.vx) * Math.min(1, dt * 11);
            } else {
              player.vx *= Math.pow(0.04, dt);
              if (Math.abs(player.vx) < 6) player.vx = 0;
            }

            if (vertInput !== 0) {
              player.vy += (vertInput * swimSpeed - player.vy) * Math.min(1, dt * 11);
            } else {
              // Gentle abyssal buoyancy drift
              player.vy += (38 - player.vy) * Math.min(1, dt * 4.5);
            }

            if (moveInput !== 0 || vertInput !== 0) {
              player.animTime += dt * 1.2;
              player.swimStrokeTimer -= dt;
              if (player.swimStrokeTimer <= 0) {
                player.swimStrokeTimer = 0.44;
                audioEngine.playSwimStroke();
                spawnParticles(player.x + player.w / 2 - player.facing * 14, player.y + player.h * 0.65, 2, '#67E8F9', 45);
              }
            }

            // Apply currents inside submerged water
            for (const cur of room.currents ?? []) {
              if (rectsOverlap(player.x, player.y, player.w, player.h, cur.x, cur.y, cur.w, cur.h)) {
                player.vx += cur.vx * dt * 3.8;
                player.vy += cur.vy * dt * 3.8;
              }
            }
            // Apply whirlpool suction & swirl
            for (const wp of whirlpools) {
              const pCxNow = player.x + player.w / 2;
              const pCyNow = player.y + player.h / 2;
              const dx = wp.x - pCxNow;
              const dy = wp.y - pCyNow;
              const d = Math.hypot(dx, dy);
              if (d < wp.radius && d > 8) {
                const factor = (1 - d / wp.radius) * wp.strength;
                player.vx += ((dx / d) * factor - (dy / d) * factor * 0.45) * dt;
                player.vy += ((dy / d) * factor + (dx / d) * factor * 0.45) * dt;
              }
            }
          } else {
            if (moveInput !== 0) {
              player.facing = moveInput > 0 ? 1 : -1;
              const snareMul = snareTimer > 0 ? 0.38 : (player.boundTimer ?? 0) > 0 ? 0.35 : 1;
              const targetVx = moveInput * 305 * snareMul;
              player.vx += (targetVx - player.vx) * Math.min(1, dt * 16);
              player.animTime += dt;
            } else {
              player.vx *= Math.pow(0.001, dt);
              if (Math.abs(player.vx) < 8) player.vx = 0;
            }
            player.vy = Math.min(920, player.vy + 1650 * dt);
          }

          if (player.onGround && !player.inWater) {
            player.coyoteTimer = 0.11;
            player.airJumpsLeft = progressRef.current.abilities.includes('salto_espectral') ? 1 : 0;
          } else if (player.coyoteTimer > 0) {
            player.coyoteTimer -= dt;
          }

          if (jumpPressedBuffer > 0) {
            if (player.inWater) {
              const nearSurface = submergedZone && player.y <= submergedZone.y + 34;
              player.vy = nearSurface ? -590 : -365;
              jumpPressedBuffer = 0;
              audioEngine.playSwimStroke();
              spawnParticles(player.x + player.w / 2, player.y + player.h - 6, 8, '#67E8F9', 110);
            } else {
              const ascensionalHeld =
                progressRef.current.abilities.includes('salto_ascensional') &&
                lastJumpKeyCode === optionsRef.current.keybinds.jump &&
                isDirectionHeld('up');

              if (player.coyoteTimer > 0) {
                player.vy = ascensionalHeld ? -905 : -635;
                player.onGround = false;
                ridingPlatformId = null;
                player.coyoteTimer = 0;
                jumpPressedBuffer = 0;
                if (ascensionalHeld) {
                  audioEngine.playDoubleJump();
                  spawnParticles(player.x + player.w / 2, player.y + player.h, 18, '#FDE68A', 190);
                } else {
                  audioEngine.playJump();
                  spawnParticles(player.x + player.w / 2, player.y + player.h, 6, '#C4B5FD', 90);
                }
              } else if (player.airJumpsLeft > 0) {
                player.vy = ascensionalHeld ? -705 : -595;
                player.airJumpsLeft -= 1;
                player.doubleJumpTimer = 0.42;
                ridingPlatformId = null;
                jumpPressedBuffer = 0;
                audioEngine.playDoubleJump();
                spawnParticles(
                  player.x + player.w / 2,
                  player.y + player.h * 0.75,
                  18,
                  ascensionalHeld ? '#FDE68A' : '#E9DFFF',
                  170
                );
                particles.push({
                  x: player.x + player.w / 2,
                  y: player.y + player.h * 0.8,
                  vx: 0,
                  vy: 0,
                  size: 14,
                  color: '#E9DFFF',
                  alpha: 0.9,
                  life: 0.28,
                  maxLife: 0.28,
                  kind: 'ring',
                });
              }
            }
          }

          if (!player.inWater && !jumpHeld && player.vy < -220 && !player.isDashing) {
            player.vy *= 0.62;
          }

          const isLanternRevealed =
            progressRef.current.abilities.includes('lanterna_abismo') &&
            (progressRef.current.lanternRevealing ?? true);

          const activeRootGates = (room.rootGates ?? []).filter((g) => {
            const toggled = (progressRef.current.rootSwitchesOpen ?? []).includes(g.switchId);
            return g.invert ? toggled : !toggled;
          });

          const activeShortcutGates = (room.shortcuts ?? []).filter(
            (s) =>
              !Boolean((progressRef.current as unknown as Record<string, unknown>)[s.flag]) &&
              !(progressRef.current.unlockedShortcuts ?? []).includes(s.flag)
          );

          const solidRects = [
            ...room.platforms.filter((p) => p.kind !== 'oneway' && (!p.requiresLantern || isLanternRevealed)),
            ...room.breakableWalls.filter((w) => !progressRef.current.brokenWalls.includes(w.id)),
            ...room.barriers.filter(() => !(player.isDashing && player.hasEchoDash)),
            ...(room.lockedGates ?? []).filter((g) => !progressRef.current[g.flag]),
            ...activeRootGates,
            ...activeShortcutGates,
          ];

          player.x += player.vx * dt;
          for (const s of solidRects) {
            if (rectsOverlap(player.x, player.y, player.w, player.h, s.x, s.y, s.w, s.h)) {
              const stepHeight = player.y + player.h - s.y;
              const canStepUp =
                stepHeight > 0 &&
                stepHeight <= 14 &&
                player.vy >= -40 &&
                !solidRects.some(
                  (other) =>
                    other !== s &&
                    rectsOverlap(player.x, s.y - player.h, player.w, player.h, other.x, other.y, other.w, other.h)
                );
              if (canStepUp) {
                player.y = s.y - player.h;
                player.vy = 0;
                player.onGround = true;
                continue;
              }
              if (player.vx > 0) {
                player.x = s.x - player.w;
                player.vx = 0;
              } else if (player.vx < 0) {
                player.x = s.x + s.w;
                player.vx = 0;
              }
            }
          }

          const prevBottom = player.y + player.h;
          player.y += player.vy * dt;
          player.onGround = false;
          ridingPlatformId = null;

          for (const s of solidRects) {
            if (rectsOverlap(player.x, player.y, player.w, player.h, s.x, s.y, s.w, s.h)) {
              if (player.vy > 0) {
                player.y = s.y - player.h;
                player.vy = 0;
                player.onGround = true;
                player.lastSafeX = player.x;
                player.lastSafeY = player.y;
              } else if (player.vy < 0) {
                player.y = s.y + s.h;
                player.vy = 0;
              }
            }
          }

          const dropDown = isDirectionHeld('down');
          if (!dropDown && player.vy >= 0) {
            for (const p of room.platforms) {
              if (p.kind !== 'oneway' || (p.requiresLantern && !isLanternRevealed)) continue;
              if (
                prevBottom <= p.y + 8 &&
                player.y + player.h >= p.y &&
                player.x + player.w > p.x + 4 &&
                player.x < p.x + p.w - 4
              ) {
                player.y = p.y - player.h;
                player.vy = 0;
                player.onGround = true;
              }
            }
            for (const mp of movingPlatformStates) {
              if (
                prevBottom <= mp.y + 12 &&
                player.y + player.h >= mp.y &&
                player.x + player.w > mp.x + 4 &&
                player.x < mp.x + mp.w - 4
              ) {
                player.y = mp.y - player.h;
                player.vy = 0;
                player.onGround = true;
                ridingPlatformId = mp.id;
              }
            }
          }

          // Interactive Bouncy Mushrooms & reactive spore glow when Nox approaches
          for (const m of room.bouncyMushrooms ?? []) {
            const mw = m.w ?? 64;
            if (Math.hypot(player.x + player.w / 2 - m.x, player.y + player.h - m.y) < 115 && Math.random() < 0.08) {
              spawnParticles(m.x + (Math.random() - 0.5) * 28, m.y - 18, 1, m.color ?? '#F59E0B', 55, 'dust');
            }
            if (
              player.vy >= -40 &&
              (mushroomBounceTimers[m.id] ?? 0) <= 0.14 &&
              rectsOverlap(player.x, player.y, player.w, player.h, m.x - mw / 2, m.y - 34, mw, 34)
            ) {
              const rootBonus = progressRef.current.abilities.includes('pulso_raizes') ? 1.07 : 1;
              player.vy = (m.boost ?? -830) * rootBonus;
              player.onGround = false;
              ridingPlatformId = null;
              if (progressRef.current.abilities.includes('salto_espectral')) {
                player.airJumpsLeft = 1;
              }
              mushroomBounceTimers[m.id] = 0.35;
              audioEngine.playJump();
              spawnParticles(m.x, m.y - 24, 14, m.color ?? '#A78BFA', 170);
            }
          }

          if (room.hazards) {
            for (const hz of room.hazards) {
              if (rectsOverlap(player.x, player.y, player.w, player.h, hz.x, hz.y, hz.w, hz.h)) {
                damagePlayer(1, -player.facing);
                if (player.hp > 0) {
                  player.x = player.lastSafeX;
                  player.y = player.lastSafeY - 8;
                  player.vx = 0;
                  player.vy = 0;
                }
              }
            }
          }

          // Open-sky top clamp for outdoor gothic valley (room_0) and out-of-bounds safety recovery
          if (room.theme === 'awakening_valley' && player.y < 14) {
            player.y = 14;
            if (player.vy < 0) player.vy = 0;
          }
          if (player.y > room.height + 120 || player.x < -100 || player.x > room.width + 100) {
            player.x = player.lastSafeX;
            player.y = player.lastSafeY - 8;
            player.vx = 0;
            player.vy = 0;
          }

          for (let i = player.afterimages.length - 1; i >= 0; i--) {
            player.afterimages[i].alpha -= dt * 5;
            if (player.afterimages[i].alpha <= 0) player.afterimages.splice(i, 1);
          }

          for (const ex of room.exits) {
            const blockedByWall = room.breakableWalls.some(
              (w) =>
                !progressRef.current.brokenWalls.includes(w.id) &&
                ((w.id === 'wall_secret_1' && ex.id === 'exit_1_to_4') ||
                  (w.id === 'wall_forest_secret_9' && ex.id === 'exit_9_to_secret'))
            );
            const blockedByGate = (room.lockedGates ?? []).some(
              (g) => g.exitId === ex.id && !progressRef.current[g.flag]
            );
            const missingAbility =
              ex.requiresAbility && !progressRef.current.abilities.includes(ex.requiresAbility)
                ? ex.requiresAbility
                : null;

            if (rectsOverlap(player.x, player.y, player.w, player.h, ex.rect.x, ex.rect.y, ex.rect.w, ex.rect.h)) {
              if (blockedByGate) {
                player.x = ex.rect.x - player.w - 6;
                if (gateLockToastCooldown <= 0) {
                  gateLockToastCooldown = 2.6;
                  const locked = (room.lockedGates ?? []).find((g) => g.exitId === ex.id);
                  if (locked) {
                    callbacksRef.current.onInspectLockedGate(locked.flag);
                  }
                }
                break;
              }
              if (missingAbility) {
                if (gateLockToastCooldown <= 0) {
                  gateLockToastCooldown = 2.6;
                  callbacksRef.current.onToast(
                    `Passagem bloqueada: requer ${ABILITIES_CATALOG[missingAbility].name}.`
                  );
                }
                break;
              }
              if (!blockedByWall) {
                loadRoomEntities(ex.targetRoomId, ex.spawnX, ex.spawnY);
                break;
              }
            }
          }

          const pCx = player.x + player.w / 2;
          const pCy = player.y + player.h / 2;

          for (const wz of room.whisperZones ?? []) {
            if (!triggeredRoomWhispers.has(wz.id) && Math.hypot(pCx - wz.x, pCy - wz.y) < wz.radius) {
              triggeredRoomWhispers.add(wz.id);
              activeWhisper = { text: wz.text, speaker: wz.speaker, timer: 4.5 };
              audioEngine.playWhisper();
              callbacksRef.current.onHearEcho?.(wz.id);
            }
          }

          for (const e of enemies) {
            if (e.dead) continue;
            if (e.state === 'dying') {
              e.stateTimer -= dt;
              e.hitFlash = Math.max(0, e.hitFlash - dt);
              if (e.stateTimer <= 0) {
                e.dead = true;
              }
              continue;
            }
            if (e.hitFlash > 0) e.hitFlash -= dt;
            if ((e.guardTimer ?? 0) > 0) {
              e.guardTimer = Math.max(0, (e.guardTimer ?? 0) - dt);
              if (e.guardTimer <= 0) e.isGuarding = false;
            }
            if ((e.evadeCooldown ?? 0) > 0) e.evadeCooldown = Math.max(0, (e.evadeCooldown ?? 0) - dt);

            const eCx = e.x + e.w / 2;
            const eCy = e.y + e.h / 2;
            const distX = pCx - eCx;
            const dist = Math.hypot(distX, pCy - eCy);
            const spawnDef = room.enemies.find((s) => s.id === e.id);
            const dRange = e.detectRange ?? spawnDef?.detectRange ?? (isBossEnemyType(e.type) ? 460 : 265);
            const vRange = isBossEnemyType(e.type) ? 260 : 135;
            const lRange = e.leashRange ?? Math.max(dRange + 150, isBossEnemyType(e.type) ? 680 : 410);
            const inDetect = !e.friendly && dist <= dRange && Math.abs(pCy - eCy) <= vRange;
            const inLeash = !e.friendly && dist <= lRange && Math.abs(pCy - eCy) <= vRange + 90;
            const holdPost = e.behavior === 'guard' || e.behavior === 'ambush';

            if (e.state === 'wait_stage') {
              continue;
            }

            if (e.state === 'intro' || e.state === 'phase_transition') {
              e.stateTimer -= dt;
              if (Math.random() < 0.35) {
                spawnParticles(
                  eCx + (Math.random() - 0.5) * 60,
                  eCy + (Math.random() - 0.5) * 60,
                  1,
                  isAquaticEnemyType(e.type) ? '#22D3EE' : '#C4B5FD',
                  90
                );
              }
              if (e.stateTimer <= 0) {
                e.state = 'patrol';
                e.stateTimer = 0.85;
              }
              continue;
            }

            // Perception-gated alert & leashing (with short-range ally alert)
            if (!e.friendly) {
              if (inDetect) {
                if (!e.alerted) {
                  e.alerted = true;
                  for (const ally of enemies) {
                    if (
                      ally.id !== e.id &&
                      !ally.dead &&
                      !ally.friendly &&
                      ally.state !== 'dying' &&
                      Math.hypot(ally.x - e.x, ally.y - e.y) < 170 &&
                      Math.hypot(pCx - (ally.x + ally.w / 2), pCy - (ally.y + ally.h / 2)) <
                        (ally.leashRange ?? 410)
                    ) {
                      ally.alerted = true;
                    }
                  }
                }
              } else if (
                e.alerted &&
                !inLeash &&
                e.state !== 'attack' &&
                e.state !== 'windup' &&
                e.state !== 'slam'
              ) {
                e.alerted = false;
              }
            }

            if (e.type === 'ruin_sentinel') {
              const spawn = spawnDef;
              const minX = spawn?.patrolMinX ?? e.x - 140;
              const maxX = spawn?.patrolMaxX ?? e.x + 140;

              if (e.state === 'guarding') {
                e.facing = distX >= 0 ? 1 : -1;
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.isGuarding = false;
                  e.state = 'patrol';
                }
              } else if (e.state === 'patrol') {
                if (!holdPost || e.alerted) {
                  e.x += e.vx * dt;
                  if (e.x < minX) {
                    e.x = minX;
                    e.vx = Math.abs(e.vx);
                  } else if (e.x > maxX) {
                    e.x = maxX;
                    e.vx = -Math.abs(e.vx);
                  }
                  e.facing = e.vx >= 0 ? 1 : -1;
                }

                if (inDetect) {
                  if (player.attackTimer > 0.08 && dist < 155 && Math.random() < 0.45) {
                    e.isGuarding = true;
                    e.guardTimer = 0.7;
                    e.state = 'guarding';
                    e.stateTimer = 0.7;
                    e.facing = distX >= 0 ? 1 : -1;
                  } else if (dist < Math.min(220, dRange)) {
                    e.state = 'windup';
                    e.stateTimer = 0.42;
                    e.facing = distX >= 0 ? 1 : -1;
                  }
                }
              } else if (e.state === 'windup') {
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'attack';
                  e.stateTimer = 0.28;
                  e.vx = e.facing * 310;
                }
              } else if (e.state === 'attack') {
                e.x = Math.max(minX - 20, Math.min(maxX + 20, e.x + e.vx * dt));
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'recover';
                  e.stateTimer = 0.5;
                }
              } else {
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'patrol';
                  e.vx = e.facing * 75;
                }
              }
            } else if (e.type === 'abyss_wisp') {
              if (e.hp <= 1 && dist < 150) {
                e.state = 'retreat';
                const dirX = (eCx - pCx) / Math.max(1, dist);
                const dirY = (eCy - pCy) / Math.max(1, dist);
                e.x += dirX * 140 * dt;
                e.y += dirY * 110 * dt;
                e.facing = dirX >= 0 ? 1 : -1;
              } else if (dist < 400 || e.alerted) {
                e.state = 'patrol';
                const dirX = (pCx - eCx) / Math.max(1, dist);
                const dirY = (pCy - eCy) / Math.max(1, dist);
                e.x += dirX * 118 * dt;
                e.y += dirY * 118 * dt;
                e.facing = dirX >= 0 ? 1 : -1;
              } else {
                e.x += Math.sin(time * 1.5 + e.y) * 45 * dt;
              }
            } else if (e.type === 'abyss_stalker') {
              const spawn = room.enemies.find((s) => s.id === e.id);
              const minX = spawn?.patrolMinX ?? e.x - 160;
              const maxX = spawn?.patrolMaxX ?? e.x + 160;
              const groundY = spawn?.y ?? e.y;

              if (e.state === 'evade') {
                e.x = Math.max(minX - 24, Math.min(maxX + 24, e.x + e.vx * dt));
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'windup';
                  e.stateTimer = 0.28;
                  e.facing = distX >= 0 ? 1 : -1;
                }
              } else if (e.state === 'patrol') {
                e.y = groundY;
                e.vy = 0;
                e.x += e.vx * dt;
                if (e.x < minX) {
                  e.x = minX;
                  e.vx = Math.abs(e.vx);
                } else if (e.x > maxX) {
                  e.x = maxX;
                  e.vx = -Math.abs(e.vx);
                }
                e.facing = e.vx >= 0 ? 1 : -1;

                if (player.attackTimer > 0.08 && dist < 145 && (e.evadeCooldown ?? 0) <= 0) {
                  e.state = 'evade';
                  e.stateTimer = 0.24;
                  e.evadeCooldown = 2.6;
                  e.vx = (distX >= 0 ? -1 : 1) * 340;
                } else if (dist < 285 && Math.abs(pCy - eCy) < 110) {
                  e.state = 'windup';
                  e.stateTimer = 0.34;
                  e.facing = distX >= 0 ? 1 : -1;
                }
              } else if (e.state === 'windup') {
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'attack';
                  e.stateTimer = 0.4;
                  e.vx = e.facing * 420;
                  e.vy = -245;
                  audioEngine.playDash();
                }
              } else if (e.state === 'attack') {
                e.x = Math.max(minX - 24, Math.min(maxX + 24, e.x + e.vx * dt));
                e.vy += 1250 * dt;
                e.y = Math.min(groundY, e.y + e.vy * dt);
                e.stateTimer -= dt;
                if (e.stateTimer <= 0 && e.y >= groundY) {
                  e.y = groundY;
                  e.vy = 0;
                  e.state = 'recover';
                  e.stateTimer = 0.42;
                }
              } else {
                e.y = groundY;
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'patrol';
                  e.vx = e.facing * 125;
                }
              }
            } else if (e.type === 'crystal_golem') {
              const spawn = room.enemies.find((s) => s.id === e.id);
              const minX = spawn?.patrolMinX ?? e.x - 130;
              const maxX = spawn?.patrolMaxX ?? e.x + 130;

              if (e.state === 'patrol') {
                e.x += e.vx * dt;
                if (e.x < minX) {
                  e.x = minX;
                  e.vx = Math.abs(e.vx);
                } else if (e.x > maxX) {
                  e.x = maxX;
                  e.vx = -Math.abs(e.vx);
                }
                e.facing = e.vx >= 0 ? 1 : -1;

                if (dist < 360 && Math.abs(pCy - eCy) < 130) {
                  e.state = 'windup';
                  e.stateTimer = 0.58;
                  e.facing = distX >= 0 ? 1 : -1;
                }
              } else if (e.state === 'windup') {
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'attack';
                  e.stateTimer = 0.32;
                  audioEngine.playHit(true);
                  spawnParticles(eCx + e.facing * 24, eCy, 14, '#C084FC', 180);
                  for (const vyOffset of [-65, 25]) {
                    projectiles.push({
                      x: eCx + e.facing * 26,
                      y: eCy - 4,
                      vx: e.facing * 320,
                      vy: vyOffset,
                      radius: 10,
                      fromPlayer: false,
                      damage: 1,
                      life: 1.45,
                      color: '#C084FC',
                    });
                  }
                }
              } else if (e.state === 'attack') {
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'recover';
                  e.stateTimer = 0.85;
                }
              } else {
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'patrol';
                  e.vx = e.facing * 55;
                }
              }
            } else if (e.type === 'corrupted_commander') {
              // MINI-BOSS: SENTINELA CORROMPIDO (3 learnable attacks)
              if (e.state === 'patrol') {
                if (e.alerted && inLeash) {
                  e.stateTimer -= dt;
                  e.facing = distX >= 0 ? 1 : -1;
                  e.x = Math.max(220, Math.min(1440, e.x + e.facing * 105 * dt));
                  if (e.stateTimer <= 0) {
                    const roll = Math.random();
                    if (roll < 0.36) e.attackKind = 'ashes';
                    else if (roll < 0.72) e.attackKind = 'lunge';
                    else e.attackKind = 'blast';
                    e.state = 'windup';
                    e.stateTimer = e.attackKind === 'blast' ? 0.65 : 0.48;
                  }
                }
              } else if (e.state === 'windup') {
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'attack';
                  if (e.attackKind === 'ashes') {
                    // 1. Golpe das Cinzas: wide blade sweep + ash sparks along the floor
                    e.stateTimer = 0.34;
                    e.vx = e.facing * 260;
                    audioEngine.playSwing(true);
                    spawnParticles(eCx + e.facing * 45, e.y + e.h - 20, 18, '#C4B5FD', 240);
                    projectiles.push({
                      x: eCx + e.facing * 38,
                      y: e.y + e.h - 18,
                      vx: e.facing * 320,
                      vy: 0,
                      radius: 14,
                      fromPlayer: false,
                      damage: 1,
                      life: 1.35,
                      color: '#A855F7',
                    });
                  } else if (e.attackKind === 'lunge') {
                    // 2. Investida Sombria: high-speed charge
                    e.stateTimer = 0.36;
                    e.vx = e.facing * 480;
                    audioEngine.playDash();
                  } else {
                    // 3. Explosão Corrompida: radial burst of abyssal purple orbs
                    e.stateTimer = 0.3;
                    e.vx = 0;
                    shakeTimer = 0.2;
                    shakeIntensity = 6;
                    audioEngine.playHit(true);
                    const angles = [-2.5, -2.0, -1.57, -1.14, -0.64];
                    for (const a of angles) {
                      projectiles.push({
                        x: eCx + e.facing * 24,
                        y: e.y + 48,
                        vx: Math.cos(a) * 260,
                        vy: Math.sin(a) * 240,
                        radius: 11,
                        fromPlayer: false,
                        damage: 1,
                        life: 1.8,
                        color: '#E879F9',
                      });
                    }
                  }
                }
              } else if (e.state === 'attack') {
                e.x = Math.max(180, Math.min(1480, e.x + e.vx * dt));
                if (e.attackKind === 'lunge' && Math.random() < 0.6) {
                  spawnParticles(eCx, eCy, 1, '#8B5CF6', 80);
                }
                if (e.stateTimer <= 0) {
                  e.state = 'recover';
                  e.stateTimer = 0.72;
                }
              } else {
                if (e.stateTimer <= 0) {
                  e.state = 'patrol';
                  e.stateTimer = 1.1;
                }
              }
            } else if (e.type === 'abyss_king') {
              // FINAL BOSS: REI DO ABISMO (2 Phases!)
              const p2 = e.phase === 2;
              if (e.state === 'patrol') {
                if (e.alerted && inLeash) {
                  e.stateTimer -= dt;
                  e.facing = distX >= 0 ? 1 : -1;
                  e.x = Math.max(180, Math.min(1560, e.x + e.facing * (p2 ? 120 : 85) * dt));
                  if (e.stateTimer <= 0) {
                    const roll = Math.random();
                    if (p2) {
                      e.attackKind = roll < 0.35 ? 'rain' : roll < 0.7 ? 'slash' : 'pillars';
                    } else {
                      e.attackKind = roll < 0.35 ? 'lance' : roll < 0.7 ? 'slash' : 'pillars';
                    }
                    e.state = 'windup';
                    e.stateTimer = p2 ? 0.45 : 0.6;
                  }
                }
              } else if (e.state === 'windup') {
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'attack';
                  if (e.attackKind === 'lance') {
                    e.stateTimer = 0.35;
                    e.vx = 0;
                    audioEngine.playSwing(true);
                    const angle = Math.atan2(pCy - (e.y + 60), pCx - eCx);
                    for (const offset of [-0.14, 0.14]) {
                      projectiles.push({
                        x: eCx + e.facing * 24,
                        y: e.y + 62,
                        vx: Math.cos(angle + offset) * 390,
                        vy: Math.sin(angle + offset) * 390,
                        radius: 12,
                        fromPlayer: false,
                        damage: 1,
                        life: 2.1,
                        color: '#C4B5FD',
                      });
                    }
                  } else if (e.attackKind === 'slash') {
                    e.stateTimer = p2 ? 0.42 : 0.36;
                    e.vx = e.facing * (p2 ? 520 : 410);
                    audioEngine.playDash();
                  } else if (e.attackKind === 'pillars') {
                    e.stateTimer = 0.45;
                    e.vx = 0;
                    const count = p2 ? 4 : 3;
                    for (let i = 0; i < count; i++) {
                      const px = Math.max(160, Math.min(1580, pCx - 260 + i * (520 / (count - 1)) - 26));
                      pillars.push({
                        x: px,
                        y: 360,
                        w: 52,
                        h: 380,
                        warnTimer: p2 ? 0.68 : 0.85,
                        activeTimer: 0.45,
                      });
                    }
                  } else if (e.attackKind === 'rain') {
                    e.stateTimer = 0.5;
                    e.vx = 0;
                    audioEngine.playHit(true);
                    for (let i = 0; i < 6; i++) {
                      projectiles.push({
                        x: 240 + i * 260 + (Math.random() - 0.5) * 60,
                        y: 120,
                        vx: (Math.random() - 0.5) * 60,
                        vy: 280 + Math.random() * 80,
                        radius: 12,
                        fromPlayer: false,
                        damage: 1,
                        life: 2.6,
                        color: '#E9DFFF',
                      });
                    }
                  }
                }
              } else if (e.state === 'attack') {
                e.x = Math.max(160, Math.min(1580, e.x + e.vx * dt));
                if (e.stateTimer <= 0) {
                  e.state = 'recover';
                  e.stateTimer = p2 ? 0.52 : 0.78;
                }
              } else {
                if (e.stateTimer <= 0) {
                  e.state = 'patrol';
                  e.stateTimer = p2 ? 0.75 : 1.1;
                }
              }
            } else if (e.type === 'spectral_moth') {
              const spawn = room.enemies.find((s) => s.id === e.id);
              const minX = spawn?.patrolMinX ?? e.x - 160;
              const maxX = spawn?.patrolMaxX ?? e.x + 160;
              const baseY = spawn?.y ?? e.y;
              e.x += e.vx * dt;
              if (e.x < minX) {
                e.x = minX;
                e.vx = Math.abs(e.vx);
              } else if (e.x > maxX) {
                e.x = maxX;
                e.vx = -Math.abs(e.vx);
              }
              e.facing = e.vx >= 0 ? 1 : -1;
              e.y = baseY + Math.sin(time * 2.5 + e.x * 0.02) * 16;

              if (!e.friendly) {
                e.stateTimer -= dt;
                if (inDetect && e.stateTimer <= 0) {
                  e.stateTimer = 2.25;
                  const ang = Math.atan2(pCy - eCy, pCx - eCx);
                  projectiles.push({
                    x: eCx,
                    y: eCy,
                    vx: Math.cos(ang) * 235,
                    vy: Math.sin(ang) * 235,
                    radius: 8,
                    fromPlayer: false,
                    damage: 1,
                    life: 1.7,
                    color: '#DDD6FE',
                  });
                }
              }
            } else if (e.type === 'wandering_root') {
              const spawn = room.enemies.find((s) => s.id === e.id);
              const minX = spawn?.patrolMinX ?? e.x - 140;
              const maxX = spawn?.patrolMaxX ?? e.x + 140;
              if (e.state === 'burrowed') {
                if (dist < 220) {
                  e.state = 'windup';
                  e.stateTimer = 0.35;
                  e.facing = distX >= 0 ? 1 : -1;
                  spawnParticles(eCx, e.y + e.h, 14, '#A855F7', 160);
                }
              } else if (e.state === 'windup') {
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'attack';
                  e.stateTimer = 0.45;
                  e.vx = e.facing * 260;
                }
              } else if (e.state === 'attack') {
                e.x = Math.max(minX, Math.min(maxX, e.x + e.vx * dt));
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'patrol';
                  e.vx = e.facing * 95;
                }
              } else {
                e.x += e.vx * dt;
                if (e.x < minX) {
                  e.x = minX;
                  e.vx = Math.abs(e.vx);
                } else if (e.x > maxX) {
                  e.x = maxX;
                  e.vx = -Math.abs(e.vx);
                }
                e.facing = e.vx >= 0 ? 1 : -1;
                if (dist < 170) {
                  e.state = 'windup';
                  e.stateTimer = 0.32;
                  e.facing = distX >= 0 ? 1 : -1;
                }
              }
            } else if (e.type === 'hollow_stag') {
              const spawn = room.enemies.find((s) => s.id === e.id);
              const minX = spawn?.patrolMinX ?? e.x - 160;
              const maxX = spawn?.patrolMaxX ?? e.x + 160;
              if (e.friendly) {
                if (e.state === 'guiding') {
                  if (dist < 210 && e.x < maxX - 18) {
                    e.vx = 185;
                    e.facing = 1;
                    e.x = Math.min(maxX, e.x + e.vx * dt);
                  } else {
                    e.vx = 0;
                    e.facing = distX >= 0 ? 1 : -1;
                  }
                }
              } else {
                if (e.state === 'patrol') {
                  e.x += e.vx * dt;
                  if (e.x < minX) {
                    e.x = minX;
                    e.vx = Math.abs(e.vx);
                  } else if (e.x > maxX) {
                    e.x = maxX;
                    e.vx = -Math.abs(e.vx);
                  }
                  e.facing = e.vx >= 0 ? 1 : -1;
                  if (dist < 300 && Math.abs(pCy - eCy) < 100) {
                    e.state = 'windup';
                    e.stateTimer = 0.4;
                    e.facing = distX >= 0 ? 1 : -1;
                  }
                } else if (e.state === 'windup') {
                  e.stateTimer -= dt;
                  if (e.stateTimer <= 0) {
                    e.state = 'attack';
                    e.stateTimer = 0.42;
                    e.vx = e.facing * 410;
                    audioEngine.playDash();
                  }
                } else if (e.state === 'attack') {
                  e.x = Math.max(minX - 20, Math.min(maxX + 20, e.x + e.vx * dt));
                  e.stateTimer -= dt;
                  if (e.stateTimer <= 0) {
                    e.state = 'phasing';
                    e.stateTimer = 0.55;
                  }
                } else {
                  e.stateTimer -= dt;
                  if (e.stateTimer <= 0) {
                    e.state = 'patrol';
                    e.vx = e.facing * 115;
                  }
                }
              }
            } else if (e.type === 'lost_echo') {
              const spawn = room.enemies.find((s) => s.id === e.id);
              const minX = spawn?.patrolMinX ?? e.x - 120;
              const maxX = spawn?.patrolMaxX ?? e.x + 120;
              if (e.whisperText && dist < 135 && !triggeredRoomWhispers.has(`echo_${e.id}`)) {
                triggeredRoomWhispers.add(`echo_${e.id}`);
                activeWhisper = { text: e.whisperText, speaker: 'Eco da Vila', timer: 4.2 };
                audioEngine.playWhisper();
                callbacksRef.current.onHearEcho?.(`echo_${e.id}`);
              }
              if (e.state === 'patrol') {
                e.x += e.vx * dt;
                if (e.x < minX) {
                  e.x = minX;
                  e.vx = Math.abs(e.vx);
                } else if (e.x > maxX) {
                  e.x = maxX;
                  e.vx = -Math.abs(e.vx);
                }
                e.facing = e.vx >= 0 ? 1 : -1;
                if (inDetect && dist < Math.min(320, dRange)) {
                  e.state = 'windup';
                  e.stateTimer = 0.52;
                  e.facing = distX >= 0 ? 1 : -1;
                }
              } else if (e.state === 'windup') {
                e.stateTimer -= dt;
                e.facing = distX >= 0 ? 1 : -1;
                if (e.stateTimer <= 0) {
                  e.state = 'attack';
                  e.stateTimer = 0.35;
                  audioEngine.playWhisper();
                  const baseAng = Math.atan2(pCy - eCy, pCx - eCx);
                  for (const offset of [-0.14, 0.14]) {
                    projectiles.push({
                      x: eCx + e.facing * 20,
                      y: eCy - 6,
                      vx: Math.cos(baseAng + offset) * 235,
                      vy: Math.sin(baseAng + offset) * 235,
                      radius: 8.5,
                      fromPlayer: false,
                      damage: 1,
                      life: 1.8,
                      color: '#22D3EE',
                    });
                  }
                }
              } else if (e.state === 'attack') {
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'recover';
                  e.stateTimer = 1.35;
                }
              } else {
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'patrol';
                  e.vx = e.facing * 75;
                }
              }
            } else if (e.type === 'ancient_fungus') {
              const spawn = spawnDef;
              const minX = spawn?.patrolMinX ?? e.x - 110;
              const maxX = spawn?.patrolMaxX ?? e.x + 110;
              if (e.state === 'patrol') {
                if (!holdPost || e.alerted) {
                  e.x += e.vx * dt;
                  if (e.x < minX) {
                    e.x = minX;
                    e.vx = Math.abs(e.vx);
                  } else if (e.x > maxX) {
                    e.x = maxX;
                    e.vx = -Math.abs(e.vx);
                  }
                  e.facing = e.vx >= 0 ? 1 : -1;
                }
                if (inDetect && dist < Math.min(300, dRange)) {
                  e.state = 'windup';
                  e.stateTimer = 0.55;
                  e.facing = distX >= 0 ? 1 : -1;
                }
              } else if (e.state === 'windup') {
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'attack';
                  e.stateTimer = 0.35;
                  audioEngine.playHit(true);
                  for (const ang of [-2.4, -1.57, -0.74]) {
                    projectiles.push({
                      x: eCx,
                      y: e.y + 18,
                      vx: Math.cos(ang) * 210,
                      vy: Math.sin(ang) * 210,
                      radius: 9,
                      fromPlayer: false,
                      damage: 1,
                      life: 1.6,
                      color: '#C084FC',
                    });
                  }
                }
              } else if (e.state === 'attack') {
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'recover';
                  e.stateTimer = 1.1;
                }
              } else {
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'patrol';
                  e.vx = e.facing * 55;
                }
              }
            } else if (e.type === 'root_guardian') {
              // MINI-BOSS: GUARDIÃO DAS RAÍZES
              const spawn = spawnDef;
              const minX = spawn?.patrolMinX ?? 1240;
              const maxX = spawn?.patrolMaxX ?? 1930;
              if (e.state === 'patrol') {
                if (e.alerted && inLeash) {
                  e.stateTimer -= dt;
                  e.facing = distX >= 0 ? 1 : -1;
                  e.x = Math.max(minX, Math.min(maxX, e.x + e.facing * 88 * dt));
                  if (e.stateTimer <= 0) {
                    const roll = Math.random();
                    e.attackKind = roll < 0.38 ? 'roots' : roll < 0.72 ? 'slam' : 'snare';
                    e.state = 'windup';
                    e.stateTimer = 0.56;
                  }
                }
              } else if (e.state === 'windup') {
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'attack';
                  if (e.attackKind === 'roots') {
                    e.stateTimer = 0.42;
                    for (let i = -1; i <= 1; i++) {
                      const px = Math.max(minX - 40, Math.min(maxX + 40, pCx + i * 135 - 24));
                      pillars.push({
                        x: px,
                        y: 520,
                        w: 48,
                        h: 360,
                        warnTimer: 0.65,
                        activeTimer: 0.5,
                        variant: 'root',
                      });
                    }
                  } else if (e.attackKind === 'slam') {
                    e.state = 'slam';
                    e.stateTimer = 0.45;
                    shakeTimer = 0.25;
                    shakeIntensity = 7;
                    audioEngine.playHit(true);
                    for (const dir of [-1, 1]) {
                      projectiles.push({
                        x: eCx + dir * 24,
                        y: e.y + e.h - 20,
                        vx: dir * 320,
                        vy: 0,
                        radius: 13,
                        fromPlayer: false,
                        damage: 1,
                        life: 1.6,
                        color: '#A855F7',
                      });
                    }
                  } else {
                    e.stateTimer = 0.35;
                    const ang = Math.atan2(pCy - eCy, pCx - eCx);
                    projectiles.push({
                      x: eCx + e.facing * 26,
                      y: eCy,
                      vx: Math.cos(ang) * 310,
                      vy: Math.sin(ang) * 310,
                      radius: 12,
                      fromPlayer: false,
                      damage: 1,
                      life: 1.8,
                      color: '#C026D3',
                    });
                  }
                }
              } else if (e.state === 'attack' || e.state === 'slam') {
                if (e.stateTimer <= 0) {
                  e.state = 'recover';
                  e.stateTimer = 0.85;
                }
              } else {
                if (e.stateTimer <= 0) {
                  e.state = 'patrol';
                  e.stateTimer = 1.1;
                }
              }
            } else if (e.type === 'mother_of_echoes') {
              // 3-PHASE BOSS: A MÃE DOS ECOS
              const p = e.phase ?? 1;
              const spawn = spawnDef;
              const baseY = spawn?.y ?? e.y;
              e.y = baseY + Math.sin(time * (1.8 + p * 0.4)) * 18;
              if (e.state === 'patrol') {
                if (e.alerted && inLeash) {
                  e.stateTimer -= dt;
                  e.facing = distX >= 0 ? 1 : -1;
                  e.x = Math.max(240, Math.min(1640, e.x + e.facing * (85 + p * 25) * dt));
                  if (e.stateTimer <= 0) {
                    const roll = Math.random();
                    if (p >= 2 && roll < 0.28) e.attackKind = 'rain';
                    else if (roll < 0.56) e.attackKind = 'roots';
                    else if (roll < 0.82) e.attackKind = 'echo_orb';
                    else e.attackKind = 'slash';
                    e.state = 'windup';
                    e.stateTimer = p === 3 ? 0.4 : p === 2 ? 0.5 : 0.6;
                  }
                }
              } else if (e.state === 'windup') {
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'attack';
                  if (e.attackKind === 'roots') {
                    e.stateTimer = 0.45;
                    const count = p + 2;
                    for (let i = 0; i < count; i++) {
                      const px = Math.max(200, Math.min(1680, pCx - 240 + i * (480 / Math.max(1, count - 1)) - 24));
                      pillars.push({
                        x: px,
                        y: 440,
                        w: 48,
                        h: 420,
                        warnTimer: p === 3 ? 0.55 : 0.72,
                        activeTimer: 0.48,
                        variant: 'root',
                      });
                    }
                  } else if (e.attackKind === 'echo_orb') {
                    e.stateTimer = 0.4;
                    const orbs = 2 + p;
                    const baseAng = Math.atan2(pCy - eCy, pCx - eCx);
                    for (let i = 0; i < orbs; i++) {
                      const offset = (i - (orbs - 1) / 2) * 0.24;
                      projectiles.push({
                        x: eCx,
                        y: eCy,
                        vx: Math.cos(baseAng + offset) * (290 + p * 35),
                        vy: Math.sin(baseAng + offset) * (290 + p * 35),
                        radius: 11,
                        fromPlayer: false,
                        damage: 1,
                        life: 2.2,
                        color: p === 3 ? '#F0ABFC' : '#C4B5FD',
                      });
                    }
                  } else if (e.attackKind === 'rain') {
                    e.stateTimer = 0.48;
                    audioEngine.playHit(true);
                    const drops = p === 3 ? 7 : 5;
                    for (let i = 0; i < drops; i++) {
                      projectiles.push({
                        x: 220 + i * 240 + (Math.random() - 0.5) * 60,
                        y: 120,
                        vx: (Math.random() - 0.5) * 65,
                        vy: 260 + p * 35,
                        radius: 10,
                        fromPlayer: false,
                        damage: 1,
                        life: 2.8,
                        color: '#E9DFFF',
                      });
                    }
                  } else {
                    e.stateTimer = 0.4;
                    e.vx = e.facing * (380 + p * 55);
                    audioEngine.playDash();
                  }
                }
              } else if (e.state === 'attack') {
                if (e.attackKind === 'slash') {
                  e.x = Math.max(240, Math.min(1640, e.x + e.vx * dt));
                }
                if (e.stateTimer <= 0) {
                  e.state = 'recover';
                  e.stateTimer = p === 3 ? 0.48 : p === 2 ? 0.65 : 0.82;
                }
              } else {
                if (e.stateTimer <= 0) {
                  e.state = 'patrol';
                  e.stateTimer = p === 3 ? 0.65 : 0.95;
                }
              }
            } else if (e.type === 'mine_crawler') {
              const spawn = spawnDef;
              const minX = spawn?.patrolMinX ?? e.x - 140;
              const maxX = spawn?.patrolMaxX ?? e.x + 140;
              if (e.state === 'patrol') {
                if (!holdPost || e.alerted) {
                  e.x += e.vx * dt;
                  if (e.x < minX) {
                    e.x = minX;
                    e.vx = Math.abs(e.vx);
                  } else if (e.x > maxX) {
                    e.x = maxX;
                    e.vx = -Math.abs(e.vx);
                  }
                  e.facing = e.vx >= 0 ? 1 : -1;
                }
                if (inDetect && dist < Math.min(240, dRange)) {
                  e.state = 'windup';
                  e.stateTimer = 0.28;
                  e.facing = distX >= 0 ? 1 : -1;
                }
              } else if (e.state === 'windup') {
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'attack';
                  e.stateTimer = 0.36;
                  e.vx = e.facing * 390;
                }
              } else if (e.state === 'attack') {
                e.x = Math.max(minX - 20, Math.min(maxX + 20, e.x + e.vx * dt));
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'recover';
                  e.stateTimer = 0.4;
                }
              } else {
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'patrol';
                  e.vx = e.facing * 130;
                }
              }
            } else if (e.type === 'spore_drifter') {
              const spawn = spawnDef;
              const minX = spawn?.patrolMinX ?? e.x - 160;
              const maxX = spawn?.patrolMaxX ?? e.x + 160;
              const baseY = spawn?.y ?? e.y;
              if (!holdPost || e.alerted) {
                e.x += e.vx * dt;
                if (e.x < minX) {
                  e.x = minX;
                  e.vx = Math.abs(e.vx);
                } else if (e.x > maxX) {
                  e.x = maxX;
                  e.vx = -Math.abs(e.vx);
                }
                e.facing = e.vx >= 0 ? 1 : -1;
              }
              e.y = baseY + Math.sin(time * 2.1 + e.x * 0.018) * 20;
              e.stateTimer -= dt;
              if (inDetect && e.stateTimer <= 0) {
                e.facing = distX >= 0 ? 1 : -1;
                e.stateTimer = 2.0;
                const ang = Math.atan2(pCy - eCy, pCx - eCx);
                projectiles.push({
                  x: eCx,
                  y: eCy,
                  vx: Math.cos(ang) * 230,
                  vy: Math.sin(ang) * 230,
                  radius: 9,
                  fromPlayer: false,
                  damage: 1,
                  life: 1.8,
                  color: '#34D399',
                });
              }
            } else if (e.type === 'drowned_knight' || e.type === 'royal_automaton') {
              const spawn = spawnDef;
              const minX = spawn?.patrolMinX ?? e.x - 150;
              const maxX = spawn?.patrolMaxX ?? e.x + 150;
              const isRoyal = e.type === 'royal_automaton';
              if (e.state === 'guarding') {
                e.facing = distX >= 0 ? 1 : -1;
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.isGuarding = false;
                  e.state = 'patrol';
                }
              } else if (e.state === 'patrol') {
                if (!holdPost || e.alerted) {
                  e.x += e.vx * dt;
                  if (e.x < minX) {
                    e.x = minX;
                    e.vx = Math.abs(e.vx);
                  } else if (e.x > maxX) {
                    e.x = maxX;
                    e.vx = -Math.abs(e.vx);
                  }
                  e.facing = e.vx >= 0 ? 1 : -1;
                }
                if (inDetect) {
                  if (player.attackTimer > 0.08 && dist < 165 && Math.random() < 0.45) {
                    e.isGuarding = true;
                    e.guardTimer = 0.65;
                    e.state = 'guarding';
                    e.stateTimer = 0.65;
                    e.facing = distX >= 0 ? 1 : -1;
                  } else if (dist < Math.min(330, dRange)) {
                    e.state = 'windup';
                    e.stateTimer = 0.48;
                    e.facing = distX >= 0 ? 1 : -1;
                    e.attackKind = Math.abs(distX) < 150 ? 'lunge' : 'lance';
                  }
                }
              } else if (e.state === 'windup') {
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'attack';
                  if (e.attackKind === 'lunge') {
                    e.stateTimer = 0.34;
                    e.vx = e.facing * 350;
                    audioEngine.playDash();
                  } else {
                    e.stateTimer = 0.32;
                    e.vx = 0;
                    audioEngine.playSwing(true);
                    projectiles.push({
                      x: eCx + e.facing * 24,
                      y: eCy - 6,
                      vx: e.facing * 330,
                      vy: 0,
                      radius: 10,
                      fromPlayer: false,
                      damage: 1,
                      life: 1.5,
                      color: isRoyal ? '#FCD34D' : '#2DD4BF',
                    });
                  }
                }
              } else if (e.state === 'attack') {
                if (e.attackKind === 'lunge') {
                  e.x = Math.max(minX - 24, Math.min(maxX + 24, e.x + e.vx * dt));
                }
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'recover';
                  e.stateTimer = 0.72;
                }
              } else {
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'patrol';
                  e.vx = e.facing * 75;
                }
              }
            } else if (e.type === 'crystal_eel') {
              const spawn = spawnDef;
              const minX = spawn?.patrolMinX ?? e.x - 220;
              const maxX = spawn?.patrolMaxX ?? e.x + 220;
              const baseY = spawn?.y ?? e.y;
              if (e.state === 'patrol') {
                if (!holdPost || e.alerted) {
                  e.x += e.vx * dt;
                  if (e.x < minX) {
                    e.x = minX;
                    e.vx = Math.abs(e.vx);
                  } else if (e.x > maxX) {
                    e.x = maxX;
                    e.vx = -Math.abs(e.vx);
                  }
                  e.facing = e.vx >= 0 ? 1 : -1;
                }
                e.y = baseY + Math.sin(time * 3.1 + e.x * 0.015) * 42;
                if (inDetect) {
                  e.state = 'windup';
                  e.stateTimer = 0.34;
                  e.facing = distX >= 0 ? 1 : -1;
                  e.attackKind = dist < 210 ? 'lunge' : 'shock_dart';
                }
              } else if (e.state === 'windup') {
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'attack';
                  if (e.attackKind === 'lunge') {
                    const ang = Math.atan2(pCy - eCy, pCx - eCx);
                    e.vx = Math.cos(ang) * 420;
                    e.vy = Math.sin(ang) * 290;
                    e.stateTimer = 0.36;
                    audioEngine.playDash();
                  } else {
                    e.stateTimer = 0.25;
                    const ang = Math.atan2(pCy - eCy, pCx - eCx);
                    projectiles.push({
                      x: eCx + e.facing * 20,
                      y: eCy,
                      vx: Math.cos(ang) * 320,
                      vy: Math.sin(ang) * 320,
                      radius: 8,
                      fromPlayer: false,
                      damage: 1,
                      life: 1.7,
                      color: '#67E8F9',
                      kind: 'electric_orb',
                    });
                  }
                }
              } else if (e.state === 'attack') {
                if (e.attackKind === 'lunge') {
                  e.x = Math.max(minX - 40, Math.min(maxX + 40, e.x + e.vx * dt));
                  e.y = Math.max(180, Math.min(room.height - 140, e.y + e.vy * dt));
                }
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'recover';
                  e.stateTimer = 0.55;
                }
              } else {
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'patrol';
                  e.vx = e.facing * 145;
                  e.vy = 0;
                }
              }
            } else if (e.type === 'ruins_octopus') {
              const spawn = spawnDef;
              const minX = spawn?.patrolMinX ?? e.x - 160;
              const maxX = spawn?.patrolMaxX ?? e.x + 160;
              const baseY = spawn?.y ?? e.y;
              if (e.state === 'evade') {
                e.x = Math.max(minX, Math.min(maxX, e.x + e.vx * dt));
                e.y = Math.max(baseY - 120, Math.min(baseY, e.y + e.vy * dt));
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'recover';
                  e.stateTimer = 0.65;
                }
              } else if (e.state === 'patrol') {
                if (!holdPost || e.alerted) {
                  e.x += e.vx * dt;
                  if (e.x < minX) {
                    e.x = minX;
                    e.vx = Math.abs(e.vx);
                  } else if (e.x > maxX) {
                    e.x = maxX;
                    e.vx = -Math.abs(e.vx);
                  }
                  e.facing = e.vx >= 0 ? 1 : -1;
                }
                e.y += (baseY - e.y) * Math.min(1, dt * 4);
                if (inDetect) {
                  if (dist < 130 && (e.evadeCooldown ?? 0) <= 0) {
                    e.state = 'evade';
                    e.stateTimer = 0.35;
                    e.evadeCooldown = 2.4;
                    e.vx = (distX >= 0 ? -1 : 1) * 260;
                    e.vy = -170;
                    projectiles.push({
                      x: eCx,
                      y: eCy,
                      vx: (distX >= 0 ? 1 : -1) * 210,
                      vy: -40,
                      radius: 10,
                      fromPlayer: false,
                      damage: 1,
                      life: 1.5,
                      color: '#A855F7',
                      kind: 'ink_orb',
                    });
                  } else if (dist < Math.min(360, dRange)) {
                    e.state = 'windup';
                    e.stateTimer = 0.45;
                    e.facing = distX >= 0 ? 1 : -1;
                  }
                }
              } else if (e.state === 'windup') {
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'attack';
                  e.stateTimer = 0.32;
                  const ang = Math.atan2(pCy - eCy, pCx - eCx);
                  for (const off of [-0.18, 0.18]) {
                    projectiles.push({
                      x: eCx,
                      y: eCy - 6,
                      vx: Math.cos(ang + off) * 255,
                      vy: Math.sin(ang + off) * 255,
                      radius: 9,
                      fromPlayer: false,
                      damage: 1,
                      life: 1.9,
                      color: '#818CF8',
                      kind: 'ink_orb',
                    });
                  }
                }
              } else if (e.state === 'attack') {
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'recover';
                  e.stateTimer = 0.95;
                }
              } else {
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'patrol';
                  e.vx = e.facing * 70;
                }
              }
            } else if (e.type === 'forgotten_leviathan') {
              const p2 = e.phase === 2;
              const minX = 320;
              const maxX = 1980;
              if (e.state === 'patrol') {
                if (e.alerted && inLeash) {
                  e.stateTimer -= dt;
                  e.facing = distX >= 0 ? 1 : -1;
                  e.x = Math.max(minX, Math.min(maxX, e.x + e.facing * (p2 ? 155 : 115) * dt));
                  e.y = Math.max(280, Math.min(820, e.y + Math.sin(time * 2.2) * 55 * dt + (pCy - eCy) * dt * 0.65));
                  if (e.stateTimer <= 0) {
                    const roll = Math.random();
                    e.attackKind = roll < 0.42 ? 'leviathan_sweep' : roll < 0.78 ? 'lance' : 'pillars';
                    e.state = 'windup';
                    e.stateTimer = p2 ? 0.45 : 0.6;
                  }
                }
              } else if (e.state === 'windup') {
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'attack';
                  if (e.attackKind === 'leviathan_sweep') {
                    e.stateTimer = 0.56;
                    const ang = Math.atan2(pCy - eCy, pCx - eCx);
                    e.vx = Math.cos(ang) * (p2 ? 560 : 470);
                    e.vy = Math.sin(ang) * (p2 ? 320 : 250);
                    audioEngine.playBossRoar();
                  } else if (e.attackKind === 'pillars') {
                    e.stateTimer = 0.45;
                    e.vx = 0;
                    const count = p2 ? 4 : 3;
                    for (let i = 0; i < count; i++) {
                      const px = Math.max(360, Math.min(1900, pCx - 240 + i * (480 / Math.max(1, count - 1)) - 24));
                      pillars.push({
                        x: px,
                        y: 660,
                        w: 50,
                        h: 400,
                        warnTimer: p2 ? 0.65 : 0.82,
                        activeTimer: 0.48,
                        variant: 'abyss',
                      });
                    }
                  } else {
                    e.stateTimer = 0.38;
                    e.vx = 0;
                    const baseAng = Math.atan2(pCy - eCy, pCx - eCx);
                    const spread = p2 ? [-0.32, -0.14, 0, 0.14, 0.32] : [-0.22, 0, 0.22];
                    for (const off of spread) {
                      projectiles.push({
                        x: eCx + e.facing * 50,
                        y: eCy,
                        vx: Math.cos(baseAng + off) * (p2 ? 375 : 320),
                        vy: Math.sin(baseAng + off) * (p2 ? 375 : 320),
                        radius: 11,
                        fromPlayer: false,
                        damage: 1,
                        life: 2.2,
                        color: '#38BDF8',
                        kind: 'electric_orb',
                      });
                    }
                  }
                }
              } else if (e.state === 'attack') {
                if (e.attackKind === 'leviathan_sweep') {
                  e.x = Math.max(260, Math.min(2020, e.x + e.vx * dt));
                  e.y = Math.max(260, Math.min(860, e.y + e.vy * dt));
                  if (Math.random() < 0.5) spawnParticles(eCx, eCy, 1, '#38BDF8', 110);
                }
                if (e.stateTimer <= 0) {
                  e.state = 'recover';
                  e.stateTimer = p2 ? 0.55 : 0.78;
                }
              } else {
                if (e.stateTimer <= 0) {
                  e.state = 'patrol';
                  e.stateTimer = p2 ? 0.75 : 1.05;
                }
              }
            } else if (e.type === 'siren_nerissa' || e.type === 'siren_meliora' || e.type === 'siren_thalassa') {
              const stage4 = sistersStage === 4;
              const minX = 280;
              const maxX = 1820;
              const minY = 300;
              const maxY = 860;
              e.stateTimer -= dt;

              if (e.isDecoy) {
                e.facing = distX >= 0 ? 1 : -1;
                e.x += Math.sin(time * 3 + e.y) * 90 * dt;
                e.y += Math.cos(time * 2.5 + e.x) * 55 * dt;
                if (e.stateTimer <= 0) {
                  e.dead = true;
                  spawnParticles(eCx, eCy, 12, '#C084FC', 150);
                }
              } else if (e.state === 'patrol') {
                e.facing = distX >= 0 ? 1 : -1;
                const swimSpeed = e.type === 'siren_nerissa' ? 195 : 135;
                e.x = Math.max(minX, Math.min(maxX, e.x + e.facing * swimSpeed * dt));
                e.y = Math.max(minY, Math.min(maxY, e.y + Math.sin(time * 2.8 + e.x * 0.01) * 70 * dt));

                if (e.stateTimer <= 0) {
                  if (e.type === 'siren_nerissa') {
                    e.attackKind = Math.random() < 0.6 ? 'lunge' : 'tail_slash';
                    e.state = 'windup';
                    e.stateTimer = stage4 ? 0.3 : 0.36;
                  } else if (e.type === 'siren_meliora') {
                    const decoyCount = enemies.filter((d) => d.isDecoy && !d.dead).length;
                    e.attackKind = decoyCount < 2 && Math.random() < 0.32 ? 'decoy' : Math.random() < 0.55 ? 'sonic_ring' : 'echo_orb';
                    e.state = 'windup';
                    e.stateTimer = stage4 ? 0.42 : 0.52;
                  } else {
                    e.attackKind = whirlpools.length < 3 && Math.random() < 0.48 ? 'whirlpool' : 'water_chain';
                    e.state = 'windup';
                    e.stateTimer = stage4 ? 0.42 : 0.54;
                  }
                }
              } else if (e.state === 'windup') {
                e.facing = distX >= 0 ? 1 : -1;
                if (e.stateTimer <= 0) {
                  e.state = 'attack';
                  if (e.type === 'siren_nerissa') {
                    const ang = Math.atan2(pCy - eCy, pCx - eCx);
                    e.vx = Math.cos(ang) * (stage4 ? 610 : 540);
                    e.vy = Math.sin(ang) * (stage4 ? 440 : 380);
                    e.stateTimer = 0.38;
                    audioEngine.playDash();
                  } else if (e.type === 'siren_meliora') {
                    e.stateTimer = 0.36;
                    if (e.attackKind === 'decoy') {
                      audioEngine.playSonicSong();
                      enemies.push({
                        id: `decoy_${Math.random()}`,
                        type: 'siren_meliora',
                        x: Math.max(minX, Math.min(maxX, pCx + (Math.random() < 0.5 ? -220 : 220))),
                        y: Math.max(minY, Math.min(maxY, pCy - 80)),
                        w: e.w,
                        h: e.h,
                        vx: 0,
                        vy: 0,
                        hp: 1,
                        maxHp: 1,
                        facing: e.facing,
                        state: 'patrol',
                        stateTimer: 5.5,
                        hitFlash: 0,
                        dead: false,
                        isDecoy: true,
                      });
                    } else if (e.attackKind === 'sonic_ring') {
                      audioEngine.playSonicSong();
                      projectiles.push({
                        x: eCx,
                        y: eCy,
                        vx: 0,
                        vy: 0,
                        radius: 26,
                        maxRadius: 340,
                        fromPlayer: false,
                        damage: 1,
                        life: 1.45,
                        color: '#E879F9',
                        kind: 'sonic_ring',
                      });
                    } else {
                      audioEngine.playSonicSong();
                      const ang = Math.atan2(pCy - eCy, pCx - eCx);
                      for (const off of [-0.22, 0, 0.22]) {
                        projectiles.push({
                          x: eCx,
                          y: eCy,
                          vx: Math.cos(ang + off) * 320,
                          vy: Math.sin(ang + off) * 320,
                          radius: 10,
                          fromPlayer: false,
                          damage: 1,
                          life: 2.0,
                          color: '#C084FC',
                        });
                      }
                    }
                  } else {
                    e.stateTimer = 0.36;
                    if (e.attackKind === 'whirlpool') {
                      audioEngine.playWhirlpool();
                      whirlpools.push({
                        x: Math.max(360, Math.min(1740, pCx + (Math.random() - 0.5) * 140)),
                        y: Math.max(400, Math.min(880, pCy)),
                        radius: 155,
                        life: 5.2,
                        maxLife: 5.2,
                        strength: 290,
                      });
                    } else {
                      audioEngine.playWaterChain();
                      const ang = Math.atan2(pCy - eCy, pCx - eCx);
                      for (const off of [-0.15, 0.15]) {
                        projectiles.push({
                          x: eCx,
                          y: eCy,
                          vx: Math.cos(ang + off) * 340,
                          vy: Math.sin(ang + off) * 340,
                          radius: 11,
                          fromPlayer: false,
                          damage: 1,
                          life: 2.1,
                          color: '#38BDF8',
                          kind: 'water_chain',
                          snareDuration: 2.1,
                        });
                      }
                    }
                  }
                }
              } else if (e.state === 'attack') {
                if (e.type === 'siren_nerissa') {
                  e.x = Math.max(minX, Math.min(maxX, e.x + e.vx * dt));
                  e.y = Math.max(minY, Math.min(maxY, e.y + e.vy * dt));
                  if (Math.random() < 0.65) spawnParticles(eCx, eCy, 1, '#22D3EE', 95);
                }
                if (e.stateTimer <= 0) {
                  e.state = 'recover';
                  e.stateTimer = stage4 ? 0.65 : 0.55;
                }
              } else {
                if (e.stateTimer <= 0) {
                  e.state = 'patrol';
                  e.stateTimer = stage4 ? 0.95 : 0.72;
                }
              }
            } else if (
              e.type === 'sunken_warden' ||
              e.type === 'spore_matriarch' ||
              e.type === 'excavator_colossus' ||
              e.type === 'tower_sentinel' ||
              e.type === 'abyss_vessel'
            ) {
              const spawn = spawnDef;
              const minX = spawn?.patrolMinX ?? 240;
              const maxX = spawn?.patrolMaxX ?? room.width - 280;
              const p2 = e.phase === 2;
              const orbColor =
                e.type === 'sunken_warden'
                  ? '#2DD4BF'
                  : e.type === 'spore_matriarch'
                  ? '#34D399'
                  : e.type === 'excavator_colossus'
                  ? '#F59E0B'
                  : e.type === 'tower_sentinel'
                  ? '#FCD34D'
                  : '#E879F9';
              if (e.state === 'patrol') {
                if (e.alerted && inLeash) {
                  e.stateTimer -= dt;
                  e.facing = distX >= 0 ? 1 : -1;
                  e.x = Math.max(minX, Math.min(maxX, e.x + e.facing * (p2 ? 125 : 92) * dt));
                  if (e.stateTimer <= 0) {
                    const roll = Math.random();
                    e.attackKind = roll < 0.34 ? 'pillars' : roll < 0.68 ? 'lance' : 'lunge';
                    e.state = 'windup';
                    e.stateTimer = p2 ? 0.44 : 0.56;
                  }
                }
              } else if (e.state === 'windup') {
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'attack';
                  if (e.attackKind === 'lunge') {
                    e.stateTimer = 0.42;
                    e.vx = e.facing * (p2 ? 500 : 420);
                    audioEngine.playDash();
                  } else if (e.attackKind === 'pillars') {
                    e.stateTimer = 0.45;
                    e.vx = 0;
                    const count = p2 ? 4 : 3;
                    for (let i = 0; i < count; i++) {
                      const px = Math.max(minX, Math.min(maxX, pCx - 220 + i * (440 / Math.max(1, count - 1)) - 24));
                      pillars.push({
                        x: px,
                        y: Math.max(240, e.y + e.h - 320),
                        w: 48,
                        h: 360,
                        warnTimer: p2 ? 0.62 : 0.78,
                        activeTimer: 0.48,
                        variant: e.type === 'spore_matriarch' ? 'root' : 'abyss',
                      });
                    }
                  } else {
                    e.stateTimer = 0.38;
                    e.vx = 0;
                    audioEngine.playHit(true);
                    const baseAng = Math.atan2(pCy - eCy, pCx - eCx);
                    const spread = p2 || e.type === 'abyss_vessel' ? [-0.3, -0.1, 0.1, 0.3] : [-0.2, 0, 0.2];
                    for (const off of spread) {
                      projectiles.push({
                        x: eCx + e.facing * 24,
                        y: eCy - 10,
                        vx: Math.cos(baseAng + off) * (p2 ? 365 : 310),
                        vy: Math.sin(baseAng + off) * (p2 ? 365 : 310),
                        radius: 11,
                        fromPlayer: false,
                        damage: 1,
                        life: 2.0,
                        color: orbColor,
                      });
                    }
                  }
                }
              } else if (e.state === 'attack') {
                if (e.attackKind === 'lunge') {
                  e.x = Math.max(minX, Math.min(maxX, e.x + e.vx * dt));
                }
                if (e.stateTimer <= 0) {
                  e.state = 'recover';
                  e.stateTimer = p2 ? 0.58 : 0.8;
                }
              } else {
                if (e.stateTimer <= 0) {
                  e.state = 'patrol';
                  e.stateTimer = p2 ? 0.72 : 1.05;
                }
              }
            } else if (e.type === 'pitch_beetle') {
              const spawn = room.enemies.find((s) => s.id === e.id);
              const minX = spawn?.patrolMinX ?? e.x - 140;
              const maxX = spawn?.patrolMaxX ?? e.x + 140;
              if (e.state === 'guarding') {
                e.facing = distX >= 0 ? 1 : -1;
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.isGuarding = false;
                  e.state = 'windup';
                  e.stateTimer = 0.24;
                  spawnParticles(eCx, eCy - 10, 6, '#D946EF', 110);
                }
              } else if (e.state === 'patrol') {
                e.x += e.vx * dt;
                if (e.x < minX) {
                  e.x = minX;
                  e.vx = Math.abs(e.vx);
                } else if (e.x > maxX) {
                  e.x = maxX;
                  e.vx = -Math.abs(e.vx);
                }
                e.facing = e.vx >= 0 ? 1 : -1;
                if (player.attackTimer > 0.08 && dist < 165 && Math.abs(pCy - eCy) < 85 && Math.random() < 0.45) {
                  e.isGuarding = true;
                  e.guardTimer = 0.45;
                  e.state = 'guarding';
                  e.stateTimer = 0.45;
                  e.facing = distX >= 0 ? 1 : -1;
                } else if (dist < 245 && Math.abs(pCy - eCy) < 85) {
                  e.state = 'windup';
                  e.stateTimer = 0.28;
                  e.facing = distX >= 0 ? 1 : -1;
                  spawnParticles(eCx, eCy - 12, 6, '#C084FC', 110);
                }
              } else if (e.state === 'windup') {
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'attack';
                  e.stateTimer = 0.38;
                  e.vx = e.facing * 395;
                  audioEngine.playDash();
                }
              } else if (e.state === 'attack') {
                e.x = Math.max(minX - 18, Math.min(maxX + 18, e.x + e.vx * dt));
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'recover';
                  e.stateTimer = 0.45;
                }
              } else {
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'patrol';
                  e.vx = e.facing * 135;
                }
              }
            } else if (e.type === 'spore_leaper') {
              const spawn = room.enemies.find((s) => s.id === e.id);
              const minX = spawn?.patrolMinX ?? e.x - 150;
              const maxX = spawn?.patrolMaxX ?? e.x + 150;
              const groundY = spawn?.y ?? e.y;
              if (e.state === 'patrol') {
                e.y = groundY;
                e.x += e.vx * dt;
                if (e.x < minX) {
                  e.x = minX;
                  e.vx = Math.abs(e.vx);
                } else if (e.x > maxX) {
                  e.x = maxX;
                  e.vx = -Math.abs(e.vx);
                }
                e.facing = e.vx >= 0 ? 1 : -1;
                if (dist < 260 && Math.abs(pCy - eCy) < 130) {
                  e.state = 'windup';
                  e.stateTimer = 0.34;
                  e.facing = distX >= 0 ? 1 : -1;
                }
              } else if (e.state === 'windup') {
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'attack';
                  e.stateTimer = 0.55;
                  e.vx = e.facing * 290;
                  e.vy = -340;
                  audioEngine.playJump();
                }
              } else if (e.state === 'attack') {
                e.x = Math.max(minX - 20, Math.min(maxX + 20, e.x + e.vx * dt));
                e.vy += 1200 * dt;
                e.y = Math.min(groundY, e.y + e.vy * dt);
                e.stateTimer -= dt;
                if (e.stateTimer <= 0 && e.y >= groundY) {
                  e.y = groundY;
                  e.vy = 0;
                  e.state = 'recover';
                  e.stateTimer = 0.55;
                }
              } else {
                e.y = groundY;
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'patrol';
                  e.vx = e.facing * 95;
                }
              }
            } else if (e.type === 'pale_bat') {
              const spawn = room.enemies.find((s) => s.id === e.id);
              const minX = spawn?.patrolMinX ?? e.x - 170;
              const maxX = spawn?.patrolMaxX ?? e.x + 170;
              const baseY = spawn?.y ?? e.y;
              if (e.state === 'windup') {
                e.facing = pCx >= eCx ? 1 : -1;
                e.y += Math.sin(time * 18) * 18 * dt;
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'attack';
                  e.stateTimer = 0.48;
                  const ang = Math.atan2(pCy - eCy, pCx - eCx);
                  e.vx = Math.cos(ang) * 320;
                  e.vy = Math.sin(ang) * 260;
                  audioEngine.playDash();
                }
              } else if (e.state === 'attack') {
                e.x = Math.max(minX - 70, Math.min(maxX + 70, e.x + e.vx * dt));
                e.y += (e.vy + Math.sin(time * 9) * 35) * dt;
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'recover';
                  e.stateTimer = 0.48;
                  e.vy = -45;
                }
              } else if (e.state === 'recover') {
                e.y += (baseY - e.y) * Math.min(1, dt * 3);
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'patrol';
                  e.vx = (e.facing || 1) * 105;
                }
              } else if (dist < 290 || e.alerted) {
                e.facing = pCx >= eCx ? 1 : -1;
                const ang = Math.atan2(pCy - 36 - eCy, pCx - eCx);
                e.x = Math.max(minX - 60, Math.min(maxX + 60, e.x + Math.cos(ang) * 145 * dt));
                e.y += (Math.sin(ang) * 110 + Math.sin(time * 5 + e.x * 0.04) * 35) * dt;
                if (dist < 225) {
                  e.state = 'windup';
                  e.stateTimer = 0.26;
                  spawnParticles(eCx, eCy - 6, 5, '#F472B6', 95);
                }
              } else {
                e.x += e.vx * dt;
                if (e.x < minX) {
                  e.x = minX;
                  e.vx = Math.abs(e.vx);
                } else if (e.x > maxX) {
                  e.x = maxX;
                  e.vx = -Math.abs(e.vx);
                }
                e.y = baseY + Math.sin(time * 3.4 + e.x * 0.025) * 22;
                e.facing = e.vx >= 0 ? 1 : -1;
              }
            } else if (e.type === 'ash_crow') {
              const spawn = room.enemies.find((s) => s.id === e.id);
              const minX = spawn?.patrolMinX ?? e.x - 160;
              const maxX = spawn?.patrolMaxX ?? e.x + 160;
              const groundY = spawn?.y ?? e.y;
              if (e.state === 'patrol') {
                e.y = groundY;
                if (dist < 340 || e.alerted) {
                  e.facing = distX >= 0 ? 1 : -1;
                  e.x = Math.max(minX, Math.min(maxX, e.x + e.facing * 138 * dt));
                  if (dist < 285 && Math.abs(pCy - eCy) < 120) {
                    e.attackKind = dist < 175 ? 'lunge' : 'lance';
                    e.state = 'windup';
                    e.stateTimer = 0.34;
                    spawnParticles(eCx + e.facing * 10, eCy - 12, 7, '#22D3EE', 120);
                  }
                } else {
                  e.x += e.vx * dt;
                  if (e.x < minX) {
                    e.x = minX;
                    e.vx = Math.abs(e.vx);
                  } else if (e.x > maxX) {
                    e.x = maxX;
                    e.vx = -Math.abs(e.vx);
                  }
                  e.facing = e.vx >= 0 ? 1 : -1;
                }
              } else if (e.state === 'windup') {
                e.facing = distX >= 0 ? 1 : -1;
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'attack';
                  if (e.attackKind === 'lance') {
                    e.stateTimer = 0.28;
                    e.vx = 0;
                    const ang = Math.atan2(pCy - eCy, pCx - eCx);
                    audioEngine.playWhisper();
                    projectiles.push({
                      x: eCx + e.facing * 20,
                      y: eCy - 10,
                      vx: Math.cos(ang) * 320,
                      vy: Math.sin(ang) * 320,
                      radius: 8,
                      fromPlayer: false,
                      damage: 1,
                      life: 1.5,
                      color: '#22D3EE',
                    });
                    spawnParticles(eCx + e.facing * 20, eCy - 10, 8, '#E879F9', 150);
                  } else {
                    e.stateTimer = 0.34;
                    e.vx = e.facing * 430;
                    e.vy = -170;
                    audioEngine.playDash();
                  }
                }
              } else if (e.state === 'attack') {
                if (e.attackKind === 'lunge') {
                  e.x = Math.max(minX - 24, Math.min(maxX + 24, e.x + e.vx * dt));
                  e.vy += 980 * dt;
                  e.y = Math.min(groundY, e.y + e.vy * dt);
                }
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.y = groundY;
                  e.vy = 0;
                  if (dist < 150 && (e.evadeCooldown ?? 0) <= 0) {
                    e.state = 'evade';
                    e.stateTimer = 0.28;
                    e.evadeCooldown = 1.8;
                    e.vx = -e.facing * 240;
                  } else {
                    e.state = 'recover';
                    e.stateTimer = 0.44;
                  }
                }
              } else if (e.state === 'evade') {
                e.x = Math.max(minX, Math.min(maxX, e.x + e.vx * dt));
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'recover';
                  e.stateTimer = 0.34;
                }
              } else {
                e.y = groundY;
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'patrol';
                  e.vx = e.facing * 120;
                }
              }
            } else if (e.type === 'moss_slug') {
              const spawn = spawnDef;
              const minX = spawn?.patrolMinX ?? e.x - 130;
              const maxX = spawn?.patrolMaxX ?? e.x + 130;
              if (!holdPost || e.alerted) {
                e.x += e.vx * dt;
                if (e.x < minX) {
                  e.x = minX;
                  e.vx = Math.abs(e.vx);
                } else if (e.x > maxX) {
                  e.x = maxX;
                  e.vx = -Math.abs(e.vx);
                }
                e.facing = e.vx >= 0 ? 1 : -1;
              }
              e.stateTimer -= dt;
              if (inDetect && e.stateTimer <= 0) {
                e.facing = distX >= 0 ? 1 : -1;
                e.stateTimer = 2.5;
                const ang = Math.atan2(pCy - eCy, pCx - eCx);
                projectiles.push({
                  x: eCx + e.facing * 18,
                  y: eCy - 6,
                  vx: Math.cos(ang) * 205,
                  vy: Math.sin(ang) * 205,
                  radius: 8,
                  fromPlayer: false,
                  damage: 1,
                  life: 1.5,
                  color: '#6EE7B7',
                });
              }
            } else if (e.type === 'pitch_mite') {
              const spawn = spawnDef;
              const minX = spawn?.patrolMinX ?? e.x - 130;
              const maxX = spawn?.patrolMaxX ?? e.x + 130;
              const groundY = spawn?.y ?? e.y;
              if (e.state === 'patrol') {
                e.y = groundY;
                if (!holdPost || e.alerted) {
                  e.x += e.vx * dt;
                  if (e.x < minX) {
                    e.x = minX;
                    e.vx = Math.abs(e.vx);
                  } else if (e.x > maxX) {
                    e.x = maxX;
                    e.vx = -Math.abs(e.vx);
                  }
                  e.facing = e.vx >= 0 ? 1 : -1;
                }
                if (inDetect && dist < Math.min(210, dRange)) {
                  e.state = 'windup';
                  e.stateTimer = 0.28;
                  e.facing = distX >= 0 ? 1 : -1;
                  spawnParticles(eCx, eCy - 4, 5, '#C084FC', 90);
                }
              } else if (e.state === 'windup') {
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'attack';
                  e.stateTimer = 0.38;
                  e.vx = e.facing * 315;
                  e.vy = -210;
                  audioEngine.playJump();
                }
              } else if (e.state === 'attack') {
                e.x = Math.max(minX - 18, Math.min(maxX + 18, e.x + e.vx * dt));
                e.vy += 1150 * dt;
                e.y = Math.min(groundY, e.y + e.vy * dt);
                e.stateTimer -= dt;
                if (e.stateTimer <= 0 && e.y >= groundY) {
                  e.y = groundY;
                  e.vy = 0;
                  e.state = 'recover';
                  e.stateTimer = 0.48;
                }
              } else {
                e.y = groundY;
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'patrol';
                  e.vx = e.facing * 105;
                }
              }
            } else if (e.type === 'ash_moth') {
              const spawn = spawnDef;
              const minX = spawn?.patrolMinX ?? e.x - 160;
              const maxX = spawn?.patrolMaxX ?? e.x + 160;
              const baseY = spawn?.y ?? e.y;
              if (e.state === 'windup') {
                e.facing = distX >= 0 ? 1 : -1;
                e.y += Math.sin(time * 16) * 14 * dt;
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'attack';
                  e.stateTimer = 0.42;
                  if (dist < 175) {
                    const ang = Math.atan2(pCy - eCy, pCx - eCx);
                    e.attackKind = 'lunge';
                    e.vx = Math.cos(ang) * 285;
                    e.vy = Math.sin(ang) * 210;
                    audioEngine.playDash();
                  } else {
                    e.attackKind = 'lance';
                    e.vx = 0;
                    e.vy = 0;
                    const ang = Math.atan2(pCy - eCy, pCx - eCx);
                    projectiles.push({
                      x: eCx + e.facing * 14,
                      y: eCy,
                      vx: Math.cos(ang) * 220,
                      vy: Math.sin(ang) * 220,
                      radius: 7.5,
                      fromPlayer: false,
                      damage: 1,
                      life: 1.55,
                      color: '#E879F9',
                    });
                  }
                }
              } else if (e.state === 'attack') {
                if (e.attackKind === 'lunge') {
                  e.x = Math.max(minX - 45, Math.min(maxX + 45, e.x + e.vx * dt));
                  e.y += e.vy * dt;
                }
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'recover';
                  e.stateTimer = 0.62;
                }
              } else if (e.state === 'recover') {
                e.y += (baseY - e.y) * Math.min(1, dt * 3.5);
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'patrol';
                  e.vx = (e.facing || 1) * 90;
                }
              } else if (e.alerted && inLeash) {
                e.facing = distX >= 0 ? 1 : -1;
                const ang = Math.atan2(pCy - 34 - eCy, pCx - eCx);
                e.x = Math.max(minX - 45, Math.min(maxX + 45, e.x + Math.cos(ang) * 115 * dt));
                e.y += (Math.sin(ang) * 85 + Math.sin(time * 4.5 + e.x * 0.03) * 24) * dt;
                e.stateTimer -= dt;
                if (inDetect && dist < Math.min(255, dRange) && e.stateTimer <= 0) {
                  e.state = 'windup';
                  e.stateTimer = 0.34;
                  spawnParticles(eCx, eCy, 5, '#C084FC', 90);
                }
              } else {
                if (!holdPost) {
                  e.x += e.vx * dt;
                  if (e.x < minX) {
                    e.x = minX;
                    e.vx = Math.abs(e.vx);
                  } else if (e.x > maxX) {
                    e.x = maxX;
                    e.vx = -Math.abs(e.vx);
                  }
                  e.facing = e.vx >= 0 ? 1 : -1;
                }
                e.y = baseY + Math.sin(time * 2.8 + e.x * 0.025) * 15;
              }
            } else if (e.type === 'crystal_watcher_miniboss') {
              // 1º Mini-Chefe (Missão 4 — Caminho Antigo): ARACNÍDEO DE CRISTAL
              const spawn = spawnDef;
              const minX = spawn?.patrolMinX ?? 420;
              const maxX = spawn?.patrolMaxX ?? room.width - 420;
              const groundY = spawn?.y ?? e.y;
              const p2 = e.phase === 2;
              if (e.state === 'patrol') {
                e.y = groundY;
                if (e.alerted && inLeash) {
                  e.stateTimer -= dt;
                  e.facing = distX >= 0 ? 1 : -1;
                  e.x = Math.max(minX, Math.min(maxX, e.x + e.facing * (p2 ? 175 : 128) * dt));
                  if (e.stateTimer <= 0) {
                    e.attackKind = Math.random() < 0.5 ? 'lance' : 'lunge';
                    e.state = 'windup';
                    e.stateTimer = p2 ? 0.38 : 0.5;
                    spawnParticles(eCx, eCy - 18, 12, '#2DD4BF', 160);
                  }
                }
              } else if (e.state === 'windup') {
                e.stateTimer -= dt;
                e.y = groundY;
                e.facing = distX >= 0 ? 1 : -1;
                if (e.stateTimer <= 0) {
                  e.state = 'attack';
                  if (e.attackKind === 'lunge') {
                    e.stateTimer = 0.54;
                    e.vx = e.facing * (p2 ? 500 : 420);
                    e.vy = -340;
                    audioEngine.playJump();
                  } else {
                    e.stateTimer = 0.36;
                    e.vx = 0;
                    audioEngine.playHit(true);
                    const baseAng = Math.atan2(pCy - eCy, pCx - eCx);
                    const spread = p2 ? [-0.3, -0.1, 0.1, 0.3] : [-0.22, 0, 0.22];
                    for (const off of spread) {
                      projectiles.push({
                        x: eCx + e.facing * 26,
                        y: eCy - 8,
                        vx: Math.cos(baseAng + off) * (p2 ? 360 : 305),
                        vy: Math.sin(baseAng + off) * (p2 ? 360 : 305),
                        radius: 10,
                        fromPlayer: false,
                        damage: 1,
                        life: 1.9,
                        color: Math.abs(off) > 0.15 ? '#2DD4BF' : '#67E8F9',
                      });
                    }
                  }
                }
              } else if (e.state === 'attack') {
                if (e.attackKind === 'lunge') {
                  e.x = Math.max(minX, Math.min(maxX, e.x + e.vx * dt));
                  e.vy += 1250 * dt;
                  e.y = Math.min(groundY, e.y + e.vy * dt);
                  if (e.y >= groundY && e.vy > 0) {
                    e.y = groundY;
                    e.vy = 0;
                    shakeTimer = Math.max(shakeTimer, 0.18);
                    shakeIntensity = Math.max(shakeIntensity, 4.5);
                    spawnParticles(eCx, groundY + e.h - 6, 12, '#2DD4BF', 180);
                  }
                }
                if (e.stateTimer <= 0 && e.y >= groundY) {
                  e.y = groundY;
                  e.vy = 0;
                  e.state = 'recover';
                  e.stateTimer = p2 ? 0.48 : 0.72;
                }
              } else {
                e.y = groundY;
                if (e.stateTimer <= 0) {
                  e.state = 'patrol';
                  e.stateTimer = p2 ? 0.68 : 0.98;
                }
              }
            } else if (e.type === 'memory_herald_miniboss') {
              // 2º Mini-Chefe (Missão 7 — Santuário das Memórias): ESPECTRO DO SINO
              const spawn = spawnDef;
              const minX = spawn?.patrolMinX ?? 520;
              const maxX = spawn?.patrolMaxX ?? room.width - 420;
              const baseY = spawn?.y ?? e.y;
              const p2 = e.phase === 2;
              e.y = baseY + Math.sin(time * 2.4) * 16;
              if (e.state === 'patrol') {
                if (e.alerted && inLeash) {
                  e.stateTimer -= dt;
                  e.facing = distX >= 0 ? 1 : -1;
                  e.x = Math.max(minX, Math.min(maxX, e.x + e.facing * (p2 ? 132 : 98) * dt));
                  if (e.stateTimer <= 0) {
                    const roll = Math.random();
                    e.attackKind = roll < 0.45 ? 'echo_orb' : roll < 0.78 ? 'pillars' : 'lunge';
                    e.state = 'windup';
                    e.stateTimer = p2 ? 0.4 : 0.54;
                    spawnParticles(eCx, eCy, 10, '#EF4444', 150);
                  }
                }
              } else if (e.state === 'windup') {
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'attack';
                  if (e.attackKind === 'pillars') {
                    e.stateTimer = 0.44;
                    e.vx = 0;
                    audioEngine.playSonicSong();
                    const count = p2 ? 4 : 3;
                    for (let i = 0; i < count; i++) {
                      const px = Math.max(minX, Math.min(maxX, pCx - 210 + i * (420 / Math.max(1, count - 1)) - 22));
                      pillars.push({
                        x: px,
                        y: 420,
                        w: 46,
                        h: 350,
                        warnTimer: p2 ? 0.6 : 0.76,
                        activeTimer: 0.45,
                        variant: 'abyss',
                      });
                    }
                  } else if (e.attackKind === 'lunge') {
                    e.stateTimer = 0.42;
                    e.facing = distX >= 0 ? 1 : -1;
                    e.vx = e.facing * (p2 ? 470 : 390);
                    spawnParticles(e.x + e.w / 2, e.y + e.h / 2, 18, '#A855F7', 200);
                    audioEngine.playDash();
                  } else {
                    e.stateTimer = 0.36;
                    e.vx = 0;
                    audioEngine.playSonicSong();
                    const count = p2 ? 5 : 3;
                    const baseAng = Math.atan2(pCy - eCy, pCx - eCx);
                    for (let i = 0; i < count; i++) {
                      const off = (i - (count - 1) / 2) * 0.24;
                      projectiles.push({
                        x: eCx,
                        y: eCy,
                        vx: Math.cos(baseAng + off) * (p2 ? 345 : 290),
                        vy: Math.sin(baseAng + off) * (p2 ? 345 : 290),
                        radius: 10.5,
                        fromPlayer: false,
                        damage: 1,
                        life: 2.1,
                        color: i % 2 === 0 ? '#EF4444' : '#A855F7',
                      });
                    }
                  }
                }
              } else if (e.state === 'attack') {
                if (e.attackKind === 'lunge') {
                  e.x = Math.max(minX, Math.min(maxX, e.x + e.vx * dt));
                }
                if (e.stateTimer <= 0) {
                  e.state = 'recover';
                  e.stateTimer = p2 ? 0.52 : 0.76;
                }
              } else {
                if (e.stateTimer <= 0) {
                  e.state = 'patrol';
                  e.stateTimer = p2 ? 0.72 : 1.02;
                }
              }
            } else if (e.type === 'runic_sentinel_miniboss') {
              const spawn = spawnDef;
              const minX = spawn?.patrolMinX ?? 480;
              const maxX = spawn?.patrolMaxX ?? room.width - 420;
              const p2 = e.phase === 2;
              if (e.state === 'guarding') {
                e.stateTimer -= dt;
                e.facing = distX >= 0 ? 1 : -1;
                if (e.stateTimer <= 0) {
                  e.isGuarding = false;
                  e.state = 'windup';
                  e.attackKind = 'lunge';
                  e.stateTimer = 0.32;
                }
              } else if (e.state === 'patrol') {
                if (e.alerted && inLeash) {
                  e.stateTimer -= dt;
                  e.facing = distX >= 0 ? 1 : -1;
                  e.x = Math.max(minX, Math.min(maxX, e.x + e.facing * (p2 ? 120 : 88) * dt));
                  if (player.attackTimer > 0.08 && dist < 175 && Math.random() < 0.42) {
                    e.isGuarding = true;
                    e.guardTimer = 0.7;
                    e.state = 'guarding';
                    e.stateTimer = 0.7;
                  } else if (e.stateTimer <= 0) {
                    e.attackKind = Math.random() < 0.55 ? 'lunge' : 'slam';
                    e.state = 'windup';
                    e.stateTimer = p2 ? 0.42 : 0.54;
                  }
                }
              } else if (e.state === 'windup') {
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'attack';
                  if (e.attackKind === 'lunge') {
                    e.stateTimer = 0.42;
                    e.vx = e.facing * (p2 ? 490 : 410);
                    audioEngine.playDash();
                  } else {
                    e.stateTimer = 0.44;
                    e.vx = 0;
                    shakeTimer = 0.24;
                    shakeIntensity = 6.5;
                    audioEngine.playHit(true);
                    for (const dir of [-1, 1]) {
                      projectiles.push({
                        x: eCx + dir * 24,
                        y: e.y + e.h - 20,
                        vx: dir * (p2 ? 350 : 290),
                        vy: 0,
                        radius: 12,
                        fromPlayer: false,
                        damage: 1,
                        life: 1.7,
                        color: '#34D399',
                      });
                    }
                  }
                }
              } else if (e.state === 'attack') {
                e.stateTimer -= dt;
                if (e.attackKind === 'lunge') {
                  e.x = Math.max(minX, Math.min(maxX, e.x + e.vx * dt));
                }
                if (e.stateTimer <= 0) {
                  e.state = 'recover';
                  e.stateTimer = p2 ? 0.55 : 0.8;
                }
              } else {
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'patrol';
                  e.stateTimer = p2 ? 0.72 : 1.05;
                }
              }
            } else if (e.type === 'root_guardian_phase1') {
              // CHEFE FINAL DE FASE 1 (Missão 10 — Torre do Cartógrafo): COLOSSO ESQUECIDO (2 Fases)
              const spawn = spawnDef;
              const minX = spawn?.patrolMinX ?? 1240;
              const maxX = spawn?.patrolMaxX ?? 2220;
              const p2 = e.phase === 2;
              if (e.state === 'patrol') {
                if (e.alerted && inLeash) {
                  e.stateTimer -= dt;
                  e.facing = distX >= 0 ? 1 : -1;
                  e.x = Math.max(minX, Math.min(maxX, e.x + e.facing * (p2 ? 128 : 94) * dt));
                  if (e.stateTimer <= 0) {
                    const roll = Math.random();
                    e.attackKind = roll < 0.34 ? 'roots' : roll < 0.68 ? 'slam' : 'lunge';
                    e.state = 'windup';
                    e.stateTimer = p2 ? 0.44 : 0.58;
                    spawnParticles(eCx, eCy - 20, 14, p2 ? '#E879F9' : '#A855F7', 170);
                  }
                }
              } else if (e.state === 'windup') {
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'attack';
                  if (e.attackKind === 'roots') {
                    e.stateTimer = 0.44;
                    e.vx = 0;
                    const count = p2 ? 4 : 3;
                    for (let i = 0; i < count; i++) {
                      const px = Math.max(minX, Math.min(maxX, pCx - 240 + i * (480 / Math.max(1, count - 1)) - 24));
                      pillars.push({
                        x: px,
                        y: 340,
                        w: 50,
                        h: 350,
                        warnTimer: p2 ? 0.58 : 0.76,
                        activeTimer: 0.48,
                        variant: 'abyss',
                      });
                    }
                  } else if (e.attackKind === 'slam') {
                    e.state = 'slam';
                    e.stateTimer = 0.46;
                    e.vx = 0;
                    shakeTimer = 0.28;
                    shakeIntensity = 7.5;
                    audioEngine.playHit(true);
                    spawnParticles(eCx, e.y + e.h - 10, 20, p2 ? '#E879F9' : '#A855F7', 220);
                    for (const dir of [-1, 1]) {
                      projectiles.push({
                        x: eCx + dir * 28,
                        y: e.y + e.h - 22,
                        vx: dir * (p2 ? 385 : 315),
                        vy: 0,
                        radius: 14,
                        fromPlayer: false,
                        damage: 1,
                        life: 1.8,
                        color: p2 ? '#E879F9' : '#A855F7',
                      });
                    }
                    if (p2) {
                      const ang = Math.atan2(pCy - eCy, pCx - eCx);
                      for (const off of [-0.24, 0, 0.24]) {
                        projectiles.push({
                          x: eCx,
                          y: eCy - 20,
                          vx: Math.cos(ang + off) * 330,
                          vy: Math.sin(ang + off) * 330,
                          radius: 11,
                          fromPlayer: false,
                          damage: 1,
                          life: 2.0,
                          color: '#C084FC',
                        });
                      }
                    }
                  } else {
                    e.stateTimer = 0.44;
                    e.vx = e.facing * (p2 ? 495 : 405);
                    audioEngine.playDash();
                  }
                }
              } else if (e.state === 'attack' || e.state === 'slam') {
                e.stateTimer -= dt;
                if (e.attackKind === 'lunge') {
                  e.x = Math.max(minX, Math.min(maxX, e.x + e.vx * dt));
                }
                if (e.stateTimer <= 0) {
                  e.state = 'recover';
                  e.stateTimer = p2 ? 0.54 : 0.8;
                }
              } else {
                e.stateTimer -= dt;
                if (e.stateTimer <= 0) {
                  e.state = 'patrol';
                  e.stateTimer = p2 ? 0.7 : 1.02;
                }
              }
            }

            if (
              !e.friendly &&
              !e.isDecoy &&
              e.state !== 'phasing' &&
              e.state !== 'dying' &&
              rectsOverlap(player.x + 4, player.y + 4, player.w - 8, player.h - 8, e.x + 6, e.y + 6, e.w - 12, e.h - 12)
            ) {
              damagePlayer(1, pCx < eCx ? -1 : 1);
            }
          }

          // Update Whirlpools
          for (let i = whirlpools.length - 1; i >= 0; i--) {
            whirlpools[i].life -= dt;
            if (whirlpools[i].life <= 0) whirlpools.splice(i, 1);
          }

          // Update Abyss Pillars
          for (let i = pillars.length - 1; i >= 0; i--) {
            const pl = pillars[i];
            if (pl.warnTimer > 0) {
              pl.warnTimer -= dt;
              if (pl.warnTimer <= 0) {
                shakeTimer = 0.14;
                shakeIntensity = 5;
                audioEngine.playHit(true);
              }
            } else {
              pl.activeTimer -= dt;
              if (rectsOverlap(player.x + 4, player.y + 4, player.w - 8, player.h - 8, pl.x + 6, pl.y, pl.w - 12, pl.h)) {
                damagePlayer(1, pCx < pl.x + pl.w / 2 ? -1 : 1);
              }
              if (pl.activeTimer <= 0) pillars.splice(i, 1);
            }
          }

          // Projectiles update
          for (let i = projectiles.length - 1; i >= 0; i--) {
            const pr = projectiles[i];
            if (pr.kind === 'sonic_ring') {
              pr.radius = Math.min(pr.maxRadius ?? 340, pr.radius + 215 * dt);
            } else {
              pr.x += pr.vx * dt;
              pr.y += pr.vy * dt;
            }
            pr.life -= dt;

            if (pr.fromPlayer) {
              if (pr.piercing) {
                hitEnvironmentInRect(
                  pr.x - pr.radius,
                  pr.y - pr.radius,
                  pr.radius * 2,
                  pr.radius * 2,
                  pr.damage,
                  false
                );
              }
              for (const e of enemies) {
                if (
                  !e.dead &&
                  !e.friendly &&
                  e.state !== 'dying' &&
                  e.state !== 'intro' &&
                  e.state !== 'phase_transition' &&
                  e.state !== 'wait_stage' &&
                  !(pr.hitEnemyIds ?? []).includes(e.id) &&
                  rectsOverlap(pr.x - pr.radius, pr.y - pr.radius, pr.radius * 2, pr.radius * 2, e.x, e.y, e.w, e.h)
                ) {
                  if (pr.piercing) {
                    if (!pr.hitEnemyIds) pr.hitEnemyIds = [];
                    pr.hitEnemyIds.push(e.id);
                  } else {
                    pr.life = 0;
                  }
                  damageEnemy(e, pr.damage, pr.x, true, 6);
                }
              }
            } else if (pr.kind === 'sonic_ring') {
              const distRing = Math.hypot(pCx - pr.x, pCy - pr.y);
              if (Math.abs(distRing - pr.radius) < 16) {
                damagePlayer(pr.damage, pCx < pr.x ? -1 : 1);
              }
            } else {
              if (rectsOverlap(pr.x - pr.radius, pr.y - pr.radius, pr.radius * 2, pr.radius * 2, player.x + 4, player.y + 4, player.w - 8, player.h - 8)) {
                if (pr.kind === 'water_chain') {
                  player.boundTimer = pr.snareDuration ?? 2.1;
                  audioEngine.playWaterChain();
                  callbacksRef.current.onToast('Preso por correntes de água! Use Esquiva [Shift] para se soltar.');
                } else if (pr.color === '#C026D3') {
                  snareTimer = 2.4;
                  callbacksRef.current.onToast('Preso por raízes! Use Esquiva [Shift] para se soltar.');
                }
                damagePlayer(pr.damage, pr.vx >= 0 ? 1 : -1);
                pr.life = 0;
              }
            }

            if (pr.life <= 0) projectiles.splice(i, 1);
          }

          for (let i = pickups.length - 1; i >= 0; i--) {
            const pk = pickups[i];
            pk.age += dt;
            pk.vy += 900 * dt;
            pk.x += pk.vx * dt;
            pk.y += pk.vy * dt;

            for (const p of room.platforms) {
              if (pk.x > p.x && pk.x < p.x + p.w && pk.y >= p.y - 6 && pk.y <= p.y + 18 && pk.vy > 0) {
                pk.y = p.y - 6;
                pk.vy *= -0.35;
                pk.vx *= 0.7;
              }
            }

            const distP = Math.hypot(pCx - pk.x, pCy - pk.y);
            const magnetR = equippedEcos.includes('eco_chama_viva')
              ? activeSynergies.some((s) => s.id === 'syn_passo_luminoso')
                ? 420
                : 210
              : 120;
            if (distP < magnetR && pk.age > 0.22) {
              pk.x += ((pCx - pk.x) / distP) * 440 * dt;
              pk.y += ((pCy - pk.y) / distP) * 440 * dt;
            }
            if (distP < 28 && pk.age > 0.15) {
              audioEngine.playCrystalCollect();
              callbacksRef.current.onCollectFragments(pk.value);
              spawnParticles(pk.x, pk.y, 4, '#C4B5FD', 80);
              pickups.splice(i, 1);
            }
          }

          // Eco Olho do Cartógrafo: subtle secret wall shimmer
          if (equippedEcos.includes('eco_olho_cartografo') && Math.random() < 0.12) {
            for (const wall of room.breakableWalls) {
              if (!progressRef.current.brokenWalls.includes(wall.id)) {
                spawnParticles(
                  wall.x + wall.w * 0.5 + (Math.random() - 0.5) * wall.w,
                  wall.y + Math.random() * wall.h,
                  1,
                  '#FCD34D',
                  45,
                  'dust'
                );
              }
            }
          }

          for (let i = particles.length - 1; i >= 0; i--) {
            const pt = particles[i];
            if (pt.kind === 'butterfly') {
              pt.x += Math.sin(time * 2.2 + i) * 22 * dt;
              pt.y += Math.cos(time * 2.8 + i) * 16 * dt;
              continue;
            }
            if (pt.kind === 'dust') {
              pt.x += (pt.vx + Math.sin(time * 2.1 + pt.y * 0.025) * 16) * dt;
              pt.y += pt.vy * dt;
              pt.life -= dt;
              const progress = 1 - Math.max(0, pt.life) / pt.maxLife;
              pt.alpha = Math.sin(progress * Math.PI) * 0.85;
              if (pt.life <= 0) particles.splice(i, 1);
              continue;
            }
            if (pt.kind === 'ring') {
              pt.size += 520 * dt;
              pt.life -= dt;
              pt.alpha = Math.max(0, pt.life / pt.maxLife);
              if (pt.life <= 0) particles.splice(i, 1);
              continue;
            }
            pt.x += pt.vx * dt;
            pt.y += pt.vy * dt;
            pt.vy += 260 * dt;
            pt.life -= dt;
            pt.alpha = Math.max(0, pt.life / pt.maxLife);
            if (pt.life <= 0) particles.splice(i, 1);
          }

          if (isEchoForestTheme(room.theme)) {
            const maxAmbientParticles = Math.round(
              (optionsRef.current.particleIntensity === 'low'
                ? 36
                : optionsRef.current.particleIntensity === 'medium'
                ? 64
                : optionsRef.current.particleIntensity === 'ultra'
                ? 136
                : 96) *
                (optionsRef.current.visualEffects === 'low' ? 0.65 : 1)
            );
            const spawnChance =
              optionsRef.current.particleIntensity === 'low'
                ? 0.14
                : optionsRef.current.particleIntensity === 'medium'
                ? 0.24
                : optionsRef.current.particleIntensity === 'ultra'
                ? 0.48
                : 0.34;
            if (particles.length < maxAmbientParticles && Math.random() < spawnChance) {
              const forestColors = ['#A3E635', '#6EE7B7', '#D9F99D', '#34D399', '#A7F3D0'];
              const maxLife = 2.4 + Math.random() * 2.2;
              particles.push({
                x: camX + Math.random() * viewW,
                y: camY + viewH * (0.2 + Math.random() * 0.78),
                vx: (Math.random() - 0.35) * 24,
                vy: -(12 + Math.random() * 22),
                size: 1.6 + Math.random() * 2.2,
                color: forestColors[Math.floor(Math.random() * forestColors.length)],
                alpha: 0,
                life: maxLife,
                maxLife,
                kind: 'dust',
              });
            }
          }

          let interactPrompt: string | null = null;
          let interactAction: (() => void) | null = null;

          for (const npc of room.npcs) {
            if (Math.hypot(pCx - npc.x, pCy - (npc.y - 36)) < 95) {
              interactPrompt = `[E] Conversar com ${npc.name}`;
              interactAction = () => {
                if (npc.id === 'miral') callbacksRef.current.onTalkToMiral?.();
                else if (npc.id === 'vespera') callbacksRef.current.onTalkToVespera?.();
                else if (npc.id === 'kael') callbacksRef.current.onTalkToKael?.();
                else if (npc.id === 'triss') callbacksRef.current.onTalkToTriss?.();
                else if (npc.id === 'kuro') callbacksRef.current.onTalkToKuro?.();
                else callbacksRef.current.onTalkToEren();
              };
            }
          }

          for (const sw of room.rootSwitches ?? []) {
            if (Math.hypot(pCx - sw.x, pCy - (sw.y - 24)) < 85) {
              interactPrompt = `[E] Tocar ${sw.label}`;
              interactAction = () => triggerRootSwitch(sw.id);
            }
          }

          for (const sc of room.shortcuts ?? []) {
            const isOpened =
              Boolean((progressRef.current as unknown as Record<string, unknown>)[sc.flag]) ||
              (progressRef.current.unlockedShortcuts ?? []).includes(sc.flag);
            if (!isOpened && Math.hypot(pCx - sc.switchX, pCy - (sc.switchY - 24)) < 90) {
              interactPrompt = `[E] Puxar ${sc.label}`;
              interactAction = () => {
                audioEngine.playUnlock();
                spawnParticles(sc.switchX, sc.switchY - 20, 22, '#FCD34D', 190);
                callbacksRef.current.onUnlockShortcut?.(sc.flag, sc.label);
              };
            }
          }

          for (const node of room.soundNodes ?? []) {
            if (Math.hypot(pCx - node.x, pCy - (node.y - 30)) < 80) {
              interactPrompt = `[E] Tocar ${node.label}`;
              interactAction = () => triggerSoundNode(node);
            }
          }

          for (const lantern of room.saveLanterns) {
            if (Math.hypot(pCx - lantern.x, pCy - (lantern.y - 32)) < 85) {
              interactPrompt = `[E] Descansar na ${lantern.label}`;
              interactAction = () => {
                killedCommonEnemyIds.clear();
                player.maxHp = 5 + (progressRef.current.maxHpBonus ?? 0);
                player.hp = player.maxHp;
                player.energy = Math.max(player.energy, 65);
                player.lastHealedAt = performance.now();
                audioEngine.playSave();
                spawnParticles(lantern.x, lantern.y - 34, 20, '#E9DFFF', 150);
                callbacksRef.current.onSaveAtLantern(room.id, lantern.x - 20, lantern.y - 72, lantern.label);
              };
            }
          }

          for (const shrine of room.shrines) {
            const already = progressRef.current.abilities.includes(shrine.abilityId);
            if (!already && Math.hypot(pCx - shrine.x, pCy - (shrine.y - 36)) < 85) {
              interactPrompt = `[E] Absorver ${ABILITIES_CATALOG[shrine.abilityId].name}`;
              interactAction = () => {
                audioEngine.playUnlock();
                spawnParticles(shrine.x, shrine.y - 36, 30, '#E9DFFF', 220);
                callbacksRef.current.onUnlockAbility(shrine.abilityId, shrine.loreWhisper);
              };
            }
          }

          for (const chest of room.chests) {
            if (!progressRef.current.openedChests.includes(chest.id) && Math.hypot(pCx - chest.x, pCy - (chest.y - 20)) < 80) {
              if (chest.id === 'chest_12_moth' && !progressRef.current.mothPuzzleSolved) {
                interactPrompt = 'Selo Harmônico: toque I · III · II · IV nas campânulas';
                interactAction = () =>
                  callbacksRef.current.onToast(
                    'Toque os sinos na ordem do reflexo do lago: I · III · II · IV.'
                  );
              } else {
                interactPrompt = chest.hpBonus ? '[E] Abrir Relicário de Vida' : '[E] Abrir Baú Antigo';
                interactAction = () => {
                  audioEngine.playCrystalCollect();
                  spawnParticles(chest.x, chest.y - 18, 24, chest.hpBonus ? '#F472B6' : '#C4B5FD', 200);
                  if (chest.hpBonus) {
                    player.maxHp += chest.hpBonus;
                    player.hp = Math.min(player.maxHp, player.hp + chest.hpBonus);
                    player.lastHealedAt = performance.now();
                  }
                  callbacksRef.current.onOpenChest(chest.id, chest.rewardFragments, chest.loreId, chest.hpBonus);
                };
              }
            }
          }

          for (const lp of room.lorePickups) {
            if (!progressRef.current.collectedLore.includes(lp.loreId) && Math.hypot(pCx - lp.x, pCy - lp.y) < 75) {
              const lore = LORE_MEMORIES[lp.loreId];
              interactPrompt = `[E] Tocar Memória: ${lore?.title ?? 'Eco'}`;
              interactAction = () => {
                audioEngine.playUnlock();
                spawnParticles(lp.x, lp.y, 20, '#E9DFFF', 160);
                callbacksRef.current.onCollectLore(lp.loreId);
              };
            }
          }

          for (const clue of room.clues ?? []) {
            if (Math.hypot(pCx - clue.x, pCy - (clue.y - 20)) < 85) {
              const already = (progressRef.current.discoveredClues ?? []).includes(clue.clueId);
              interactPrompt = already
                ? `[E] Reler: ${clue.label}`
                : `[E] Investigar: ${clue.label}`;
              interactAction = () => {
                audioEngine.playCrystalCollect();
                spawnParticles(clue.x, clue.y - 18, 14, '#C4B5FD', 120);
                callbacksRef.current.onInspectClue(clue.clueId, clue.traceId);
              };
            }
          }

          for (const mech of room.mechanisms ?? []) {
            if (Math.hypot(pCx - mech.x, pCy - (mech.y - 32)) < 95) {
              const guardiansAlive = enemies.some((e) => !e.dead && !e.friendly);
              const isDone =
                (mech.kind === 'ancient_gear' && Boolean(progressRef.current.ruinsGateOpen)) ||
                (mech.kind === 'cathedral_altar' && Boolean(progressRef.current.cathedralGateOpen)) ||
                (mech.kind === 'corruption_core' && Boolean(progressRef.current.forestPurified)) ||
                (mech.id === 'mech_abyss_bell'
                  ? Boolean(progressRef.current.vesperaQuestDone)
                  : mech.kind === 'sanctuary_bell' && Boolean(progressRef.current.mothPuzzleSolved));

              if (!isDone) {
                interactPrompt =
                  mech.kind === 'corruption_core' && guardiansAlive
                    ? 'Derrote os guardiões das raízes primeiro'
                    : `[E] Interagir: ${mech.label}`;
                interactAction = () => {
                  if (mech.kind === 'corruption_core' && !guardiansAlive) {
                    audioEngine.playUnlock();
                    spawnParticles(mech.x, mech.y - 46, 36, '#E9DFFF', 260);
                  } else {
                    audioEngine.playSave();
                  }
                  callbacksRef.current.onActivateMechanism(mech.id, mech.kind, guardiansAlive);
                };
              }
            }
          }

          for (const gate of room.lockedGates ?? []) {
            if (!progressRef.current[gate.flag] && Math.hypot(pCx - gate.x, pCy - (gate.y + gate.h * 0.65)) < 95) {
              interactPrompt = `[E] Examinar ${gate.label}`;
              interactAction = () => {
                callbacksRef.current.onInspectLockedGate(gate.flag);
              };
            }
          }

          const kbNow = optionsRef.current.keybinds;
          const langNow = optionsRef.current.language;
          const interactKeyTag = `[${formatKeyCode(kbNow.interact, langNow)}]`;

          if (interactPrompt && interactPrompt.startsWith('[E] ')) {
            interactPrompt = `${interactKeyTag} ${interactPrompt.slice(4)}`;
          }

          if (interactPressed) {
            interactPressed = false;
            if (interactAction) interactAction();
          }

          const activeBosses = enemies.filter(
            (e) =>
              isBossEnemyType(e.type) &&
              !e.dead &&
              !e.isDecoy &&
              e.state !== 'wait_stage' &&
              e.state !== 'dying' &&
              (e.alerted || e.hp < e.maxHp || e.state !== 'patrol')
          );
          const boss = activeBosses[0];
          const targetLookAhead =
            Math.abs(player.vx) > 40 ? Math.sign(player.vx) * 65 : player.facing * 20;
          camLookAheadX += (targetLookAhead - camLookAheadX) * Math.min(1, dt * 4.5);

          let vertBias = 0;
          if (player.onGround && isDirectionHeld('down')) vertBias = 65;
          else if (player.onGround && isDirectionHeld('up')) vertBias = -60;
          else if (player.vy > 360) vertBias = 55;

          const focusX = boss ? pCx * 0.84 + (boss.x + boss.w / 2) * 0.16 : pCx;
          const targetCamX = Math.max(0, Math.min(room.width - viewW, focusX + camLookAheadX - viewW * 0.5));
          const targetCamY = Math.max(0, Math.min(room.height - viewH, pCy + vertBias - viewH * 0.54));
          camX += (targetCamX - camX) * Math.min(1, dt * 8);
          camY += (targetCamY - camY) * Math.min(1, dt * 8);

          const getBossMeta = (b: EnemyRenderState) =>
            b.type === 'abyss_king'
              ? { name: 'Rei do Abismo', subtitle: 'Soberano das Sombras', accent: '#A855F7' }
              : b.type === 'root_guardian_phase1'
              ? { name: 'Colosso Esquecido', subtitle: 'Chefe Final · Torre do Cartógrafo', accent: '#C084FC' }
              : b.type === 'crystal_watcher_miniboss'
              ? { name: 'Aracnídeo de Cristal', subtitle: 'Mini-Chefe · Caminho Antigo', accent: '#2DD4BF' }
              : b.type === 'memory_herald_miniboss'
              ? { name: 'Espectro do Sino', subtitle: 'Mini-Chefe · Santuário das Memórias', accent: '#EF4444' }
              : b.type === 'runic_sentinel_miniboss'
              ? { name: 'Sentinela Rúnica', subtitle: 'Mini-Chefe · Câmara do Guardião', accent: '#34D399' }
              : b.type === 'mother_of_echoes'
              ? { name: 'A Mãe dos Ecos', subtitle: 'Guardiã da Árvore Ancestral', accent: '#34D399' }
              : b.type === 'root_guardian'
              ? { name: 'Guardião das Raízes', subtitle: 'Mini-Chefe · Trilha das Raízes', accent: '#6EE7B7' }
              : b.type === 'sunken_warden'
              ? { name: 'Carcereiro das Águas', subtitle: 'Mini-Chefe · Santuário Submerso', accent: '#2DD4BF' }
              : b.type === 'spore_matriarch'
              ? { name: 'Matriarca dos Esporos', subtitle: 'Mini-Chefe · Câmara Subterrânea', accent: '#34D399' }
              : b.type === 'excavator_colossus'
              ? { name: 'Colosso Escavador', subtitle: 'Mini-Chefe · Forjas Esquecidas', accent: '#F59E0B' }
              : b.type === 'tower_sentinel'
              ? { name: 'Sentinela da Torre Real', subtitle: 'Mini-Chefe · Pináculo do Rei', accent: '#FCD34D' }
              : b.type === 'abyss_vessel'
              ? { name: 'Receptáculo do Abismo', subtitle: 'Chefe Abissal · Fenda do Abismo', accent: '#E879F9' }
              : b.type === 'forgotten_leviathan'
              ? { name: 'O Leviatã Esquecido', subtitle: 'Colosso das Profundezas · Fossa do Leviatã', accent: '#38BDF8' }
              : b.type === 'siren_nerissa'
              ? { name: 'Nerissa', subtitle: 'As Três Irmãs · Lâmina das Marés', accent: '#22D3EE' }
              : b.type === 'siren_meliora'
              ? { name: 'Meliora', subtitle: 'As Três Irmãs · Voz do Abismo', accent: '#C084FC' }
              : b.type === 'siren_thalassa'
              ? { name: 'Thalassa', subtitle: 'As Três Irmãs · Guardiã das Correntes', accent: '#38BDF8' }
              : { name: 'Sentinela Corrompido', subtitle: 'Mini-Chefe · Guardião da Catedral', accent: '#A855F7' };

          // Compute adaptive combat intensity
          const hostileNearby = enemies.some(
            (e) =>
              !e.dead &&
              !e.friendly &&
              e.state !== 'dying' &&
              !isBossEnemyType(e.type) &&
              (e.alerted || Math.hypot(e.x + e.w / 2 - pCx, e.y + e.h / 2 - pCy) < 260) &&
              Math.hypot(e.x + e.w / 2 - pCx, e.y + e.h / 2 - pCy) < 380
          );
          const threatClose = enemies.some(
            (e) =>
              !e.dead &&
              !e.friendly &&
              e.state !== 'dying' &&
              !isBossEnemyType(e.type) &&
              Math.hypot(e.x + e.w / 2 - pCx, e.y + e.h / 2 - pCy) < 520
          );

          let combatIntensity: CombatIntensity = 'calm';
          if (activeBosses.some((b) => b.type === 'siren_nerissa' || b.type === 'siren_meliora' || b.type === 'siren_thalassa')) {
            combatIntensity = 'three_sisters';
          } else if (activeBosses.some((b) => b.type === 'forgotten_leviathan')) {
            combatIntensity = 'leviathan';
          } else if (activeBosses.length > 0) {
            combatIntensity = 'boss';
          } else if (hostileNearby || combatEngagementTimer > 0) {
            combatIntensity = 'combat';
          } else if (threatClose || player.hp <= 2) {
            combatIntensity = 'tension';
          }
          audioEngine.setCombatIntensity(combatIntensity);

          if (now - lastHudSent > 50) {
            lastHudSent = now;
            const bossMeta = boss ? getBossMeta(boss) : null;
            const bossesHud: BossHudEntry[] = activeBosses.map((b) => {
              const meta = getBossMeta(b);
              return {
                id: b.id,
                name: meta.name,
                subtitle: meta.subtitle,
                hp: Math.max(0, Math.ceil(b.hp)),
                maxHp: b.maxHp,
                phase: b.phase,
                accent: meta.accent,
              };
            });

            callbacksRef.current.onHudUpdate({
              hp: player.hp,
              maxHp: player.maxHp,
              energy: Math.round(player.energy),
              maxEnergy: player.maxEnergy,
              fragments: progressRef.current.fragments,
              roomId: room.id,
              roomName: room.name,
              region: room.region,
              playerNormX: Math.max(0, Math.min(1, pCx / room.width)),
              playerNormY: Math.max(0, Math.min(1, pCy / room.height)),
              interactPrompt,
              lastDamagedAt: player.lastDamagedAt,
              lastHealedAt: player.lastHealedAt,
              bossState:
                boss && bossMeta
                  ? {
                      name: bossMeta.name,
                      subtitle: bossMeta.subtitle,
                      hp: Math.max(0, Math.ceil(boss.hp)),
                      maxHp: boss.maxHp,
                      phase: boss.phase,
                    }
                  : null,
              bosses: bossesHud,
              combatIntensity,
              isSubmerged: player.inWater,
            });
          }

          // Auto-sync current safe position every ~1.5s so Continue always resumes where the player stopped
          if (Math.floor(time / 1.5) !== Math.floor((time - rawDt) / 1.5) && !player.isDying) {
            callbacksRef.current.onPositionSync?.(
              room.id,
              Math.round(player.lastSafeX),
              Math.round(player.lastSafeY),
              player.hp,
              Math.round(player.energy)
            );
          }
        }
      }

      // ================= RENDERING =================
      ctx.save();
      ctx.scale(renderScaleX * scale, renderScaleY * scale);

      const shakeMult =
        curOpts.screenShakeLevel === 'off'
          ? 0
          : curOpts.screenShakeLevel === 'reduced'
          ? 0.4
          : 1;
      const shakeX =
        shakeMult > 0 && shakeTimer > 0 ? (Math.random() - 0.5) * shakeIntensity * 2 * shakeMult : 0;
      const shakeY =
        shakeMult > 0 && shakeTimer > 0 ? (Math.random() - 0.5) * shakeIntensity * 2 * shakeMult : 0;

      const isEchoForest = isEchoForestTheme(room.theme);
      const isLanternRevealedRender =
        progressRef.current.abilities.includes('lanterna_abismo') &&
        (progressRef.current.lanternRevealing ?? true);
      const motherPhase = enemies.find((e) => e.type === 'mother_of_echoes' && !e.dead)?.phase;
      drawRoomBackground(
        ctx,
        room,
        camX,
        camY,
        viewW,
        viewH,
        time,
        curOpts.lightingQuality === 'high',
        curOpts.particleIntensity === 'high' || curOpts.particleIntensity === 'ultra',
        { forestPurified: progressRef.current.forestPurified, motherPhase }
      );

      ctx.save();
      ctx.translate(-camX + shakeX, -camY + shakeY);

      drawRoomDecorations(ctx, room, time, Boolean(progressRef.current.cathedralGateOpen));
      drawExitPortals(
        ctx,
        room,
        player.x + player.w / 2,
        player.y + player.h / 2,
        {
          defeatedBoss: progressRef.current.defeatedBoss,
          ruinsGateOpen: progressRef.current.ruinsGateOpen,
          cathedralGateOpen: progressRef.current.cathedralGateOpen,
        },
        time
      );
      drawPlatforms(ctx, room, time, isLanternRevealedRender);
      drawSwayPlants(ctx, room.swayPlants ?? [], player.x + player.w / 2, player.y + player.h, time);
      drawBouncyMushrooms(ctx, room.bouncyMushrooms ?? [], mushroomBounceTimers, time);
      drawWaterReflectionZones(ctx, room.waterZones ?? [], player, time);
      drawWhirlpools(ctx, whirlpools, room.currents ?? [], time);
      drawMovingPlatforms(ctx, movingPlatformStates, time);
      drawRootGates(ctx, room.rootGates ?? [], progressRef.current.rootSwitchesOpen ?? [], time);
      drawRootSwitches(ctx, room.rootSwitches ?? [], progressRef.current.rootSwitchesOpen ?? [], time);
      drawShortcutGates(
        ctx,
        room.shortcuts ?? [],
        {
          towerShortcutOpen: Boolean(progressRef.current.towerShortcutOpen),
          minesLiftOpen: Boolean(progressRef.current.minesLiftOpen),
          sunkenGateOpen: Boolean(progressRef.current.sunkenGateOpen),
          ...Object.fromEntries((progressRef.current.unlockedShortcuts ?? []).map((f) => [f, true])),
        },
        time
      );
      drawDestructibles(ctx, room.destructibles ?? [], progressRef.current.brokenProps ?? [], time);
      drawSoundChimeNodes(ctx, room.soundNodes ?? [], chimeFlash, Boolean(progressRef.current.mothPuzzleSolved), time);

      for (const gate of room.lockedGates ?? []) {
        drawLockedGate(ctx, gate, Boolean(progressRef.current[gate.flag]), time);
      }

      for (const mech of room.mechanisms ?? []) {
        const active =
          (mech.kind === 'ancient_gear' && Boolean(progressRef.current.ruinsGateOpen)) ||
          (mech.kind === 'cathedral_altar' && Boolean(progressRef.current.cathedralGateOpen)) ||
          (mech.kind === 'corruption_core' && Boolean(progressRef.current.forestPurified)) ||
          (mech.id === 'mech_abyss_bell'
            ? Boolean(progressRef.current.vesperaQuestDone)
            : mech.kind === 'sanctuary_bell' && Boolean(progressRef.current.mothPuzzleSolved));
        drawMechanismProp(ctx, mech, active, time);
      }

      for (const clue of room.clues ?? []) {
        const inspected = (progressRef.current.discoveredClues ?? []).includes(clue.clueId);
        drawClueNode(ctx, clue, inspected, time);
      }

      for (const wall of room.breakableWalls) {
        if (progressRef.current.brokenWalls.includes(wall.id)) continue;
        ctx.save();
        ctx.fillStyle = '#1E1436';
        ctx.strokeStyle = '#8B5CF6';
        ctx.lineWidth = 2;
        ctx.fillRect(wall.x, wall.y, wall.w, wall.h);
        ctx.strokeRect(wall.x, wall.y, wall.w, wall.h);
        ctx.strokeStyle = '#C4B5FD';
        ctx.beginPath();
        ctx.moveTo(wall.x + 8, wall.y + 20);
        ctx.lineTo(wall.x + wall.w - 10, wall.y + wall.h * 0.4);
        ctx.lineTo(wall.x + 12, wall.y + wall.h * 0.72);
        ctx.lineTo(wall.x + wall.w - 8, wall.y + wall.h - 20);
        ctx.stroke();
        ctx.restore();
      }

      for (const bar of room.barriers) {
        ctx.save();
        const grad = ctx.createLinearGradient(bar.x, bar.y, bar.x + bar.w, bar.y);
        grad.addColorStop(0, 'rgba(139, 92, 246, 0.1)');
        grad.addColorStop(0.5, 'rgba(196, 181, 253, 0.72)');
        grad.addColorStop(1, 'rgba(139, 92, 246, 0.1)');
        ctx.fillStyle = grad;
        ctx.fillRect(bar.x, bar.y, bar.w, bar.h);
        ctx.strokeStyle = '#E9DFFF';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        for (let yy = bar.y; yy < bar.y + bar.h; yy += 18) {
          const offset = Math.sin(time * 5 + yy * 0.08) * 4;
          ctx.moveTo(bar.x + bar.w / 2 + offset, yy);
          ctx.lineTo(bar.x + bar.w / 2 - offset, yy + 14);
        }
        ctx.stroke();
        ctx.restore();
      }

      for (const l of room.saveLanterns) {
        ctx.save();
        const glow = ctx.createRadialGradient(l.x, l.y - 42, 4, l.x, l.y - 42, 68);
        if (isEchoForest) {
          glow.addColorStop(0, 'rgba(209, 250, 229, 0.94)');
          glow.addColorStop(0.45, 'rgba(16, 185, 129, 0.42)');
          glow.addColorStop(1, 'rgba(16, 185, 129, 0)');
        } else {
          glow.addColorStop(0, 'rgba(233, 223, 255, 0.9)');
          glow.addColorStop(0.45, 'rgba(139, 92, 246, 0.35)');
          glow.addColorStop(1, 'rgba(139, 92, 246, 0)');
        }
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(l.x, l.y - 42, 68, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = isEchoForest ? '#1C3B2A' : '#382B54';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(l.x, l.y);
        ctx.lineTo(l.x, l.y - 58);
        ctx.stroke();

        ctx.fillStyle = isEchoForest ? '#0C1F15' : '#181129';
        ctx.strokeStyle = isEchoForest ? '#34D399' : '#6B4DB0';
        ctx.lineWidth = 2;
        ctx.fillRect(l.x - 9, l.y - 54, 18, 22);
        ctx.strokeRect(l.x - 9, l.y - 54, 18, 22);
        ctx.fillStyle = isEchoForest ? '#D1FAE5' : '#E9DFFF';
        ctx.fillRect(l.x - 5, l.y - 49, 10, 12);
        ctx.restore();
      }

      for (const s of room.shrines) {
        const unlocked = progressRef.current.abilities.includes(s.abilityId);
        ctx.save();
        ctx.fillStyle = '#22173B';
        ctx.strokeStyle = unlocked ? '#4B3973' : '#C4B5FD';
        ctx.lineWidth = 2;
        ctx.fillRect(s.x - 24, s.y - 16, 48, 16);
        ctx.strokeRect(s.x - 24, s.y - 16, 48, 16);

        if (!unlocked) {
          const floatY = s.y - 50 + Math.sin(time * 2.5) * 6;
          const glow = ctx.createRadialGradient(s.x, floatY, 4, s.x, floatY, 48);
          glow.addColorStop(0, '#E9DFFF');
          glow.addColorStop(0.45, 'rgba(139, 92, 246, 0.55)');
          glow.addColorStop(1, 'rgba(139, 92, 246, 0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(s.x, floatY, 48, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = '#E9DFFF';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(s.x, floatY, 15, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = '#C4B5FD';
          ctx.beginPath();
          ctx.moveTo(s.x, floatY - 10);
          ctx.lineTo(s.x + 8, floatY);
          ctx.lineTo(s.x, floatY + 10);
          ctx.lineTo(s.x - 8, floatY);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }

      for (const ch of room.chests) {
        const opened = progressRef.current.openedChests.includes(ch.id);
        const harmLocked = ch.id === 'chest_12_moth' && !progressRef.current.mothPuzzleSolved;
        ctx.save();
        ctx.fillStyle = '#241840';
        ctx.strokeStyle = opened ? '#4B3973' : harmLocked ? '#A855F7' : '#C4B5FD';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(ch.x - 20, ch.y - 26, 40, 26, 5);
        ctx.fill();
        ctx.stroke();
        if (!opened) {
          ctx.fillStyle = harmLocked ? '#E879F9' : '#8B5CF6';
          ctx.fillRect(ch.x - 5, ch.y - 16, 10, 7);
        }
        if (harmLocked) {
          ctx.strokeStyle = `rgba(216, 180, 254, ${0.4 + 0.3 * Math.sin(time * 3)})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(ch.x, ch.y - 13, 30, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      }

      for (const lp of room.lorePickups) {
        if (progressRef.current.collectedLore.includes(lp.loreId)) continue;
        ctx.save();
        const ly = lp.y + Math.sin(time * 3) * 5;
        const glow = ctx.createRadialGradient(lp.x, ly, 2, lp.x, ly, 32);
        glow.addColorStop(0, '#E9DFFF');
        glow.addColorStop(0.5, 'rgba(196, 181, 253, 0.45)');
        glow.addColorStop(1, 'rgba(139, 92, 246, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(lp.x, ly, 32, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#E9DFFF';
        ctx.beginPath();
        ctx.moveTo(lp.x, ly - 11);
        ctx.lineTo(lp.x + 7, ly);
        ctx.lineTo(lp.x, ly + 11);
        ctx.lineTo(lp.x - 7, ly);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      for (const c of activeCrystals) {
        drawCrystalCluster(ctx, c.x, c.y, c.size, time);
      }

      for (const npc of room.npcs) {
        const near = Math.hypot(player.x - npc.x, player.y - (npc.y - 40)) < 110;
        if (npc.id === 'miral') drawMiralNpc(ctx, npc.x, npc.y, near, time);
        else if (npc.id === 'vespera') drawVesperaNpc(ctx, npc.x, npc.y, near, time);
        else if (npc.id === 'kael') drawKaelNpc(ctx, npc.x, npc.y, near, time);
        else if (npc.id === 'triss') drawTrissNpc(ctx, npc.x, npc.y, near, time);
        else if (npc.id === 'kuro') drawKuroNpc(ctx, npc.x, npc.y, near, time);
        else drawErenNpc(ctx, npc.x, npc.y, near, time);
      }

      for (const pl of pillars) {
        drawAbyssPillar(ctx, pl);
      }

      for (const e of enemies) {
        drawEnemy(ctx, e, time);
      }

      drawNox(ctx, player, time);

      if (snareTimer > 0) {
        ctx.save();
        ctx.strokeStyle = '#C026D3';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(player.x, player.y + player.h);
        ctx.quadraticCurveTo(player.x + player.w * 0.5, player.y + player.h - 24, player.x + player.w, player.y + player.h);
        ctx.stroke();
        ctx.restore();
      }

      for (const pk of pickups) {
        ctx.save();
        ctx.fillStyle = '#C4B5FD';
        ctx.shadowColor = '#8B5CF6';
        ctx.shadowBlur = 8 * shadowScale;
        ctx.beginPath();
        ctx.moveTo(pk.x, pk.y - 7);
        ctx.lineTo(pk.x + 5, pk.y);
        ctx.lineTo(pk.x, pk.y + 7);
        ctx.lineTo(pk.x - 5, pk.y);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      for (const pr of projectiles) {
        ctx.save();
        if (pr.kind === 'sonic_ring') {
          ctx.strokeStyle = pr.color;
          ctx.lineWidth = 4.5;
          ctx.shadowColor = '#E879F9';
          ctx.shadowBlur = 18 * shadowScale;
          ctx.globalAlpha = Math.max(0.2, Math.min(0.95, pr.life));
          ctx.beginPath();
          ctx.arc(pr.x, pr.y, pr.radius, 0, Math.PI * 2);
          ctx.stroke();
        } else if (pr.kind === 'water_chain') {
          const angle = Math.atan2(pr.vy, pr.vx);
          ctx.translate(pr.x, pr.y);
          ctx.rotate(angle);
          ctx.strokeStyle = '#67E8F9';
          ctx.lineWidth = 3;
          ctx.shadowColor = '#38BDF8';
          ctx.shadowBlur = 14 * shadowScale;
          for (let link = -1; link <= 1; link++) {
            ctx.beginPath();
            ctx.ellipse(link * 9, 0, 7, 4, 0, 0, Math.PI * 2);
            ctx.stroke();
          }
        } else if (pr.piercing) {
          const angle = Math.atan2(pr.vy, pr.vx);
          ctx.translate(pr.x, pr.y);
          ctx.rotate(angle);
          ctx.shadowColor = '#A855F7';
          ctx.shadowBlur = 18 * shadowScale;
          ctx.fillStyle = 'rgba(196, 181, 253, 0.35)';
          ctx.beginPath();
          ctx.moveTo(-46, 0);
          ctx.lineTo(18, -8);
          ctx.lineTo(30, 0);
          ctx.lineTo(18, 8);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.moveTo(-28, 0);
          ctx.lineTo(14, -4);
          ctx.lineTo(28, 0);
          ctx.lineTo(14, 4);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.fillStyle = pr.color;
          ctx.shadowColor = pr.kind === 'electric_orb' ? '#22D3EE' : '#8B5CF6';
          ctx.shadowBlur = 16 * shadowScale;
          ctx.beginPath();
          ctx.arc(pr.x, pr.y, pr.radius, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      for (const pt of particles) {
        ctx.save();
        ctx.globalAlpha = pt.alpha;
        ctx.fillStyle = pt.color;
        if (pt.kind === 'butterfly') {
          const wing = Math.sin(time * 14 + pt.x) * 3;
          ctx.shadowColor = pt.color;
          ctx.shadowBlur = 8 * shadowScale;
          ctx.beginPath();
          ctx.ellipse(pt.x - 3, pt.y, 3.5, Math.max(1.5, 4 + wing), -0.4, 0, Math.PI * 2);
          ctx.ellipse(pt.x + 3, pt.y, 3.5, Math.max(1.5, 4 + wing), 0.4, 0, Math.PI * 2);
          ctx.fill();
        } else if (pt.kind === 'dust') {
          ctx.shadowColor = pt.color;
          ctx.shadowBlur = 10 * shadowScale;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
          ctx.fill();
        } else if (pt.kind === 'ring') {
          ctx.strokeStyle = pt.color;
          ctx.lineWidth = 4;
          ctx.shadowColor = '#A855F7';
          ctx.shadowBlur = 16 * shadowScale;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (room.id === 'room_0') {
        const kbTut = curOpts.keybinds;
        const langTut = curOpts.language;
        const trTut = getT(langTut).hud;
        const moveTxt = `${formatKeyCode(kbTut.left, langTut)} / ${formatKeyCode(kbTut.right, langTut)} ${trTut.tutorialMove}`;
        const jumpTxt = `${formatKeyCode(kbTut.jump, langTut)} ${trTut.tutorialJump}`;
        const atkKey = formatKeyCode(kbTut.attack, langTut);
        const atkTxt = `${atkKey} / ${langTut === 'en-US' ? 'Click' : 'Clique'} ${trTut.tutorialAttack}`;
        const dashTxt = `${formatKeyCode(kbTut.dash, langTut)} ${trTut.tutorialDash}`;
        ctx.save();
        ctx.fillStyle = '#F3EEFF';
        ctx.shadowColor = 'rgba(4, 2, 10, 0.96)';
        ctx.shadowBlur = 10 * shadowScale;
        ctx.font = curOpts.highReadability
          ? '700 17px "Plus Jakarta Sans", sans-serif'
          : '600 15px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`${moveTxt}  ·  ${jumpTxt}  ·  ${atkTxt}  ·  ${dashTxt}`, 510, 520);
        ctx.fillText(trTut.tutorialCharged.replace('{KEY}', atkKey), 1200, 600);
        ctx.restore();
      }

      ctx.restore(); // end camera transform

      drawForegroundDepth(
        ctx,
        camX,
        viewW,
        viewH,
        time,
        isEchoForest,
        room.theme === 'awakening_valley'
      );

      if (player.inWater) {
        ctx.save();
        ctx.fillStyle = 'rgba(14, 116, 144, 0.14)';
        ctx.fillRect(0, 0, viewW, viewH);
        ctx.restore();
      }

      const screenNoxX = player.x + player.w / 2 - camX;
      const screenNoxY = player.y + player.h / 2 - camY;
      const vignette = ctx.createRadialGradient(
        screenNoxX,
        screenNoxY,
        160,
        screenNoxX,
        screenNoxY,
        Math.max(viewW, viewH) * 0.72
      );
      const vignetteRgb = player.inWater ? '6, 28, 44' : isEchoForest ? '4, 14, 9' : '8, 6, 16';
      vignette.addColorStop(0, `rgba(${vignetteRgb}, 0)`);
      vignette.addColorStop(1, `rgba(${vignetteRgb}, ${room.ambientDarkness})`);
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, viewW, viewH);

      if (curOpts.postProcessing !== 'off') {
        const blurMult =
          curOpts.blurQuality === 'low' ? 0.65 : curOpts.blurQuality === 'medium' ? 0.85 : 1;
        const ppStrength = (curOpts.postProcessing === 'high' ? 0.19 : 0.09) * blurMult;
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        const bloom = ctx.createRadialGradient(
          screenNoxX,
          screenNoxY,
          12,
          screenNoxX,
          screenNoxY,
          260 * blurMult
        );
        bloom.addColorStop(
          0,
          player.inWater
            ? `rgba(103, 232, 249, ${ppStrength})`
            : isEchoForest
            ? `rgba(110, 231, 183, ${ppStrength})`
            : `rgba(196, 181, 253, ${ppStrength})`
        );
        bloom.addColorStop(1, 'rgba(8, 6, 16, 0)');
        ctx.fillStyle = bloom;
        ctx.fillRect(0, 0, viewW, viewH);
        ctx.restore();
      }

      if (curOpts.ditheringQuality !== 'off' || curOpts.filmGrain) {
        if (!grainPatternRef.current) {
          const tile = document.createElement('canvas');
          tile.width = 96;
          tile.height = 96;
          const tctx = tile.getContext('2d');
          if (tctx) {
            const img = tctx.createImageData(96, 96);
            for (let p = 0; p < img.data.length; p += 4) {
              const v = Math.floor(Math.random() * 255);
              img.data[p] = v;
              img.data[p + 1] = v;
              img.data[p + 2] = Math.min(255, v + 12);
              img.data[p + 3] = 255;
            }
            tctx.putImageData(img, 0, 0);
            grainPatternRef.current = ctx.createPattern(tile, 'repeat');
          }
        }
        if (grainPatternRef.current) {
          if (curOpts.ditheringQuality !== 'off') {
            ctx.save();
            ctx.globalAlpha = curOpts.ditheringQuality === 'high' ? 0.045 : 0.024;
            ctx.fillStyle = grainPatternRef.current;
            ctx.fillRect(0, 0, viewW, viewH);
            ctx.restore();
          }
          if (curOpts.filmGrain) {
            ctx.save();
            ctx.globalAlpha = 0.05;
            const ox = Math.floor((time * 410) % 96);
            const oy = Math.floor((time * 290) % 96);
            ctx.translate(-ox, -oy);
            ctx.fillStyle = grainPatternRef.current;
            ctx.fillRect(ox, oy, viewW + 96, viewH + 96);
            ctx.restore();
          }
        }
      }

      if (roomFadeAlpha > 0) {
        const fadeCap = curOpts.reduceFlashes ? Math.min(0.55, roomFadeAlpha) : roomFadeAlpha;
        ctx.fillStyle = `rgba(6, 4, 14, ${fadeCap})`;
        ctx.fillRect(0, 0, viewW, viewH);
      }

      if (activeWhisper) {
        const fade = Math.min(1, activeWhisper.timer, 4.5 - activeWhisper.timer + 0.5);
        drawWhisperCaption(ctx, activeWhisper.text, activeWhisper.speaker, fade, viewW);
      }

      ctx.restore();
    };

    rafId = requestAnimationFrame(step);

    return () => {
      if (!player.isDying) {
        callbacksRef.current.onPositionSync?.(
          currentRoomId,
          Math.round(player.lastSafeX),
          Math.round(player.lastSafeY),
          player.hp,
          Math.round(player.energy)
        );
      }
      cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      canvas.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [healTriggerRef, respawnTriggerRef]);

  return (
    <canvas
      ref={canvasRef}
      className="block w-full h-full cursor-crosshair select-none"
      aria-label="Área de jogo Echoes of the Abyss"
    />
  );
};
