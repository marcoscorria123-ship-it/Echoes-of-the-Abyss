import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { RotateCcw } from 'lucide-react';
import { BackpackModal, BackpackTabId } from './components/BackpackModal';
import { CalibrationOverlay } from './components/CalibrationOverlay';
import { CinematicIntro } from './components/CinematicIntro';
import { DialogueBox } from './components/DialogueBox';
import { GameCanvas, HudSnapshot, Phase1MiniBossType } from './components/GameCanvas';
import { GameHud } from './components/GameHud';
import { MainMenu } from './components/MainMenu';
import { CrystalIconSvg } from './components/NoxIcons';
import { PauseMenu } from './components/PauseMenu';
import { SaveProfileScreen } from './components/SaveProfileScreen';
import { SettingsModal } from './components/SettingsModal';
import { audioEngine, mapRegionToBiomeKey } from './game/audio';
import { normalizeOptions } from './game/controls';
import { CLUES_CATALOG, deriveActiveMission } from './game/quests';
import {
  AbilityId,
  BladeColorId,
  DialogueChoice,
  DialogueLine,
  EcoArcanoId,
  GameOptions,
  GamePhase,
  SaveSlotId,
  SaveSlotsMap,
  SavedProgress,
} from './game/types';
import {
  ABILITIES_CATALOG,
  DEFAULT_OPTIONS,
  ECOS_CATALOG,
  INITIAL_PROGRESS,
  LORE_MEMORIES,
  SWORD_COLORS,
  WORLD_ROOMS,
} from './game/worldData';

const SAVE_STORAGE_KEY = 'echoes_of_the_abyss_save_v1';
const SAVE_SLOTS_STORAGE_KEY = 'echoes_of_the_abyss_slots_v1';
const ACTIVE_SLOT_STORAGE_KEY = 'echoes_of_the_abyss_active_slot_v1';
const OPTIONS_STORAGE_KEY = 'echoes_of_the_abyss_options_v1';
const ACHIEVEMENTS_STORAGE_KEY = 'echoes_of_the_abyss_achievements_v1';

function sanitizeSave(rawSave: SavedProgress | null | undefined): SavedProgress | null {
  if (!rawSave || !rawSave.roomId || !WORLD_ROOMS[rawSave.roomId]) return null;
  const discovered = rawSave.discoveredRooms ?? ['room_0'];
  const pastBridge =
    discovered.includes('room_3') ||
    discovered.includes('room_5') ||
    discovered.includes('room_6');
  const normalized: SavedProgress = {
    ...INITIAL_PROGRESS,
    ...rawSave,
    maxHpBonus: rawSave.maxHpBonus ?? 0,
    discoveredClues: rawSave.discoveredClues ?? [],
    inspectedTraces: rawSave.inspectedTraces ?? [],
    rootSwitchesOpen: rawSave.rootSwitchesOpen ?? [],
    brokenProps: rawSave.brokenProps ?? [],
    unlockedShortcuts: rawSave.unlockedShortcuts ?? [],
    echoesHeard: rawSave.echoesHeard ?? [],
    mothPuzzleSolved: rawSave.mothPuzzleSolved ?? false,
    talkedToMiral: rawSave.talkedToMiral ?? false,
    miralQuestDone: rawSave.miralQuestDone ?? false,
    talkedToVespera: rawSave.talkedToVespera ?? false,
    vesperaQuestDone: rawSave.vesperaQuestDone ?? false,
    talkedToKael: rawSave.talkedToKael ?? false,
    kaelQuestDone: rawSave.kaelQuestDone ?? false,
    defeatedRootGuardian: rawSave.defeatedRootGuardian ?? false,
    defeatedMotherOfEchoes: rawSave.defeatedMotherOfEchoes ?? false,
    defeatedSunkenWarden: rawSave.defeatedSunkenWarden ?? false,
    defeatedSporeMatriarch: rawSave.defeatedSporeMatriarch ?? false,
    defeatedExcavatorColossus: rawSave.defeatedExcavatorColossus ?? false,
    defeatedTowerSentinel: rawSave.defeatedTowerSentinel ?? false,
    defeatedAbyssVessel: rawSave.defeatedAbyssVessel ?? false,
    defeatedThreeSisters: rawSave.defeatedThreeSisters ?? false,
    defeatedForgottenLeviathan: rawSave.defeatedForgottenLeviathan ?? false,
    hasFirstRootFragment: rawSave.hasFirstRootFragment ?? false,
    ruinsGateOpen: rawSave.ruinsGateOpen ?? pastBridge,
    hasRootRune: rawSave.hasRootRune ?? pastBridge,
    cathedralGateOpen:
      rawSave.cathedralGateOpen ?? Boolean(rawSave.defeatedBoss && discovered.includes('room_6')),
    towerShortcutOpen: rawSave.towerShortcutOpen ?? false,
    minesLiftOpen: rawSave.minesLiftOpen ?? false,
    sunkenGateOpen: rawSave.sunkenGateOpen ?? false,
    lanternRevealing: rawSave.lanternRevealing ?? true,
    defeatedCrystalWatcher: rawSave.defeatedCrystalWatcher ?? false,
    defeatedMemoryHerald: rawSave.defeatedMemoryHerald ?? false,
    defeatedRunicSentinel: rawSave.defeatedRunicSentinel ?? false,
    defeatedPhase1RootGuardian: rawSave.defeatedPhase1RootGuardian ?? false,
    phase2Unlocked: rawSave.phase2Unlocked ?? false,
    talkedToTriss: rawSave.talkedToTriss ?? false,
    talkedToKuro: rawSave.talkedToKuro ?? false,
    unlockedEcos:
      Array.isArray(rawSave.unlockedEcos) && rawSave.unlockedEcos.length > 0
        ? rawSave.unlockedEcos
        : ['eco_chama_viva'],
    equippedEcos: Array.isArray(rawSave.equippedEcos) ? rawSave.equippedEcos : [],
    maxEcoSlots: typeof rawSave.maxEcoSlots === 'number' ? rawSave.maxEcoSlots : 3,
    swordLevel: rawSave.swordLevel === 2 || rawSave.swordLevel === 3 ? rawSave.swordLevel : 1,
    swordColor: rawSave.swordColor ?? 'violet',
    unlockedSwordColors:
      Array.isArray(rawSave.unlockedSwordColors) && rawSave.unlockedSwordColors.length > 0
        ? rawSave.unlockedSwordColors
        : ['violet'],
  };
  normalized.mission = deriveActiveMission(normalized);
  return normalized;
}

function loadSaveSlots(): SaveSlotsMap {
  try {
    const rawSlots = localStorage.getItem(SAVE_SLOTS_STORAGE_KEY);
    const slots: SaveSlotsMap = rawSlots ? (JSON.parse(rawSlots) as SaveSlotsMap) : {};
    // Backward compatibility: migrate legacy single-slot save into Slot 1 if Slot 1 is empty
    const legacyRaw = localStorage.getItem(SAVE_STORAGE_KEY);
    if (legacyRaw && !slots[1]) {
      const legacy = sanitizeSave(JSON.parse(legacyRaw) as SavedProgress);
      if (legacy) {
        slots[1] = legacy;
        localStorage.setItem(SAVE_SLOTS_STORAGE_KEY, JSON.stringify(slots));
      }
    }
    const clean: SaveSlotsMap = {};
    ([1, 2, 3, 4] as SaveSlotId[]).forEach((id) => {
      const s = sanitizeSave(slots[id]);
      if (s) clean[id] = s;
    });
    return clean;
  } catch {
    return {};
  }
}

function persistSlots(slots: SaveSlotsMap, activeSlot: SaveSlotId): void {
  try {
    localStorage.setItem(SAVE_SLOTS_STORAGE_KEY, JSON.stringify(slots));
    localStorage.setItem(ACTIVE_SLOT_STORAGE_KEY, String(activeSlot));
    const current = slots[activeSlot];
    if (current) {
      localStorage.setItem(SAVE_STORAGE_KEY, JSON.stringify(current));
    } else {
      localStorage.removeItem(SAVE_STORAGE_KEY);
    }
  } catch {
    // Ignore storage quota errors
  }
}

function loadActiveSlotId(slots: SaveSlotsMap): SaveSlotId {
  try {
    const raw = Number(localStorage.getItem(ACTIVE_SLOT_STORAGE_KEY));
    if (raw === 1 || raw === 2 || raw === 3 || raw === 4) {
      if (slots[raw]) return raw;
    }
  } catch {
    // Ignore
  }
  const firstFilled = ([1, 2, 3, 4] as SaveSlotId[]).find((id) => Boolean(slots[id]));
  return firstFilled ?? 1;
}

function loadOptions(): GameOptions {
  try {
    const raw = localStorage.getItem(OPTIONS_STORAGE_KEY);
    if (!raw) return DEFAULT_OPTIONS;
    return normalizeOptions(JSON.parse(raw) as Partial<GameOptions>);
  } catch {
    return DEFAULT_OPTIONS;
  }
}

function loadAchievements(): string[] {
  try {
    const raw = localStorage.getItem(ACHIEVEMENTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [phase, setPhase] = useState<GamePhase>('TITLE');
  const [showProfileSelect, setShowProfileSelect] = useState(false);
  const [calibrationStep, setCalibrationStep] = useState<'none' | 'scale' | 'brightness'>('none');
  const [calibrationFlowOnStart, setCalibrationFlowOnStart] = useState(false);
  const [sessionNonce, setSessionNonce] = useState(0);

  const [showBackpack, setShowBackpack] = useState(false);
  const [backpackTab, setBackpackTab] = useState<BackpackTabId>('gear');
  const [pauseSubView, setPauseSubView] = useState<'menu' | 'settings'>('menu');
  const [options, setOptions] = useState<GameOptions>(() => loadOptions());
  const [isCapturingKey, setIsCapturingKey] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const [saveSlots, setSaveSlots] = useState<SaveSlotsMap>(() => loadSaveSlots());
  const [activeSlot, setActiveSlot] = useState<SaveSlotId>(() => loadActiveSlotId(loadSaveSlots()));
  const existingSave = saveSlots[activeSlot] ?? null;

  const [progress, setProgress] = useState<SavedProgress>(
    () => existingSave ?? INITIAL_PROGRESS
  );
  const [storedAchievements, setStoredAchievements] = useState<string[]>(() => loadAchievements());

  const [dialogue, setDialogue] = useState<{
    lines: DialogueLine[];
    showErenShop: boolean;
    showKuroShop?: boolean;
  } | null>(null);
  const [showPhase2Transition, setShowPhase2Transition] = useState(false);

  const [hud, setHud] = useState<HudSnapshot>({
    hp: 5,
    maxHp: 5,
    energy: 60,
    maxEnergy: 100,
    fragments: 0,
    roomId: 'room_0',
    roomName: 'Câmara do Despertar',
    region: 'Vale dos Esquecidos',
    playerNormX: 0.15,
    playerNormY: 0.7,
    interactPrompt: null,
    bossState: null,
  });

  const toastTimerRef = useRef<number | null>(null);
  const healTriggerRef = useRef<(() => void) | null>(null);
  const respawnTriggerRef = useRef<((roomId: string, x: number, y: number) => void) | null>(null);

  const saveProgressToSlot = useCallback(
    (updated: SavedProgress, slotId: SaveSlotId = activeSlot) => {
      setSaveSlots((prevSlots) => {
        const nextSlots: SaveSlotsMap = { ...prevSlots, [slotId]: updated };
        persistSlots(nextSlots, slotId);
        return nextSlots;
      });
    },
    [activeSlot]
  );

  // Track elapsed playTimeSeconds quietly during active gameplay & persist to active slot
  useEffect(() => {
    if (phase !== 'PLAYING' || dialogue || showBackpack || calibrationStep !== 'none') return;
    const interval = window.setInterval(() => {
      setProgress((prev) => {
        const updated: SavedProgress = {
          ...prev,
          playTimeSeconds: (prev.playTimeSeconds ?? 0) + 5,
        };
        saveProgressToSlot(updated);
        return updated;
      });
    }, 5000);
    return () => window.clearInterval(interval);
  }, [phase, dialogue, showBackpack, calibrationStep, saveProgressToSlot]);

  useEffect(() => {
    audioEngine.applyAudioOptions({
      muted: options.muted,
      masterVolume: options.masterVolume,
      musicVolume: options.musicVolume,
      sfxVolume: options.sfxVolume,
      ambientVolume: options.ambientVolume,
    });
    if (typeof document !== 'undefined') {
      document.documentElement.lang = options.language;
    }
  }, [
    options.muted,
    options.masterVolume,
    options.musicVolume,
    options.sfxVolume,
    options.ambientVolume,
    options.language,
  ]);

  useEffect(() => {
    const unlock = () => {
      audioEngine.startAmbient();
    };
    window.addEventListener('pointerdown', unlock, { once: true });
    window.addEventListener('keydown', unlock, { once: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, []);

  useEffect(() => {
    if (phase === 'TITLE' || phase === 'PROLOGUE') {
      audioEngine.setSubmerged(false);
      audioEngine.setBiome('menu');
      audioEngine.setCombatIntensity('calm');
    } else if (phase === 'VICTORY') {
      audioEngine.setSubmerged(false);
      audioEngine.setCombatIntensity('victory');
    } else if (phase === 'GAME_OVER') {
      audioEngine.setSubmerged(false);
      audioEngine.setCombatIntensity('calm');
    } else if (phase === 'PLAYING') {
      if (hud.roomId === 'room_2' || hud.roomId === 'room_12') {
        audioEngine.setBiome('sanctuary');
      } else {
        audioEngine.setBiome(mapRegionToBiomeKey(hud.region));
      }
      if (hud.combatIntensity) {
        audioEngine.setCombatIntensity(hud.combatIntensity);
      } else if (hud.bossState || (hud.bosses?.length ?? 0) > 0) {
        audioEngine.setCombatIntensity('boss');
      }
    }
  }, [phase, hud.roomId, hud.region, hud.combatIntensity, hud.bossState, hud.bosses]);

  const unlockAchievement = useCallback((id: string) => {
    setStoredAchievements((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      try {
        localStorage.setItem(ACHIEVEMENTS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage error
      }
      return next;
    });
  }, []);

  const unlockedAchievements = useMemo(() => {
    const set = new Set<string>(storedAchievements);
    const sources = [progress, ...Object.values(saveSlots)].filter(Boolean) as SavedProgress[];
    for (const s of sources) {
      if (s.discoveredRooms.length > 0 && (phase !== 'TITLE' || existingSave)) set.add('ach_awakening');
      if (s.talkedToEren) set.add('ach_cartographer');
      if (s.abilities.includes('salto_espectral')) set.add('ach_spectral_leap');
      if (s.brokenWalls.includes('wall_secret_1') || s.collectedLore.includes('lore_secret_guardian')) {
        set.add('ach_secret_vault');
      }
      if (s.forestPurified) set.add('ach_forest_purified');
      if (s.abilities.includes('passo_eco')) set.add('ach_echo_dash');
      if (s.defeatedBoss) set.add('ach_cathedral_seal');
      if (s.defeatedAbyssKing) set.add('ach_abyss_king');
      if (s.defeatedRootGuardian) set.add('ach_root_guardian');
      if (s.mothPuzzleSolved) set.add('ach_moth_sanctuary');
      if (s.defeatedMotherOfEchoes || s.hasFirstRootFragment) set.add('ach_mother_of_echoes');
      if (s.abilities.includes('salto_ascensional') || s.defeatedTowerSentinel) set.add('ach_tower_ascend');
      if (s.abilities.includes('pulso_raizes') || s.defeatedSporeMatriarch) set.add('ach_spore_gardens');
      if (s.abilities.includes('lanterna_abismo') || s.defeatedExcavatorColossus || s.kaelQuestDone) {
        set.add('ach_silence_mines');
      }
      if (s.defeatedSunkenWarden || s.vesperaQuestDone) set.add('ach_sunken_city');
      if (s.defeatedAbyssVessel) set.add('ach_abyss_vessel');
      if (s.defeatedThreeSisters || s.abilities.includes('bencao_tres_mares')) {
        set.add('ach_three_sisters');
      }
      if (s.defeatedForgottenLeviathan) set.add('ach_forgotten_leviathan');
      if (s.defeatedCrystalWatcher) set.add('ach_p1_crystal_watcher');
      if (s.defeatedMemoryHerald) set.add('ach_p1_memory_herald');
      if (s.defeatedRunicSentinel) set.add('ach_p1_runic_sentinel');
      if (s.defeatedPhase1RootGuardian || s.phase2Unlocked) set.add('ach_p1_root_guardian');
      if (
        ['room_19', 'room_22', 'room_23', 'room_24'].every((id) =>
          s.discoveredRooms.includes(id)
        )
      ) {
        set.add('ach_abyssal_depths');
      }
    }
    return Array.from(set);
  }, [storedAchievements, progress, saveSlots, existingSave, phase]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 3600);
  }, []);

  const handleUpdateOptions = useCallback((next: GameOptions) => {
    const normalized = normalizeOptions(next);
    setOptions(normalized);
    audioEngine.applyAudioOptions({
      muted: normalized.muted,
      masterVolume: normalized.masterVolume,
      musicVolume: normalized.musicVolume,
      sfxVolume: normalized.sfxVolume,
      ambientVolume: normalized.ambientVolume,
    });
    try {
      localStorage.setItem(OPTIONS_STORAGE_KEY, JSON.stringify(normalized));
    } catch {
      // Ignore storage error
    }
  }, []);

  const handleDeleteSlot = useCallback(
    (slotId: SaveSlotId) => {
      setSaveSlots((prev) => {
        const next = { ...prev };
        delete next[slotId];
        persistSlots(next, slotId === activeSlot ? (([1, 2, 3, 4] as SaveSlotId[]).find((id) => next[id]) ?? 1) : activeSlot);
        return next;
      });
      if (slotId === activeSlot) {
        setProgress(INITIAL_PROGRESS);
      }
      showToast(`Perfil ${slotId} apagado.`);
    },
    [activeSlot, showToast]
  );

  const handleResetSave = useCallback(() => {
    handleDeleteSlot(activeSlot);
  }, [activeSlot, handleDeleteSlot]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (calibrationStep !== 'none' || isCapturingKey) return;
      if (phase === 'PLAYING' || phase === 'PAUSED') {
        const kb = options.keybinds;
        if (e.code === kb.inventory) {
          e.preventDefault();
          if (dialogue || phase === 'PAUSED') return;
          setShowBackpack((prev) => {
            if (prev && backpackTab === 'gear') return false;
            setBackpackTab('gear');
            return true;
          });
        } else if (e.code === kb.journal && !dialogue && phase === 'PLAYING') {
          e.preventDefault();
          setShowBackpack((prev) => {
            if (prev && backpackTab === 'journal') return false;
            setBackpackTab('journal');
            return true;
          });
        } else if (e.code === kb.map && !dialogue && phase === 'PLAYING') {
          e.preventDefault();
          setShowBackpack((prev) => {
            if (prev && backpackTab === 'map') return false;
            setBackpackTab('map');
            return true;
          });
        } else if (e.code === 'Escape') {
          if (dialogue) {
            setDialogue(null);
          } else if (showBackpack) {
            setShowBackpack(false);
          } else if (phase === 'PLAYING') {
            setPauseSubView('menu');
            setPhase('PAUSED');
          }
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, dialogue, showBackpack, backpackTab, calibrationStep, isCapturingKey, options.keybinds]);

  const beginNewInSlot = useCallback(
    (slotId: SaveSlotId) => {
      audioEngine.startAmbient();
      setActiveSlot(slotId);
      const fresh: SavedProgress = {
        ...INITIAL_PROGRESS,
        hp: 5,
        energy: 60,
        checkpointRoomId: INITIAL_PROGRESS.roomId,
        checkpointX: INITIAL_PROGRESS.spawnX,
        checkpointY: INITIAL_PROGRESS.spawnY,
        savedAt: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      };
      setProgress(fresh);
      saveProgressToSlot(fresh, slotId);
      setDialogue(null);
      setShowBackpack(false);
      setShowProfileSelect(false);
      setSessionNonce((n) => n + 1);

      if (!options.calibrated) {
        setCalibrationFlowOnStart(true);
        setCalibrationStep('scale');
      } else {
        setPhase('PROLOGUE');
      }
    },
    [options.calibrated, saveProgressToSlot]
  );

  const handleSelectProfileSlot = useCallback(
    (slotId: SaveSlotId, saved: SavedProgress | null) => {
      if (!saved) {
        beginNewInSlot(slotId);
      } else {
        audioEngine.startAmbient();
        const safeHp = typeof saved.hp === 'number' && saved.hp > 0 ? saved.hp : 5;
        const normalized: SavedProgress = { ...saved, hp: safeHp };
        setActiveSlot(slotId);
        setProgress(normalized);
        saveProgressToSlot(normalized, slotId);
        unlockAchievement('ach_awakening');
        setCalibrationStep('none');
        setDialogue(null);
        setShowBackpack(false);
        setShowProfileSelect(false);
        setSessionNonce((n) => n + 1);
        setPhase('PLAYING');
      }
    },
    [beginNewInSlot, saveProgressToSlot, unlockAchievement]
  );

  const startNewJourney = () => {
    audioEngine.startAmbient();
    setShowProfileSelect(true);
  };

  const continueSavedJourney = () => {
    const slotId =
      saveSlots[activeSlot]
        ? activeSlot
        : (([1, 2, 3, 4] as SaveSlotId[]).find((id) => Boolean(saveSlots[id])) ?? 1);
    const targetSave = saveSlots[slotId];
    if (!targetSave) return;
    handleSelectProfileSlot(slotId, targetSave);
  };

  const finishCalibrationStep = () => {
    if (calibrationStep === 'scale') {
      if (calibrationFlowOnStart) {
        setCalibrationStep('brightness');
      } else {
        setCalibrationStep('none');
      }
    } else if (calibrationStep === 'brightness') {
      handleUpdateOptions({ ...options, calibrated: true });
      setCalibrationStep('none');
      if (calibrationFlowOnStart) {
        setCalibrationFlowOnStart(false);
        setPhase('PROLOGUE');
      }
    }
  };

  const finishPrologue = () => {
    unlockAchievement('ach_awakening');
    setSessionNonce((n) => n + 1);
    setPhase('PLAYING');
    showToast('Nox desperta no Vale dos Esquecidos.');
  };

  const handleEnterRoom = useCallback(
    (roomId: string) => {
      setProgress((prev) => {
        const nextDiscovered = prev.discoveredRooms.includes(roomId)
          ? prev.discoveredRooms
          : [...prev.discoveredRooms, roomId];
        if (prev.roomId === roomId && nextDiscovered === prev.discoveredRooms) return prev;
        if (
          ['room_19', 'room_22', 'room_23', 'room_24'].every((id) =>
            nextDiscovered.includes(id)
          )
        ) {
          unlockAchievement('ach_abyssal_depths');
        }
        const draft: SavedProgress = {
          ...prev,
          roomId,
          discoveredRooms: nextDiscovered,
          savedAt: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
        };
        draft.mission = deriveActiveMission(draft);
        saveProgressToSlot(draft);
        return draft;
      });
    },
    [saveProgressToSlot, unlockAchievement]
  );

  const handlePositionSync = useCallback(
    (roomId: string, x: number, y: number, hp: number, energy: number) => {
      setProgress((prev) => {
        if (
          prev.roomId === roomId &&
          Math.abs(prev.spawnX - x) < 12 &&
          Math.abs(prev.spawnY - y) < 12 &&
          prev.hp === hp
        ) {
          return prev;
        }
        const updated: SavedProgress = {
          ...prev,
          roomId,
          spawnX: x,
          spawnY: y,
          hp,
          energy,
          savedAt: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
        };
        saveProgressToSlot(updated);
        return updated;
      });
    },
    [saveProgressToSlot]
  );

  const handleCollectFragments = useCallback(
    (amount: number) => {
      setProgress((prev) => {
        const updated: SavedProgress = {
          ...prev,
          fragments: Math.max(0, prev.fragments + amount),
        };
        saveProgressToSlot(updated);
        return updated;
      });
    },
    [saveProgressToSlot]
  );

  const handleUnlockAbility = useCallback(
    (abilityId: AbilityId, whisper: string) => {
      if (abilityId === 'salto_espectral') unlockAchievement('ach_spectral_leap');
      if (abilityId === 'passo_eco') unlockAchievement('ach_echo_dash');
      if (abilityId === 'salto_ascensional') unlockAchievement('ach_tower_ascend');
      if (abilityId === 'pulso_raizes') unlockAchievement('ach_spore_gardens');
      if (abilityId === 'lanterna_abismo') unlockAchievement('ach_silence_mines');

      setProgress((prev) => {
        if (prev.abilities.includes(abilityId)) return prev;
        const updated: SavedProgress = {
          ...prev,
          abilities: [...prev.abilities, abilityId],
          lanternRevealing: abilityId === 'lanterna_abismo' ? true : prev.lanternRevealing,
        };
        updated.mission = deriveActiveMission(updated);
        saveProgressToSlot(updated);
        return updated;
      });
      setDialogue({
        showErenShop: false,
        lines: [
          {
            speaker: ABILITIES_CATALOG[abilityId].name,
            portrait: 'nox',
            expression: 'wise',
            text: whisper,
          },
        ],
      });
    },
    [unlockAchievement, saveProgressToSlot]
  );

  const handleOpenChest = useCallback(
    (chestId: string, rewardFragments: number, loreId?: string, hpBonus?: number) => {
      setProgress((prev) => {
        if (prev.openedChests.includes(chestId)) return prev;
        const nextLore =
          loreId && !prev.collectedLore.includes(loreId)
            ? [...prev.collectedLore, loreId]
            : prev.collectedLore;
        const nextHpBonus = (prev.maxHpBonus ?? 0) + (hpBonus ?? 0);
        const nextMaxHp = 5 + nextHpBonus;
        const prevEcos = prev.unlockedEcos ?? ['eco_chama_viva'];
        const nextEcos: EcoArcanoId[] =
          chestId === 'chest_p1_library' && !prevEcos.includes('eco_olho_cartografo')
            ? [...prevEcos, 'eco_olho_cartografo']
            : prevEcos;
        const updated: SavedProgress = {
          ...prev,
          fragments: prev.fragments + rewardFragments,
          maxHpBonus: nextHpBonus,
          hp: hpBonus ? Math.min(nextMaxHp, (prev.hp ?? 5) + hpBonus) : prev.hp,
          openedChests: [...prev.openedChests, chestId],
          collectedLore: nextLore,
          unlockedEcos: nextEcos,
        };
        updated.mission = deriveActiveMission(updated);
        saveProgressToSlot(updated);
        return updated;
      });
      if (chestId === 'chest_p1_library') {
        showToast(`Páginas de Eren e Eco "Olho do Cartógrafo" obtidos! (+${rewardFragments} Fragmentos)`);
      } else if (hpBonus) {
        showToast(`Relicário aberto: +${hpBonus} Máscara de Vida e +${rewardFragments} Fragmentos!`);
      } else {
        showToast(`Baú aberto: +${rewardFragments} Fragmentos de Memória`);
      }
    },
    [showToast, saveProgressToSlot]
  );

  const handleBreakWall = useCallback(
    (wallId: string) => {
      if (wallId === 'wall_secret_1') unlockAchievement('ach_secret_vault');
      setProgress((prev) => {
        if (prev.brokenWalls.includes(wallId)) return prev;
        const updated: SavedProgress = {
          ...prev,
          brokenWalls: [...prev.brokenWalls, wallId],
        };
        updated.mission = deriveActiveMission(updated);
        saveProgressToSlot(updated);
        return updated;
      });
    },
    [unlockAchievement, saveProgressToSlot]
  );

  const handleBreakProp = useCallback(
    (propId: string, _rewardFragments: number) => {
      setProgress((prev) => {
        const cur = prev.brokenProps ?? [];
        if (cur.includes(propId)) return prev;
        const updated: SavedProgress = {
          ...prev,
          brokenProps: [...cur, propId],
        };
        saveProgressToSlot(updated);
        return updated;
      });
    },
    [saveProgressToSlot]
  );

  const handleUnlockShortcut = useCallback(
    (flag: string, label: string) => {
      setProgress((prev) => {
        const cur = prev.unlockedShortcuts ?? [];
        const nextShortcuts = cur.includes(flag) ? cur : [...cur, flag];
        const updated: SavedProgress = {
          ...prev,
          unlockedShortcuts: nextShortcuts,
          ...(flag === 'towerShortcutOpen' ? { towerShortcutOpen: true } : {}),
          ...(flag === 'minesLiftOpen' ? { minesLiftOpen: true } : {}),
          ...(flag === 'sunkenGateOpen' ? { sunkenGateOpen: true } : {}),
        };
        updated.mission = deriveActiveMission(updated);
        saveProgressToSlot(updated);
        return updated;
      });
      showToast(`Atalho permanente liberado: ${label}!`);
    },
    [saveProgressToSlot, showToast]
  );

  const handleToggleLanternReveal = useCallback(() => {
    setProgress((prev) => {
      const next = !(prev.lanternRevealing ?? true);
      const updated: SavedProgress = {
        ...prev,
        lanternRevealing: next,
      };
      saveProgressToSlot(updated);
      showToast(
        next
          ? 'Chama Reveladora acesa — plataformas ocultas visíveis.'
          : 'Chama Reveladora recolhida.'
      );
      return updated;
    });
  }, [saveProgressToSlot, showToast]);

  const handleCollectLore = useCallback(
    (loreId: string) => {
      if (loreId === 'lore_secret_guardian') unlockAchievement('ach_secret_vault');
      const lore = LORE_MEMORIES[loreId];
      setProgress((prev) => {
        if (prev.collectedLore.includes(loreId)) return prev;
        const updated: SavedProgress = {
          ...prev,
          collectedLore: [...prev.collectedLore, loreId],
        };
        updated.mission = deriveActiveMission(updated);
        saveProgressToSlot(updated);
        return updated;
      });
      if (lore) {
        setDialogue({
          showErenShop: false,
          lines: [
            {
              speaker: lore.title,
              portrait: 'nox',
              expression: 'somber',
              text: lore.text,
            },
          ],
        });
      }
    },
    [unlockAchievement, saveProgressToSlot]
  );

  const handleInspectClue = useCallback(
    (clueId: string, traceId?: string) => {
      const clue = CLUES_CATALOG[clueId];
      setProgress((prev) => {
        const prevClues = prev.discoveredClues ?? [];
        const prevTraces = prev.inspectedTraces ?? [];
        const nextClues = prevClues.includes(clueId) ? prevClues : [...prevClues, clueId];
        const nextTraces =
          traceId && !prevTraces.includes(traceId) ? [...prevTraces, traceId] : prevTraces;
        const updated: SavedProgress = {
          ...prev,
          discoveredClues: nextClues,
          inspectedTraces: nextTraces,
        };
        updated.mission = deriveActiveMission(updated);
        saveProgressToSlot(updated);
        return updated;
      });
      if (clue) {
        const towerUnlocked =
          clueId === 'clue_p1_tower_eren' &&
          (progress.defeatedPhase1RootGuardian || progress.phase2Unlocked);
        setDialogue({
          showErenShop: false,
          lines: [
            {
              speaker: clue.title,
              portrait: 'memory',
              expression: 'somber',
              text: clue.text,
              choices: towerUnlocked
                ? [
                    {
                      label: 'Seguir para a Fase 2 — Jardins dos Esporos',
                      consequenceId: 'enter_phase_2_spores',
                    },
                    {
                      label: 'Permanecer na Torre do Cartógrafo',
                      consequenceId: 'stay_forest_explore',
                    },
                  ]
                : undefined,
            },
          ],
        });
      }
    },
    [saveProgressToSlot, progress.defeatedPhase1RootGuardian, progress.phase2Unlocked]
  );

  const handleInspectLockedGate = useCallback(
    (
      flag:
        | 'ruinsGateOpen'
        | 'cathedralGateOpen'
        | 'defeatedAbyssKing'
        | 'towerShortcutOpen'
        | 'minesLiftOpen'
        | 'sunkenGateOpen'
    ) => {
      if (flag === 'defeatedAbyssKing') {
        showToast('Passagem leste selada pelo poder do Rei do Abismo. Derrote-o para avançar.');
        return;
      }
      if (flag === 'towerShortcutOpen' || flag === 'minesLiftOpen' || flag === 'sunkenGateOpen') {
        showToast('Portão de atalho trancado por dentro. Encontre a alavanca correspondente.');
        return;
      }
      const clueId =
        flag === 'ruinsGateOpen' ? 'clue_ruins_sealed_gate' : 'clue_cathedral_throne_seal';
      setProgress((prev) => {
        const prevClues = prev.discoveredClues ?? [];
        if (prevClues.includes(clueId)) return prev;
        const updated: SavedProgress = {
          ...prev,
          discoveredClues: [...prevClues, clueId],
        };
        updated.mission = deriveActiveMission(updated);
        saveProgressToSlot(updated);
        return updated;
      });
      showToast(
        flag === 'ruinsGateOpen'
          ? 'Portão Antigo trancado. Examine o Mecanismo Antigo nas ruínas.'
          : 'Portão Antigo da Catedral selado. Examine o Pedestal ao lado.'
      );
    },
    [saveProgressToSlot, showToast]
  );

  const handleActivateMechanism = useCallback(
    (
      mechId: string,
      kind: 'ancient_gear' | 'cathedral_altar' | 'corruption_core' | 'sanctuary_bell' | 'mine_elevator' | 'abyss_seal',
      guardiansAlive: boolean
    ) => {
      if (mechId === 'mech_abyss_bell') {
        if (!progress.defeatedSunkenWarden && guardiansAlive) {
          showToast('Derrote o Carcereiro das Águas antes de despertar o Sino Submerso.');
          return;
        }
        unlockAchievement('ach_sunken_city');
        setProgress((prev) => {
          const updated: SavedProgress = {
            ...prev,
            vesperaQuestDone: true,
            sunkenGateOpen: true,
            fragments: prev.fragments + 30,
          };
          updated.mission = deriveActiveMission(updated);
          saveProgressToSlot(updated);
          return updated;
        });
        showToast('Sino Submerso ressoou! (+30 Fragmentos) Volte até Vespera nos Aquedutos.');
        setDialogue({
          showErenShop: false,
          lines: [
            {
              speaker: 'Sino Submerso de Vespera',
              portrait: 'vespera',
              expression: 'wise',
              text: 'Um som límpido atravessa as águas profundas da Cidade Afundada. As marés do Santuário recuam em reverência e o selo de Vespera desperta.',
            },
          ],
        });
        return;
      }

      if (kind === 'sanctuary_bell') {
        if (!progress.mothPuzzleSolved) {
          showToast('Toque as quatro campânulas luminosas na ordem vista no Lago dos Reflexos.');
        }
        return;
      }

      if (kind === 'corruption_core') {
        if (guardiansAlive) {
          showToast('Derrote todos os guardiões das raízes antes de purificar o Núcleo!');
          return;
        }
        unlockAchievement('ach_forest_purified');
        setProgress((prev) => {
          const prevClues = prev.discoveredClues ?? [];
          const nextClues = prevClues.includes('clue_forest_purified')
            ? prevClues
            : [...prevClues, 'clue_forest_purified'];
          const updated: SavedProgress = {
            ...prev,
            forestPurified: true,
            hasRootRune: true,
            discoveredClues: nextClues,
          };
          updated.mission = deriveActiveMission(updated);
          saveProgressToSlot(updated);
          return updated;
        });
        showToast('Floresta Corrompida purificada! Obtida: Runa das Raízes Antigas.');
        setDialogue({
          showErenShop: false,
          lines: [
            {
              speaker: 'Despertar das Raízes',
              portrait: 'nox',
              expression: 'wise',
              text: 'O Núcleo Corrompido se desfaz em luz lilás! A névoa pesada da floresta recua, as criaturas voltam a voar livremente e uma Runa das Raízes Antigas repousa em suas mãos.',
            },
          ],
        });
        return;
      }

      if (kind === 'ancient_gear') {
        setProgress((prev) => {
          const prevClues = prev.discoveredClues ?? [];
          const nextClues = prevClues.includes('clue_ruins_sealed_gate')
            ? prevClues
            : [...prevClues, 'clue_ruins_sealed_gate'];
          if (!prev.hasRootRune) {
            const updated: SavedProgress = { ...prev, discoveredClues: nextClues };
            updated.mission = deriveActiveMission(updated);
            saveProgressToSlot(updated);
            return updated;
          }
          const updated: SavedProgress = {
            ...prev,
            ruinsGateOpen: true,
            discoveredClues: nextClues,
          };
          updated.mission = deriveActiveMission(updated);
          saveProgressToSlot(updated);
          return updated;
        });

        if (!progress.hasRootRune) {
          setDialogue({
            showErenShop: false,
            lines: [
              {
                speaker: 'Mecanismo Antigo das Ruínas',
                portrait: 'memory',
                expression: 'somber',
                text: 'As engrenagens de pedra estão imóveis. Um encaixe rúnico no centro aguarda a Runa das Raízes das profundezas da Floresta Corrompida.',
              },
            ],
          });
        } else {
          showToast('Mecanismo Antigo ativado! O Portão das Ruínas se abriu para a Ponte do Abismo.');
          setDialogue({
            showErenShop: false,
            lines: [
              {
                speaker: 'Mecanismo Antigo das Ruínas',
                portrait: 'nox',
                expression: 'wise',
                text: 'A Runa das Raízes encaixa-se no mecanismo. Correntes antigas se erguem e o Portão Antigo para a Ponte do Abismo abre-se a leste!',
              },
            ],
          });
        }
        return;
      }

      if (kind === 'cathedral_altar') {
        const hasSentinelSeal = Boolean(progress.defeatedBoss);
        const loreCount = progress.collectedLore.length;

        setProgress((prev) => {
          const prevClues = prev.discoveredClues ?? [];
          const nextClues = prevClues.includes('clue_cathedral_throne_seal')
            ? prevClues
            : [...prevClues, 'clue_cathedral_throne_seal'];
          const canOpen = Boolean(prev.defeatedBoss) && prev.collectedLore.length >= 2;
          const updated: SavedProgress = {
            ...prev,
            discoveredClues: nextClues,
            cathedralGateOpen: canOpen ? true : prev.cathedralGateOpen,
          };
          updated.mission = deriveActiveMission(updated);
          saveProgressToSlot(updated);
          return updated;
        });

        if (!hasSentinelSeal) {
          setDialogue({
            showErenShop: false,
            lines: [
              {
                speaker: 'Pedestal do Portão Antigo',
                portrait: 'memory',
                expression: 'somber',
                text: 'O selo permanece trancado enquanto o Sentinela Corrompido guardar o Átrio da Catedral.',
              },
            ],
          });
        } else if (loreCount < 2) {
          setDialogue({
            showErenShop: false,
            lines: [
              {
                speaker: 'Pedestal do Portão Antigo',
                portrait: 'memory',
                expression: 'somber',
                text: `O Selo do Sentinela desperta o pedestal, mas o Portão Antigo exige ao menos 2 Memórias Antigas do reino para ceder (coletadas: ${loreCount}/2). Explore os altares e passagens secretas do Vale.`,
              },
            ],
          });
        } else {
          showToast('Portão Antigo da Catedral aberto! O Salão do Trono aguarda.');
          setDialogue({
            showErenShop: false,
            lines: [
              {
                speaker: 'Portão Antigo da Catedral',
                portrait: 'nox',
                expression: 'wise',
                text: 'O Selo do Sentinela e as Memórias de Nymora ressoam em uníssono. O colossal Portão Antigo se abre rumo ao Salão do Trono do Abismo.',
              },
            ],
          });
        }
      }
    },
    [
      progress.hasRootRune,
      progress.defeatedBoss,
      progress.defeatedSunkenWarden,
      progress.collectedLore.length,
      progress.mothPuzzleSolved,
      saveProgressToSlot,
      showToast,
      unlockAchievement,
    ]
  );

  const handlePinQuest = useCallback(
    (questId: string) => {
      setProgress((prev) => {
        const updated: SavedProgress = { ...prev, activeQuestId: questId };
        updated.mission = deriveActiveMission(updated);
        saveProgressToSlot(updated);
        return updated;
      });
      showToast('Missão fixada no HUD.');
    },
    [saveProgressToSlot, showToast]
  );

  const handleSaveAtLantern = useCallback(
    (roomId: string, x: number, y: number, label: string) => {
      setProgress((prev) => {
        const maxHp = 5 + (prev.maxHpBonus ?? 0);
        const saved: SavedProgress = {
          ...prev,
          roomId,
          spawnX: x,
          spawnY: y,
          checkpointRoomId: roomId,
          checkpointX: x,
          checkpointY: y,
          hp: maxHp,
          energy: Math.max(prev.energy ?? 60, 65),
          savedAt: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
        };
        saveProgressToSlot(saved);
        return saved;
      });
      showToast(`Progresso salvo em ${label}. Vida restaurada.`);
    },
    [showToast, saveProgressToSlot]
  );

  const handleTalkToEren = useCallback(() => {
    const firstTime = !progress.talkedToEren;
    unlockAchievement('ach_cartographer');

    if (firstTime) {
      setProgress((prev) => {
        const prevClues = prev.discoveredClues ?? [];
        const addedClues = ['clue_eren_creatures', 'clue_ruins_sealed_gate'].filter(
          (id) => !prevClues.includes(id)
        );
        const updated: SavedProgress = {
          ...prev,
          talkedToEren: true,
          hasMap: true,
          discoveredClues: [...prevClues, ...addedClues],
        };
        updated.mission = deriveActiveMission(updated);
        saveProgressToSlot(updated);
        return updated;
      });
    }

    const erenChoices: DialogueChoice[] = [
      {
        label:
          progress.forestPurified && !progress.erenCreatureRewardClaimed
            ? 'Purifiquei a Floresta Corrompida! As criaturas estão voltando.'
            : !progress.ruinsGateOpen
            ? 'Como abro o Mecanismo Antigo e o Portão das Ruínas?'
            : 'Quem sou eu? O que viu na chama da minha lanterna?',
        consequenceId:
          progress.forestPurified && !progress.erenCreatureRewardClaimed
            ? 'eren_creature_report'
            : !progress.ruinsGateOpen
            ? 'eren_ask_mechanism'
            : 'eren_ask_origin',
        nextLines:
          progress.forestPurified && !progress.erenCreatureRewardClaimed
            ? [
                {
                  speaker: 'Eren',
                  portrait: 'eren',
                  expression: 'surprised',
                  text: 'Veja! Os vaga-lumes lilás voltaram até as ruínas... Você purificou o Núcleo na Gruta das Raízes!',
                },
                {
                  speaker: 'Eren',
                  portrait: 'eren',
                  expression: 'wise',
                  text: 'Pegue estes Fragmentos que guardei (+25 Fragmentos). Agora use a Runa das Raízes no Mecanismo Antigo à direita para destrancar a Ponte do Abismo.',
                },
              ]
            : !progress.ruinsGateOpen
            ? [
                {
                  speaker: 'Eren',
                  portrait: 'eren',
                  expression: 'somber',
                  text: 'O Portão Antigo a leste trancou-se quando a corrupção desceu às raízes. Sem a Runa das Raízes Antigas, suas engrenagens não giram.',
                },
                {
                  speaker: 'Eren',
                  portrait: 'eren',
                  expression: 'wise',
                  text: 'Investigue o poço central da Passagem dos Cristais para descer à Floresta Corrompida — e aproveite para descobrir por que as criaturas sumiram de lá.',
                },
              ]
            : [
                {
                  speaker: 'Eren',
                  portrait: 'eren',
                  expression: 'somber',
                  text: 'Essa chama violeta pertencia aos Antigos Vigias do Reino... Eles selavam suas próprias memórias para proteger o trono do Abismo.',
                },
                {
                  speaker: 'Eren',
                  portrait: 'eren',
                  expression: 'wise',
                  text: progress.erenGiftClaimed
                    ? 'Sua resposta aguarda além da Catedral. Não tema o que a escuridão lembrar.'
                    : 'Guarde este pequeno cristal que encontrei nas ruínas (+6 Fragmentos). Ele pode despertar algo em você.',
                },
              ],
      },
      {
        label: 'Mostre-me o mapa e os aprimoramentos de lâmina.',
        consequenceId: 'eren_open_shop',
        openShop: true,
      },
      !progress.defeatedBoss
        ? {
            label: 'O que devo esperar além da Ponte do Abismo?',
            consequenceId: 'eren_warn_sentinel',
            nextLines: [
              {
                speaker: 'Eren',
                portrait: 'eren',
                expression: 'surprised',
                text: 'A ponte leva à Catedral das Memórias. Seu Átrio é vigiado pelo Sentinela Corrompido — observe seus ombros antes do Golpe das Cinzas e da Investida Sombria.',
              },
              {
                speaker: 'Eren',
                portrait: 'eren',
                expression: 'wise',
                text: 'Também dizem que o Portão Antigo do Trono exige antigas memórias de Nymora além do selo do guardião. Não ignore as passagens secretas pelo caminho.',
              },
            ],
          }
        : {
            label: 'Derrotei o Sentinela Corrompido. E quanto ao Portão Antigo?',
            consequenceId: 'eren_warn_king',
            nextLines: [
              {
                speaker: 'Eren',
                portrait: 'eren',
                expression: 'somber',
                text: 'Então o Sentinela finalmente encontrou descanso... Se o Portão Antigo da Catedral ainda resistir, examine o pedestal ao lado e reúna ao menos duas Memórias Antigas do reino.',
              },
              {
                speaker: 'Eren',
                portrait: 'eren',
                expression: 'wise',
                text: 'Lá dentro aguarda o Rei do Abismo. Se sua coroa partida despertar a segunda fúria, use as plataformas elevadas para escapar dos pilares de sombra.',
              },
            ],
          },
    ];

    setDialogue({
      showErenShop: true,
      lines: firstTime
        ? [
            {
              speaker: 'Eren',
              portrait: 'eren',
              expression: 'surprised',
              text: '...Ah, um viajante. Faz tempo que não vejo alguém com uma máscara por estas terras.',
            },
            {
              speaker: 'Eren',
              portrait: 'eren',
              expression: 'somber',
              text: 'O Portão Antigo à direita está selado, e criaturas inteiras vêm desaparecendo na Floresta Corrompida abaixo das escavações.',
            },
            {
              speaker: 'Eren',
              portrait: 'eren',
              expression: 'wise',
              text: 'Tome meu Mapa de Nymora para guiá-lo entre regiões descobertas e desconhecidas. Registrei tudo no seu Diário [L]. Como posso ajudar?',
              choices: erenChoices,
            },
          ]
        : [
            {
              speaker: 'Eren',
              portrait: 'eren',
              expression: 'wise',
              text: 'A lanterna ainda arde forte, viajante. Em que posso auxiliá-lo agora?',
              choices: erenChoices,
            },
          ],
    });
  }, [
    progress.talkedToEren,
    progress.defeatedBoss,
    progress.erenGiftClaimed,
    progress.forestPurified,
    progress.erenCreatureRewardClaimed,
    progress.ruinsGateOpen,
    unlockAchievement,
    saveProgressToSlot,
  ]);

  const handleToggleRootSwitch = useCallback(
    (switchId: string) => {
      setProgress((prev) => {
        const cur = prev.rootSwitchesOpen ?? [];
        const isOpen = cur.includes(switchId);
        const nextSwitches = isOpen ? cur.filter((id) => id !== switchId) : [...cur, switchId];
        const updated: SavedProgress = {
          ...prev,
          rootSwitchesOpen: nextSwitches,
        };
        updated.mission = deriveActiveMission(updated);
        saveProgressToSlot(updated);
        return updated;
      });
    },
    [saveProgressToSlot]
  );

  const handleSolveMothPuzzle = useCallback(() => {
    unlockAchievement('ach_moth_sanctuary');
    setProgress((prev) => {
      if (prev.mothPuzzleSolved) return prev;
      const prevClues = prev.discoveredClues ?? [];
      const nextClues = prevClues.includes('clue_moth_melody')
        ? prevClues
        : [...prevClues, 'clue_moth_melody'];
      const updated: SavedProgress = {
        ...prev,
        mothPuzzleSolved: true,
        discoveredClues: nextClues,
      };
      updated.mission = deriveActiveMission(updated);
      saveProgressToSlot(updated);
      return updated;
    });
    showToast('Melodia do Santuário completa! O cofre das Mariposas foi destrancado.');
    setDialogue({
      showErenShop: false,
      lines: [
        {
          speaker: 'Santuário das Mariposas',
          portrait: 'nox',
          expression: 'wise',
          text: 'As quatro campânulas ecoam em harmonia perfeita. Centenas de mariposas lilases erguem-se juntas e destrancam o baú sagrado no terraço superior leste!',
        },
      ],
    });
  }, [unlockAchievement, saveProgressToSlot, showToast]);

  const handleHearEcho = useCallback(
    (whisperId: string) => {
      setProgress((prev) => {
        const cur = prev.echoesHeard ?? [];
        if (cur.includes(whisperId)) return prev;
        const updated: SavedProgress = {
          ...prev,
          echoesHeard: [...cur, whisperId],
        };
        saveProgressToSlot(updated);
        return updated;
      });
    },
    [saveProgressToSlot]
  );

  const handleTalkToMiral = useCallback(() => {
    const firstTime = !progress.talkedToMiral;
    const hasVillageLetters = progress.collectedLore.includes('lore_silenced_village');

    if (firstTime) {
      setProgress((prev) => {
        const prevClues = prev.discoveredClues ?? [];
        const nextClues = prevClues.includes('clue_miral_warning')
          ? prevClues
          : [...prevClues, 'clue_miral_warning'];
        const updated: SavedProgress = {
          ...prev,
          talkedToMiral: true,
          discoveredClues: nextClues,
        };
        updated.mission = deriveActiveMission(updated);
        saveProgressToSlot(updated);
        return updated;
      });
    }

    const miralChoices: DialogueChoice[] = [];

    if (hasVillageLetters && !progress.miralQuestDone) {
      miralChoices.push({
        label: 'Encontrei as Cartas da Vila Silenciada no telhado em ruínas.',
        consequenceId: 'miral_deliver_letters',
        nextLines: [
          {
            speaker: 'Miral, a Tecelã de Ecos',
            portrait: 'miral',
            expression: 'surprised',
            text: 'Você realmente recuperou os nomes que deixamos nas soleiras... Veja o selo no verso do pergaminho.',
          },
          {
            speaker: 'Miral, a Tecelã de Ecos',
            portrait: 'miral',
            expression: 'wise',
            text: 'Antes de a floresta calar, alguém com uma lanterna igual à sua caminhou sob a Árvore Ancestral. Leve estes Fragmentos (+35) e liberte A Mãe dos Ecos de sua própria dor.',
          },
        ],
      });
    }

    miralChoices.push(
      {
        label: 'Quem é A Mãe dos Ecos na Árvore Ancestral?',
        consequenceId: 'miral_ask_mother',
        nextLines: [
          {
            speaker: 'Miral, a Tecelã de Ecos',
            portrait: 'miral',
            expression: 'somber',
            text: 'Ela nasceu para acolher as lembranças dos moradores quando temíamos o esquecimento. Mas absorveu tantas vozes alheias que perdeu a própria identidade.',
          },
          {
            speaker: 'Miral, a Tecelã de Ecos',
            portrait: 'miral',
            expression: 'wise',
            text: 'Se sua lanterna cruzar o coração da Árvore Ancestral a leste, prepare-se para três despertares da floresta.',
          },
        ],
      },
      {
        label: 'O que aconteceu com os moradores desta vila?',
        consequenceId: 'miral_ask_village',
        nextLines: [
          {
            speaker: 'Miral, a Tecelã de Ecos',
            portrait: 'miral',
            expression: 'somber',
            text: 'Os ecos que você ouve pelas casas não são fantasmas comuns — são fragmentos de conversa gravados pela seiva enquanto os habitantes se desfaziam em silêncio.',
          },
          {
            speaker: 'Miral, a Tecelã de Ecos',
            portrait: 'miral',
            expression: 'neutral',
            text: progress.miralQuestDone
              ? 'Graças às cartas que trouxe, ao menos os nomes da vila não se apagarão.'
              : 'No telhado acima das ruínas, um Fungus Ancião guarda o baú com as cartas finais da vila. Se puder trazê-las até mim, serei grata.',
          },
        ],
      }
    );

    setDialogue({
      showErenShop: false,
      lines: firstTime
        ? [
            {
              speaker: 'Miral, a Tecelã de Ecos',
              portrait: 'miral',
              expression: 'surprised',
              text: 'Uma lanterna... e passos que não pertencem a um eco repetido. Você veio da Floresta Corrompida?',
            },
            {
              speaker: 'Miral, a Tecelã de Ecos',
              portrait: 'miral',
              expression: 'somber',
              text: 'Sou Miral. Fico nesta soleira para impedir que os últimos nomes da Vila Silenciada se dissolvam na névoa.',
              choices: miralChoices,
            },
          ]
        : [
            {
              speaker: 'Miral, a Tecelã de Ecos',
              portrait: 'miral',
              expression: 'wise',
              text: 'As árvores ainda sussurram ao redor da vila, pequeno viajante. O que deseja saber?',
              choices: miralChoices,
            },
          ],
    });
  }, [progress.talkedToMiral, progress.collectedLore, progress.miralQuestDone, saveProgressToSlot]);

  const handleTalkToVespera = useCallback(() => {
    const firstTime = !progress.talkedToVespera;
    if (firstTime) {
      setProgress((prev) => {
        const prevClues = prev.discoveredClues ?? [];
        const nextClues = prevClues.includes('clue_vespera_bells')
          ? prevClues
          : [...prevClues, 'clue_vespera_bells'];
        const updated: SavedProgress = {
          ...prev,
          talkedToVespera: true,
          discoveredClues: nextClues,
        };
        updated.mission = deriveActiveMission(updated);
        saveProgressToSlot(updated);
        return updated;
      });
    }

    const choices: DialogueChoice[] = [
      {
        label: progress.vesperaQuestDone
          ? 'O Sino Submerso voltou a ressoar no Santuário.'
          : 'Como alcanço o Santuário Submerso e o Sino?',
        consequenceId: progress.vesperaQuestDone ? 'vespera_bell_report' : 'vespera_ask_bell',
        nextLines: progress.vesperaQuestDone
          ? [
              {
                speaker: 'Vespera',
                portrait: 'vespera',
                expression: 'wise',
                text: 'Eu ouvi a nota dourada subir pelas colunas dos aquedutos! As correntes abaixo foram acalmadas e a passagem oeste rumo ao Abismo agora está livre.',
              },
            ]
          : [
              {
                speaker: 'Vespera',
                portrait: 'vespera',
                expression: 'somber',
                text: 'Desça pelo poço aberto à direita desta plataforma. Lá embaixo o Carcereiro das Águas guarda o Sino Submerso de Vespera — derrote-o e toque o sino.',
              },
            ],
      },
      {
        label: 'O que há no Abismo abaixo da Cidade Afundada?',
        consequenceId: 'vespera_ask_abyss',
        nextLines: [
          {
            speaker: 'Vespera',
            portrait: 'vespera',
            expression: 'somber',
            text: 'A Fenda do Abismo liga nossas águas às Forjas Esquecidas de Kael. Mas cuidado: sem a Chama Reveladora [T], pontes inteiras no Abismo permanecem invisíveis.',
          },
        ],
      },
    ];

    setDialogue({
      showErenShop: false,
      lines: [
        {
          speaker: 'Vespera, Guardiã dos Sinos',
          portrait: 'vespera',
          expression: firstTime ? 'surprised' : 'wise',
          text: firstTime
            ? 'Uma chama seca sob os aquedutos submersos... Faz eras desde que alguém caminhou além dos Jardins dos Esporos.'
            : 'As águas ainda guardam o eco de cada passo em Nymora, viajante.',
          choices,
        },
      ],
    });
  }, [progress.talkedToVespera, progress.vesperaQuestDone, saveProgressToSlot]);

  const handleTalkToKael = useCallback(() => {
    const firstTime = !progress.talkedToKael;
    if (firstTime) {
      setProgress((prev) => {
        const prevClues = prev.discoveredClues ?? [];
        const nextClues = prevClues.includes('clue_kael_forges')
          ? prevClues
          : [...prevClues, 'clue_kael_forges'];
        const updated: SavedProgress = {
          ...prev,
          talkedToKael: true,
          discoveredClues: nextClues,
        };
        updated.mission = deriveActiveMission(updated);
        saveProgressToSlot(updated);
        return updated;
      });
    }

    const choices: DialogueChoice[] = [];
    if (progress.defeatedExcavatorColossus && !progress.kaelQuestDone) {
      choices.push({
        label: 'Derrotei o Colosso Escavador e despertei a Chama Reveladora.',
        consequenceId: 'kael_deliver_reward',
        nextLines: [
          {
            speaker: 'Kael, Ferreiro das Profundezas',
            portrait: 'kael',
            expression: 'surprised',
            text: 'Você realmente silenciou aquela máquina amaldiçoada! Pegue estes Fragmentos forjados (+40) — e use [T] para revelar o que os engenheiros antigos ocultaram no Abismo.',
          },
        ],
      });
    }
    choices.push({
      label: 'Para que serve a Chama Reveladora nestas minas?',
      consequenceId: 'kael_ask_lantern',
      nextLines: [
        {
          speaker: 'Kael, Ferreiro das Profundezas',
          portrait: 'kael',
          expression: 'wise',
          text: 'Nossas pontes de cristal branco foram veladas para esconder os cofres da forja e a travessia do Abismo. Pressione [T] sempre que avistar contornos espectrais no ar!',
        },
      ],
    });

    setDialogue({
      showErenShop: false,
      lines: [
        {
          speaker: 'Kael, Ferreiro das Profundezas',
          portrait: 'kael',
          expression: firstTime ? 'surprised' : 'neutral',
          text: firstTime
            ? 'Ha! Mais uma máscara errante descendo pelo poço das minas. Cuidado adiante — o Colosso Escavador ainda patrulha o Altar da Chama Reveladora.'
            : 'Mantenha sua lâmina firme, pequeno viajante. O metal das profundezas nunca mente.',
          choices,
        },
      ],
    });
  }, [progress.talkedToKael, progress.defeatedExcavatorColossus, progress.kaelQuestDone, saveProgressToSlot]);

  const handleTalkToTriss = useCallback(() => {
    const firstTime = !progress.talkedToTriss;
    const inLibrary = progress.roomId === 'p1_library';

    if (firstTime) {
      setProgress((prev) => {
        const updated: SavedProgress = {
          ...prev,
          talkedToTriss: true,
        };
        updated.mission = deriveActiveMission(updated);
        saveProgressToSlot(updated);
        return updated;
      });
    }

    const trissChoices: DialogueChoice[] = [
      {
        label: 'Por que você segue os passos de Eren?',
        consequenceId: 'triss_ask_eren',
        nextLines: [
          {
            speaker: 'Triss',
            portrait: 'triss',
            expression: 'wise',
            text: 'Eren desenhava mapas do que outros preferiam esquecer. Suas páginas levam até a Torre do Cartógrafo — e se alguém precisa encontrar a verdade sob as raízes, que seja você.',
          },
        ],
      },
      {
        label: 'O que guarda a Torre do Cartógrafo?',
        consequenceId: 'triss_ask_tower',
        nextLines: [
          {
            speaker: 'Triss',
            portrait: 'triss',
            expression: 'somber',
            text: 'As nuvens da torre obedecem ao Colosso Esquecido. Vença o Aracnídeo de Cristal, o Espectro do Sino e a Sentinela Rúnica antes de subir ao cume.',
          },
        ],
      },
    ];

    setDialogue({
      showErenShop: false,
      showKuroShop: false,
      lines: [
        {
          speaker: 'Triss',
          portrait: 'triss',
          expression: firstTime ? 'surprised' : 'wise',
          text: inLibrary
            ? 'Estes arquivos guardam o que restou das anotações de Eren. Procure nos patamares superiores antes que os ecos se dispersem.'
            : firstTime
            ? 'Poucos despertam com uma chama violeta tão firme. Sou Triss — se pretende atravessar o Vilarejo Abandonado e o Caminho Antigo, não confie na pressa.'
            : 'As ruínas ainda respondem a quem observa com calma. Continue firme, portador da lanterna.',
          choices: trissChoices,
        },
      ],
    });
  }, [progress.talkedToTriss, progress.roomId, saveProgressToSlot]);

  const handleTalkToKuro = useCallback(() => {
    const firstTime = !progress.talkedToKuro;
    const inLake = progress.roomId === 'p1_memory_lake';

    if (firstTime) {
      setProgress((prev) => {
        const updated: SavedProgress = {
          ...prev,
          talkedToKuro: true,
        };
        updated.mission = deriveActiveMission(updated);
        saveProgressToSlot(updated);
        return updated;
      });
    }

    setDialogue({
      showErenShop: false,
      showKuroShop: true,
      lines: [
        {
          speaker: 'Kuro, Mercador das Sombras',
          portrait: 'kuro',
          expression: firstTime ? 'surprised' : 'wise',
          text: inLake
            ? 'Até as carpas deste lago guardam segredos antigos. Minha mochila ainda tem Ecos Arcanos, espaços de relíquia e têmperas de lâmina para você.'
            : firstTime
            ? 'Silêncio, viajante. Sou Kuro — troco Ecos Arcanos, melhorias de espada e pigmentos raros por Fragmentos de Memória. Use a Loja de Kuro acima quando quiser.'
            : 'Boas escolhas prolongam a chama. Confira minha mochila na aba Loja de Kuro acima.',
        },
      ],
    });
  }, [progress.talkedToKuro, progress.roomId, saveProgressToSlot]);

  const handleSelectDialogueChoice = useCallback(
    (choice: DialogueChoice) => {
      if (choice.consequenceId === 'eren_creature_report' && !progress.erenCreatureRewardClaimed) {
        setProgress((prev) => {
          const prevClues = prev.discoveredClues ?? [];
          const nextClues = prevClues.includes('clue_secret_passages')
            ? prevClues
            : [...prevClues, 'clue_secret_passages'];
          const updated: SavedProgress = {
            ...prev,
            fragments: prev.fragments + 25,
            erenCreatureRewardClaimed: true,
            discoveredClues: nextClues,
          };
          updated.mission = deriveActiveMission(updated);
          saveProgressToSlot(updated);
          return updated;
        });
        showToast('Missão concluída com Eren: +25 Fragmentos de Memória!');
      }

      if (choice.consequenceId === 'miral_deliver_letters' && !progress.miralQuestDone) {
        setProgress((prev) => {
          const updated: SavedProgress = {
            ...prev,
            fragments: prev.fragments + 35,
            miralQuestDone: true,
          };
          updated.mission = deriveActiveMission(updated);
          saveProgressToSlot(updated);
          return updated;
        });
        showToast('Missão de Miral concluída: +35 Fragmentos de Memória!');
      }

      if (choice.consequenceId === 'kael_deliver_reward' && !progress.kaelQuestDone) {
        unlockAchievement('ach_silence_mines');
        setProgress((prev) => {
          const updated: SavedProgress = {
            ...prev,
            fragments: prev.fragments + 40,
            kaelQuestDone: true,
          };
          updated.mission = deriveActiveMission(updated);
          saveProgressToSlot(updated);
          return updated;
        });
        showToast('Recompensa de Kael: +40 Fragmentos de Memória!');
      }

      if (choice.consequenceId === 'eren_ask_origin' && !progress.erenGiftClaimed) {
        setProgress((prev) => {
          const nextLore = prev.collectedLore.includes('lore_awakening')
            ? prev.collectedLore
            : [...prev.collectedLore, 'lore_awakening'];
          const updated: SavedProgress = {
            ...prev,
            fragments: prev.fragments + 6,
            erenGiftClaimed: true,
            collectedLore: nextLore,
          };
          updated.mission = deriveActiveMission(updated);
          saveProgressToSlot(updated);
          return updated;
        });
        showToast('Eren entregou +6 Fragmentos de Memória.');
      }

      if (choice.consequenceId === 'ending_free_memories' || choice.consequenceId === 'ending_seal_abyss') {
        const chosen: 'free_memories' | 'seal_abyss' =
          choice.consequenceId === 'ending_free_memories' ? 'free_memories' : 'seal_abyss';
        setProgress((prev) => {
          const updated: SavedProgress = {
            ...prev,
            defeatedAbyssKing: true,
            endingChoice: chosen,
          };
          updated.mission = deriveActiveMission(updated);
          saveProgressToSlot(updated);
          return updated;
        });
        setDialogue({
          showErenShop: false,
          lines: [
            {
              speaker: 'Coroa do Abismo',
              portrait: 'nox',
              expression: 'surprised',
              text:
                chosen === 'free_memories'
                  ? 'As memórias aprisionadas erguem-se em feixes lilases pelo Salão do Trono. Atrás do Trono, raízes antigas rompem o selo leste e revelam um novo caminho.'
                  : 'A chama azul da sua lanterna absorve o peso do Abismo. Atrás do Trono, o selo antigo cede e revela uma passagem rumo às florestas esquecidas.',
            },
            {
              speaker: 'Eren (Eco da Lanterna)',
              portrait: 'eren',
              expression: 'wise',
              text: 'Você superou a Primeira Fase — o Vale dos Esquecidos! Mas a história continua: além do Trono aguarda a Fase 02, a Floresta dos Ecos, onde novas criaturas e A Mãe dos Ecos aguardam.',
              choices: [
                {
                  label: 'Avançar para a Fase 02: Floresta dos Ecos',
                  consequenceId: 'enter_phase_2_forest',
                },
                {
                  label: 'Permanecer no Salão do Trono (seguir depois pela direita)',
                  consequenceId: 'stay_throne_open',
                },
              ],
            },
          ],
        });
        return;
      }

      if (choice.consequenceId === 'enter_phase_2_forest') {
        setDialogue(null);
        respawnTriggerRef.current?.('room_9', 135, 630);
        handleEnterRoom('room_9');
        showToast('Fase 02 iniciada: Floresta dos Ecos — Bosque das Vozes');
        return;
      }

      if (choice.consequenceId === 'enter_phase_2_spores') {
        setDialogue(null);
        setShowPhase2Transition(false);
        respawnTriggerRef.current?.('room_18', 270, 840);
        handleEnterRoom('room_18');
        showToast('Fase 02 iniciada: Jardins dos Esporos');
        return;
      }

      if (choice.consequenceId === 'stay_throne_open') {
        setDialogue(null);
        showToast('Passagem leste aberta atrás do Trono rumo à Floresta dos Ecos!');
        return;
      }

      if (choice.consequenceId === 'finish_phase_2_epilogue') {
        setDialogue(null);
        setPhase('VICTORY');
        return;
      }

      if (choice.consequenceId === 'stay_forest_explore') {
        setDialogue(null);
        return;
      }

      if (choice.openShop && dialogue) {
        setDialogue({
          showErenShop: true,
          showKuroShop: false,
          lines: [
            {
              speaker: 'Eren',
              portrait: 'eren',
              expression: 'wise',
              text: 'Traga seus Fragmentos de Memória e fortalecerei sua jornada. Clique em "Aprimoramentos" acima.',
            },
          ],
        });
        return;
      }

      if (choice.nextLines && choice.nextLines.length > 0) {
        setDialogue((prev) => ({
          showErenShop: prev?.showErenShop ?? false,
          showKuroShop: prev?.showKuroShop ?? false,
          lines: choice.nextLines!,
        }));
      } else {
        setDialogue(null);
      }
    },
    [
      progress.erenGiftClaimed,
      progress.erenCreatureRewardClaimed,
      progress.miralQuestDone,
      progress.kaelQuestDone,
      dialogue,
      handleEnterRoom,
      showToast,
      saveProgressToSlot,
      unlockAchievement,
    ]
  );

  const handleBuyAbility = useCallback(
    (abilityId: AbilityId, cost: number) => {
      if (abilityId === 'passo_eco') unlockAchievement('ach_echo_dash');
      setProgress((prev) => {
        if (prev.abilities.includes(abilityId) || prev.fragments < cost) return prev;
        audioEngine.playUnlock();
        const updated: SavedProgress = {
          ...prev,
          fragments: prev.fragments - cost,
          abilities: [...prev.abilities, abilityId],
        };
        saveProgressToSlot(updated);
        return updated;
      });
      showToast(`${ABILITIES_CATALOG[abilityId].name} desbloqueada!`);
    },
    [showToast, unlockAchievement, saveProgressToSlot]
  );

  const handleBuyEco = useCallback(
    (ecoId: EcoArcanoId, cost: number) => {
      const def = ECOS_CATALOG[ecoId];
      if (!def) return;
      setProgress((prev) => {
        const unlocked = prev.unlockedEcos ?? ['eco_chama_viva'];
        if (unlocked.includes(ecoId) || prev.fragments < cost) return prev;
        audioEngine.playUnlock();
        const equipped = prev.equippedEcos ?? [];
        const usedSlots = equipped.reduce((sum, id) => sum + (ECOS_CATALOG[id]?.slots ?? 1), 0);
        const maxSlots = prev.maxEcoSlots ?? 3;
        const autoEquip = usedSlots + def.slots <= maxSlots ? [...equipped, ecoId] : equipped;
        const updated: SavedProgress = {
          ...prev,
          fragments: prev.fragments - cost,
          unlockedEcos: [...unlocked, ecoId],
          equippedEcos: autoEquip,
        };
        saveProgressToSlot(updated);
        return updated;
      });
      showToast(`Eco Arcano adquirido: ${def.name}!`);
    },
    [saveProgressToSlot, showToast]
  );

  const handleBuyEcoSlot = useCallback(
    (cost: number) => {
      setProgress((prev) => {
        const curSlots = prev.maxEcoSlots ?? 3;
        if (curSlots >= 6 || prev.fragments < cost) return prev;
        audioEngine.playUnlock();
        const updated: SavedProgress = {
          ...prev,
          fragments: prev.fragments - cost,
          maxEcoSlots: curSlots + 1,
        };
        saveProgressToSlot(updated);
        return updated;
      });
      showToast('Novo encaixe de Eco Arcano liberado!');
    },
    [saveProgressToSlot, showToast]
  );

  const handleBuySwordUpgrade = useCallback(
    (targetLevel: 2 | 3, cost: number) => {
      setProgress((prev) => {
        const curLevel = prev.swordLevel ?? 1;
        if (curLevel !== targetLevel - 1 || prev.fragments < cost) return prev;
        audioEngine.playUnlock();
        const updated: SavedProgress = {
          ...prev,
          fragments: prev.fragments - cost,
          swordLevel: targetLevel,
        };
        saveProgressToSlot(updated);
        return updated;
      });
      showToast(`Lâmina forjada para Nível ${targetLevel}!`);
    },
    [saveProgressToSlot, showToast]
  );

  const handleBuySwordColor = useCallback(
    (colorId: BladeColorId, cost: number) => {
      const def = SWORD_COLORS[colorId];
      if (!def) return;
      setProgress((prev) => {
        const unlocked = prev.unlockedSwordColors ?? ['violet'];
        if (unlocked.includes(colorId) || prev.fragments < cost) return prev;
        audioEngine.playUnlock();
        const updated: SavedProgress = {
          ...prev,
          fragments: prev.fragments - cost,
          unlockedSwordColors: [...unlocked, colorId],
          swordColor: colorId,
        };
        saveProgressToSlot(updated);
        return updated;
      });
      showToast(`Cor de lâmina desbloqueada: ${def.name}!`);
    },
    [saveProgressToSlot, showToast]
  );

  const handleToggleEquipEco = useCallback(
    (ecoId: EcoArcanoId) => {
      const def = ECOS_CATALOG[ecoId];
      if (!def) return;
      let blocked = false;
      setProgress((prev) => {
        const unlocked = prev.unlockedEcos ?? ['eco_chama_viva'];
        if (!unlocked.includes(ecoId)) return prev;
        const equipped = prev.equippedEcos ?? [];
        if (equipped.includes(ecoId)) {
          const updated: SavedProgress = {
            ...prev,
            equippedEcos: equipped.filter((id) => id !== ecoId),
          };
          saveProgressToSlot(updated);
          return updated;
        }
        const usedSlots = equipped.reduce((sum, id) => sum + (ECOS_CATALOG[id]?.slots ?? 1), 0);
        const maxSlots = prev.maxEcoSlots ?? 3;
        if (usedSlots + def.slots > maxSlots) {
          blocked = true;
          return prev;
        }
        audioEngine.playChime(587.33);
        const updated: SavedProgress = {
          ...prev,
          equippedEcos: [...equipped, ecoId],
        };
        saveProgressToSlot(updated);
        return updated;
      });
      if (blocked) {
        showToast('Espaços de Eco insuficientes! Desequipe outro Eco ou amplie com Kuro.');
      }
    },
    [saveProgressToSlot, showToast]
  );

  const handleSelectSwordColor = useCallback(
    (colorId: BladeColorId) => {
      setProgress((prev) => {
        const unlocked = prev.unlockedSwordColors ?? ['violet'];
        if (!unlocked.includes(colorId)) return prev;
        const updated: SavedProgress = {
          ...prev,
          swordColor: colorId,
        };
        saveProgressToSlot(updated);
        return updated;
      });
      showToast(`Cor da lâmina alterada: ${SWORD_COLORS[colorId]?.name ?? colorId}`);
    },
    [saveProgressToSlot, showToast]
  );

  const handlePlayerDeath = useCallback(() => {
    setPhase('GAME_OVER');
  }, []);

  const handleRespawn = useCallback(() => {
    const rId = progress.checkpointRoomId ?? progress.roomId;
    const rx = progress.checkpointX ?? progress.spawnX;
    const ry = progress.checkpointY ?? progress.spawnY;
    setProgress((prev) => {
      const maxHp = 5 + (prev.maxHpBonus ?? 0);
      const updated: SavedProgress = {
        ...prev,
        roomId: rId,
        spawnX: rx,
        spawnY: ry,
        hp: maxHp,
        energy: 60,
      };
      saveProgressToSlot(updated);
      return updated;
    });
    setPhase('PLAYING');
    respawnTriggerRef.current?.(rId, rx, ry);
    showToast('Nox desperta novamente junto à luz da lanterna.');
  }, [
    progress.checkpointRoomId,
    progress.checkpointX,
    progress.checkpointY,
    progress.roomId,
    progress.spawnX,
    progress.spawnY,
    saveProgressToSlot,
    showToast,
  ]);

  const handleBossDefeated = useCallback(() => {
    unlockAchievement('ach_cathedral_seal');
    setProgress((prev) => {
      const updated: SavedProgress = {
        ...prev,
        defeatedBoss: true,
        fragments: prev.fragments + 25,
      };
      updated.mission = deriveActiveMission(updated);
      saveProgressToSlot(updated);
      return updated;
    });
    showToast('Sentinela Corrompido derrotado! Obtido: Selo do Sentinela (+25 Fragmentos)');
    setDialogue({
      showErenShop: false,
      lines: [
        {
          speaker: 'Sentinela Corrompido',
          portrait: 'memory',
          expression: 'somber',
          text: 'O selo... enfim cedeu. Leve minha marca ao Pedestal do Portão Antigo... e lembre do que foi enterrado no Trono.',
        },
        {
          speaker: 'Nox',
          portrait: 'nox',
          expression: 'wise',
          text: 'Você obteve o Selo do Sentinela. Examine o Pedestal diante do Portão Antigo à direita para descobrir como abri-lo.',
        },
      ],
    });
  }, [unlockAchievement, showToast, saveProgressToSlot]);

  const handleAbyssKingDefeated = useCallback(() => {
    unlockAchievement('ach_abyss_king');
    setProgress((prev) => {
      const updated: SavedProgress = {
        ...prev,
        defeatedAbyssKing: true,
        fragments: prev.fragments + 50,
      };
      saveProgressToSlot(updated);
      return updated;
    });

    setTimeout(() => {
      setDialogue({
        showErenShop: false,
        lines: [
          {
            speaker: 'Rei do Abismo',
            portrait: 'abyss_king',
            expression: 'somber',
            text: 'Sua lâmina... cortou a coroa que eu mesmo forjei no desespero. Agora você lembra, pequeno vigia?',
          },
          {
            speaker: 'Rei do Abismo',
            portrait: 'abyss_king',
            expression: 'neutral',
            text: 'Nymora teme esquecer, mas lembra apenas dor. O trono é seu. O que fará com os cristais do reino?',
            choices: [
              {
                label: 'Libertar as Memórias de Nymora para que o reino desperte.',
                consequenceId: 'ending_free_memories',
              },
              {
                label: 'Selar o Abismo eternamente na chama da sua lanterna.',
                consequenceId: 'ending_seal_abyss',
              },
            ],
          },
        ],
      });
    }, 900);
  }, [unlockAchievement, saveProgressToSlot]);

  const handleRootGuardianDefeated = useCallback(() => {
    unlockAchievement('ach_root_guardian');
    setProgress((prev) => {
      const updated: SavedProgress = {
        ...prev,
        defeatedRootGuardian: true,
        fragments: prev.fragments + 30,
      };
      updated.mission = deriveActiveMission(updated);
      saveProgressToSlot(updated);
      return updated;
    });
    showToast('Guardião das Raízes derrotado! (+30 Fragmentos de Memória)');
    setDialogue({
      showErenShop: false,
      lines: [
        {
          speaker: 'Nox',
          portrait: 'nox',
          expression: 'wise',
          text: 'As raízes colossais recuam em silêncio. Agora o Pulso de Raiz a leste permite abrir caminho até a Vila Silenciada e o Santuário acima.',
        },
      ],
    });
  }, [unlockAchievement, saveProgressToSlot, showToast]);

  const handleMotherOfEchoesDefeated = useCallback(() => {
    unlockAchievement('ach_mother_of_echoes');
    setProgress((prev) => {
      const nextLore = prev.collectedLore.includes('lore_first_root')
        ? prev.collectedLore
        : [...prev.collectedLore, 'lore_first_root'];
      const prevClues = prev.discoveredClues ?? [];
      const nextClues = prevClues.includes('clue_first_root')
        ? prevClues
        : [...prevClues, 'clue_first_root'];
      const updated: SavedProgress = {
        ...prev,
        defeatedMotherOfEchoes: true,
        hasFirstRootFragment: true,
        fragments: prev.fragments + 60,
        collectedLore: nextLore,
        discoveredClues: nextClues,
      };
      updated.mission = deriveActiveMission(updated);
      saveProgressToSlot(updated);
      return updated;
    });
    showToast('Fragmento da Primeira Raiz obtido! (+60 Fragmentos de Memória)');

    setTimeout(() => {
      setDialogue({
        showErenShop: false,
        lines: [
          {
            speaker: 'A Mãe dos Ecos',
            portrait: 'mother_echoes',
            expression: 'somber',
            text: 'Os ramos pesados enfim descansam... Quantas vozes carreguei até não ouvir mais o vento entre as folhas?',
          },
          {
            speaker: 'A Mãe dos Ecos',
            portrait: 'mother_echoes',
            expression: 'somber',
            text: '“Eu guardei tantas lembranças... que esqueci a minha própria.”',
          },
          {
            speaker: 'Fragmento da Primeira Raiz',
            portrait: 'nox',
            expression: 'surprised',
            text: 'Quando a seiva luminosa toca sua lanterna, Nox tem uma visão fugaz: diante da Árvore Ancestral intacta, uma figura encapuzada ergue uma lanterna exatamente igual à sua... antes de o mundo mergulhar no Abismo.',
          },
          {
            speaker: 'Nox',
            portrait: 'nox',
            expression: 'wise',
            text: 'Você obteve o Fragmento da Primeira Raiz. A Floresta dos Ecos agora respira livremente — deseja contemplar o epílogo da jornada até aqui ou continuar explorando Nymora?',
            choices: [
              {
                label: 'Concluir Crônica Atual (Ver Epílogo Final)',
                consequenceId: 'finish_phase_2_epilogue',
              },
              {
                label: 'Continuar explorando a Floresta dos Ecos e Nymora',
                consequenceId: 'stay_forest_explore',
              },
            ],
          },
        ],
      });
    }, 900);
  }, [unlockAchievement, saveProgressToSlot, showToast]);

  const handleMiniBossDefeated = useCallback(
    (
      bossType:
        | 'sunken_warden'
        | 'spore_matriarch'
        | 'excavator_colossus'
        | 'tower_sentinel'
        | 'abyss_vessel'
    ) => {
      const reward =
        bossType === 'abyss_vessel'
          ? 60
          : bossType === 'excavator_colossus' || bossType === 'tower_sentinel'
          ? 40
          : bossType === 'sunken_warden'
          ? 38
          : 36;

      if (bossType === 'sunken_warden') unlockAchievement('ach_sunken_city');
      if (bossType === 'spore_matriarch') unlockAchievement('ach_spore_gardens');
      if (bossType === 'excavator_colossus') unlockAchievement('ach_silence_mines');
      if (bossType === 'tower_sentinel') unlockAchievement('ach_tower_ascend');
      if (bossType === 'abyss_vessel') unlockAchievement('ach_abyss_vessel');

      setProgress((prev) => {
        const updated: SavedProgress = {
          ...prev,
          fragments: prev.fragments + reward,
          ...(bossType === 'sunken_warden' ? { defeatedSunkenWarden: true } : {}),
          ...(bossType === 'spore_matriarch' ? { defeatedSporeMatriarch: true } : {}),
          ...(bossType === 'excavator_colossus' ? { defeatedExcavatorColossus: true } : {}),
          ...(bossType === 'tower_sentinel' ? { defeatedTowerSentinel: true } : {}),
          ...(bossType === 'abyss_vessel' ? { defeatedAbyssVessel: true } : {}),
        };
        updated.mission = deriveActiveMission(updated);
        saveProgressToSlot(updated);
        return updated;
      });

      const msgMap: Record<typeof bossType, { title: string; text: string }> = {
        sunken_warden: {
          title: 'Carcereiro das Águas derrotado!',
          text: 'A armadura enferrujada afunda em paz. Agora você pode tocar o Sino Submerso de Vespera ao leste.',
        },
        spore_matriarch: {
          title: 'Matriarca dos Esporos derrotada!',
          text: 'Os esporos venenosos recuam e revelam o Altar do Vínculo das Raízes logo adiante.',
        },
        excavator_colossus: {
          title: 'Colosso Escavador destruído!',
          text: 'As engrenagens colossais param para sempre. Suba às vigas da forja para despertar a Chama Reveladora.',
        },
        tower_sentinel: {
          title: 'Sentinela da Torre Real vencido!',
          text: 'O Altar do Salto Ascensional e a alavanca do atalho ao Salão do Trono agora estão sob seu comando.',
        },
        abyss_vessel: {
          title: 'Receptáculo do Abismo purificado!',
          text: 'Um eco silencioso dissipa-se na Fenda do Abismo. Nox provou que nenhuma sombra de Nymora o deterá.',
        },
      };

      const info = msgMap[bossType];
      showToast(`${info.title} (+${reward} Fragmentos)`);
      setDialogue({
        showErenShop: false,
        lines: [
          {
            speaker: info.title,
            portrait: 'nox',
            expression: 'wise',
            text: info.text,
          },
        ],
      });
    },
    [unlockAchievement, saveProgressToSlot, showToast]
  );

  const handleThreeSistersDefeated = useCallback(() => {
    unlockAchievement('ach_three_sisters');
    audioEngine.playUnlock();
    setProgress((prev) => {
      const alreadyBlessed = prev.abilities.includes('bencao_tres_mares');
      const nextAbilities = alreadyBlessed
        ? prev.abilities
        : ([...prev.abilities, 'bencao_tres_mares'] as AbilityId[]);
      const nextHpBonus = alreadyBlessed ? (prev.maxHpBonus ?? 0) : (prev.maxHpBonus ?? 0) + 1;
      const nextMaxHp = 5 + nextHpBonus;
      const nextLore = prev.collectedLore.includes('lore_three_sisters')
        ? prev.collectedLore
        : [...prev.collectedLore, 'lore_three_sisters'];
      const prevClues = prev.discoveredClues ?? [];
      const nextClues = prevClues.includes('clue_three_sisters')
        ? prevClues
        : [...prevClues, 'clue_three_sisters'];

      const updated: SavedProgress = {
        ...prev,
        defeatedThreeSisters: true,
        abilities: nextAbilities,
        maxHpBonus: nextHpBonus,
        hp: nextMaxHp,
        fragments: prev.fragments + 80,
        collectedLore: nextLore,
        discoveredClues: nextClues,
      };
      updated.mission = deriveActiveMission(updated);
      saveProgressToSlot(updated);
      return updated;
    });

    showToast('Bênção das Três Marés obtida! (+30% Dano · +1 Vida · +80 Fragmentos)');
    setTimeout(() => {
      setDialogue({
        showErenShop: false,
        lines: [
          {
            speaker: 'Nerissa · Irmã das Marés',
            portrait: 'nerissa',
            expression: 'wise',
            text: 'Sua lâmina acompanhou a correnteza sem hesitar... Há eras não sentíamos a maré dançar com tanta força.',
          },
          {
            speaker: 'Meliora · Voz Sônica',
            portrait: 'meliora',
            expression: 'wise',
            text: 'Nossos cantos e ecos enfim repousam em harmonia. Tome a essência das nossas vozes na sua lanterna.',
          },
          {
            speaker: 'Thalassa · Senhora das Correntes',
            portrait: 'thalassa',
            expression: 'wise',
            text: 'Receba a Bênção das Três Marés: seus golpes ficam +30% mais poderosos, sua vitalidade cresce em +1 máscara e derrotar criaturas aquáticas restaurará sua vida.',
          },
        ],
      });
    }, 650);
  }, [unlockAchievement, saveProgressToSlot, showToast]);

  const handleForgottenLeviathanDefeated = useCallback(() => {
    unlockAchievement('ach_forgotten_leviathan');
    setProgress((prev) => {
      const nextLore = prev.collectedLore.includes('lore_forgotten_leviathan')
        ? prev.collectedLore
        : [...prev.collectedLore, 'lore_forgotten_leviathan'];
      const prevClues = prev.discoveredClues ?? [];
      const nextClues = prevClues.includes('clue_forgotten_leviathan')
        ? prevClues
        : [...prevClues, 'clue_forgotten_leviathan'];
      const updated: SavedProgress = {
        ...prev,
        defeatedForgottenLeviathan: true,
        fragments: prev.fragments + 70,
        collectedLore: nextLore,
        discoveredClues: nextClues,
      };
      updated.mission = deriveActiveMission(updated);
      saveProgressToSlot(updated);
      return updated;
    });

    showToast('O Leviatã Esquecido derrotado! (+70 Fragmentos de Memória)');
    setTimeout(() => {
      setDialogue({
        showErenShop: false,
        lines: [
          {
            speaker: 'O Leviatã Esquecido',
            portrait: 'leviathan',
            expression: 'somber',
            text: 'As correntes pesadas da Fossa abissal silenciam quando a carapaça ancestral mergulha para o sono definitivo.',
          },
          {
            speaker: 'Nox',
            portrait: 'nox',
            expression: 'wise',
            text: 'Mesmo o maior guardião das águas abissais reconheceu a chama da sua lanterna. Os Fragmentos da Fossa agora pertencem a você.',
          },
        ],
      });
    }, 650);
  }, [unlockAchievement, saveProgressToSlot, showToast]);

  const handlePhase1MiniBossDefeated = useCallback(
    (bossType: Phase1MiniBossType) => {
      const config: Record<
        Phase1MiniBossType,
        {
          ach: string;
          flag: 'defeatedCrystalWatcher' | 'defeatedMemoryHerald' | 'defeatedRunicSentinel';
          reward: number;
          eco: EcoArcanoId;
          color: BladeColorId;
          title: string;
          text: string;
        }
      > = {
        crystal_watcher_miniboss: {
          ach: 'ach_p1_crystal_watcher',
          flag: 'defeatedCrystalWatcher',
          reward: 35,
          eco: 'eco_cristal_ressonante',
          color: 'amethyst',
          title: 'Aracnídeo de Cristal derrotado!',
          text: 'Os cristais do Caminho Antigo recuam. Você obteve o Eco "Cristal Ressonante" e a cor de lâmina Ametista Estelar!',
        },
        memory_herald_miniboss: {
          ach: 'ach_p1_memory_herald',
          flag: 'defeatedMemoryHerald',
          reward: 45,
          eco: 'eco_coroa_abismo',
          color: 'crimson',
          title: 'Espectro do Sino silenciado!',
          text: 'O pavilhão de ametista volta a brilhar sem o dobre sombrio. Você conquistou o Eco "Coroa Silenciosa" e a cor de lâmina Rubi das Cinzas!',
        },
        runic_sentinel_miniboss: {
          ach: 'ach_p1_runic_sentinel',
          flag: 'defeatedRunicSentinel',
          reward: 50,
          eco: 'eco_esporo_espinho',
          color: 'emerald',
          title: 'Sentinela Rúnica derrotada!',
          text: 'A guarda da câmara cedeu. Você recebeu o Eco "Espinhos Antigos" e a cor de lâmina Esmeralda Viva! Acione a runa à direita para alcançar a Torre do Cartógrafo.',
        },
      };

      const cfg = config[bossType];
      unlockAchievement(cfg.ach);
      audioEngine.playUnlock();

      setProgress((prev) => {
        const prevEcos = prev.unlockedEcos ?? ['eco_chama_viva'];
        const nextEcos = prevEcos.includes(cfg.eco) ? prevEcos : [...prevEcos, cfg.eco];
        const prevColors = prev.unlockedSwordColors ?? ['violet'];
        const nextColors = prevColors.includes(cfg.color) ? prevColors : [...prevColors, cfg.color];
        const updated: SavedProgress = {
          ...prev,
          [cfg.flag]: true,
          fragments: prev.fragments + cfg.reward,
          unlockedEcos: nextEcos,
          unlockedSwordColors: nextColors,
        };
        updated.mission = deriveActiveMission(updated);
        saveProgressToSlot(updated);
        return updated;
      });

      showToast(`${cfg.title} (+${cfg.reward} Fragmentos)`);
      setDialogue({
        showErenShop: false,
        showKuroShop: false,
        lines: [
          {
            speaker: cfg.title,
            portrait: 'nox',
            expression: 'wise',
            text: cfg.text,
          },
        ],
      });
    },
    [unlockAchievement, saveProgressToSlot, showToast]
  );

  const handlePhase1RootGuardianDefeated = useCallback(() => {
    unlockAchievement('ach_p1_root_guardian');
    audioEngine.playUnlock();
    setProgress((prev) => {
      const nextLore = prev.collectedLore.includes('lore_p1_tower_eren')
        ? prev.collectedLore
        : [...prev.collectedLore, 'lore_p1_tower_eren'];
      const prevClues = prev.discoveredClues ?? [];
      const nextClues = prevClues.includes('clue_p1_tower_eren')
        ? prevClues
        : [...prevClues, 'clue_p1_tower_eren'];
      const prevColors = prev.unlockedSwordColors ?? ['violet'];
      const nextColors: BladeColorId[] = prevColors.includes('gold')
        ? prevColors
        : [...prevColors, 'gold'];
      const updated: SavedProgress = {
        ...prev,
        defeatedPhase1RootGuardian: true,
        phase2Unlocked: true,
        fragments: prev.fragments + 80,
        collectedLore: nextLore,
        discoveredClues: nextClues,
        unlockedSwordColors: nextColors,
      };
      updated.mission = deriveActiveMission(updated);
      saveProgressToSlot(updated);
      return updated;
    });

    showToast('Colosso Esquecido vencido! (+80 Fragmentos · Ouro do Cartógrafo · Fase 2 Liberada!)');
    setTimeout(() => {
      setShowPhase2Transition(true);
    }, 700);
  }, [unlockAchievement, saveProgressToSlot, showToast]);

  const isCanvasPaused =
    phase !== 'PLAYING' ||
    Boolean(dialogue) ||
    showBackpack ||
    showPhase2Transition ||
    calibrationStep !== 'none';

  return (
    <div
      className="relative h-screen w-screen overflow-hidden bg-[#080610] text-[#F4EEFF]"
      style={{ filter: `brightness(${options.brightness})` }}
    >
      {/* ================= MAIN MENU ================= */}
      {phase === 'TITLE' && (
        <MainMenu
          existingSave={existingSave}
          options={options}
          unlockedAchievements={unlockedAchievements}
          suspended={showProfileSelect || calibrationStep !== 'none'}
          onStartNew={startNewJourney}
          onContinue={continueSavedJourney}
          onUpdateOptions={handleUpdateOptions}
          onOpenCalibration={(mode) => {
            setCalibrationFlowOnStart(false);
            setCalibrationStep(mode);
          }}
          onResetSave={handleResetSave}
        />
      )}

      {/* ================= 4-SLOT SAVE PROFILE SELECT ================= */}
      <AnimatePresence>
        {showProfileSelect && (
          <SaveProfileScreen
            slots={saveSlots}
            activeSlot={activeSlot}
            language={options.language}
            onSelectSlot={handleSelectProfileSlot}
            onDeleteSlot={handleDeleteSlot}
            onBack={() => setShowProfileSelect(false)}
          />
        )}
      </AnimatePresence>

      {/* ================= SCREEN SCALE & BRIGHTNESS CALIBRATION ================= */}
      <AnimatePresence>
        {calibrationStep !== 'none' && (
          <CalibrationOverlay
            mode={calibrationStep}
            value={calibrationStep === 'scale' ? options.screenScale : options.brightness}
            language={options.language}
            onChange={(val) => {
              if (calibrationStep === 'scale') {
                handleUpdateOptions({ ...options, screenScale: Math.round(val) });
              } else {
                handleUpdateOptions({ ...options, brightness: val });
              }
            }}
            onDone={finishCalibrationStep}
          />
        )}
      </AnimatePresence>

      {/* ================= CINEMATIC INTRO SEQUENCE ================= */}
      {phase === 'PROLOGUE' && <CinematicIntro onComplete={finishPrologue} />}

      {/* ================= ACTIVE GAMEPLAY ================= */}
      {(phase === 'PLAYING' || phase === 'PAUSED' || phase === 'GAME_OVER' || phase === 'VICTORY') && (
        <>
          <GameCanvas
            key={`${activeSlot}-${sessionNonce}`}
            paused={isCanvasPaused}
            progress={progress}
            options={options}
            onHudUpdate={setHud}
            onEnterRoom={handleEnterRoom}
            onCollectFragments={handleCollectFragments}
            onUnlockAbility={handleUnlockAbility}
            onOpenChest={handleOpenChest}
            onBreakWall={handleBreakWall}
            onBreakProp={handleBreakProp}
            onUnlockShortcut={handleUnlockShortcut}
            onToggleLanternReveal={handleToggleLanternReveal}
            onCollectLore={handleCollectLore}
            onSaveAtLantern={handleSaveAtLantern}
            onTalkToEren={handleTalkToEren}
            onTalkToMiral={handleTalkToMiral}
            onTalkToVespera={handleTalkToVespera}
            onTalkToKael={handleTalkToKael}
            onTalkToTriss={handleTalkToTriss}
            onTalkToKuro={handleTalkToKuro}
            onPlayerDeath={handlePlayerDeath}
            onBossDefeated={handleBossDefeated}
            onAbyssKingDefeated={handleAbyssKingDefeated}
            onRootGuardianDefeated={handleRootGuardianDefeated}
            onMotherOfEchoesDefeated={handleMotherOfEchoesDefeated}
            onThreeSistersDefeated={handleThreeSistersDefeated}
            onForgottenLeviathanDefeated={handleForgottenLeviathanDefeated}
            onMiniBossDefeated={handleMiniBossDefeated}
            onPhase1MiniBossDefeated={handlePhase1MiniBossDefeated}
            onPhase1RootGuardianDefeated={handlePhase1RootGuardianDefeated}
            onToggleRootSwitch={handleToggleRootSwitch}
            onSolveMothPuzzle={handleSolveMothPuzzle}
            onHearEcho={handleHearEcho}
            onInspectClue={handleInspectClue}
            onActivateMechanism={handleActivateMechanism}
            onInspectLockedGate={handleInspectLockedGate}
            onToast={showToast}
            onPositionSync={handlePositionSync}
            onPauseRequested={() =>
              setPhase((p) => {
                if (p === 'PLAYING') {
                  setPauseSubView('menu');
                  return 'PAUSED';
                }
                return p;
              })
            }
            healTriggerRef={healTriggerRef}
            respawnTriggerRef={respawnTriggerRef}
          />

          <GameHud
            hud={hud}
            progress={progress}
            options={options}
            toastMessage={toast}
            onOpenSettings={() => {
              setPauseSubView('menu');
              setPhase('PAUSED');
            }}
            onHealClick={() => healTriggerRef.current?.()}
          />

          {dialogue && (
            <DialogueBox
              lines={dialogue.lines}
              progress={progress}
              showErenShop={dialogue.showErenShop}
              showKuroShop={dialogue.showKuroShop}
              onBuyAbility={handleBuyAbility}
              onBuyEco={handleBuyEco}
              onBuyEcoSlot={handleBuyEcoSlot}
              onBuySwordUpgrade={handleBuySwordUpgrade}
              onBuySwordColor={handleBuySwordColor}
              onSelectChoice={handleSelectDialogueChoice}
              onClose={() => setDialogue(null)}
            />
          )}

          <AnimatePresence>
            {showBackpack && (
              <BackpackModal
                progress={progress}
                hud={hud}
                initialTab={backpackTab}
                onPinQuest={handlePinQuest}
                onToggleEquipEco={handleToggleEquipEco}
                onSelectSwordColor={handleSelectSwordColor}
                onClose={() => setShowBackpack(false)}
              />
            )}
          </AnimatePresence>

          {/* PHASE 1 -> PHASE 2 ANIMATED TRANSITION OVERLAY */}
          {showPhase2Transition && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#04020B]/92 p-4 backdrop-blur-md animate-[fadeIn_0.5s_ease-out]">
              <div className="relative w-full max-w-xl border border-[#FCD34D]/60 bg-gradient-to-b from-[#130B26]/98 to-[#07040F]/98 p-8 text-center shadow-[0_0_90px_rgba(139,92,246,0.45)]">
                <div className="pointer-events-none absolute inset-2 border border-[#8B5CF6]/35" />
                <div className="relative z-10">
                  <p className="font-display text-[11px] uppercase tracking-[0.26em] text-[#FCD34D]">
                    FASE 1 CONCLUÍDA · O CARTÓGRAFO PERDIDO
                  </p>
                  <h2 className="font-display mt-2 text-2xl sm:text-3xl font-bold tracking-[0.1em] text-[#F5F0FF]">
                    O Colosso Esquecido Tombou
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-[#E9DFFF]/90">
                    No alto da Torre do Cartógrafo, as nuvens violetas se abrem e revelam a inscrição final de Eren:
                  </p>
                  <blockquote className="mt-3 border-y border-[#8B5CF6]/30 bg-[#0D071B]/80 px-4 py-3 text-xs italic leading-relaxed text-[#DDD6FE]">
                    {LORE_MEMORIES.lore_p1_tower_eren?.text}
                  </blockquote>
                  <p className="mt-3 text-xs text-[#6EE7B7]">
                    Desbloqueado: Cor de Lâmina <span className="font-semibold text-[#FDE68A]">Ouro do Cartógrafo</span> &middot; Acesso à <span className="font-semibold text-[#6EE7B7]">Fase 2 — Jardins dos Esporos</span>
                  </p>

                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setShowPhase2Transition(false);
                        respawnTriggerRef.current?.('room_18', 270, 840);
                        handleEnterRoom('room_18');
                        showToast('Fase 2 iniciada: Jardins dos Esporos');
                      }}
                      className="font-display border border-[#6EE7B7]/80 bg-[#0F291E] px-5 py-2.5 text-xs tracking-[0.16em] text-[#D1FAE5] hover:bg-[#10B981]/35 transition-colors"
                    >
                      AVANÇAR PARA FASE 2: JARDINS DOS ESPOROS
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowPhase2Transition(false)}
                      className="font-display border border-[#8B5CF6]/50 bg-[#140B26] px-5 py-2.5 text-xs tracking-[0.16em] text-[#E9DFFF] hover:border-white transition-colors"
                    >
                      CONTINUAR NA TORRE
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* PAUSE & SETTINGS OVERLAY */}
          <AnimatePresence>
            {phase === 'PAUSED' && !dialogue && !showBackpack && pauseSubView === 'menu' && (
              <PauseMenu
                language={options.language}
                blurQuality={options.blurQuality}
                highReadability={options.highReadability}
                roomName={hud.roomName}
                region={hud.region}
                onResume={() => setPhase('PLAYING')}
                onOpenOptions={() => setPauseSubView('settings')}
                onQuitToMenu={() => {
                  saveProgressToSlot(progress);
                  setPauseSubView('menu');
                  setPhase('TITLE');
                }}
              />
            )}
          </AnimatePresence>

          <AnimatePresence>
            {phase === 'PAUSED' && !dialogue && !showBackpack && pauseSubView === 'settings' && (
              <SettingsModal
                mode="pause"
                options={options}
                suspended={calibrationStep !== 'none'}
                roomName={hud.roomName}
                region={hud.region}
                onUpdateOptions={handleUpdateOptions}
                onOpenCalibration={(mode) => {
                  setCalibrationFlowOnStart(false);
                  setCalibrationStep(mode);
                }}
                onCapturingKeyChange={setIsCapturingKey}
                onResume={() => setPauseSubView('menu')}
                onSaveAndReturnTitle={() => {
                  saveProgressToSlot(progress);
                  setPauseSubView('menu');
                  setPhase('TITLE');
                }}
              />
            )}
          </AnimatePresence>

          {/* GAME OVER OVERLAY */}
          {phase === 'GAME_OVER' && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#05030A]/88 p-4 backdrop-blur-sm">
              <div className="relative w-full max-w-md border border-[#C4B5FD]/55 bg-[#0A0614]/98 p-8 text-center shadow-[0_0_60px_rgba(8,6,16,0.98)]">
                <div className="pointer-events-none absolute inset-2 border border-[#8B5CF6]/25" />
                <div className="relative z-10">
                  <h2 className="font-display text-2xl font-bold tracking-[0.14em] text-[#F5F0FF]">
                    A LUZ SE APAGOU
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#D8CCFF]/90">
                    As sombras do Vale dos Esquecidos envolveram Nox, mas sua lanterna ainda guarda a última lembrança segura.
                  </p>

                  <div className="mt-7 flex flex-col gap-2.5">
                    <button
                      type="button"
                      onClick={handleRespawn}
                      className="font-display flex items-center justify-center gap-2 border border-[#C4B5FD]/70 bg-[#24143E] px-5 py-2.5 text-xs tracking-[0.16em] text-[#F5F0FF] hover:bg-[#8B5CF6]/40 transition-colors"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>DESPERTAR NA ÚLTIMA LANTERNA</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPhase('TITLE')}
                      className="font-display border border-[#24143E] px-4 py-2.5 text-xs tracking-[0.16em] text-[#C4B5FD]/80 hover:border-[#8B5CF6]/50 hover:text-white transition-colors"
                    >
                      MENU PRINCIPAL
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* FINAL VICTORY / EPILOGUE OVERLAY */}
          {phase === 'VICTORY' && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#05030A]/88 p-4 backdrop-blur-sm">
              <div className="relative w-full max-w-lg border border-[#E9DFFF]/65 bg-[#0A0614]/98 p-8 text-center shadow-[0_0_70px_rgba(139,92,246,0.35)]">
                <div className="pointer-events-none absolute inset-2 border border-[#8B5CF6]/30" />
                <div className="relative z-10">
                  <p className="font-display text-[11px] tracking-[0.22em] text-[#C4B5FD]">
                    CRÔNICA COMPLETA · VALE DOS ESQUECIDOS E FLORESTA DOS ECOS
                  </p>
                  <h2 className="font-display mt-2 text-2xl sm:text-3xl font-bold tracking-[0.1em] text-[#F5F0FF]">
                    A Primeira Raiz Desperta
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#E9DFFF]/90">
                    {progress.endingChoice === 'seal_abyss'
                      ? 'Após selar o Abismo no Salão do Trono, '
                      : 'Após libertar as memórias do Vale dos Esquecidos, '}
                    Nox acalmou A Mãe dos Ecos na Árvore Ancestral e despertou o Fragmento da Primeira Raiz. A Floresta dos Ecos agora respira em silêncio luminoso.
                  </p>

                  <div className="mt-5 flex flex-wrap items-center justify-center gap-5 border-y border-[#24143E] py-3 text-xs text-[#E9DFFF]">
                    <div className="flex items-center gap-1.5 tabular-nums">
                      <CrystalIconSvg className="h-4 w-4" />
                      <span>{progress.fragments} Fragmentos</span>
                    </div>
                    <div className="tabular-nums">
                      Habilidades: {progress.abilities.length}/{Object.keys(ABILITIES_CATALOG).length}
                    </div>
                    <div className="tabular-nums">
                      Memórias: {progress.collectedLore.length}/{Object.keys(LORE_MEMORIES).length}
                    </div>
                    <div className="tabular-nums">
                      Câmaras: {progress.discoveredRooms.length}/{Object.keys(WORLD_ROOMS).length}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => setPhase('PLAYING')}
                      className="font-display border border-[#C4B5FD]/70 bg-[#24143E] px-5 py-2.5 text-xs tracking-[0.16em] text-[#F5F0FF] hover:bg-[#8B5CF6]/40 transition-colors whitespace-nowrap shrink-0"
                    >
                      CONTINUAR EXPLORANDO
                    </button>
                    <button
                      type="button"
                      onClick={startNewJourney}
                      className="font-display border border-[#8B5CF6]/50 bg-[#120A24] px-5 py-2.5 text-xs tracking-[0.16em] text-[#E9DFFF] hover:border-white transition-colors whitespace-nowrap shrink-0"
                    >
                      PERFIS DE SAVE
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
