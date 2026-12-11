import {
  GameOptions,
  GraphicsQualityPreset,
  KeybindAction,
  KeybindsMap,
  LocaleCode,
} from './types';

export const DEFAULT_KEYBINDS: KeybindsMap = {
  up: 'KeyW',
  down: 'KeyS',
  left: 'KeyA',
  right: 'KeyD',
  jump: 'Space',
  attack: 'KeyJ',
  dash: 'ShiftLeft',
  lance: 'KeyF',
  pulse: 'KeyR',
  heal: 'KeyH',
  interact: 'KeyE',
  lanternReveal: 'KeyT',
  inventory: 'Tab',
  journal: 'KeyL',
  map: 'KeyM',
};

export const KEYBIND_ORDER_LEFT: KeybindAction[] = [
  'up',
  'down',
  'left',
  'right',
  'jump',
  'dash',
  'interact',
];

export const KEYBIND_ORDER_RIGHT: KeybindAction[] = [
  'attack',
  'lance',
  'pulse',
  'heal',
  'lanternReveal',
  'inventory',
  'journal',
  'map',
];

export const CREATE_DEFAULT_OPTIONS = (): GameOptions => ({
  muted: false,
  masterVolume: 9,
  musicVolume: 8,
  sfxVolume: 9,
  ambientVolume: 8,

  resolution: 'auto',
  displayMode: 'windowed',
  fpsCap: 0,
  brightness: 1.05,
  screenScale: 0,
  calibrated: false,

  graphicsQuality: 'high',
  shadowQuality: 'high',
  particleIntensity: 'high',
  lightingQuality: 'high',
  visualEffects: 'high',
  postProcessing: 'subtle',
  blurQuality: 'high',
  ditheringQuality: 'low',
  filmGrain: true,
  highParticles: true,
  volumetricLight: true,

  keybinds: { ...DEFAULT_KEYBINDS },
  gamepadVibration: true,

  screenShake: true,
  screenShakeLevel: 'full',
  reduceFlashes: false,
  highReadability: false,

  language: 'pt-BR',
});

export function syncDerivedOptions(opt: GameOptions): GameOptions {
  return {
    ...opt,
    screenShake: opt.screenShakeLevel !== 'off',
    highParticles: opt.particleIntensity === 'high' || opt.particleIntensity === 'ultra',
    volumetricLight: opt.lightingQuality === 'high',
  };
}

export function normalizeOptions(raw?: Partial<GameOptions> | null): GameOptions {
  const base = CREATE_DEFAULT_OPTIONS();
  if (!raw || typeof raw !== 'object') return base;

  const mergedKeybinds: KeybindsMap = {
    ...DEFAULT_KEYBINDS,
    ...(raw.keybinds && typeof raw.keybinds === 'object' ? raw.keybinds : {}),
  };

  // Backfill legacy booleans into granular settings if upgrading from an older save
  const legacyScreenShakeLevel =
    raw.screenShakeLevel ?? (raw.screenShake === false ? 'off' : 'full');
  const legacyParticleIntensity =
    raw.particleIntensity ?? (raw.highParticles === false ? 'low' : 'high');
  const legacyLightingQuality =
    raw.lightingQuality ?? (raw.volumetricLight === false ? 'low' : 'high');

  const merged: GameOptions = {
    ...base,
    ...raw,
    masterVolume: clampNum(raw.masterVolume, 0, 10, base.masterVolume),
    musicVolume: clampNum(raw.musicVolume, 0, 10, base.musicVolume),
    sfxVolume: clampNum(raw.sfxVolume, 0, 10, base.sfxVolume),
    ambientVolume: clampNum(raw.ambientVolume, 0, 10, base.ambientVolume),
    brightness: clampNum(raw.brightness, 0.65, 1.45, base.brightness),
    screenScale: clampNum(raw.screenScale, 0, 10, base.screenScale),
    screenShakeLevel: legacyScreenShakeLevel,
    particleIntensity: legacyParticleIntensity,
    lightingQuality: legacyLightingQuality,
    blurQuality:
      raw.blurQuality === 'low' || raw.blurQuality === 'medium' || raw.blurQuality === 'high'
        ? raw.blurQuality
        : base.blurQuality,
    ditheringQuality:
      raw.ditheringQuality === 'off' || raw.ditheringQuality === 'low' || raw.ditheringQuality === 'high'
        ? raw.ditheringQuality
        : base.ditheringQuality,
    filmGrain: typeof raw.filmGrain === 'boolean' ? raw.filmGrain : base.filmGrain,
    keybinds: mergedKeybinds,
    language: raw.language === 'en-US' ? 'en-US' : 'pt-BR',
  };

  return syncDerivedOptions(merged);
}

function clampNum(val: unknown, min: number, max: number, fallback: number): number {
  if (typeof val !== 'number' || !Number.isFinite(val)) return fallback;
  return Math.max(min, Math.min(max, val));
}

export function applyGraphicsPreset(
  current: GameOptions,
  preset: Exclude<GraphicsQualityPreset, 'custom'>
): GameOptions {
  const next: GameOptions = { ...current, graphicsQuality: preset };
  if (preset === 'low') {
    next.shadowQuality = 'off';
    next.particleIntensity = 'low';
    next.lightingQuality = 'low';
    next.visualEffects = 'low';
    next.postProcessing = 'off';
    next.blurQuality = 'low';
  } else if (preset === 'medium') {
    next.shadowQuality = 'medium';
    next.particleIntensity = 'medium';
    next.lightingQuality = 'high';
    next.visualEffects = 'medium';
    next.postProcessing = 'subtle';
    next.blurQuality = 'medium';
  } else if (preset === 'high') {
    next.shadowQuality = 'high';
    next.particleIntensity = 'high';
    next.lightingQuality = 'high';
    next.visualEffects = 'high';
    next.postProcessing = 'subtle';
    next.blurQuality = 'high';
  } else {
    next.shadowQuality = 'high';
    next.particleIntensity = 'ultra';
    next.lightingQuality = 'high';
    next.visualEffects = 'high';
    next.postProcessing = 'high';
    next.blurQuality = 'high';
  }
  return syncDerivedOptions(next);
}

export function detectGraphicsPreset(opt: GameOptions): GraphicsQualityPreset {
  if (
    opt.shadowQuality === 'off' &&
    opt.particleIntensity === 'low' &&
    opt.lightingQuality === 'low' &&
    opt.visualEffects === 'low' &&
    opt.postProcessing === 'off'
  ) {
    return 'low';
  }
  if (
    opt.shadowQuality === 'medium' &&
    opt.particleIntensity === 'medium' &&
    opt.lightingQuality === 'high' &&
    opt.visualEffects === 'medium' &&
    opt.postProcessing === 'subtle'
  ) {
    return 'medium';
  }
  if (
    opt.shadowQuality === 'high' &&
    opt.particleIntensity === 'high' &&
    opt.lightingQuality === 'high' &&
    opt.visualEffects === 'high' &&
    opt.postProcessing === 'subtle'
  ) {
    return 'high';
  }
  if (
    opt.shadowQuality === 'high' &&
    opt.particleIntensity === 'ultra' &&
    opt.lightingQuality === 'high' &&
    opt.visualEffects === 'high' &&
    opt.postProcessing === 'high'
  ) {
    return 'ultra';
  }
  return 'custom';
}

export function formatKeyCode(code: string, lang: LocaleCode = 'pt-BR'): string {
  if (!code) return '---';
  if (code.startsWith('Key')) return code.slice(3).toUpperCase();
  if (code.startsWith('Digit')) return code.slice(5);
  switch (code) {
    case 'Space':
      return lang === 'en-US' ? 'SPACE' : 'ESPAÇO';
    case 'ShiftLeft':
      return 'L-SHIFT';
    case 'ShiftRight':
      return 'R-SHIFT';
    case 'ControlLeft':
      return 'L-CTRL';
    case 'ControlRight':
      return 'R-CTRL';
    case 'AltLeft':
      return 'ALT';
    case 'AltRight':
      return 'R-ALT';
    case 'Tab':
      return 'TAB';
    case 'Enter':
      return 'ENTER';
    case 'Backspace':
      return 'BACKSPACE';
    case 'ArrowUp':
      return '↑';
    case 'ArrowDown':
      return '↓';
    case 'ArrowLeft':
      return '←';
    case 'ArrowRight':
      return '→';
    case 'Comma':
      return ',';
    case 'Period':
      return '.';
    case 'Slash':
      return '/';
    case 'Semicolon':
      return ';';
    case 'Quote':
      return "'";
    case 'BracketLeft':
      return '[';
    case 'BracketRight':
      return ']';
    default:
      return code.toUpperCase();
  }
}

export function getResolutionCap(res: GameOptions['resolution']): { w: number; h: number } | null {
  switch (res) {
    case '1920x1080':
      return { w: 1920, h: 1080 };
    case '1600x900':
      return { w: 1600, h: 900 };
    case '1280x720':
      return { w: 1280, h: 720 };
    case '960x540':
      return { w: 960, h: 540 };
    default:
      return null;
  }
}

export interface GamepadSnapshot {
  connected: boolean;
  name: string | null;
  moveX: number;
  moveY: number;
  jump: boolean;
  attack: boolean;
  dash: boolean;
  interact: boolean;
  heal: boolean;
  lance: boolean;
  pulse: boolean;
  pause: boolean;
  navUp: boolean;
  navDown: boolean;
  navLeft: boolean;
  navRight: boolean;
  confirm: boolean;
  back: boolean;
}

const EMPTY_GAMEPAD: GamepadSnapshot = {
  connected: false,
  name: null,
  moveX: 0,
  moveY: 0,
  jump: false,
  attack: false,
  dash: false,
  interact: false,
  heal: false,
  lance: false,
  pulse: false,
  pause: false,
  navUp: false,
  navDown: false,
  navLeft: false,
  navRight: false,
  confirm: false,
  back: false,
};

export function pollGamepadState(): GamepadSnapshot {
  if (typeof navigator === 'undefined' || !navigator.getGamepads) {
    return EMPTY_GAMEPAD;
  }
  const pads = navigator.getGamepads();
  const pad = Array.from(pads).find((p) => p && p.connected) ?? null;
  if (!pad) return EMPTY_GAMEPAD;

  const ax0 = Math.abs(pad.axes[0] ?? 0) > 0.24 ? pad.axes[0] : 0;
  const ax1 = Math.abs(pad.axes[1] ?? 0) > 0.24 ? pad.axes[1] : 0;
  const b = (idx: number) => Boolean(pad.buttons[idx]?.pressed);

  const dUp = b(12);
  const dDown = b(13);
  const dLeft = b(14);
  const dRight = b(15);

  const moveX = dRight ? 1 : dLeft ? -1 : ax0;
  const moveY = dDown ? 1 : dUp ? -1 : ax1;

  return {
    connected: true,
    name: pad.id || 'Gamepad',
    moveX,
    moveY,
    jump: b(0), // A / Cross
    attack: b(2) || b(5), // X / Square or RB
    dash: b(1) || b(7), // B / Circle or RT
    interact: b(3), // Y / Triangle
    heal: b(4), // LB
    lance: b(6), // LT
    pulse: b(10) || b(11), // L3 / R3
    pause: b(9), // Start
    navUp: dUp || ax1 < -0.55,
    navDown: dDown || ax1 > 0.55,
    navLeft: dLeft || ax0 < -0.55,
    navRight: dRight || ax0 > 0.55,
    confirm: b(0),
    back: b(1),
  };
}
