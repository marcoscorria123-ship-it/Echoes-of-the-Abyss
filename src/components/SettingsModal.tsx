import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Gamepad2, Keyboard, RotateCcw } from 'lucide-react';
import { audioEngine } from '../game/audio';
import {
  applyGraphicsPreset,
  CREATE_DEFAULT_OPTIONS,
  DEFAULT_KEYBINDS,
  detectGraphicsPreset,
  formatKeyCode,
  KEYBIND_ORDER_LEFT,
  KEYBIND_ORDER_RIGHT,
  pollGamepadState,
  syncDerivedOptions,
} from '../game/controls';
import { AVAILABLE_LOCALES, getT } from '../game/i18n';
import {
  BlurQualityOption,
  DisplayModeOption,
  DitheringQualityOption,
  FpsCapOption,
  GameOptions,
  GraphicsQualityPreset,
  KeybindAction,
  LightingQualityOption,
  ParticleIntensityOption,
  PostProcessingOption,
  ResolutionOption,
  SavedProgress,
  ScreenShakeOption,
  ShadowQualityOption,
  VisualEffectsOption,
} from '../game/types';
import { EchoesDivider, EchoesPointerArrow } from './EchoesOrnament';

export type SettingsScreen =
  | 'root'
  | 'audio'
  | 'video'
  | 'advancedVideo'
  | 'graphics'
  | 'controls'
  | 'keyboard'
  | 'accessibility'
  | 'language';

interface SettingsModalProps {
  mode: 'menu' | 'pause';
  options: GameOptions;
  suspended?: boolean;
  roomName?: string;
  region?: string;
  existingSave?: SavedProgress | null;
  onUpdateOptions: (next: GameOptions) => void;
  onOpenCalibration: (mode: 'scale' | 'brightness') => void;
  onCapturingKeyChange?: (capturing: boolean) => void;
  onResume: () => void;
  onSaveAndReturnTitle?: () => void;
  onResetSave?: () => void;
}

const SmallArrowGlyph: React.FC<{ flip?: boolean }> = ({ flip = false }) => (
  <svg
    viewBox="0 0 14 14"
    fill="none"
    className={`h-3 w-3 text-[#C4B5FD] ${flip ? 'scale-x-[-1]' : ''}`}
    aria-hidden="true"
  >
    <path
      d="M9 2.5 L4 7 L9 11.5"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const RESOLUTIONS: ResolutionOption[] = ['auto', '1920x1080', '1600x900', '1280x720', '960x540'];
const DISPLAY_MODES: DisplayModeOption[] = ['windowed', 'fullscreen'];
const FPS_CAPS: FpsCapOption[] = [0, 120, 60, 30];
const GRAPHICS_PRESETS: Array<Exclude<GraphicsQualityPreset, 'custom'>> = ['low', 'medium', 'high', 'ultra'];
const SHADOW_QUALITIES: ShadowQualityOption[] = ['off', 'medium', 'high'];
const PARTICLE_INTENSITIES: ParticleIntensityOption[] = ['low', 'medium', 'high', 'ultra'];
const LIGHTING_QUALITIES: LightingQualityOption[] = ['low', 'high'];
const VISUAL_EFFECTS: VisualEffectsOption[] = ['low', 'medium', 'high'];
const POST_PROCESSINGS: PostProcessingOption[] = ['off', 'subtle', 'high'];
const BLUR_QUALITIES: BlurQualityOption[] = ['low', 'medium', 'high'];
const DITHERING_QUALITIES: DitheringQualityOption[] = ['off', 'low', 'high'];
const SHAKE_LEVELS: ScreenShakeOption[] = ['off', 'reduced', 'full'];

function cycleValue<T>(list: readonly T[], current: T, dir: -1 | 1): T {
  const idx = list.indexOf(current);
  if (idx === -1) return list[0];
  return list[(idx + dir + list.length) % list.length];
}

function optionsEqual(a: GameOptions, b: GameOptions): boolean {
  return JSON.stringify(syncDerivedOptions(a)) === JSON.stringify(syncDerivedOptions(b));
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  mode,
  options,
  suspended = false,
  roomName,
  region,
  existingSave,
  onUpdateOptions,
  onOpenCalibration,
  onCapturingKeyChange,
  onResume,
  onSaveAndReturnTitle,
  onResetSave,
}) => {
  const [screen, setScreen] = useState<SettingsScreen>('root');
  const [draft, setDraft] = useState<GameOptions>(() => syncDerivedOptions(options));
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [capturingAction, setCapturingAction] = useState<KeybindAction | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [unsavedPrompt, setUnsavedPrompt] = useState(false);
  const [confirmResetSave, setConfirmResetSave] = useState(false);
  const [videoConfirm, setVideoConfirm] = useState<{
    prevOptions: GameOptions;
    secondsLeft: number;
  } | null>(null);

  const [gamepadInfo, setGamepadInfo] = useState<{ connected: boolean; name: string | null }>(() => {
    const snap = pollGamepadState();
    return { connected: snap.connected, name: snap.name };
  });

  // Sync draft when external calibration updates brightness/screenScale directly
  useEffect(() => {
    setDraft((prev) => ({
      ...prev,
      brightness: options.brightness,
      screenScale: options.screenScale,
      calibrated: options.calibrated,
    }));
  }, [options.brightness, options.screenScale, options.calibrated]);

  // Live audio preview while adjusting audio sliders inside settings,
  // and cleanly restore committed options on unmount if discarded
  useEffect(() => {
    audioEngine.applyAudioOptions({
      muted: draft.muted,
      masterVolume: draft.masterVolume,
      musicVolume: draft.musicVolume,
      sfxVolume: draft.sfxVolume,
      ambientVolume: draft.ambientVolume,
    });
  }, [
    draft.muted,
    draft.masterVolume,
    draft.musicVolume,
    draft.sfxVolume,
    draft.ambientVolume,
  ]);

  useEffect(() => {
    return () => {
      audioEngine.applyAudioOptions({
        muted: options.muted,
        masterVolume: options.masterVolume,
        musicVolume: options.musicVolume,
        sfxVolume: options.sfxVolume,
        ambientVolume: options.ambientVolume,
      });
    };
  }, [options]);

  // Notify parent when capturing a keybind so global Tab/L/M/Esc shortcuts stay paused
  useEffect(() => {
    onCapturingKeyChange?.(capturingAction !== null);
    return () => onCapturingKeyChange?.(false);
  }, [capturingAction, onCapturingKeyChange]);

  // Keep fullscreen state in sync with browser fullscreenchange
  useEffect(() => {
    const onFsChange = () => {
      const isFs = Boolean(document.fullscreenElement);
      setDraft((prev) => ({ ...prev, displayMode: isFs ? 'fullscreen' : 'windowed' }));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const isDirty = useMemo(() => !optionsEqual(draft, options), [draft, options]);
  const tr = getT(draft.language);

  const showNotice = useCallback((msg: string) => {
    setNotice(msg);
    window.setTimeout(() => {
      setNotice((cur) => (cur === msg ? null : cur));
    }, 3000);
  }, []);

  const tryApplyFullscreen = useCallback(
    async (targetMode: DisplayModeOption): Promise<boolean> => {
      try {
        if (targetMode === 'fullscreen') {
          if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
            await document.documentElement.requestFullscreen();
          }
          return Boolean(document.fullscreenElement);
        } else {
          if (document.fullscreenElement && document.exitFullscreen) {
            await document.exitFullscreen();
          }
          return true;
        }
      } catch {
        showNotice(tr.settings.fullscreenBlockedHint);
        return false;
      }
    },
    [showNotice, tr.settings.fullscreenBlockedHint]
  );

  const commitDraft = useCallback(
    async (nextDraft: GameOptions = draft, closeAfter = false) => {
      const synced = syncDerivedOptions(nextDraft);
      const videoChanged =
        synced.resolution !== options.resolution || synced.displayMode !== options.displayMode;

      const prevSnapshot = options;
      if (synced.displayMode !== options.displayMode) {
        const ok = await tryApplyFullscreen(synced.displayMode);
        if (!ok && synced.displayMode === 'fullscreen') {
          synced.displayMode = 'windowed';
          setDraft((d) => ({ ...d, displayMode: 'windowed' }));
        }
      }

      onUpdateOptions(synced);
      audioEngine.playMenuConfirm();

      if (videoChanged && !closeAfter) {
        setVideoConfirm({ prevOptions: prevSnapshot, secondsLeft: 10 });
      } else if (closeAfter) {
        onResume();
      }
    },
    [draft, options, onUpdateOptions, tryApplyFullscreen, onResume]
  );

  // Countdown timer for critical video settings confirmation
  useEffect(() => {
    if (!videoConfirm) return;
    if (videoConfirm.secondsLeft <= 0) {
      const reverted = videoConfirm.prevOptions;
      setDraft(reverted);
      onUpdateOptions(reverted);
      void tryApplyFullscreen(reverted.displayMode);
      setVideoConfirm(null);
      return;
    }
    const timer = window.setTimeout(() => {
      setVideoConfirm((cur) => (cur ? { ...cur, secondsLeft: cur.secondsLeft - 1 } : null));
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [videoConfirm, onUpdateOptions, tryApplyFullscreen]);

  const handleResetSectionDefaults = useCallback(() => {
    const def = CREATE_DEFAULT_OPTIONS();
    audioEngine.playMenuMove();
    setDraft((prev) => {
      if (screen === 'audio') {
        return {
          ...prev,
          muted: def.muted,
          masterVolume: def.masterVolume,
          musicVolume: def.musicVolume,
          sfxVolume: def.sfxVolume,
          ambientVolume: def.ambientVolume,
        };
      }
      if (screen === 'video') {
        return {
          ...prev,
          resolution: def.resolution,
          displayMode: def.displayMode,
          fpsCap: def.fpsCap,
          brightness: def.brightness,
          screenScale: def.screenScale,
        };
      }
      if (screen === 'advancedVideo') {
        return syncDerivedOptions({
          ...prev,
          particleIntensity: def.particleIntensity,
          blurQuality: def.blurQuality,
          ditheringQuality: def.ditheringQuality,
          filmGrain: def.filmGrain,
        });
      }
      if (screen === 'graphics') {
        return syncDerivedOptions({
          ...prev,
          graphicsQuality: def.graphicsQuality,
          shadowQuality: def.shadowQuality,
          particleIntensity: def.particleIntensity,
          lightingQuality: def.lightingQuality,
          visualEffects: def.visualEffects,
          postProcessing: def.postProcessing,
        });
      }
      if (screen === 'controls' || screen === 'keyboard') {
        return {
          ...prev,
          keybinds: { ...DEFAULT_KEYBINDS },
          gamepadVibration: def.gamepadVibration,
        };
      }
      if (screen === 'accessibility') {
        return syncDerivedOptions({
          ...prev,
          screenShakeLevel: def.screenShakeLevel,
          reduceFlashes: def.reduceFlashes,
          visualEffects: def.visualEffects,
          highReadability: def.highReadability,
        });
      }
      if (screen === 'language') {
        return { ...prev, language: def.language };
      }
      return def;
    });
  }, [screen]);

  const navigateScreen = useCallback((next: SettingsScreen) => {
    audioEngine.playMenuConfirm();
    setScreen(next);
    setSelectedIdx(0);
    setCapturingAction(null);
    setConfirmResetSave(false);
  }, []);

  const attemptExitRoot = useCallback(() => {
    if (isDirty) {
      setUnsavedPrompt(true);
    } else {
      audioEngine.playMenuConfirm();
      onResume();
    }
  }, [isDirty, onResume]);

  const goBackOneLevel = useCallback(() => {
    if (capturingAction) {
      setCapturingAction(null);
      return;
    }
    if (unsavedPrompt) {
      setUnsavedPrompt(false);
      return;
    }
    if (videoConfirm) {
      const reverted = videoConfirm.prevOptions;
      setDraft(reverted);
      onUpdateOptions(reverted);
      void tryApplyFullscreen(reverted.displayMode);
      setVideoConfirm(null);
      return;
    }
    if (screen === 'keyboard') {
      navigateScreen('controls');
      return;
    }
    if (screen === 'advancedVideo') {
      navigateScreen('video');
      return;
    }
    if (screen !== 'root') {
      navigateScreen('root');
      return;
    }
    attemptExitRoot();
  }, [
    capturingAction,
    unsavedPrompt,
    videoConfirm,
    screen,
    navigateScreen,
    attemptExitRoot,
    onUpdateOptions,
    tryApplyFullscreen,
  ]);

  // Capture keybind press when remapping
  useEffect(() => {
    if (!capturingAction) return;
    const onCapture = (e: KeyboardEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (e.code === 'Escape') {
        setCapturingAction(null);
        return;
      }
      const newCode = e.code;
      setDraft((prev) => {
        const oldCode = prev.keybinds[capturingAction];
        const nextBinds = { ...prev.keybinds };
        const conflictKey = (Object.keys(nextBinds) as KeybindAction[]).find(
          (k) => k !== capturingAction && nextBinds[k] === newCode
        );
        if (conflictKey) {
          nextBinds[conflictKey] = oldCode;
          showNotice(tr.settings.keyConflictToast);
        }
        nextBinds[capturingAction] = newCode;
        return { ...prev, keybinds: nextBinds };
      });
      audioEngine.playMenuConfirm();
      setCapturingAction(null);
    };
    window.addEventListener('keydown', onCapture, true);
    return () => window.removeEventListener('keydown', onCapture, true);
  }, [capturingAction, showNotice, tr.settings.keyConflictToast]);

  // Define interactive rows per screen for unified keyboard & gamepad navigation
  interface MenuRowDef {
    id: string;
    onLeft?: () => void;
    onRight?: () => void;
    onActivate?: () => void;
  }

  const updateGraphicsField = useCallback(
    (patch: Partial<GameOptions>) => {
      setDraft((prev) => {
        const merged = { ...prev, ...patch };
        merged.graphicsQuality = detectGraphicsPreset(merged);
        return syncDerivedOptions(merged);
      });
    },
    []
  );

  const keyboardActionsOrdered = useMemo(
    () => [...KEYBIND_ORDER_LEFT, ...KEYBIND_ORDER_RIGHT],
    []
  );

  const rows: MenuRowDef[] = useMemo(() => {
    if (screen === 'root') {
      const list: MenuRowDef[] = [
        { id: 'audio', onActivate: () => navigateScreen('audio') },
        { id: 'video', onActivate: () => navigateScreen('video') },
        { id: 'graphics', onActivate: () => navigateScreen('graphics') },
        { id: 'controls', onActivate: () => navigateScreen('controls') },
        { id: 'accessibility', onActivate: () => navigateScreen('accessibility') },
        { id: 'language', onActivate: () => navigateScreen('language') },
        { id: 'back', onActivate: attemptExitRoot },
      ];
      return list;
    }

    if (screen === 'audio') {
      return [
        {
          id: 'muted',
          onLeft: () => setDraft((p) => ({ ...p, muted: !p.muted })),
          onRight: () => setDraft((p) => ({ ...p, muted: !p.muted })),
          onActivate: () => setDraft((p) => ({ ...p, muted: !p.muted })),
        },
        {
          id: 'masterVolume',
          onLeft: () => setDraft((p) => ({ ...p, masterVolume: Math.max(0, p.masterVolume - 1) })),
          onRight: () => setDraft((p) => ({ ...p, masterVolume: Math.min(10, p.masterVolume + 1) })),
        },
        {
          id: 'musicVolume',
          onLeft: () => setDraft((p) => ({ ...p, musicVolume: Math.max(0, p.musicVolume - 1) })),
          onRight: () => setDraft((p) => ({ ...p, musicVolume: Math.min(10, p.musicVolume + 1) })),
        },
        {
          id: 'sfxVolume',
          onLeft: () => setDraft((p) => ({ ...p, sfxVolume: Math.max(0, p.sfxVolume - 1) })),
          onRight: () => setDraft((p) => ({ ...p, sfxVolume: Math.min(10, p.sfxVolume + 1) })),
        },
        {
          id: 'ambientVolume',
          onLeft: () => setDraft((p) => ({ ...p, ambientVolume: Math.max(0, p.ambientVolume - 1) })),
          onRight: () => setDraft((p) => ({ ...p, ambientVolume: Math.min(10, p.ambientVolume + 1) })),
        },
        ...(isDirty ? [{ id: 'apply', onActivate: () => void commitDraft() }] : []),
        { id: 'reset', onActivate: handleResetSectionDefaults },
        { id: 'back', onActivate: () => navigateScreen('root') },
      ];
    }

    if (screen === 'video') {
      return [
        {
          id: 'resolution',
          onLeft: () =>
            setDraft((p) => ({ ...p, resolution: cycleValue(RESOLUTIONS, p.resolution, -1) })),
          onRight: () =>
            setDraft((p) => ({ ...p, resolution: cycleValue(RESOLUTIONS, p.resolution, 1) })),
          onActivate: () =>
            setDraft((p) => ({ ...p, resolution: cycleValue(RESOLUTIONS, p.resolution, 1) })),
        },
        {
          id: 'displayMode',
          onLeft: () =>
            setDraft((p) => ({ ...p, displayMode: cycleValue(DISPLAY_MODES, p.displayMode, -1) })),
          onRight: () =>
            setDraft((p) => ({ ...p, displayMode: cycleValue(DISPLAY_MODES, p.displayMode, 1) })),
          onActivate: () =>
            setDraft((p) => ({ ...p, displayMode: cycleValue(DISPLAY_MODES, p.displayMode, 1) })),
        },
        { id: 'vsync' },
        {
          id: 'fpsCap',
          onLeft: () => setDraft((p) => ({ ...p, fpsCap: cycleValue(FPS_CAPS, p.fpsCap, -1) })),
          onRight: () => setDraft((p) => ({ ...p, fpsCap: cycleValue(FPS_CAPS, p.fpsCap, 1) })),
          onActivate: () => setDraft((p) => ({ ...p, fpsCap: cycleValue(FPS_CAPS, p.fpsCap, 1) })),
        },
        { id: 'scale', onActivate: () => onOpenCalibration('scale') },
        { id: 'brightness', onActivate: () => onOpenCalibration('brightness') },
        { id: 'advancedVideo', onActivate: () => navigateScreen('advancedVideo') },
        ...(isDirty ? [{ id: 'apply', onActivate: () => void commitDraft() }] : []),
        { id: 'reset', onActivate: handleResetSectionDefaults },
        { id: 'back', onActivate: () => navigateScreen('root') },
      ];
    }

    if (screen === 'advancedVideo') {
      return [
        {
          id: 'advParticles',
          onLeft: () =>
            updateGraphicsField({
              particleIntensity: cycleValue(PARTICLE_INTENSITIES, draft.particleIntensity, -1),
            }),
          onRight: () =>
            updateGraphicsField({
              particleIntensity: cycleValue(PARTICLE_INTENSITIES, draft.particleIntensity, 1),
            }),
          onActivate: () =>
            updateGraphicsField({
              particleIntensity: cycleValue(PARTICLE_INTENSITIES, draft.particleIntensity, 1),
            }),
        },
        {
          id: 'blurQuality',
          onLeft: () =>
            updateGraphicsField({
              blurQuality: cycleValue(BLUR_QUALITIES, draft.blurQuality, -1),
            }),
          onRight: () =>
            updateGraphicsField({
              blurQuality: cycleValue(BLUR_QUALITIES, draft.blurQuality, 1),
            }),
          onActivate: () =>
            updateGraphicsField({
              blurQuality: cycleValue(BLUR_QUALITIES, draft.blurQuality, 1),
            }),
        },
        {
          id: 'ditheringQuality',
          onLeft: () =>
            setDraft((p) => ({
              ...p,
              ditheringQuality: cycleValue(DITHERING_QUALITIES, p.ditheringQuality, -1),
            })),
          onRight: () =>
            setDraft((p) => ({
              ...p,
              ditheringQuality: cycleValue(DITHERING_QUALITIES, p.ditheringQuality, 1),
            })),
          onActivate: () =>
            setDraft((p) => ({
              ...p,
              ditheringQuality: cycleValue(DITHERING_QUALITIES, p.ditheringQuality, 1),
            })),
        },
        {
          id: 'filmGrain',
          onLeft: () => setDraft((p) => ({ ...p, filmGrain: !p.filmGrain })),
          onRight: () => setDraft((p) => ({ ...p, filmGrain: !p.filmGrain })),
          onActivate: () => setDraft((p) => ({ ...p, filmGrain: !p.filmGrain })),
        },
        ...(isDirty ? [{ id: 'apply', onActivate: () => void commitDraft() }] : []),
        { id: 'reset', onActivate: handleResetSectionDefaults },
        { id: 'back', onActivate: () => navigateScreen('video') },
      ];
    }

    if (screen === 'graphics') {
      const cyclePreset = (dir: -1 | 1) => {
        setDraft((p) => {
          const base = p.graphicsQuality === 'custom' ? 'medium' : p.graphicsQuality;
          return applyGraphicsPreset(p, cycleValue(GRAPHICS_PRESETS, base, dir));
        });
      };
      return [
        {
          id: 'graphicsQuality',
          onLeft: () => cyclePreset(-1),
          onRight: () => cyclePreset(1),
          onActivate: () => cyclePreset(1),
        },
        {
          id: 'shadowQuality',
          onLeft: () =>
            updateGraphicsField({
              shadowQuality: cycleValue(SHADOW_QUALITIES, draft.shadowQuality, -1),
            }),
          onRight: () =>
            updateGraphicsField({
              shadowQuality: cycleValue(SHADOW_QUALITIES, draft.shadowQuality, 1),
            }),
          onActivate: () =>
            updateGraphicsField({
              shadowQuality: cycleValue(SHADOW_QUALITIES, draft.shadowQuality, 1),
            }),
        },
        {
          id: 'particleIntensity',
          onLeft: () =>
            updateGraphicsField({
              particleIntensity: cycleValue(PARTICLE_INTENSITIES, draft.particleIntensity, -1),
            }),
          onRight: () =>
            updateGraphicsField({
              particleIntensity: cycleValue(PARTICLE_INTENSITIES, draft.particleIntensity, 1),
            }),
          onActivate: () =>
            updateGraphicsField({
              particleIntensity: cycleValue(PARTICLE_INTENSITIES, draft.particleIntensity, 1),
            }),
        },
        {
          id: 'lightingQuality',
          onLeft: () =>
            updateGraphicsField({
              lightingQuality: cycleValue(LIGHTING_QUALITIES, draft.lightingQuality, -1),
            }),
          onRight: () =>
            updateGraphicsField({
              lightingQuality: cycleValue(LIGHTING_QUALITIES, draft.lightingQuality, 1),
            }),
          onActivate: () =>
            updateGraphicsField({
              lightingQuality: cycleValue(LIGHTING_QUALITIES, draft.lightingQuality, 1),
            }),
        },
        {
          id: 'visualEffects',
          onLeft: () =>
            updateGraphicsField({
              visualEffects: cycleValue(VISUAL_EFFECTS, draft.visualEffects, -1),
            }),
          onRight: () =>
            updateGraphicsField({
              visualEffects: cycleValue(VISUAL_EFFECTS, draft.visualEffects, 1),
            }),
          onActivate: () =>
            updateGraphicsField({
              visualEffects: cycleValue(VISUAL_EFFECTS, draft.visualEffects, 1),
            }),
        },
        {
          id: 'postProcessing',
          onLeft: () =>
            updateGraphicsField({
              postProcessing: cycleValue(POST_PROCESSINGS, draft.postProcessing, -1),
            }),
          onRight: () =>
            updateGraphicsField({
              postProcessing: cycleValue(POST_PROCESSINGS, draft.postProcessing, 1),
            }),
          onActivate: () =>
            updateGraphicsField({
              postProcessing: cycleValue(POST_PROCESSINGS, draft.postProcessing, 1),
            }),
        },
        ...(isDirty ? [{ id: 'apply', onActivate: () => void commitDraft() }] : []),
        { id: 'reset', onActivate: handleResetSectionDefaults },
        { id: 'back', onActivate: () => navigateScreen('root') },
      ];
    }

    if (screen === 'controls') {
      return [
        { id: 'keyboard', onActivate: () => navigateScreen('keyboard') },
        {
          id: 'gamepadVibration',
          onLeft: () => setDraft((p) => ({ ...p, gamepadVibration: !p.gamepadVibration })),
          onRight: () => setDraft((p) => ({ ...p, gamepadVibration: !p.gamepadVibration })),
          onActivate: () => setDraft((p) => ({ ...p, gamepadVibration: !p.gamepadVibration })),
        },
        ...(isDirty ? [{ id: 'apply', onActivate: () => void commitDraft() }] : []),
        { id: 'reset', onActivate: handleResetSectionDefaults },
        { id: 'back', onActivate: () => navigateScreen('root') },
      ];
    }

    if (screen === 'keyboard') {
      return [
        ...keyboardActionsOrdered.map((action) => ({
          id: `bind_${action}`,
          onActivate: () => setCapturingAction(action),
        })),
        ...(isDirty ? [{ id: 'apply', onActivate: () => void commitDraft() }] : []),
        { id: 'reset', onActivate: handleResetSectionDefaults },
        { id: 'back', onActivate: () => navigateScreen('controls') },
      ];
    }

    if (screen === 'accessibility') {
      return [
        {
          id: 'screenShakeLevel',
          onLeft: () =>
            setDraft((p) =>
              syncDerivedOptions({
                ...p,
                screenShakeLevel: cycleValue(SHAKE_LEVELS, p.screenShakeLevel, -1),
              })
            ),
          onRight: () =>
            setDraft((p) =>
              syncDerivedOptions({
                ...p,
                screenShakeLevel: cycleValue(SHAKE_LEVELS, p.screenShakeLevel, 1),
              })
            ),
          onActivate: () =>
            setDraft((p) =>
              syncDerivedOptions({
                ...p,
                screenShakeLevel: cycleValue(SHAKE_LEVELS, p.screenShakeLevel, 1),
              })
            ),
        },
        {
          id: 'reduceFlashes',
          onLeft: () => setDraft((p) => ({ ...p, reduceFlashes: !p.reduceFlashes })),
          onRight: () => setDraft((p) => ({ ...p, reduceFlashes: !p.reduceFlashes })),
          onActivate: () => setDraft((p) => ({ ...p, reduceFlashes: !p.reduceFlashes })),
        },
        {
          id: 'vfxIntensity',
          onLeft: () =>
            updateGraphicsField({
              visualEffects: cycleValue(VISUAL_EFFECTS, draft.visualEffects, -1),
            }),
          onRight: () =>
            updateGraphicsField({
              visualEffects: cycleValue(VISUAL_EFFECTS, draft.visualEffects, 1),
            }),
          onActivate: () =>
            updateGraphicsField({
              visualEffects: cycleValue(VISUAL_EFFECTS, draft.visualEffects, 1),
            }),
        },
        {
          id: 'highReadability',
          onLeft: () => setDraft((p) => ({ ...p, highReadability: !p.highReadability })),
          onRight: () => setDraft((p) => ({ ...p, highReadability: !p.highReadability })),
          onActivate: () => setDraft((p) => ({ ...p, highReadability: !p.highReadability })),
        },
        ...(isDirty ? [{ id: 'apply', onActivate: () => void commitDraft() }] : []),
        { id: 'reset', onActivate: handleResetSectionDefaults },
        { id: 'back', onActivate: () => navigateScreen('root') },
      ];
    }

    // language screen
    return [
      ...AVAILABLE_LOCALES.map((loc) => ({
        id: `lang_${loc.code}`,
        onActivate: () => setDraft((p) => ({ ...p, language: loc.code })),
      })),
      ...(isDirty ? [{ id: 'apply', onActivate: () => void commitDraft() }] : []),
      { id: 'reset', onActivate: handleResetSectionDefaults },
      { id: 'back', onActivate: () => navigateScreen('root') },
    ];
  }, [
    screen,
    mode,
    isDirty,
    draft,
    options,
    navigateScreen,
    attemptExitRoot,
    onSaveAndReturnTitle,
    onUpdateOptions,
    commitDraft,
    handleResetSectionDefaults,
    onOpenCalibration,
    updateGraphicsField,
    keyboardActionsOrdered,
  ]);

  useEffect(() => {
    if (selectedIdx >= rows.length) {
      setSelectedIdx(Math.max(0, rows.length - 1));
    }
  }, [rows.length, selectedIdx]);

  // Keyboard navigation across all Settings screens
  useEffect(() => {
    if (capturingAction || suspended) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (unsavedPrompt || videoConfirm) {
        if (e.code === 'Escape') {
          e.preventDefault();
          e.stopPropagation();
          goBackOneLevel();
        }
        return;
      }

      if (e.code === 'ArrowUp' || e.code === 'KeyW') {
        e.preventDefault();
        e.stopPropagation();
        audioEngine.playMenuMove();
        setSelectedIdx((i) => (i - 1 + rows.length) % rows.length);
      } else if (e.code === 'ArrowDown' || e.code === 'KeyS') {
        e.preventDefault();
        e.stopPropagation();
        audioEngine.playMenuMove();
        setSelectedIdx((i) => (i + 1) % rows.length);
      } else if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
        const row = rows[selectedIdx];
        if (row?.onLeft) {
          e.preventDefault();
          e.stopPropagation();
          audioEngine.playMenuMove();
          row.onLeft();
        }
      } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
        const row = rows[selectedIdx];
        if (row?.onRight) {
          e.preventDefault();
          e.stopPropagation();
          audioEngine.playMenuMove();
          row.onRight();
        }
      } else if (e.code === 'Enter' || e.code === 'Space') {
        const row = rows[selectedIdx];
        if (row?.onActivate) {
          e.preventDefault();
          e.stopPropagation();
          audioEngine.playMenuMove();
          row.onActivate();
        }
      } else if (e.code === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        goBackOneLevel();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [capturingAction, suspended, unsavedPrompt, videoConfirm, rows, selectedIdx, goBackOneLevel]);

  // Live Gamepad polling for Controls badge + menu navigation
  const padPrevRef = useRef(pollGamepadState());
  useEffect(() => {
    const id = window.setInterval(() => {
      const snap = pollGamepadState();
      setGamepadInfo((prev) =>
        prev.connected === snap.connected && prev.name === snap.name
          ? prev
          : { connected: snap.connected, name: snap.name }
      );
      if (capturingAction || suspended || unsavedPrompt || videoConfirm) {
        padPrevRef.current = snap;
        return;
      }
      const prev = padPrevRef.current;
      if (snap.navUp && !prev.navUp) {
        audioEngine.playMenuMove();
        setSelectedIdx((i) => (i - 1 + rows.length) % rows.length);
      } else if (snap.navDown && !prev.navDown) {
        audioEngine.playMenuMove();
        setSelectedIdx((i) => (i + 1) % rows.length);
      } else if (snap.navLeft && !prev.navLeft) {
        rows[selectedIdx]?.onLeft?.();
      } else if (snap.navRight && !prev.navRight) {
        rows[selectedIdx]?.onRight?.();
      } else if (snap.confirm && !prev.confirm) {
        rows[selectedIdx]?.onActivate?.();
      } else if (snap.back && !prev.back) {
        goBackOneLevel();
      }
      padPrevRef.current = snap;
    }, 80);
    return () => window.clearInterval(id);
  }, [capturingAction, suspended, unsavedPrompt, videoConfirm, rows, selectedIdx, goBackOneLevel]);

  const exportSaveJson = () => {
    if (!existingSave) return;
    const blob = new Blob([JSON.stringify(existingSave, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'echoes-of-the-abyss-save.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const screenTitle = useMemo(() => {
    switch (screen) {
      case 'audio':
        return tr.settings.audioTitle;
      case 'video':
        return tr.settings.videoTitle;
      case 'advancedVideo':
        return tr.settings.advancedVideoTitle;
      case 'graphics':
        return tr.settings.graphicsTitle;
      case 'controls':
        return tr.settings.controlsTitle;
      case 'keyboard':
        return tr.settings.keyboardTitle;
      case 'accessibility':
        return tr.settings.gameOptionsTitle;
      case 'language':
        return tr.settings.languageTitle;
      default:
        return tr.settings.rootTitle;
    }
  }, [screen, tr]);

  const rowIndex = (id: string) => rows.findIndex((r) => r.id === id);

  const renderCycleRow = (
    id: string,
    label: string,
    valueText: string,
    readonly = false,
    description?: string
  ) => {
    const idx = rowIndex(id);
    const active = idx === selectedIdx;
    const rowDef = rows[idx];
    return (
      <div
        key={id}
        onMouseEnter={() => idx >= 0 && setSelectedIdx(idx)}
        className={`group flex flex-col px-3 py-2 transition-all duration-150 ${
          active ? 'bg-[#1D1138]/55' : 'hover:bg-[#140B29]/35'
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 min-w-0">
            <EchoesPointerArrow active={active} className="h-3.5 w-7" />
            <span
              className={`font-display text-xs sm:text-sm tracking-[0.14em] truncate transition-colors ${
                active
                  ? 'text-[#F5F0FF] drop-shadow-[0_0_10px_rgba(233,223,255,0.5)]'
                  : 'text-[#C4B5FD]/80'
              }`}
            >
              {label}
            </span>
          </div>

        <div className="flex items-center gap-2 shrink-0">
          {!readonly && (
            <button
              type="button"
              onClick={() => {
                audioEngine.playMenuMove();
                rowDef?.onLeft?.();
              }}
              aria-label={`${label} anterior`}
              className="p-1.5 text-[#C4B5FD]/75 hover:text-white transition-colors"
            >
              <SmallArrowGlyph />
            </button>
          )}
          <button
            type="button"
            disabled={readonly}
            onClick={() => {
              if (readonly) return;
              audioEngine.playMenuMove();
              rowDef?.onActivate?.();
            }}
            className={`min-w-[132px] text-center font-display text-xs sm:text-sm tracking-[0.1em] transition-colors whitespace-nowrap ${
              readonly
                ? 'text-[#C4B5FD]/60 cursor-default'
                : active
                ? 'text-[#F5F0FF]'
                : 'text-[#D8CCFF]'
            }`}
          >
            {valueText}
          </button>
          {!readonly && (
            <button
              type="button"
              onClick={() => {
                audioEngine.playMenuMove();
                rowDef?.onRight?.();
              }}
              aria-label={`${label} próximo`}
              className="p-1.5 text-[#C4B5FD]/75 hover:text-white transition-colors"
            >
              <SmallArrowGlyph flip />
            </button>
          )}
          <EchoesPointerArrow flip active={active && Boolean(description)} className="h-3.5 w-7" />
        </div>
        </div>
        {description && active && (
          <p className="mt-1 pl-9 text-xs text-[#C4B5FD]/80 leading-snug">
            {description}
          </p>
        )}
      </div>
    );
  };

  const renderSliderRow = (
    id: string,
    label: string,
    val: number,
    onChange: (nextVal: number) => void
  ) => {
    const idx = rowIndex(id);
    const active = idx === selectedIdx;
    return (
      <div
        key={id}
        onMouseEnter={() => idx >= 0 && setSelectedIdx(idx)}
        className={`flex items-center justify-between gap-4 px-3 py-2 transition-all duration-150 ${
          active ? 'bg-[#1D1138]/55' : 'hover:bg-[#140B29]/35'
        }`}
      >
        <div className="flex items-center gap-2 min-w-0 sm:w-64">
          <EchoesPointerArrow active={active} className="h-3.5 w-7" />
          <span
            className={`font-display text-xs sm:text-sm tracking-[0.14em] truncate transition-colors ${
              active ? 'text-[#F5F0FF] drop-shadow-[0_0_10px_rgba(233,223,255,0.5)]' : 'text-[#C4B5FD]/80'
            }`}
          >
            {label}
          </span>
        </div>

        <div className="flex flex-1 max-w-[230px] items-center gap-3">
          <input
            type="range"
            min={0}
            max={10}
            step={1}
            value={val}
            onChange={(e) => onChange(Number(e.target.value))}
            className="abyss-slider flex-1"
            aria-label={label}
          />
          <span className="font-display w-6 text-right text-sm text-[#F5F0FF] tabular-nums">
            {val}
          </span>
        </div>
      </div>
    );
  };

  const renderCenteredMenuBtn = (
    id: string,
    label: string,
    onClick: () => void,
    emphasize = false
  ) => {
    const idx = rowIndex(id);
    const active = idx === selectedIdx;
    return (
      <button
        key={id}
        type="button"
        onMouseEnter={() => idx >= 0 && setSelectedIdx(idx)}
        onFocus={() => idx >= 0 && setSelectedIdx(idx)}
        onClick={onClick}
        className={`group flex items-center justify-center gap-3 px-6 py-1.5 font-display tracking-[0.18em] transition-all duration-150 whitespace-nowrap focus-visible:outline-none ${
          emphasize ? 'text-sm sm:text-base font-semibold' : 'text-sm sm:text-lg'
        } ${
          active
            ? 'text-[#F5F0FF] scale-[1.03] drop-shadow-[0_0_14px_rgba(233,223,255,0.75)]'
            : emphasize
            ? 'text-[#E9DFFF]'
            : 'text-[#C4B5FD]/75 hover:text-[#F5F0FF]'
        }`}
      >
        <EchoesPointerArrow active={active} className="h-3.5 w-7" />
        <span>{label}</span>
        <EchoesPointerArrow flip active={active} className="h-3.5 w-7" />
      </button>
    );
  };

  const renderSubFooter = (backTarget: SettingsScreen) => (
    <div className="mt-8 flex flex-col items-center gap-2.5 border-t border-[#8B5CF6]/20 pt-5">
      <div className="flex flex-wrap items-center justify-center gap-5">
        {isDirty &&
          renderCenteredMenuBtn(
            'apply',
            tr.settings.apply,
            () => void commitDraft(),
            true
          )}
        {renderCenteredMenuBtn(
          'reset',
          tr.settings.resetDefaults,
          handleResetSectionDefaults
        )}
      </div>
      {renderCenteredMenuBtn('back', tr.settings.back, () => navigateScreen(backTarget))}
    </div>
  );

  // Label formatters
  const resolutionLabel = (r: ResolutionOption) =>
    r === 'auto' ? tr.settings.resolutionAuto : r.replace('x', ' × ');
  const qualityLabel = (q: string) => {
    if (q === 'off') return tr.settings.off;
    if (q === 'low') return tr.settings.qualityLow;
    if (q === 'medium') return tr.settings.qualityMedium;
    if (q === 'high') return tr.settings.qualityHigh;
    if (q === 'ultra') return tr.settings.qualityUltra;
    if (q === 'subtle') return tr.settings.ppSubtle;
    return tr.settings.qualityCustom;
  };
  const shakeLabel = (s: ScreenShakeOption) =>
    s === 'off'
      ? tr.settings.shakeOff
      : s === 'reduced'
      ? tr.settings.shakeReduced
      : tr.settings.shakeFull;
  const vfxAccessibilityLabel = (v: VisualEffectsOption) =>
    v === 'low'
      ? tr.settings.vfxReduced
      : v === 'medium'
      ? tr.settings.vfxMedium
      : tr.settings.vfxFull;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-between overflow-y-auto px-4 py-8 sm:py-10 select-none"
      style={{
        background:
          'radial-gradient(ellipse at 50% 24%, rgba(36, 20, 62, 0.94) 0%, rgba(16, 10, 32, 0.96) 52%, rgba(5, 3, 10, 0.99) 100%)',
        backdropFilter:
          draft.highReadability || draft.blurQuality === 'low'
            ? 'none'
            : draft.blurQuality === 'medium'
            ? 'blur(3px)'
            : 'blur(6px)',
      }}
    >
      {/* Subtle vertical atmospheric violet light shafts */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute left-1/2 top-0 h-full w-[580px] -translate-x-1/2 opacity-30"
          style={{
            background:
              'linear-gradient(180deg, rgba(196,181,253,0.16) 0%, rgba(139,92,246,0.08) 55%, rgba(8,6,16,0) 100%)',
            filter: 'blur(42px)',
          }}
        />
      </div>

      {/* Header */}
      <header className="relative z-10 flex w-full max-w-2xl flex-col items-center text-center pt-2">
        <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-[0.2em] text-[#F5F0FF] drop-shadow-[0_0_24px_rgba(196,181,253,0.45)]">
          {screenTitle}
        </h2>
        {mode === 'pause' && roomName && region && screen === 'root' && (
          <p className="mt-1 text-xs tracking-[0.14em] text-[#C4B5FD]/70">
            {roomName} · {region}
          </p>
        )}
        <EchoesDivider />

        {isDirty && (
          <div className="mt-2.5 flex items-center gap-2 border border-[#8B5CF6]/45 bg-[#190F30]/90 px-3 py-0.5 text-[11px] tracking-[0.12em] text-[#E9DFFF]">
            <span className="h-1.5 w-1.5 rotate-45 bg-[#C4B5FD]" />
            <span>{tr.settings.pendingChanges}</span>
          </div>
        )}
        {notice && (
          <div className="mt-2 border border-[#C4B5FD]/55 bg-[#24143E]/95 px-4 py-1 text-xs text-[#F5F0FF]">
            {notice}
          </div>
        )}
      </header>

      {/* Center Content Panel */}
      <main className="relative z-10 my-auto w-full max-w-2xl py-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={screen}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="w-full"
          >
            {/* ROOT MENU */}
            {screen === 'root' && (
              <div className="flex flex-col items-center gap-2.5">
                {renderCenteredMenuBtn('audio', tr.settings.catAudio, () => navigateScreen('audio'))}
                {renderCenteredMenuBtn('video', tr.settings.catVideo, () => navigateScreen('video'))}
                {renderCenteredMenuBtn('graphics', tr.settings.catGraphics, () =>
                  navigateScreen('graphics')
                )}
                {renderCenteredMenuBtn('controls', tr.settings.catControls, () =>
                  navigateScreen('controls')
                )}
                {renderCenteredMenuBtn('accessibility', tr.settings.catGame, () =>
                  navigateScreen('accessibility')
                )}
                {renderCenteredMenuBtn('language', tr.settings.catLanguage, () =>
                  navigateScreen('language')
                )}

                <div className="my-3 h-px w-64 bg-gradient-to-r from-transparent via-[#8B5CF6]/45 to-transparent" />

                {renderCenteredMenuBtn('back', tr.settings.back, attemptExitRoot)}
              </div>
            )}

            {/* AUDIO SUBMENU */}
            {screen === 'audio' && (
              <div className="mx-auto max-w-xl space-y-2">
                {renderCycleRow(
                  'muted',
                  tr.settings.muteAll,
                  draft.muted ? tr.settings.on : tr.settings.off
                )}
                {renderSliderRow('masterVolume', tr.settings.masterVolume, draft.masterVolume, (v) =>
                  setDraft((p) => ({ ...p, masterVolume: v }))
                )}
                {renderSliderRow('musicVolume', tr.settings.musicVolume, draft.musicVolume, (v) =>
                  setDraft((p) => ({ ...p, musicVolume: v }))
                )}
                {renderSliderRow('sfxVolume', tr.settings.sfxVolume, draft.sfxVolume, (v) => {
                  audioEngine.applyAudioOptions({
                    muted: draft.muted,
                    masterVolume: draft.masterVolume,
                    musicVolume: draft.musicVolume,
                    sfxVolume: v,
                    ambientVolume: draft.ambientVolume,
                  });
                  audioEngine.playMenuMove();
                  setDraft((p) => ({ ...p, sfxVolume: v }));
                })}
                {renderSliderRow(
                  'ambientVolume',
                  tr.settings.ambientVolume,
                  draft.ambientVolume,
                  (v) => setDraft((p) => ({ ...p, ambientVolume: v }))
                )}
                {renderSubFooter('root')}
              </div>
            )}

            {/* VIDEO SUBMENU */}
            {screen === 'video' && (
              <div className="mx-auto max-w-xl space-y-2">
                {renderCycleRow(
                  'resolution',
                  tr.settings.resolution,
                  resolutionLabel(draft.resolution)
                )}
                {renderCycleRow(
                  'displayMode',
                  tr.settings.displayMode,
                  draft.displayMode === 'fullscreen'
                    ? tr.settings.fullscreen
                    : tr.settings.windowed
                )}
                {renderCycleRow('vsync', tr.settings.vsync, tr.settings.vsyncBrowser, true)}
                {renderCycleRow(
                  'fpsCap',
                  tr.settings.fpsCap,
                  draft.fpsCap === 0 ? tr.settings.fpsUnlimited : `${draft.fpsCap} FPS`
                )}
                {renderCycleRow(
                  'scale',
                  tr.settings.screenScale,
                  `${draft.screenScale} · ${tr.settings.adjust}`
                )}
                {renderCycleRow(
                  'brightness',
                  tr.settings.brightness,
                  `${Math.round(draft.brightness * 100)}% · ${tr.settings.adjust}`
                )}
                <div className="pt-2 flex justify-center">
                  {renderCenteredMenuBtn(
                    'advancedVideo',
                    tr.settings.advancedVideo,
                    () => navigateScreen('advancedVideo'),
                    true
                  )}
                </div>
                {renderSubFooter('root')}
              </div>
            )}

            {/* ADVANCED VIDEO SUBMENU */}
            {screen === 'advancedVideo' && (
              <div className="mx-auto max-w-xl space-y-2">
                {renderCycleRow(
                  'advParticles',
                  tr.settings.particleEffectsLabel,
                  draft.particleIntensity === 'medium'
                    ? tr.settings.particleNormal
                    : draft.particleIntensity === 'low'
                    ? tr.settings.particleReduced
                    : draft.particleIntensity === 'ultra'
                    ? tr.settings.particleUltra
                    : tr.settings.particleHigh,
                  false,
                  tr.settings.particleEffectsDesc
                )}
                {renderCycleRow(
                  'blurQuality',
                  tr.settings.blurQualityLabel,
                  qualityLabel(draft.blurQuality),
                  false,
                  tr.settings.blurQualityDesc
                )}
                {renderCycleRow(
                  'ditheringQuality',
                  tr.settings.ditheringLabel,
                  qualityLabel(draft.ditheringQuality),
                  false,
                  tr.settings.ditheringDesc
                )}
                {renderCycleRow(
                  'filmGrain',
                  tr.settings.filmGrainLabel,
                  draft.filmGrain ? tr.settings.on : tr.settings.off,
                  false,
                  tr.settings.filmGrainDesc
                )}
                {renderSubFooter('video')}
              </div>
            )}

            {/* GRAPHICS SUBMENU */}
            {screen === 'graphics' && (
              <div className="mx-auto max-w-xl space-y-2">
                {renderCycleRow(
                  'graphicsQuality',
                  tr.settings.graphicsQuality,
                  qualityLabel(draft.graphicsQuality)
                )}
                {renderCycleRow(
                  'shadowQuality',
                  tr.settings.shadowQuality,
                  qualityLabel(draft.shadowQuality)
                )}
                {renderCycleRow(
                  'particleIntensity',
                  tr.settings.particleIntensity,
                  qualityLabel(draft.particleIntensity)
                )}
                {renderCycleRow(
                  'lightingQuality',
                  tr.settings.lightingQuality,
                  qualityLabel(draft.lightingQuality)
                )}
                {renderCycleRow(
                  'visualEffects',
                  tr.settings.visualEffects,
                  qualityLabel(draft.visualEffects)
                )}
                {renderCycleRow(
                  'postProcessing',
                  tr.settings.postProcessing,
                  qualityLabel(draft.postProcessing)
                )}
                {renderSubFooter('root')}
              </div>
            )}

            {/* CONTROLS HUB */}
            {screen === 'controls' && (
              <div className="mx-auto max-w-xl space-y-4">
                <div className="flex items-center justify-center gap-3 border border-[#8B5CF6]/30 bg-[#120A24]/80 px-4 py-3 text-xs">
                  <Gamepad2
                    className={`h-4 w-4 ${
                      gamepadInfo.connected ? 'text-[#E9DFFF]' : 'text-[#C4B5FD]/45'
                    }`}
                  />
                  <span className="font-display tracking-[0.12em] text-[#C4B5FD]">
                    {tr.settings.gamepadStatus}:
                  </span>
                  <span className="text-[#F5F0FF] truncate max-w-[280px]">
                    {gamepadInfo.connected
                      ? `${tr.settings.gamepadConnected} (${gamepadInfo.name})`
                      : tr.settings.gamepadNone}
                  </span>
                </div>

                <div className="flex flex-col items-center gap-2">
                  {renderCenteredMenuBtn(
                    'keyboard',
                    tr.settings.keyboardConfig,
                    () => navigateScreen('keyboard'),
                    true
                  )}
                </div>

                {renderCycleRow(
                  'gamepadVibration',
                  tr.settings.gamepadVibration,
                  draft.gamepadVibration ? tr.settings.on : tr.settings.off
                )}

                {renderSubFooter('root')}
              </div>
            )}

            {/* KEYBOARD REMAPPING 2-COLUMN SCREEN */}
            {screen === 'keyboard' && (
              <div className="mx-auto max-w-2xl">
                <p className="mb-4 text-center text-xs tracking-wide text-[#C4B5FD]/75">
                  <Keyboard className="mr-1.5 inline h-3.5 w-3.5 text-[#C4B5FD]" />
                  {capturingAction ? tr.settings.cancelRebindHint : tr.settings.rebindHint}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1.5">
                  {[KEYBIND_ORDER_LEFT, KEYBIND_ORDER_RIGHT].map((col, colIdx) => (
                    <div key={colIdx} className="space-y-1.5">
                      {col.map((action) => {
                        const rowId = `bind_${action}`;
                        const idx = rowIndex(rowId);
                        const active = idx === selectedIdx;
                        const listening = capturingAction === action;
                        return (
                          <button
                            key={action}
                            type="button"
                            onMouseEnter={() => idx >= 0 && setSelectedIdx(idx)}
                            onClick={() => setCapturingAction(action)}
                            className={`flex w-full items-center justify-between gap-3 px-2.5 py-1.5 text-left transition-all ${
                              listening
                                ? 'border border-[#E9DFFF]/80 bg-[#24143E] shadow-[0_0_16px_rgba(139,92,246,0.45)]'
                                : active
                                ? 'bg-[#1D1138]/60'
                                : 'hover:bg-[#140B29]/40'
                            }`}
                          >
                            <span
                              className={`font-display text-xs tracking-[0.1em] ${
                                active || listening ? 'text-[#F5F0FF]' : 'text-[#C4B5FD]/85'
                              }`}
                            >
                              {tr.actions[action]}
                            </span>

                            <span
                              className={`min-w-[82px] border px-2.5 py-1 text-center font-display text-[11px] font-semibold tracking-wider transition-colors whitespace-nowrap ${
                                listening
                                  ? 'border-[#F5F0FF] bg-[#3B1F68] text-white animate-pulse'
                                  : active
                                  ? 'border-[#C4B5FD]/80 bg-[#1B1033] text-[#F5F0FF]'
                                  : 'border-[#8B5CF6]/45 bg-[#0C0718] text-[#E9DFFF]'
                              }`}
                            >
                              {listening
                                ? tr.settings.pressAnyKey
                                : formatKeyCode(draft.keybinds[action], draft.language)}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  ))}
                </div>

                {renderSubFooter('controls')}
              </div>
            )}

            {/* ACCESSIBILITY & GAME OPTIONS */}
            {screen === 'accessibility' && (
              <div className="mx-auto max-w-xl space-y-2">
                {renderCycleRow(
                  'screenShakeLevel',
                  tr.settings.screenShake,
                  shakeLabel(draft.screenShakeLevel)
                )}
                {renderCycleRow(
                  'reduceFlashes',
                  tr.settings.reduceFlashes,
                  draft.reduceFlashes ? tr.settings.on : tr.settings.off
                )}
                {renderCycleRow(
                  'vfxIntensity',
                  tr.settings.vfxAccessibility,
                  vfxAccessibilityLabel(draft.visualEffects)
                )}
                {renderCycleRow(
                  'highReadability',
                  tr.settings.readabilityMode,
                  draft.highReadability
                    ? tr.settings.readabilityHigh
                    : tr.settings.readabilityStandard
                )}

                {mode === 'menu' && existingSave && (
                  <div className="mt-5 border-t border-[#8B5CF6]/20 pt-4">
                    <p className="mb-2.5 text-center font-display text-[11px] tracking-[0.18em] text-[#C4B5FD]/70">
                      {tr.settings.saveManagement}
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={exportSaveJson}
                        className="border border-[#8B5CF6]/45 bg-[#120A24] px-4 py-1.5 font-display text-xs tracking-wider text-[#E9DFFF] hover:border-[#E9DFFF] transition-colors"
                      >
                        {tr.settings.exportSave}
                      </button>
                      {onResetSave &&
                        (!confirmResetSave ? (
                          <button
                            type="button"
                            onClick={() => setConfirmResetSave(true)}
                            className="border border-[#4C265E] bg-[#12081B] px-4 py-1.5 font-display text-xs tracking-wider text-[#C4B5FD]/80 hover:border-[#C4B5FD] hover:text-white transition-colors"
                          >
                            {tr.settings.deleteSave}
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              onResetSave();
                              setConfirmResetSave(false);
                            }}
                            className="border border-[#E9DFFF] bg-[#2E1349] px-4 py-1.5 font-display text-xs font-semibold tracking-wider text-white"
                          >
                            {tr.settings.confirmDeleteSave}
                          </button>
                        ))}
                    </div>
                  </div>
                )}

                {renderSubFooter('root')}
              </div>
            )}

            {/* LANGUAGE SUBMENU */}
            {screen === 'language' && (
              <div className="mx-auto max-w-md space-y-3">
                <p className="mb-2 text-center text-xs text-[#C4B5FD]/70">
                  {tr.settings.languageHint}
                </p>
                <div className="flex flex-col items-center gap-2">
                  {AVAILABLE_LOCALES.map((loc) => {
                    const isSelectedLocale = draft.language === loc.code;
                    return renderCenteredMenuBtn(
                      `lang_${loc.code}`,
                      `${isSelectedLocale ? '◆ ' : ''}${loc.label}`,
                      () => {
                        audioEngine.playMenuConfirm();
                        setDraft((p) => ({ ...p, language: loc.code }));
                      },
                      isSelectedLocale
                    );
                  })}
                </div>
                {renderSubFooter('root')}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer Guidance */}
      <footer className="relative z-10 text-center text-[11px] tracking-[0.14em] text-[#C4B5FD]/50">
        {tr.settings.footerHint}
      </footer>

      {/* CRITICAL VIDEO CHANGE CONFIRMATION MODAL */}
      <AnimatePresence>
        {videoConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-[#040208]/85 p-4 backdrop-blur-sm"
          >
            <div className="relative w-full max-w-md border border-[#C4B5FD]/60 bg-[#0D071B] p-6 text-center shadow-[0_0_50px_rgba(8,6,16,0.98)]">
              <div className="pointer-events-none absolute inset-1.5 border border-[#8B5CF6]/25" />
              <div className="relative z-10">
                <h3 className="font-display text-lg font-semibold tracking-[0.16em] text-[#F5F0FF]">
                  {tr.settings.videoConfirmTitle}
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-[#C4B5FD] tabular-nums">
                  {tr.settings.videoConfirmDesc} {videoConfirm.secondsLeft}s
                </p>
                <div className="mt-6 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      audioEngine.playMenuConfirm();
                      setVideoConfirm(null);
                    }}
                    className="font-display border border-[#C4B5FD]/75 bg-[#24143E] px-5 py-2 text-xs font-semibold tracking-[0.16em] text-[#F5F0FF] hover:bg-[#8B5CF6]/40 transition-colors"
                  >
                    {tr.settings.keepVideoSettings}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const reverted = videoConfirm.prevOptions;
                      setDraft(reverted);
                      onUpdateOptions(reverted);
                      void tryApplyFullscreen(reverted.displayMode);
                      setVideoConfirm(null);
                    }}
                    className="font-display flex items-center gap-1.5 border border-[#8B5CF6]/45 px-4 py-2 text-xs tracking-[0.14em] text-[#C4B5FD] hover:text-white transition-colors"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>{tr.settings.revertVideoSettings}</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* UNSAVED CHANGES GUARD MODAL */}
      <AnimatePresence>
        {unsavedPrompt && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-[#040208]/85 p-4 backdrop-blur-sm"
          >
            <div className="relative w-full max-w-md border border-[#C4B5FD]/60 bg-[#0D071B] p-6 text-center shadow-[0_0_50px_rgba(8,6,16,0.98)]">
              <div className="pointer-events-none absolute inset-1.5 border border-[#8B5CF6]/25" />
              <div className="relative z-10">
                <h3 className="font-display text-lg font-semibold tracking-[0.16em] text-[#F5F0FF]">
                  {tr.settings.unsavedTitle}
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-[#C4B5FD]">
                  {tr.settings.unsavedDesc}
                </p>
                <div className="mt-6 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setUnsavedPrompt(false);
                      void commitDraft(draft, true);
                    }}
                    className="font-display border border-[#C4B5FD]/75 bg-[#24143E] px-5 py-2 text-xs font-semibold tracking-[0.16em] text-[#F5F0FF] hover:bg-[#8B5CF6]/40 transition-colors"
                  >
                    {tr.settings.applyAndBack}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setUnsavedPrompt(false);
                      setDraft(options);
                      onResume();
                    }}
                    className="font-display border border-[#8B5CF6]/45 px-5 py-2 text-xs tracking-[0.14em] text-[#C4B5FD] hover:border-[#E9DFFF] hover:text-white transition-colors"
                  >
                    {tr.settings.discardChanges}
                  </button>
                  <button
                    type="button"
                    onClick={() => setUnsavedPrompt(false)}
                    className="font-display py-1.5 text-xs tracking-[0.14em] text-[#C4B5FD]/70 hover:text-white transition-colors"
                  >
                    {tr.settings.keepEditing}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
