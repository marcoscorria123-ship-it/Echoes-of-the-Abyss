import { RoomData } from './types';

export interface PlayerRenderState {
  x: number;
  y: number;
  w: number;
  h: number;
  vx: number;
  vy: number;
  facing: 1 | -1;
  onGround: boolean;
  isDashing: boolean;
  hasEchoDash: boolean;
  hasMemoryBlade: boolean;
  invulnTimer: number;
  attackTimer: number;
  attackDir: 'left' | 'right' | 'up' | 'down';
  chargeRatio: number;
  isHealing: boolean;
  isDying?: boolean;
  deathTimer?: number;
  isSwimming?: boolean;
  comboStep?: number;
  doubleJumpTimer?: number;
  hasTideBlessing?: boolean;
  boundTimer?: number;
  discoveryLevel?: number;
  swordLevel?: 1 | 2 | 3;
  swordColor?: string;
  swordGlow?: string;
  hasFlameEco?: boolean;
  hasStepsLumSynergy?: boolean;
  animTime: number;
  afterimages: Array<{ x: number; y: number; facing: 1 | -1; alpha: number }>;
  cloakPoints: Array<{ x: number; y: number }>;
}

export interface EnemyRenderState {
  id: string;
  type:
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
    | 'pitch_mite'
    | 'ash_moth'
    | 'crystal_watcher_miniboss'
    | 'memory_herald_miniboss'
    | 'runic_sentinel_miniboss'
    | 'root_guardian_phase1';
  x: number;
  y: number;
  w: number;
  h: number;
  vx: number;
  vy: number;
  hp: number;
  maxHp: number;
  facing: 1 | -1;
  state:
    | 'intro'
    | 'patrol'
    | 'windup'
    | 'attack'
    | 'recover'
    | 'leap'
    | 'slam'
    | 'phase_transition'
    | 'dying'
    | 'burrowed'
    | 'guiding'
    | 'phasing'
    | 'guarding'
    | 'evade'
    | 'retreat'
    | 'wait_stage';
  attackKind?:
    | 'ashes'
    | 'lunge'
    | 'blast'
    | 'lance'
    | 'slash'
    | 'pillars'
    | 'rain'
    | 'roots'
    | 'spores'
    | 'echo_orb'
    | 'snare'
    | 'slam'
    | 'sonic_ring'
    | 'whirlpool'
    | 'water_chain'
    | 'tail_slash'
    | 'ink_orb'
    | 'shock_dart'
    | 'leviathan_sweep'
    | 'decoy';
  phase?: 1 | 2 | 3;
  stateTimer: number;
  hitFlash: number;
  dead: boolean;
  friendly?: boolean;
  whisperText?: string;
  isDecoy?: boolean;
  isGuarding?: boolean;
  guardTimer?: number;
  evadeCooldown?: number;
  alerted?: boolean;
  behavior?: 'patrol' | 'ambush' | 'guard';
  detectRange?: number;
  leashRange?: number;
}

export interface WhirlpoolZone {
  x: number;
  y: number;
  radius: number;
  life: number;
  maxLife: number;
  strength: number;
}

export interface AbyssPillar {
  x: number;
  y: number;
  w: number;
  h: number;
  warnTimer: number;
  activeTimer: number;
  variant?: 'abyss' | 'root';
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  life: number;
  maxLife: number;
  kind?: 'spark' | 'butterfly' | 'ring' | 'dust';
}

export interface Projectile {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  fromPlayer: boolean;
  damage: number;
  life: number;
  color: string;
  piercing?: boolean;
  hitEnemyIds?: string[];
  kind?: 'standard' | 'sonic_ring' | 'water_chain' | 'ink_orb' | 'electric_orb' | 'decoy_orb';
  maxRadius?: number;
  snareDuration?: number;
}

export interface FloatingPickup {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  value: number;
  age: number;
}

const backdropCache: Record<string, HTMLImageElement> = {};

function getBackdropImage(src?: string): HTMLImageElement | null {
  if (!src) return null;
  if (!backdropCache[src]) {
    const img = new Image();
    img.src = src;
    backdropCache[src] = img;
  }
  const cached = backdropCache[src];
  return cached.complete && cached.naturalWidth > 0 ? cached : null;
}

export interface RendererQualityConfig {
  shadowScale: number; // 0 = off, 0.55 = medium, 1 = high
  blurQuality: 'low' | 'medium' | 'high';
  particleScale: number; // 0.45 = low, 0.75 = medium, 1 = high, 1.45 = ultra
  lightingQuality: 'low' | 'high';
  visualEffects: 'low' | 'medium' | 'high';
  reduceFlashes: boolean;
}

let rendererQuality: RendererQualityConfig = {
  shadowScale: 1,
  blurQuality: 'high',
  particleScale: 1,
  lightingQuality: 'high',
  visualEffects: 'high',
  reduceFlashes: false,
};

export function setRendererQuality(cfg: Partial<RendererQualityConfig>): void {
  rendererQuality = { ...rendererQuality, ...cfg };
}

function sb(blur: number): number {
  const blurFactor =
    rendererQuality.blurQuality === 'low'
      ? 0.45
      : rendererQuality.blurQuality === 'medium'
      ? 0.75
      : 1;
  return rendererQuality.shadowScale <= 0
    ? 0
    : Math.round(blur * rendererQuality.shadowScale * blurFactor * 10) / 10;
}

export function drawRoomBackground(
  ctx: CanvasRenderingContext2D,
  room: RoomData,
  camX: number,
  camY: number,
  viewW: number,
  viewH: number,
  time: number,
  volumetricLight = true,
  highParticles = true,
  worldFlags?: { forestPurified?: boolean; motherPhase?: number }
): void {
  const isEchoForestTheme =
    room.theme === 'whispering_woods' ||
    room.theme === 'root_trail' ||
    room.theme === 'reflection_lake' ||
    room.theme === 'moth_sanctuary' ||
    room.theme === 'silenced_village' ||
    room.theme === 'ancestral_tree' ||
    room.theme === 'spore_gardens';

  // Deep cohesive cavern, moonlit gothic valley & forest gradient
  const grad = ctx.createLinearGradient(0, 0, 0, viewH);
  if (room.theme === 'awakening_valley') {
    grad.addColorStop(0, '#222533');
    grad.addColorStop(0.45, '#2E2B3E');
    grad.addColorStop(0.78, '#171622');
    grad.addColorStop(1, '#08070D');
  } else if (room.theme === 'abyss_bridge') {
    grad.addColorStop(0, '#140822');
    grad.addColorStop(0.5, '#22133B');
    grad.addColorStop(1, '#07050E');
  } else if (room.theme === 'abyss_throne') {
    grad.addColorStop(0, '#0B0516');
    grad.addColorStop(0.55, '#190C30');
    grad.addColorStop(1, '#06040B');
  } else if (room.theme === 'royal_tower') {
    grad.addColorStop(0, '#140B29');
    grad.addColorStop(0.5, '#241447');
    grad.addColorStop(1, '#07040F');
  } else if (room.theme === 'silence_mines') {
    grad.addColorStop(0, '#0D0A14');
    grad.addColorStop(0.5, '#1D1524');
    grad.addColorStop(1, '#050408');
  } else if (room.theme === 'sunken_city') {
    grad.addColorStop(0, '#05151C');
    grad.addColorStop(0.55, '#0D2F3B');
    grad.addColorStop(1, '#030B10');
  } else if (room.theme === 'spore_gardens') {
    grad.addColorStop(0, '#051914');
    grad.addColorStop(0.52, '#0E3326');
    grad.addColorStop(1, '#040B08');
  } else if (room.theme === 'deep_abyss') {
    grad.addColorStop(0, '#04020B');
    grad.addColorStop(0.55, '#120526');
    grad.addColorStop(1, '#020106');
  } else if (room.theme === 'corrupted_forest') {
    if (worldFlags?.forestPurified) {
      grad.addColorStop(0, '#0C0A1E');
      grad.addColorStop(0.55, '#1B143D');
      grad.addColorStop(1, '#070511');
    } else {
      grad.addColorStop(0, '#0E0518');
      grad.addColorStop(0.5, '#25103B');
      grad.addColorStop(1, '#07040C');
    }
  } else if (room.theme === 'root_cavern') {
    grad.addColorStop(0, '#070311');
    grad.addColorStop(0.55, worldFlags?.forestPurified ? '#171133' : '#1A0B2B');
    grad.addColorStop(1, '#040208');
  } else if (room.theme === 'root_trail') {
    grad.addColorStop(0, '#04140D');
    grad.addColorStop(0.55, '#0D2B1D');
    grad.addColorStop(1, '#030A07');
  } else if (room.theme === 'reflection_lake') {
    grad.addColorStop(0, '#051A16');
    grad.addColorStop(0.55, '#0E362C');
    grad.addColorStop(1, '#04100D');
  } else if (room.theme === 'moth_sanctuary') {
    grad.addColorStop(0, '#071C14');
    grad.addColorStop(0.5, '#123C2B');
    grad.addColorStop(1, '#040E0A');
  } else if (room.theme === 'silenced_village') {
    grad.addColorStop(0, '#06150F');
    grad.addColorStop(0.55, '#102C20');
    grad.addColorStop(1, '#040A07');
  } else if (room.theme === 'ancestral_tree') {
    const mp = worldFlags?.motherPhase ?? 1;
    if (mp >= 3) {
      grad.addColorStop(0, '#0A1E15');
      grad.addColorStop(0.48, '#1B3A26');
      grad.addColorStop(1, '#060E09');
    } else if (mp === 2) {
      grad.addColorStop(0, '#071B13');
      grad.addColorStop(0.5, '#133625');
      grad.addColorStop(1, '#040B08');
    } else {
      grad.addColorStop(0, '#05150E');
      grad.addColorStop(0.5, '#0F2E20');
      grad.addColorStop(1, '#030906');
    }
  } else if (room.theme === 'whispering_woods') {
    grad.addColorStop(0, '#05170F');
    grad.addColorStop(0.5, '#0F3222');
    grad.addColorStop(1, '#040B07');
  } else if (room.theme === 'silent_ruins') {
    grad.addColorStop(0, '#09232E');
    grad.addColorStop(0.52, '#134452');
    grad.addColorStop(1, '#050C12');
  } else if (room.theme === 'abandoned_village') {
    grad.addColorStop(0, '#0D242B');
    grad.addColorStop(0.52, '#1B3D47');
    grad.addColorStop(1, '#070B10');
  } else if (room.theme === 'ancient_passage_p1') {
    grad.addColorStop(0, '#090517');
    grad.addColorStop(0.54, '#211145');
    grad.addColorStop(1, '#05030C');
  } else if (room.theme === 'subterranean_roots') {
    grad.addColorStop(0, '#09061A');
    grad.addColorStop(0.52, '#201247');
    grad.addColorStop(1, '#04030B');
  } else if (room.theme === 'forgotten_library') {
    grad.addColorStop(0, '#0A0817');
    grad.addColorStop(0.52, '#1B1436');
    grad.addColorStop(1, '#06040C');
  } else if (room.theme === 'memory_sanctuary') {
    grad.addColorStop(0, '#120B2E');
    grad.addColorStop(0.48, '#2D1654');
    grad.addColorStop(1, '#0A0618');
  } else if (room.theme === 'memory_lake') {
    grad.addColorStop(0, '#0A2130');
    grad.addColorStop(0.52, '#184252');
    grad.addColorStop(1, '#07121A');
  } else if (room.theme === 'guardian_chamber') {
    grad.addColorStop(0, '#0B161B');
    grad.addColorStop(0.55, '#1B2A30');
    grad.addColorStop(1, '#060A0D');
  } else if (room.theme === 'cartographer_tower') {
    grad.addColorStop(0, '#0F0A22');
    grad.addColorStop(0.5, '#2C194F');
    grad.addColorStop(1, '#070511');
  } else if (room.theme === 'cartographer_ruins' || room.theme === 'cathedral_atrium') {
    grad.addColorStop(0, '#0D071B');
    grad.addColorStop(0.55, '#1B0F34');
    grad.addColorStop(1, '#06040C');
  } else {
    grad.addColorStop(0, '#07050E');
    grad.addColorStop(0.55, '#130B26');
    grad.addColorStop(1, '#06040B');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, viewW, viewH);

  // ==================== FASE 1 CUSTOM BIOME BACKDROPS ====================
  if (room.theme === 'silent_ruins') {
    ctx.save();
    // Sunlit cyan-teal rays piercing down into sunken gothic ruins
    if (volumetricLight && rendererQuality.lightingQuality === 'high') {
      ctx.globalCompositeOperation = 'screen';
      for (let r = 0; r < 5; r++) {
        const rx = ((r * 340 - camX * 0.12 + Math.sin(time * 0.35 + r) * 20) % (viewW + 420)) - 120;
        const ray = ctx.createLinearGradient(rx, 0, rx + 90, viewH * 0.85);
        ray.addColorStop(0, 'rgba(103, 232, 249, 0.16)');
        ray.addColorStop(0.6, 'rgba(45, 212, 191, 0.06)');
        ray.addColorStop(1, 'rgba(15, 23, 42, 0)');
        ctx.fillStyle = ray;
        ctx.beginPath();
        ctx.moveTo(rx - 30, 0);
        ctx.lineTo(rx + 60, 0);
        ctx.lineTo(rx + 180, viewH * 0.9);
        ctx.lineTo(rx + 10, viewH * 0.9);
        ctx.closePath();
        ctx.fill();
      }
      ctx.globalCompositeOperation = 'source-over';
    }
    // Parallax sunken archway spires
    const pOff = -camX * 0.18;
    ctx.fillStyle = 'rgba(7, 22, 30, 0.78)';
    ctx.strokeStyle = 'rgba(94, 234, 212, 0.16)';
    ctx.lineWidth = 1.6;
    for (let i = 0; i < 6; i++) {
      const ax = ((i * 340 + pOff) % (viewW + 420)) - 160;
      const aw = 135;
      const ah = 260 + (i % 2) * 55;
      const ay = viewH - ah;
      ctx.fillRect(ax, ay, 34, ah);
      ctx.fillRect(ax + aw - 34, ay, 34, ah);
      ctx.beginPath();
      ctx.arc(ax + aw / 2, ay + 24, aw / 2, Math.PI, 0);
      ctx.lineWidth = 16;
      ctx.strokeStyle = 'rgba(7, 22, 30, 0.84)';
      ctx.stroke();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = 'rgba(103, 232, 249, 0.18)';
      ctx.strokeRect(ax, ay, 34, ah);
    }
    // Glowing amber & magenta coral-moss floor clusters
    for (let f = 0; f < 10; f++) {
      const fx = ((f * 230 - camX * 0.4) % (viewW + 240)) - 60;
      const fy = viewH - 36 - (f % 3) * 8;
      ctx.fillStyle = f % 2 === 0 ? 'rgba(251, 191, 36, 0.25)' : 'rgba(232, 121, 249, 0.22)';
      ctx.beginPath();
      ctx.arc(fx, fy, 16, Math.PI, 0);
      ctx.fill();
    }
    ctx.restore();
  } else if (room.theme === 'abandoned_village') {
    ctx.save();
    const pOff = -camX * 0.16;
    // Distant misty peaked rooftops + violet-lit shrine silhouette
    const houses = [
      { x: 110, w: 170, h: 210, violet: false },
      { x: 380, w: 220, h: 265, violet: false },
      { x: 740, w: 185, h: 225, violet: true },
      { x: 1080, w: 205, h: 245, violet: false },
    ];
    for (const h of houses) {
      const hx = ((h.x + pOff) % (viewW + 460)) - 160;
      const baseY = viewH * 0.84;
      ctx.fillStyle = h.violet ? '#1B112B' : '#0E2027';
      ctx.strokeStyle = h.violet ? 'rgba(192, 132, 252, 0.28)' : 'rgba(94, 234, 212, 0.14)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(hx, baseY);
      ctx.lineTo(hx, baseY - h.h * 0.56);
      ctx.lineTo(hx + h.w * 0.5, baseY - h.h);
      ctx.lineTo(hx + h.w, baseY - h.h * 0.56);
      ctx.lineTo(hx + h.w, baseY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      if (h.violet) {
        const sg = ctx.createRadialGradient(hx + h.w * 0.5, baseY - 60, 4, hx + h.w * 0.5, baseY - 60, 120);
        sg.addColorStop(0, 'rgba(192, 132, 252, 0.34)');
        sg.addColorStop(1, 'rgba(192, 132, 252, 0)');
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.arc(hx + h.w * 0.5, baseY - 60, 120, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    const vFog = ctx.createLinearGradient(0, viewH * 0.55, 0, viewH);
    vFog.addColorStop(0, 'rgba(20, 83, 92, 0)');
    vFog.addColorStop(1, 'rgba(13, 42, 52, 0.42)');
    ctx.fillStyle = vFog;
    ctx.fillRect(0, viewH * 0.55, viewW, viewH * 0.45);
    ctx.restore();
  } else if (room.theme === 'ancient_passage_p1') {
    ctx.save();
    const pOff = -camX * 0.16;
    // Deep violet crystal chasm mist + timber mining scaffolding frames
    const cGlow = ctx.createRadialGradient(viewW * 0.5, viewH * 0.45, 20, viewW * 0.5, viewH * 0.45, viewW * 0.52);
    cGlow.addColorStop(0, 'rgba(139, 92, 246, 0.24)');
    cGlow.addColorStop(1, 'rgba(9, 5, 23, 0)');
    ctx.fillStyle = cGlow;
    ctx.fillRect(0, 0, viewW, viewH);

    ctx.strokeStyle = 'rgba(84, 56, 44, 0.5)';
    ctx.lineWidth = 4;
    for (let i = 0; i < 6; i++) {
      const sx = ((i * 310 + pOff) % (viewW + 360)) - 120;
      ctx.beginPath();
      ctx.moveTo(sx, 0);
      ctx.lineTo(sx, viewH);
      ctx.moveTo(sx + 110, 0);
      ctx.lineTo(sx + 110, viewH);
      ctx.moveTo(sx, viewH * 0.34);
      ctx.lineTo(sx + 110, viewH * 0.48);
      ctx.stroke();
      // Distant glowing amethyst crystals
      ctx.fillStyle = 'rgba(216, 180, 254, 0.26)';
      ctx.beginPath();
      ctx.moveTo(sx + 48, viewH * 0.72);
      ctx.lineTo(sx + 58, viewH * 0.62);
      ctx.lineTo(sx + 70, viewH * 0.72);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  } else if (room.theme === 'subterranean_roots') {
    ctx.save();
    const pOff = -camX * 0.18;
    // Colossal purple twisting roots spanning top-to-bottom + orange/magenta spore polyps
    for (let r = 0; r < 6; r++) {
      const rx = ((r * 310 + pOff) % (viewW + 380)) - 140;
      ctx.strokeStyle = r % 2 === 0 ? 'rgba(46, 22, 82, 0.78)' : 'rgba(67, 30, 110, 0.62)';
      ctx.lineWidth = 22 + (r % 3) * 8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(rx, 0);
      ctx.bezierCurveTo(rx + 65, viewH * 0.32, rx - 55, viewH * 0.68, rx + 24, viewH);
      ctx.stroke();

      // Glowing orange spore cluster
      const py = viewH * (0.28 + (r % 3) * 0.2);
      ctx.fillStyle = 'rgba(249, 115, 22, 0.55)';
      ctx.beginPath();
      ctx.arc(rx + 18, py, 6, 0, Math.PI * 2);
      ctx.arc(rx + 28, py + 7, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  } else if (room.theme === 'forgotten_library') {
    ctx.save();
    const pOff = -camX * 0.15;
    // Tall shadowed gothic bookshelves + moonlit arched library windows
    for (let b = 0; b < 7; b++) {
      const bx = ((b * 280 + pOff) % (viewW + 340)) - 120;
      ctx.fillStyle = 'rgba(18, 12, 34, 0.85)';
      ctx.fillRect(bx, viewH * 0.14, 150, viewH * 0.86);
      ctx.strokeStyle = 'rgba(139, 92, 246, 0.22)';
      ctx.lineWidth = 1.4;
      for (let shelf = viewH * 0.24; shelf < viewH * 0.9; shelf += 58) {
        ctx.beginPath();
        ctx.moveTo(bx + 8, shelf);
        ctx.lineTo(bx + 142, shelf);
        ctx.stroke();
      }
      // Arched skylight window beams between shelves
      if (b % 2 === 0 && volumetricLight) {
        const beam = ctx.createLinearGradient(bx + 190, 0, bx + 260, viewH * 0.92);
        beam.addColorStop(0, 'rgba(221, 214, 254, 0.18)');
        beam.addColorStop(1, 'rgba(139, 92, 246, 0)');
        ctx.fillStyle = beam;
        ctx.beginPath();
        ctx.moveTo(bx + 165, 0);
        ctx.lineTo(bx + 235, 0);
        ctx.lineTo(bx + 310, viewH);
        ctx.lineTo(bx + 150, viewH);
        ctx.closePath();
        ctx.fill();
      }
    }
    ctx.restore();
  } else if (room.theme === 'memory_sanctuary') {
    ctx.save();
    // Celestial nebula swirl + twinkling stars + roseate amethyst pillars
    const neb = ctx.createRadialGradient(viewW * 0.5, viewH * 0.34, 15, viewW * 0.5, viewH * 0.34, viewW * 0.46);
    neb.addColorStop(0, 'rgba(244, 114, 182, 0.28)');
    neb.addColorStop(0.45, 'rgba(168, 85, 247, 0.18)');
    neb.addColorStop(1, 'rgba(10, 6, 24, 0)');
    ctx.fillStyle = neb;
    ctx.fillRect(0, 0, viewW, viewH);

    for (let s = 0; s < 42; s++) {
      const sx = ((s * 173 - camX * 0.06) % viewW + viewW) % viewW;
      const sy = ((s * 97) % (viewH * 0.72));
      const twinkle = 0.35 + 0.65 * Math.abs(Math.sin(time * 2 + s));
      ctx.fillStyle = s % 3 === 0 ? `rgba(249, 168, 212, ${twinkle})` : `rgba(233, 223, 255, ${twinkle})`;
      ctx.beginPath();
      ctx.arc(sx, sy, (s % 2) + 1, 0, Math.PI * 2);
      ctx.fill();
    }
    const pOff = -camX * 0.16;
    ctx.fillStyle = 'rgba(34, 15, 62, 0.66)';
    for (let p = 0; p < 5; p++) {
      const px = ((p * 340 + pOff) % (viewW + 380)) - 120;
      ctx.fillRect(px, viewH * 0.18, 42, viewH * 0.82);
    }
    ctx.restore();
  } else if (room.theme === 'memory_lake') {
    ctx.save();
    // Cascading silver-teal waterfalls & lilac blossom silhouettes
    const pOff = -camX * 0.14;
    for (let w = 0; w < 3; w++) {
      const wx = ((w * 480 + pOff + 140) % (viewW + 460)) - 120;
      const wfGrad = ctx.createLinearGradient(wx, 0, wx, viewH * 0.8);
      wfGrad.addColorStop(0, 'rgba(165, 243, 252, 0.22)');
      wfGrad.addColorStop(0.7, 'rgba(94, 234, 212, 0.14)');
      wfGrad.addColorStop(1, 'rgba(20, 184, 166, 0.02)');
      ctx.fillStyle = wfGrad;
      ctx.fillRect(wx, 0, 74, viewH * 0.8);
      // Shimmer streaks falling down waterfall
      ctx.strokeStyle = 'rgba(224, 242, 254, 0.24)';
      ctx.lineWidth = 2;
      for (let st = 0; st < 4; st++) {
        const sy = ((time * 160 + st * 95 + w * 40) % (viewH * 0.72));
        ctx.beginPath();
        ctx.moveTo(wx + 12 + st * 16, sy);
        ctx.lineTo(wx + 12 + st * 16, sy + 42);
        ctx.stroke();
      }
    }
    // Lilac blossom clusters along upper corners
    ctx.fillStyle = 'rgba(192, 132, 252, 0.22)';
    for (let l = 0; l < 6; l++) {
      const lx = ((l * 310 - camX * 0.22) % (viewW + 320)) - 80;
      ctx.beginPath();
      ctx.ellipse(lx, 56 + (l % 2) * 28, 72, 26, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  } else if (room.theme === 'guardian_chamber') {
    ctx.save();
    const archX = viewW * 0.5 - camX * 0.12;
    const archY = viewH * 0.42;
    ctx.strokeStyle = 'rgba(71, 85, 105, 0.42)';
    ctx.lineWidth = 22;
    ctx.beginPath();
    ctx.arc(archX, archY + 80, 195, Math.PI, 0);
    ctx.stroke();
    // Glowing runic ring & twin warm amber torches
    ctx.strokeStyle = 'rgba(196, 181, 253, 0.22)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(archX, archY + 20, 125, 0, Math.PI * 2);
    ctx.stroke();
    for (const side of [-1, 1] as const) {
      const tx = archX + side * 240;
      const tg = ctx.createRadialGradient(tx, archY + 60, 4, tx, archY + 60, 110);
      tg.addColorStop(0, 'rgba(251, 191, 36, 0.34)');
      tg.addColorStop(1, 'rgba(251, 191, 36, 0)');
      ctx.fillStyle = tg;
      ctx.beginPath();
      ctx.arc(tx, archY + 60, 110, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  } else if (room.theme === 'cartographer_tower') {
    ctx.save();
    // Moonlit storm-cloud observatory dome & rotating astrolabe rings
    const obsX = viewW * 0.58 - camX * 0.08;
    const obsY = viewH * 0.26;
    const moonG = ctx.createRadialGradient(obsX, obsY, 12, obsX, obsY, 210);
    moonG.addColorStop(0, 'rgba(245, 243, 255, 0.85)');
    moonG.addColorStop(0.3, 'rgba(192, 132, 252, 0.32)');
    moonG.addColorStop(1, 'rgba(15, 10, 34, 0)');
    ctx.fillStyle = moonG;
    ctx.beginPath();
    ctx.arc(obsX, obsY, 210, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(253, 230, 138, 0.22)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(obsX, obsY, 130, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(obsX, obsY, 165, 58, time * 0.15, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // Mission 1: Vale dos Esquecidos — Full Moon, Jagged Mountain Spire, Swirling Violet Sky Mist & Distant Gothic Abbey Ruins
  if (room.theme === 'awakening_valley') {
    ctx.save();
    const moonX = viewW * 0.51 - camX * 0.04;
    const moonY = viewH * 0.17;

    // Soft overcast cloud bands
    ctx.fillStyle = 'rgba(205, 210, 224, 0.07)';
    for (let c = 0; c < 6; c++) {
      const cxCloud = ((c * 310 - camX * 0.03 + time * (4 + (c % 2) * 2)) % (viewW + 440)) - 220;
      const cyCloud = 44 + (c % 3) * 48;
      ctx.beginPath();
      ctx.ellipse(cxCloud, cyCloud, 210 + (c % 2) * 55, 26 + (c % 3) * 8, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Glowing Pale Full Moon behind the mountain peak
    const moonHalo = ctx.createRadialGradient(moonX, moonY, 18, moonX, moonY, 210);
    moonHalo.addColorStop(0, 'rgba(248, 250, 255, 0.96)');
    moonHalo.addColorStop(0.24, 'rgba(232, 236, 248, 0.65)');
    moonHalo.addColorStop(0.55, 'rgba(167, 139, 250, 0.18)');
    moonHalo.addColorStop(1, 'rgba(24, 24, 36, 0)');
    ctx.fillStyle = moonHalo;
    ctx.beginPath();
    ctx.arc(moonX, moonY, 210, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#F3F4F8';
    ctx.beginPath();
    ctx.arc(moonX, moonY, 58, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(196, 202, 218, 0.25)';
    ctx.beginPath();
    ctx.arc(moonX - 16, moonY - 12, 14, 0, Math.PI * 2);
    ctx.arc(moonX + 18, moonY + 10, 10, 0, Math.PI * 2);
    ctx.arc(moonX - 4, moonY + 22, 8, 0, Math.PI * 2);
    ctx.fill();

    // Animated Swirling Violet / Amethyst Sky Vortices (left & right of central mountain spire)
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const vortices = [
      { vx: moonX + 220, vy: viewH * 0.25, rx: 145, ry: 78, dir: 1 },
      { vx: moonX - 210, vy: viewH * 0.23, rx: 110, ry: 58, dir: -1 },
    ];
    for (const v of vortices) {
      const swirlGlow = ctx.createRadialGradient(v.vx, v.vy, 6, v.vx, v.vy, v.rx * 1.15);
      swirlGlow.addColorStop(0, 'rgba(216, 180, 254, 0.28)');
      swirlGlow.addColorStop(0.42, 'rgba(168, 85, 247, 0.22)');
      swirlGlow.addColorStop(0.75, 'rgba(107, 33, 168, 0.10)');
      swirlGlow.addColorStop(1, 'rgba(20, 12, 34, 0)');
      ctx.fillStyle = swirlGlow;
      ctx.beginPath();
      ctx.ellipse(v.vx, v.vy, v.rx * 1.2, v.ry * 1.1, 0, 0, Math.PI * 2);
      ctx.fill();

      for (let r = 0; r < 3; r++) {
        const phaseAngle = time * 0.38 * v.dir + r * 2.05;
        ctx.strokeStyle =
          r === 0
            ? 'rgba(232, 121, 249, 0.34)'
            : r === 1
            ? 'rgba(192, 132, 252, 0.26)'
            : 'rgba(147, 51, 234, 0.22)';
        ctx.lineWidth = 10 - r * 2.4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        for (let step = 0; step <= 18; step++) {
          const t = step / 18;
          const ang = phaseAngle + t * Math.PI * 1.65 * v.dir;
          const radX = (22 + t * (v.rx - 22)) * (1 - r * 0.12);
          const radY = (12 + t * (v.ry - 12)) * (1 - r * 0.12);
          const px = v.vx + Math.cos(ang) * radX;
          const py = v.vy + Math.sin(ang) * radY;
          if (step === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
    }
    ctx.restore();

    // Far Flanking Mountain Ridges & Central Jagged Mountain Spire overlapping the Moon
    const mOffFar = -camX * 0.06;
    ctx.fillStyle = '#1E202C';
    ctx.beginPath();
    ctx.moveTo(-80, viewH);
    ctx.lineTo(-80, viewH * 0.56);
    ctx.lineTo(viewW * 0.12 + mOffFar, viewH * 0.34);
    ctx.lineTo(viewW * 0.24 + mOffFar, viewH * 0.45);
    ctx.lineTo(viewW * 0.36 + mOffFar, viewH * 0.36);
    ctx.lineTo(viewW * 0.46 + mOffFar, viewH * 0.26);
    ctx.lineTo(viewW * 0.52 + mOffFar, viewH * 0.12);
    ctx.lineTo(viewW * 0.58 + mOffFar, viewH * 0.27);
    ctx.lineTo(viewW * 0.69 + mOffFar, viewH * 0.37);
    ctx.lineTo(viewW * 0.81 + mOffFar, viewH * 0.31);
    ctx.lineTo(viewW * 0.94 + mOffFar, viewH * 0.44);
    ctx.lineTo(viewW + 120, viewH * 0.38);
    ctx.lineTo(viewW + 120, viewH);
    ctx.closePath();
    ctx.fill();

    // Subtle ridge highlight from moonlight & violet sky glow
    ctx.strokeStyle = 'rgba(216, 180, 254, 0.20)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(viewW * 0.46 + mOffFar, viewH * 0.26);
    ctx.lineTo(viewW * 0.52 + mOffFar, viewH * 0.12);
    ctx.lineTo(viewW * 0.58 + mOffFar, viewH * 0.27);
    ctx.stroke();

    // Midground Misty Valley & Distant Gothic Abbey Ruins with Lancet Windows (parallax 0.2x)
    const midOff = -camX * 0.2;
    const ruinClusters = [
      { x: 110, w: 230, h: 270 },
      { x: 560, w: 270, h: 245 },
      { x: 1030, w: 220, h: 265 },
    ];
    for (const rc of ruinClusters) {
      const rx = rc.x + midOff;
      const baseY = viewH * 0.84;
      const topY = baseY - rc.h;
      ctx.fillStyle = '#14151E';
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.16)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(rx, baseY);
      ctx.lineTo(rx, topY + 46);
      ctx.lineTo(rx + 42, topY + 46);
      ctx.lineTo(rx + 60, topY + 12);
      ctx.lineTo(rx + 96, topY + 12);
      ctx.lineTo(rx + 114, topY + 58);
      ctx.lineTo(rx + rc.w - 75, topY + 58);
      ctx.lineTo(rx + rc.w - 50, topY + 24);
      ctx.lineTo(rx + rc.w, topY + 64);
      ctx.lineTo(rx + rc.w, baseY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Cutout pointed gothic lancet windows showing misty glow behind
      for (let wIdx = 0; wIdx < 2; wIdx++) {
        const wx = rx + 42 + wIdx * 96;
        const wy = topY + 86;
        const ww = 42;
        const wh = 104;
        ctx.fillStyle = 'rgba(46, 43, 62, 0.82)';
        ctx.beginPath();
        ctx.moveTo(wx, wy + wh);
        ctx.lineTo(wx, wy + 34);
        ctx.quadraticCurveTo(wx + ww * 0.5, wy - 12, wx + ww, wy + 34);
        ctx.lineTo(wx + ww, wy + wh);
        ctx.closePath();
        ctx.fill();
      }
    }

    // Bare silhouetted dead valley trees in the midground
    ctx.strokeStyle = '#11121A';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    for (let t = 0; t < 5; t++) {
      const tx = ((t * 360 - camX * 0.24 + 90) % (viewW + 320)) - 120;
      const ty = viewH * 0.78;
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.quadraticCurveTo(tx + (t % 2 === 0 ? -10 : 12), ty - 75, tx + (t % 2 === 0 ? 14 : -14), ty - 145);
      ctx.moveTo(tx + 2, ty - 70);
      ctx.quadraticCurveTo(tx - 26, ty - 102, tx - 46, ty - 128);
      ctx.moveTo(tx + 4, ty - 90);
      ctx.quadraticCurveTo(tx + 30, ty - 118, tx + 48, ty - 142);
      ctx.stroke();
    }

    // Rolling Valley Ground Fog drifting across the lower ruins
    const valleyMist = ctx.createLinearGradient(0, viewH * 0.56, 0, viewH);
    valleyMist.addColorStop(0, 'rgba(180, 184, 204, 0)');
    valleyMist.addColorStop(0.55, 'rgba(150, 154, 178, 0.14)');
    valleyMist.addColorStop(1, 'rgba(24, 22, 34, 0.55)');
    ctx.fillStyle = valleyMist;
    ctx.fillRect(0, viewH * 0.56, viewW, viewH * 0.44);

    ctx.fillStyle = 'rgba(203, 213, 225, 0.06)';
    for (let m = 0; m < 6; m++) {
      const mx = ((m * 360 - camX * 0.28 + time * 15) % (viewW + 420)) - 180;
      const my = viewH - 72 + Math.sin(time * 0.65 + m) * 14;
      ctx.beginPath();
      ctx.ellipse(mx, my, 240, 44, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Integrated hand-drawn artwork backdrop (tinted richly emerald in Phase 2 so it unmistakably reads as a lush living forest!)
  const img = getBackdropImage(room.backdropImage);
  if (img) {
    ctx.save();
    ctx.globalAlpha = isEchoForestTheme
      ? 0.56
      : room.theme === 'abyss_bridge' || room.theme === 'abyss_throne' || room.theme === 'cathedral_atrium'
      ? 0.62
      : 0.52;
    const scale = Math.max(viewW / img.width, viewH / img.height) * 1.12;
    const drawW = img.width * scale;
    const drawH = img.height * scale;
    const parallaxX = -camX * 0.12;
    const parallaxY = -camY * 0.06;
    ctx.drawImage(img, parallaxX, parallaxY, drawW, drawH);
    ctx.restore();

    if (isEchoForestTheme) {
      // Emerald forest atmosphere color wash so every Phase 2 backdrop harmonizes in deep woodland greens
      ctx.save();
      ctx.globalCompositeOperation = 'color';
      ctx.fillStyle = room.theme === 'reflection_lake' ? 'rgba(16, 130, 96, 0.72)' : 'rgba(22, 128, 66, 0.78)';
      ctx.fillRect(0, 0, viewW, viewH);
      ctx.restore();

      const forestVeil = ctx.createLinearGradient(0, 0, 0, viewH);
      forestVeil.addColorStop(0, 'rgba(4, 22, 13, 0.42)');
      forestVeil.addColorStop(0.5, 'rgba(10, 46, 28, 0.22)');
      forestVeil.addColorStop(1, 'rgba(4, 16, 10, 0.68)');
      ctx.fillStyle = forestVeil;
      ctx.fillRect(0, 0, viewW, viewH);
    } else {
      const veil = ctx.createLinearGradient(0, 0, 0, viewH);
      veil.addColorStop(0, 'rgba(6, 4, 12, 0.36)');
      veil.addColorStop(0.5, 'rgba(14, 9, 28, 0.16)');
      veil.addColorStop(1, 'rgba(6, 4, 12, 0.64)');
      ctx.fillStyle = veil;
      ctx.fillRect(0, 0, viewW, viewH);
    }
  }

  ctx.save();
  if (!img && room.theme !== 'awakening_valley') {
    // Fallback procedural silhouettes only when no custom painted backdrop is present
    const pxFar = -camX * 0.15;
    ctx.fillStyle = isEchoForestTheme ? 'rgba(8, 34, 21, 0.78)' : 'rgba(15, 9, 32, 0.74)';
    for (let i = 0; i < 9; i++) {
      const sx = ((i * 270 + pxFar) % (viewW + 460)) - 220;
      const sh = 210 + ((i * 83) % 165);
      ctx.beginPath();
      ctx.moveTo(sx, viewH);
      ctx.lineTo(sx + 16, viewH - sh * 0.72);
      ctx.quadraticCurveTo(sx + 54, viewH - sh - 34, sx + 92, viewH - sh * 0.72);
      ctx.lineTo(sx + 112, viewH);
      ctx.closePath();
      ctx.fill();
    }

    if (room.theme === 'cartographer_ruins' || room.theme === 'cathedral_atrium') {
      const rx = viewW * 0.54 - camX * 0.1;
      const ry = viewH * 0.36;
      ctx.strokeStyle = 'rgba(196, 181, 253, 0.14)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(rx, ry, 108, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(rx, ry, 72, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  const pxMid = -camX * 0.28;
  if (
    room.theme === 'cartographer_ruins' ||
    room.theme === 'cavern' ||
    room.theme === 'secret_vault' ||
    room.theme === 'corrupted_forest' ||
    room.theme === 'root_cavern' ||
    isEchoForestTheme
  ) {
    ctx.strokeStyle = isEchoForestTheme
      ? 'rgba(54, 128, 78, 0.56)'
      : room.theme === 'corrupted_forest' && !worldFlags?.forestPurified
      ? 'rgba(88, 36, 130, 0.42)'
      : 'rgba(42, 26, 74, 0.45)';
    ctx.lineWidth = room.theme === 'corrupted_forest' || room.theme === 'root_cavern' || isEchoForestTheme ? 2.6 : 2;
    for (let i = 0; i < (isEchoForestTheme ? 12 : 8); i++) {
      const vx = ((i * 225 + pxMid * 1.1) % (viewW + 320)) - 120;
      const sway = Math.sin(time * 1.3 + i) * 8;
      ctx.beginPath();
      ctx.moveTo(vx, 0);
      ctx.quadraticCurveTo(vx + sway, 95 + (i % 3) * 34, vx + sway * 1.25, 180 + (i % 3) * 65);
      ctx.stroke();

      // Tiny hanging vine leaves in Phase 2 Echo Forest
      if (isEchoForestTheme) {
        ctx.fillStyle = 'rgba(74, 222, 128, 0.36)';
        for (let l = 1; l <= 3; l++) {
          const ly = 36 * l + (i % 2) * 14;
          const lx = vx + sway * (l * 0.32);
          ctx.beginPath();
          ctx.ellipse(lx + (l % 2 === 0 ? 5 : -5), ly, 5.5, 2.5, l % 2 === 0 ? 0.5 : -0.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
  }

  // Atmospheric swaying green canopy sunbeams & rolling emerald floor mist in Phase 2 Forest
  if (room.theme === 'corrupted_forest' || room.theme === 'root_cavern' || isEchoForestTheme) {
    if (isEchoForestTheme && volumetricLight && rendererQuality.lightingQuality === 'high') {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      for (let s = 0; s < 5; s++) {
        const beamSway = Math.sin(time * 0.45 + s * 1.3) * 26;
        const sx = ((s * 380 - camX * 0.14 + beamSway) % (viewW + 460)) - 120;
        const beamGrad = ctx.createLinearGradient(sx, 0, sx + 140, viewH * 0.9);
        beamGrad.addColorStop(
          0,
          room.theme === 'moth_sanctuary'
            ? 'rgba(167, 243, 208, 0.17)'
            : room.theme === 'reflection_lake'
            ? 'rgba(110, 231, 183, 0.15)'
            : 'rgba(134, 239, 172, 0.14)'
        );
        beamGrad.addColorStop(0.55, 'rgba(34, 197, 94, 0.06)');
        beamGrad.addColorStop(1, 'rgba(16, 185, 129, 0)');
        ctx.fillStyle = beamGrad;
        ctx.beginPath();
        ctx.moveTo(sx - 40, 0);
        ctx.lineTo(sx + 68, 0);
        ctx.lineTo(sx + 230, viewH * 0.92);
        ctx.lineTo(sx + 48, viewH * 0.92);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    if (isEchoForestTheme) {
      // Rolling multi-layer emerald-teal woodland floor mist
      const fog = ctx.createLinearGradient(0, viewH * 0.54, 0, viewH);
      fog.addColorStop(0, 'rgba(16, 85, 52, 0)');
      fog.addColorStop(0.6, 'rgba(16, 85, 52, 0.16)');
      fog.addColorStop(1, room.theme === 'silenced_village' ? 'rgba(20, 92, 65, 0.34)' : 'rgba(12, 72, 42, 0.32)');
      ctx.fillStyle = fog;
      ctx.fillRect(0, viewH * 0.54, viewW, viewH * 0.46);

      // Slow drifting ground fog wisps
      ctx.fillStyle = 'rgba(110, 231, 183, 0.055)';
      for (let w = 0; w < 5; w++) {
        const wx = ((w * 420 - camX * 0.25 + time * 18) % (viewW + 420)) - 180;
        const wy = viewH - 54 + Math.sin(time * 0.7 + w) * 14;
        ctx.beginPath();
        ctx.ellipse(wx, wy, 230, 42, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (!worldFlags?.forestPurified) {
      const fog = ctx.createLinearGradient(0, viewH * 0.55, 0, viewH);
      fog.addColorStop(0, 'rgba(88, 28, 135, 0)');
      fog.addColorStop(1, 'rgba(88, 28, 135, 0.25)');
      ctx.fillStyle = fog;
      ctx.fillRect(0, viewH * 0.55, viewW, viewH * 0.45);
    }
  }

  // Ambient Moon glow only when no painted backdrop already depicts the sky
  if (!img && (room.theme === 'cartographer_ruins' || room.theme === 'abyss_bridge' || room.theme === 'reflection_lake')) {
    const moonX = viewW * 0.64 - camX * 0.05;
    const moonY = viewH * 0.21;
    const moonGlow = ctx.createRadialGradient(moonX, moonY, 10, moonX, moonY, 220);
    moonGlow.addColorStop(0, isEchoForestTheme ? 'rgba(209, 250, 229, 0.90)' : 'rgba(233, 223, 255, 0.90)');
    moonGlow.addColorStop(0.32, isEchoForestTheme ? 'rgba(52, 211, 153, 0.36)' : 'rgba(139, 92, 246, 0.36)');
    moonGlow.addColorStop(1, 'rgba(8, 6, 16, 0)');
    ctx.fillStyle = moonGlow;
    ctx.beginPath();
    ctx.arc(moonX, moonY, 220, 0, Math.PI * 2);
    ctx.fill();
  }

  // Soft diffused radial atmospheric canopy glow
  if (volumetricLight && rendererQuality.lightingQuality === 'high') {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    for (let i = 0; i < 3; i++) {
      const rx = ((i * 520 - camX * 0.18 + Math.sin(time * 0.25 + i) * 28) % (viewW + 400)) - 120;
      const ry = viewH * 0.28 + (i % 2) * 80;
      const pool = ctx.createRadialGradient(rx, ry, 10, rx, ry, 300);
      pool.addColorStop(0, isEchoForestTheme ? 'rgba(110, 231, 183, 0.11)' : 'rgba(196, 181, 253, 0.09)');
      pool.addColorStop(0.5, isEchoForestTheme ? 'rgba(34, 197, 94, 0.05)' : 'rgba(139, 92, 246, 0.04)');
      pool.addColorStop(1, 'rgba(8, 6, 16, 0)');
      ctx.fillStyle = pool;
      ctx.beginPath();
      ctx.arc(rx, ry, 300, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Drifting luminescent spores, glowing green-gold fireflies & falling forest leaves in Phase 2!
  const pScale = rendererQuality.particleScale;
  if (isEchoForestTheme) {
    const fireflyCount = Math.max(4, Math.round((highParticles ? 42 : 20) * pScale));
    for (let i = 0; i < fireflyCount; i++) {
      const fx = ((i * 179 + time * (11 + (i % 3) * 4) + camX * -0.22 + Math.sin(time * 0.9 + i) * 24) % viewW + viewW) % viewW;
      const fy = ((i * 113 + Math.sin(time * 1.1 + i * 1.7) * 46 + time * -6) % viewH + viewH) % viewH;
      const blink = 0.25 + 0.75 * Math.max(0, Math.sin(time * 2.4 + i * 2.1));
      const r = (i % 2) + 1.6;
      ctx.save();
      ctx.globalAlpha = blink * 0.85;
      ctx.shadowColor = i % 3 === 0 ? '#67E8F9' : '#A3E635';
      ctx.shadowBlur = sb(10);
      ctx.fillStyle = i % 3 === 0 ? '#A5F3FC' : i % 2 === 0 ? '#D9F99D' : '#6EE7B7';
      ctx.beginPath();
      ctx.arc(fx, fy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Gently drifting green forest leaves descending diagonally
    const leafCount = Math.max(2, Math.round((highParticles ? 20 : 10) * pScale));
    for (let l = 0; l < leafCount; l++) {
      const lx = ((l * 241 - time * 24 + camX * -0.26 + Math.sin(time * 1.4 + l) * 32) % viewW + viewW) % viewW;
      const ly = ((l * 137 + time * (22 + (l % 4) * 5)) % viewH + viewH) % viewH;
      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate(time * 1.5 + l);
      ctx.globalAlpha = 0.42;
      ctx.fillStyle = l % 2 === 0 ? '#4ADE80' : '#22C55E';
      ctx.beginPath();
      ctx.ellipse(0, 0, 5.2, 2.3, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  } else {
    const moteCount = Math.max(4, Math.round((highParticles ? 36 : 16) * pScale));
    ctx.fillStyle = '#C4B5FD';
    for (let i = 0; i < moteCount; i++) {
      const mx = ((i * 193 + time * 16 + camX * -0.18) % viewW + viewW) % viewW;
      const my = ((i * 97 + Math.sin(time * 0.7 + i) * 32) % viewH + viewH) % viewH;
      ctx.globalAlpha = 0.14 + 0.18 * Math.sin(time * 1.7 + i);
      ctx.beginPath();
      ctx.arc(mx, my, (i % 3) + 1.1, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

export function drawForegroundDepth(
  ctx: CanvasRenderingContext2D,
  camX: number,
  viewW: number,
  viewH: number,
  time: number,
  isEchoForest = false,
  isAwakeningValley = false
): void {
  // Subtle foreground silhouettes at the extreme bottom & top corners
  ctx.save();
  const pxFg = -camX * 1.16;
  ctx.fillStyle = isEchoForest ? '#06190F' : isAwakeningValley ? '#060509' : '#040208';
  ctx.strokeStyle = isEchoForest
    ? 'rgba(54, 128, 78, 0.35)'
    : isAwakeningValley
    ? 'rgba(139, 92, 246, 0.16)'
    : 'transparent';
  ctx.lineWidth = 1.4;

  if (isAwakeningValley) {
    // Twisting dark foreground roots & dead branches framing the bottom corners like an overgrown ruined valley
    ctx.strokeStyle = '#07060A';
    ctx.lineCap = 'round';
    for (let r = 0; r < 6; r++) {
      const rx = ((r * 340 + pxFg) % (viewW + 380)) - 140;
      const sway = Math.sin(time * 0.9 + r) * 2.5;
      ctx.lineWidth = 7 - (r % 2) * 2;
      ctx.beginPath();
      ctx.moveTo(rx - 32, viewH + 6);
      ctx.bezierCurveTo(rx - 12, viewH - 22, rx + 24 + sway, viewH - 18, rx + 58 + sway, viewH - 6);
      ctx.stroke();
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(rx + 8, viewH - 14);
      ctx.quadraticCurveTo(rx + 28 + sway, viewH - 36, rx + 44 + sway, viewH - 42);
      ctx.stroke();
    }
  } else {
    for (let i = 0; i < 6; i++) {
      const sx = ((i * 390 + pxFg) % (viewW + 400)) - 160;
      const len = isEchoForest ? 32 + (i % 3) * 16 : 22 + (i % 3) * 14;
      ctx.beginPath();
      ctx.moveTo(sx, 0);
      ctx.quadraticCurveTo(sx + 20, len, sx + 42, 0);
      ctx.closePath();
      ctx.fill();
      if (isEchoForest) ctx.stroke();
    }

    for (let i = 0; i < (isEchoForest ? 14 : 10); i++) {
      const bx = ((i * (isEchoForest ? 185 : 240) + pxFg) % (viewW + 320)) - 120;
      const sway = Math.sin(time * 1.8 + i) * 4;
      ctx.beginPath();
      ctx.moveTo(bx - 16, viewH);
      ctx.quadraticCurveTo(bx - 4 + sway, viewH - (isEchoForest ? 30 : 22), bx + sway, viewH - (isEchoForest ? 46 : 34));
      ctx.quadraticCurveTo(bx + 6 + sway, viewH - (isEchoForest ? 24 : 18), bx + 18, viewH);
      ctx.closePath();
      ctx.fill();
      if (isEchoForest) ctx.stroke();
    }
  }
  ctx.restore();
}

export function drawRoomDecorations(
  ctx: CanvasRenderingContext2D,
  room: RoomData,
  time: number,
  gateUnlocked = false
): void {
  for (const dec of room.decorations) {
    ctx.save();
    if (dec.kind === 'pillar') {
      // Tapered carved gothic column with capital & base (no flat vertical bar!)
      const w = dec.w ?? 64;
      const h = dec.h ?? 400;
      const topW = w * 1.25;
      const shaftW = w * 0.78;
      const sx = dec.x + (w - shaftW) / 2;
      ctx.fillStyle = 'rgba(18, 12, 34, 0.78)';
      ctx.strokeStyle = 'rgba(72, 48, 122, 0.5)';
      ctx.lineWidth = 1.6;
      // Capital
      ctx.beginPath();
      ctx.moveTo(dec.x - 8, dec.y);
      ctx.lineTo(dec.x + topW - 8, dec.y);
      ctx.lineTo(sx + shaftW, dec.y + 34);
      ctx.lineTo(sx, dec.y + 34);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Shaft
      ctx.fillRect(sx, dec.y + 34, shaftW, h - 68);
      ctx.strokeRect(sx, dec.y + 34, shaftW, h - 68);
      // Base plinth
      ctx.beginPath();
      ctx.moveTo(sx, dec.y + h - 34);
      ctx.lineTo(sx + shaftW, dec.y + h - 34);
      ctx.lineTo(dec.x + topW - 8, dec.y + h);
      ctx.lineTo(dec.x - 8, dec.y + h);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (dec.kind === 'scaffold') {
      const w = dec.w ?? 300;
      const h = dec.h ?? 500;
      ctx.strokeStyle = 'rgba(59, 40, 32, 0.75)';
      ctx.lineWidth = 4;
      // Angled timber struts integrated into cavern walls
      ctx.beginPath();
      ctx.moveTo(dec.x + 24, dec.y + 40);
      ctx.lineTo(dec.x + 16, dec.y + h);
      ctx.moveTo(dec.x + w - 24, dec.y + 40);
      ctx.lineTo(dec.x + w - 16, dec.y + h);
      ctx.stroke();
      ctx.lineWidth = 3;
      for (let yy = dec.y + 130; yy < dec.y + h - 60; yy += 155) {
        ctx.beginPath();
        ctx.moveTo(dec.x + 12, yy);
        ctx.lineTo(dec.x + w - 12, yy);
        ctx.stroke();
      }
    } else if (dec.kind === 'chain') {
      const h = dec.h ?? 180;
      ctx.strokeStyle = '#2D2047';
      ctx.lineWidth = 2.6;
      const sway = Math.sin(time * 1.4 + dec.x * 0.02) * 3;
      for (let yy = 0; yy < h; yy += 14) {
        const offset = (yy / h) * sway;
        ctx.strokeRect(dec.x - 3 + offset, dec.y + yy, 6, 10);
      }
    } else if (dec.kind === 'arch') {
      const w = dec.w ?? 220;
      const h = dec.h ?? 240;
      ctx.strokeStyle = '#332059';
      ctx.fillStyle = 'rgba(14, 9, 28, 0.62)';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(dec.x, dec.y + h);
      ctx.lineTo(dec.x, dec.y + w * 0.45);
      ctx.quadraticCurveTo(dec.x + w * 0.5, dec.y - 20, dec.x + w, dec.y + w * 0.45);
      ctx.lineTo(dec.x + w, dec.y + h);
      ctx.fill();
      ctx.stroke();
    } else if (dec.kind === 'rose_window') {
      const r = 115 * (dec.scale ?? 1);
      ctx.translate(dec.x, dec.y);
      ctx.strokeStyle = 'rgba(139, 92, 246, 0.30)';
      ctx.fillStyle = 'rgba(139, 92, 246, 0.07)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.62, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        ctx.stroke();
      }
    } else if (dec.kind === 'cathedral_gate') {
      const w = dec.w ?? 200;
      const h = dec.h ?? 370;
      ctx.fillStyle = gateUnlocked ? 'rgba(139, 92, 246, 0.14)' : '#0D0819';
      ctx.strokeStyle = gateUnlocked ? '#E9DFFF' : '#5B399C';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(dec.x, dec.y + h);
      ctx.lineTo(dec.x, dec.y + 100);
      ctx.quadraticCurveTo(dec.x + w / 2, dec.y - 30, dec.x + w, dec.y + 100);
      ctx.lineTo(dec.x + w, dec.y + h);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      if (!gateUnlocked) {
        ctx.strokeStyle = `rgba(196, 181, 253, ${0.35 + 0.16 * Math.sin(time * 2)})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(dec.x + w / 2, dec.y + h * 0.52, 42, 0, Math.PI * 2);
        ctx.stroke();
      } else {
        const portalGlow = ctx.createRadialGradient(
          dec.x + w / 2,
          dec.y + h * 0.55,
          10,
          dec.x + w / 2,
          dec.y + h * 0.55,
          110
        );
        portalGlow.addColorStop(0, 'rgba(233, 223, 255, 0.55)');
        portalGlow.addColorStop(1, 'rgba(139, 92, 246, 0)');
        ctx.fillStyle = portalGlow;
        ctx.beginPath();
        ctx.arc(dec.x + w / 2, dec.y + h * 0.55, 110, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (dec.kind === 'throne') {
      // Grand broken Obsidian Throne of the Abyss King
      const w = dec.w ?? 150;
      const h = dec.h ?? 230;
      ctx.fillStyle = '#120A22';
      ctx.strokeStyle = '#6D4CB8';
      ctx.lineWidth = 3;
      // High jagged backrest
      ctx.beginPath();
      ctx.moveTo(dec.x + 18, dec.y + h);
      ctx.lineTo(dec.x + 8, dec.y + 42);
      ctx.lineTo(dec.x + 38, dec.y);
      ctx.lineTo(dec.x + w * 0.5, dec.y + 28);
      ctx.lineTo(dec.x + w - 38, dec.y - 12);
      ctx.lineTo(dec.x + w - 8, dec.y + 46);
      ctx.lineTo(dec.x + w - 18, dec.y + h);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Throne seat steps
      ctx.fillStyle = '#1B1033';
      ctx.fillRect(dec.x - 16, dec.y + h - 38, w + 32, 38);
      ctx.strokeRect(dec.x - 16, dec.y + h - 38, w + 32, 38);
    } else if (dec.kind === 'orb') {
      const pulse = 1 + 0.14 * Math.sin(time * 2.6);
      const glow = ctx.createRadialGradient(dec.x, dec.y, 4, dec.x, dec.y, 52 * pulse);
      glow.addColorStop(0, '#E9DFFF');
      glow.addColorStop(0.35, 'rgba(196, 181, 253, 0.55)');
      glow.addColorStop(1, 'rgba(139, 92, 246, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(dec.x, dec.y, 52 * pulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#E9DFFF';
      ctx.beginPath();
      ctx.arc(dec.x, dec.y, 9, 0, Math.PI * 2);
      ctx.fill();
    } else if (dec.kind === 'lamp') {
      ctx.strokeStyle = '#1E1533';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(dec.x, dec.y + 190);
      ctx.lineTo(dec.x, dec.y);
      ctx.quadraticCurveTo(dec.x, dec.y - 26, dec.x + 26, dec.y - 20);
      ctx.stroke();
      const lx = dec.x + 26;
      const ly = dec.y - 4 + Math.sin(time * 2) * 1.2;
      const glow = ctx.createRadialGradient(lx, ly, 3, lx, ly, 66);
      glow.addColorStop(0, 'rgba(233, 223, 255, 0.95)');
      glow.addColorStop(0.35, 'rgba(139, 92, 246, 0.45)');
      glow.addColorStop(1, 'rgba(139, 92, 246, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(lx, ly, 66, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#18102A';
      ctx.fillRect(lx - 8, ly - 10, 16, 20);
      ctx.fillStyle = '#E9DFFF';
      ctx.fillRect(lx - 4, ly - 6, 8, 12);
    } else if (dec.kind === 'tree') {
      const isGreenWoods =
        room.theme === 'whispering_woods' ||
        room.theme === 'root_trail' ||
        room.theme === 'reflection_lake' ||
        room.theme === 'moth_sanctuary' ||
        room.theme === 'silenced_village' ||
        room.theme === 'ancestral_tree';
      // Painterly gnarled forest tree with sap veins & emerald canopy
      const trunkGrad = ctx.createLinearGradient(dec.x - 16, dec.y, dec.x + 16, dec.y + 260);
      trunkGrad.addColorStop(0, isGreenWoods ? '#1E3125' : '#1B102E');
      trunkGrad.addColorStop(0.5, isGreenWoods ? '#122017' : '#120A20');
      trunkGrad.addColorStop(1, '#070D09');
      ctx.fillStyle = trunkGrad;
      ctx.strokeStyle = isGreenWoods ? '#3B6E4C' : '#3B1E63';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(dec.x - 18, dec.y + 260);
      ctx.quadraticCurveTo(dec.x - 12, dec.y + 150, dec.x - 6, dec.y + 30);
      ctx.lineTo(dec.x + 10, dec.y + 30);
      ctx.quadraticCurveTo(dec.x + 8, dec.y + 150, dec.x + 20, dec.y + 260);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Subtle glowing sap veins along the bark
      ctx.strokeStyle = isGreenWoods ? 'rgba(74, 222, 128, 0.45)' : 'rgba(168, 85, 247, 0.42)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(dec.x - 6, dec.y + 250);
      ctx.quadraticCurveTo(dec.x + 2, dec.y + 160, dec.x - 2, dec.y + 52);
      ctx.moveTo(dec.x + 6, dec.y + 245);
      ctx.quadraticCurveTo(dec.x + 1, dec.y + 140, dec.x + 6, dec.y + 44);
      ctx.stroke();

      // Gnarled branches & lush forest foliage clusters
      ctx.strokeStyle = isGreenWoods ? '#132419' : '#140B24';
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(dec.x, dec.y + 72);
      ctx.quadraticCurveTo(dec.x - 48, dec.y + 24, dec.x - 86, dec.y - 12);
      ctx.moveTo(dec.x + 4, dec.y + 58);
      ctx.quadraticCurveTo(dec.x + 54, dec.y + 10, dec.x + 90, dec.y - 22);
      ctx.stroke();

      ctx.fillStyle = isGreenWoods ? 'rgba(26, 78, 45, 0.85)' : 'rgba(20, 44, 38, 0.72)';
      ctx.strokeStyle = isGreenWoods ? 'rgba(94, 184, 114, 0.52)' : 'rgba(72, 128, 96, 0.38)';
      ctx.lineWidth = 1.4;
      for (const [lx, ly, lr] of [
        [-72, -10, 36],
        [-30, -24, 40],
        [18, -28, 42],
        [68, -14, 36],
      ]) {
        ctx.beginPath();
        ctx.ellipse(dec.x + lx, dec.y + ly, lr, lr * 0.65, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    } else if (dec.kind === 'tombstone') {
      const isGreenWoods =
        room.theme === 'whispering_woods' ||
        room.theme === 'root_trail' ||
        room.theme === 'reflection_lake' ||
        room.theme === 'moth_sanctuary' ||
        room.theme === 'silenced_village' ||
        room.theme === 'ancestral_tree';
      ctx.fillStyle = isGreenWoods ? '#17261D' : '#1E1535';
      ctx.strokeStyle = isGreenWoods ? '#3F6E4E' : '#4A3378';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(dec.x - 16, dec.y + 45);
      ctx.lineTo(dec.x - 16, dec.y + 12);
      ctx.arc(dec.x, dec.y + 12, 16, Math.PI, 0);
      ctx.lineTo(dec.x + 16, dec.y + 45);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Moss cap on tombstone
      ctx.fillStyle = isGreenWoods ? '#4B8E56' : '#2A4F3E';
      ctx.beginPath();
      ctx.arc(dec.x - 4, dec.y + 2, 11, Math.PI, 0);
      ctx.fill();
    } else if (dec.kind === 'ancient_tree_shrine') {
      const sc = dec.scale ?? 1;
      const w = (dec.w ?? 260) * sc;
      const h = (dec.h ?? 360) * sc;
      const glow = ctx.createRadialGradient(dec.x, dec.y + h * 0.45, 22, dec.x, dec.y + h * 0.45, 230 * sc);
      glow.addColorStop(0, 'rgba(110, 231, 183, 0.46)');
      glow.addColorStop(0.5, 'rgba(22, 163, 74, 0.22)');
      glow.addColorStop(1, 'rgba(8, 6, 16, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(dec.x, dec.y + h * 0.45, 230 * sc, 0, Math.PI * 2);
      ctx.fill();

      const barkGrad = ctx.createLinearGradient(dec.x - w / 2, dec.y, dec.x + w / 2, dec.y + h);
      barkGrad.addColorStop(0, '#1D3324');
      barkGrad.addColorStop(0.5, '#112117');
      barkGrad.addColorStop(1, '#070F0A');
      ctx.fillStyle = barkGrad;
      ctx.strokeStyle = '#3E7A52';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(dec.x - w * 0.48, dec.y + h);
      ctx.quadraticCurveTo(dec.x - w * 0.22, dec.y + h * 0.52, dec.x - w * 0.2, dec.y);
      ctx.lineTo(dec.x + w * 0.2, dec.y);
      ctx.quadraticCurveTo(dec.x + w * 0.22, dec.y + h * 0.52, dec.x + w * 0.48, dec.y + h);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Intertwining glowing emerald-cyan heartwood veins
      ctx.strokeStyle = `rgba(167, 243, 208, ${0.5 + 0.32 * Math.sin(time * 2.2)})`;
      ctx.lineWidth = 2.6;
      for (const offset of [-18, 0, 18]) {
        ctx.beginPath();
        ctx.moveTo(dec.x + offset * 0.5, dec.y + 35);
        ctx.quadraticCurveTo(dec.x - offset * 1.4, dec.y + h * 0.5, dec.x + offset * 1.8, dec.y + h - 20);
        ctx.stroke();
      }
    } else if (dec.kind === 'ruined_cottage') {
      const w = dec.w ?? 220;
      const h = dec.h ?? 170;
      ctx.fillStyle = 'rgba(14, 24, 18, 0.9)';
      ctx.strokeStyle = '#365C43';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(dec.x, dec.y + h);
      ctx.lineTo(dec.x, dec.y + 52);
      ctx.lineTo(dec.x + w * 0.5, dec.y);
      ctx.lineTo(dec.x + w, dec.y + 52);
      ctx.lineTo(dec.x + w, dec.y + h);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Thick emerald mossy shingled roof slopes
      ctx.strokeStyle = '#4B8E56';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(dec.x - 6, dec.y + 54);
      ctx.lineTo(dec.x + w * 0.5, dec.y - 2);
      ctx.lineTo(dec.x + w + 6, dec.y + 54);
      ctx.stroke();
      // Hollow doorway & glowing faint firefly-green hearth window
      ctx.fillStyle = '#050C08';
      ctx.fillRect(dec.x + w * 0.18, dec.y + h - 76, 44, 76);
      ctx.fillStyle = `rgba(167, 243, 208, ${0.26 + 0.15 * Math.sin(time * 2 + dec.x)})`;
      ctx.fillRect(dec.x + w * 0.6, dec.y + 72, 34, 34);
    } else if (dec.kind === 'vine_arch') {
      const w = dec.w ?? 180;
      const h = dec.h ?? 210;
      ctx.strokeStyle = '#1D3827';
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.moveTo(dec.x, dec.y + h);
      ctx.quadraticCurveTo(dec.x + w * 0.5, dec.y - 24, dec.x + w, dec.y + h);
      ctx.stroke();
      ctx.strokeStyle = '#4C9A5E';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(dec.x + 8, dec.y + h - 10);
      ctx.quadraticCurveTo(dec.x + w * 0.5, dec.y - 18, dec.x + w - 8, dec.y + h - 10);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(110, 231, 183, 0.5)';
      ctx.lineWidth = 2;
      for (let i = 1; i <= 5; i++) {
        const vx = dec.x + (w * i) / 6;
        const sway = Math.sin(time * 2 + i) * 5;
        ctx.beginPath();
        ctx.moveTo(vx, dec.y + 22);
        ctx.quadraticCurveTo(vx + sway, dec.y + 62, vx + sway * 1.4, dec.y + 94);
        ctx.stroke();
      }
    } else if (dec.kind === 'glowing_mushroom') {
      const isGreenWoods =
        room.theme === 'whispering_woods' ||
        room.theme === 'root_trail' ||
        room.theme === 'reflection_lake' ||
        room.theme === 'moth_sanctuary' ||
        room.theme === 'silenced_village' ||
        room.theme === 'ancestral_tree';
      const sc = dec.scale ?? 1;
      ctx.translate(dec.x, dec.y);
      ctx.scale(sc, sc);
      ctx.fillStyle = isGreenWoods ? '#283F2D' : '#2B194D';
      ctx.fillRect(-5, -24, 10, 24);
      const capGlow = ctx.createRadialGradient(0, -28, 2, 0, -28, 38);
      capGlow.addColorStop(0, isGreenWoods ? 'rgba(167, 243, 208, 0.85)' : 'rgba(233, 223, 255, 0.78)');
      capGlow.addColorStop(0.5, isGreenWoods ? 'rgba(52, 211, 153, 0.38)' : 'rgba(168, 85, 247, 0.36)');
      capGlow.addColorStop(1, 'rgba(8, 6, 16, 0)');
      ctx.fillStyle = capGlow;
      ctx.beginPath();
      ctx.arc(0, -28, 38, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = isGreenWoods ? '#C2592B' : '#7C3AED';
      ctx.strokeStyle = isGreenWoods ? '#A7F3D0' : '#E9DFFF';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(0, -22, 18, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = isGreenWoods ? '#D9F99D' : '#F5F0FF';
      ctx.beginPath();
      ctx.arc(-6, -30, 2.5, 0, Math.PI * 2);
      ctx.arc(5, -33, 3, 0, Math.PI * 2);
      ctx.fill();
    } else if (dec.kind === 'echo_mirror') {
      const w = dec.w ?? 64;
      const h = dec.h ?? 110;
      ctx.fillStyle = 'rgba(110, 231, 183, 0.18)';
      ctx.strokeStyle = '#6EE7B7';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.ellipse(dec.x + w / 2, dec.y + h / 2, w / 2, h / 2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (dec.kind === 'hanging_cage') {
      const h = dec.h ?? 200;
      const sway = Math.sin(time * 1.4 + dec.x * 0.01) * 4;
      ctx.strokeStyle = '#314452';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(dec.x, dec.y);
      ctx.lineTo(dec.x + sway, dec.y + h - 56);
      ctx.stroke();
      ctx.fillStyle = 'rgba(12, 18, 28, 0.88)';
      ctx.strokeStyle = '#526D82';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(dec.x + sway - 22, dec.y + h - 56);
      ctx.lineTo(dec.x + sway + 22, dec.y + h - 56);
      ctx.lineTo(dec.x + sway + 28, dec.y + h);
      ctx.lineTo(dec.x + sway - 28, dec.y + h);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      for (let bx = -14; bx <= 14; bx += 14) {
        ctx.beginPath();
        ctx.moveTo(dec.x + sway + bx, dec.y + h - 56);
        ctx.lineTo(dec.x + sway + bx * 1.2, dec.y + h);
        ctx.stroke();
      }
    } else if (dec.kind === 'mine_track') {
      const w = dec.w ?? 320;
      ctx.strokeStyle = '#6B5842';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(dec.x, dec.y - 3);
      ctx.lineTo(dec.x + w, dec.y - 3);
      ctx.stroke();
      ctx.fillStyle = '#3B2B22';
      for (let tx = dec.x + 12; tx < dec.x + w; tx += 28) {
        ctx.fillRect(tx, dec.y - 6, 10, 6);
      }
    } else if (dec.kind === 'royal_banner') {
      const h = dec.h ?? 160;
      const sway = Math.sin(time * 1.6 + dec.x * 0.02) * 5;
      ctx.fillStyle = '#241145';
      ctx.strokeStyle = '#C4B5FD';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(dec.x - 24, dec.y);
      ctx.lineTo(dec.x + 24, dec.y);
      ctx.lineTo(dec.x + 24 + sway, dec.y + h - 28);
      ctx.lineTo(dec.x + sway, dec.y + h);
      ctx.lineTo(dec.x - 24 + sway, dec.y + h - 28);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FCD34D';
      ctx.beginPath();
      ctx.moveTo(dec.x + sway * 0.4, dec.y + 34);
      ctx.lineTo(dec.x + 10 + sway * 0.4, dec.y + 52);
      ctx.lineTo(dec.x + sway * 0.4, dec.y + 70);
      ctx.lineTo(dec.x - 10 + sway * 0.4, dec.y + 52);
      ctx.closePath();
      ctx.fill();
    } else if (dec.kind === 'abyss_monolith') {
      const h = dec.h ?? 280;
      ctx.fillStyle = '#090414';
      ctx.strokeStyle = '#7C3AED';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(dec.x - 24, dec.y + h);
      ctx.lineTo(dec.x - 16, dec.y + 24);
      ctx.lineTo(dec.x, dec.y);
      ctx.lineTo(dec.x + 16, dec.y + 24);
      ctx.lineTo(dec.x + 24, dec.y + h);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = `rgba(192, 132, 252, ${0.4 + 0.3 * Math.sin(time * 3 + dec.x)})`;
      ctx.fillRect(dec.x - 2, dec.y + 42, 4, h - 76);
    } else if (dec.kind === 'gothic_ruin_wall') {
      // Crumbling gothic stone abbey facade with pointed lancet windows & climbing roots
      const w = dec.w ?? 340;
      const h = dec.h ?? 460;
      const wallGrad = ctx.createLinearGradient(dec.x, dec.y, dec.x, dec.y + h);
      wallGrad.addColorStop(0, 'rgba(30, 32, 44, 0.78)');
      wallGrad.addColorStop(0.6, 'rgba(20, 21, 30, 0.84)');
      wallGrad.addColorStop(1, 'rgba(11, 11, 17, 0.90)');
      ctx.fillStyle = wallGrad;
      ctx.strokeStyle = 'rgba(120, 128, 148, 0.32)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(dec.x, dec.y + h);
      ctx.lineTo(dec.x, dec.y + 92);
      ctx.lineTo(dec.x + 36, dec.y + 92);
      ctx.lineTo(dec.x + 52, dec.y + 26);
      ctx.lineTo(dec.x + 98, dec.y + 26);
      ctx.lineTo(dec.x + 114, dec.y + 78);
      ctx.lineTo(dec.x + w * 0.56, dec.y + 78);
      ctx.lineTo(dec.x + w * 0.64, dec.y + 6);
      ctx.lineTo(dec.x + w * 0.76, dec.y + 6);
      ctx.lineTo(dec.x + w * 0.82, dec.y + 64);
      ctx.lineTo(dec.x + w, dec.y + 110);
      ctx.lineTo(dec.x + w, dec.y + h);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Subtle masonry brick seams
      ctx.strokeStyle = 'rgba(100, 108, 128, 0.16)';
      ctx.lineWidth = 1.2;
      for (let row = dec.y + 115; row < dec.y + h - 30; row += 42) {
        ctx.beginPath();
        ctx.moveTo(dec.x + 12, row);
        ctx.lineTo(dec.x + w - 12, row);
        ctx.stroke();
      }

      // Tall pointed gothic lancet arch windows letting twilight moon & mist show through
      const lancets = [
        { wx: dec.x + 42, wy: dec.y + 130, ww: 64, wh: 195 },
        { wx: dec.x + w * 0.54, wy: dec.y + 110, ww: 74, wh: 215 },
      ];
      for (const lw of lancets) {
        ctx.fillStyle = 'rgba(28, 27, 40, 0.88)';
        ctx.strokeStyle = 'rgba(148, 156, 176, 0.34)';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(lw.wx, lw.wy + lw.wh);
        ctx.lineTo(lw.wx, lw.wy + 48);
        ctx.quadraticCurveTo(lw.wx + lw.ww * 0.5, lw.wy - 16, lw.wx + lw.ww, lw.wy + 48);
        ctx.lineTo(lw.wx + lw.ww, lw.wy + lw.wh);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Gothic stone tracery inside lancet arch
        ctx.strokeStyle = 'rgba(108, 114, 134, 0.28)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(lw.wx + lw.ww * 0.5, lw.wy + 16);
        ctx.lineTo(lw.wx + lw.ww * 0.5, lw.wy + lw.wh);
        ctx.stroke();
      }

      // Creeping dark roots wrapping up the gothic stonework
      ctx.strokeStyle = '#09080E';
      ctx.lineWidth = 4.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(dec.x + 18, dec.y + h);
      ctx.bezierCurveTo(dec.x + 42, dec.y + h * 0.72, dec.x + 10, dec.y + h * 0.45, dec.x + 36, dec.y + 115);
      ctx.moveTo(dec.x + w - 26, dec.y + h);
      ctx.bezierCurveTo(dec.x + w - 58, dec.y + h * 0.66, dec.x + w - 18, dec.y + h * 0.4, dec.x + w - 42, dec.y + 125);
      ctx.stroke();
    } else if (dec.kind === 'gnarled_roots') {
      // Twisted dead tree trunk & sprawling dark roots framing edges and ground
      const w = dec.w ?? 220;
      const h = dec.h ?? 280;
      const dir = (dec.scale ?? 1) < 0 ? -1 : 1;
      const anchorX = dir > 0 ? dec.x : dec.x + w;
      ctx.strokeStyle = '#08070B';
      ctx.fillStyle = '#0C0B11';
      ctx.lineCap = 'round';

      // Main gnarled trunk curving along side
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.moveTo(anchorX, dec.y + h);
      ctx.bezierCurveTo(
        anchorX + dir * 24,
        dec.y + h * 0.68,
        anchorX - dir * 8,
        dec.y + h * 0.35,
        anchorX + dir * 32,
        dec.y + 18
      );
      ctx.stroke();

      // Skeletal dead branches reaching inward
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(anchorX + dir * 16, dec.y + h * 0.38);
      ctx.quadraticCurveTo(anchorX + dir * 75, dec.y + h * 0.22, anchorX + dir * 124, dec.y + 24);
      ctx.moveTo(anchorX + dir * 24, dec.y + h * 0.22);
      ctx.quadraticCurveTo(anchorX + dir * 64, dec.y + 14, anchorX + dir * 96, dec.y - 12);
      ctx.stroke();

      // Sprawling twisted ground roots across flagstones
      for (let r = 0; r < 4; r++) {
        ctx.lineWidth = 7.5 - r * 1.4;
        ctx.beginPath();
        ctx.moveTo(anchorX + dir * 8, dec.y + h - 8);
        ctx.bezierCurveTo(
          anchorX + dir * (48 + r * 24),
          dec.y + h - 22 + r * 4,
          anchorX + dir * (96 + r * 26),
          dec.y + h + 8,
          anchorX + dir * (138 + r * 32),
          dec.y + h - 2
        );
        ctx.stroke();
      }

      // Subtle cool moonlit rim highlight along upper root curves
      ctx.strokeStyle = 'rgba(167, 139, 250, 0.22)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(anchorX + dir * 10, dec.y + h - 10);
      ctx.quadraticCurveTo(anchorX + dir * 75, dec.y + h - 20, anchorX + dir * 140, dec.y + h - 4);
      ctx.stroke();
    } else if (dec.kind === 'broken_pillar') {
      // Shattered gothic column with diagonal break & moss/root tendrils
      const w = dec.w ?? 64;
      const h = dec.h ?? 260;
      ctx.fillStyle = '#181A24';
      ctx.strokeStyle = 'rgba(128, 136, 158, 0.36)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(dec.x + 8, dec.y + h);
      ctx.lineTo(dec.x + 12, dec.y + 34);
      ctx.lineTo(dec.x + w * 0.42, dec.y + 8);
      ctx.lineTo(dec.x + w * 0.72, dec.y + 28);
      ctx.lineTo(dec.x + w - 12, dec.y + 18);
      ctx.lineTo(dec.x + w - 8, dec.y + h);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Base plinth
      ctx.fillStyle = '#13151E';
      ctx.fillRect(dec.x - 4, dec.y + h - 24, w + 8, 24);
      ctx.strokeRect(dec.x - 4, dec.y + h - 24, w + 8, 24);

      // Wrapping dark root tendril
      ctx.strokeStyle = '#09080D';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(dec.x + 6, dec.y + h);
      ctx.quadraticCurveTo(dec.x + w * 0.78, dec.y + h * 0.58, dec.x + 14, dec.y + 48);
      ctx.stroke();
    }
    ctx.restore();
  }
}

export function drawPlatforms(
  ctx: CanvasRenderingContext2D,
  room: RoomData,
  time = 0,
  lanternRevealing = true
): void {
  const isEchoForest =
    room.theme === 'whispering_woods' ||
    room.theme === 'root_trail' ||
    room.theme === 'reflection_lake' ||
    room.theme === 'moth_sanctuary' ||
    room.theme === 'silenced_village' ||
    room.theme === 'ancestral_tree' ||
    room.theme === 'spore_gardens';
  const isAwakeningValley = room.theme === 'awakening_valley';
  const isPhase1TealStone =
    room.theme === 'silent_ruins' ||
    room.theme === 'abandoned_village' ||
    room.theme === 'memory_lake' ||
    room.theme === 'guardian_chamber';
  const isPhase1CrystalCave =
    room.theme === 'ancient_passage_p1' || room.theme === 'subterranean_roots';
  const isPhase1Sanctum =
    room.theme === 'forgotten_library' ||
    room.theme === 'memory_sanctuary' ||
    room.theme === 'cartographer_tower';
  const isForestTerrain =
    room.theme === 'corrupted_forest' ||
    room.theme === 'root_cavern' ||
    isEchoForest;

  for (const p of room.platforms) {
    ctx.save();
    if (p.requiresLantern) {
      if (!lanternRevealing) {
        // Faint spectral hint when Chama Reveladora is off or not yet awakened
        ctx.globalAlpha = 0.14 + 0.06 * Math.sin(time * 2.5);
        ctx.strokeStyle = '#A78BFA';
        ctx.setLineDash([7, 7]);
        ctx.lineWidth = 1.6;
        ctx.strokeRect(p.x, p.y, p.w, p.h);
        ctx.restore();
        continue;
      }
      const specGrad = ctx.createLinearGradient(p.x, p.y, p.x + p.w, p.y);
      specGrad.addColorStop(0, 'rgba(91, 33, 182, 0.72)');
      specGrad.addColorStop(0.5, 'rgba(167, 139, 250, 0.88)');
      specGrad.addColorStop(1, 'rgba(91, 33, 182, 0.72)');
      ctx.fillStyle = specGrad;
      ctx.strokeStyle = '#F5F3FF';
      ctx.lineWidth = 2;
      ctx.shadowColor = '#C4B5FD';
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.roundRect(p.x, p.y, p.w, p.h, 6);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
      continue;
    }
    if (p.kind === 'oneway') {
      if (isForestTerrain) {
        // Woven mossy branch & timber bridge
        const branchGrad = ctx.createLinearGradient(p.x, p.y, p.x, p.y + p.h);
        branchGrad.addColorStop(0, isEchoForest ? '#26422F' : '#3C2A3E');
        branchGrad.addColorStop(1, isEchoForest ? '#112116' : '#1A1124');
        ctx.fillStyle = branchGrad;
        ctx.beginPath();
        ctx.roundRect(p.x, p.y, p.w, p.h, 5);
        ctx.fill();
        ctx.fillStyle = isEchoForest ? '#4A9358' : '#2B5942';
        ctx.fillRect(p.x + 4, p.y, p.w - 8, 6);
        ctx.strokeStyle = isEchoForest ? '#6EE7B7' : '#7C5AC4';
        ctx.lineWidth = 1.6;
        ctx.strokeRect(p.x, p.y, p.w, p.h);
      } else if (isAwakeningValley) {
        // Weathered timber & stone gothic arch beam
        ctx.fillStyle = '#25242E';
        ctx.fillRect(p.x, p.y, p.w, p.h);
        ctx.fillStyle = '#3E4842';
        ctx.fillRect(p.x + 3, p.y, p.w - 6, 4);
        ctx.strokeStyle = '#6B7280';
        ctx.lineWidth = 1.6;
        ctx.strokeRect(p.x, p.y, p.w, p.h);
      } else {
        ctx.fillStyle = '#3B2822';
        ctx.fillRect(p.x, p.y, p.w, p.h);
        ctx.strokeStyle = '#7353B8';
        ctx.lineWidth = 1.8;
        ctx.strokeRect(p.x, p.y, p.w, p.h);
      }
    } else {
      const stoneGrad = ctx.createLinearGradient(p.x, p.y, p.x, p.y + Math.min(p.h, 96));
      stoneGrad.addColorStop(
        0,
        isEchoForest
          ? '#162C1F'
          : isAwakeningValley
          ? '#262834'
          : isPhase1TealStone
          ? '#163038'
          : isPhase1CrystalCave
          ? '#241744'
          : isPhase1Sanctum
          ? '#271947'
          : isForestTerrain
          ? '#1E1A32'
          : '#24183D'
      );
      stoneGrad.addColorStop(
        0.35,
        isEchoForest
          ? '#0C1A12'
          : isAwakeningValley
          ? '#161820'
          : isPhase1TealStone
          ? '#0D1E24'
          : '#120C22'
      );
      stoneGrad.addColorStop(
        1,
        isEchoForest
          ? '#050C08'
          : isAwakeningValley
          ? '#09090D'
          : isPhase1TealStone
          ? '#060F13'
          : '#07050E'
      );
      ctx.fillStyle = stoneGrad;
      ctx.fillRect(p.x, p.y, p.w, p.h);

      // Subtle carved masonry block joints so large platforms never look flat
      if (p.w >= 140 && p.h >= 36 && p.y > 90) {
        ctx.strokeStyle = isEchoForest
          ? 'rgba(68, 132, 86, 0.28)'
          : isAwakeningValley
          ? 'rgba(130, 138, 158, 0.24)'
          : 'rgba(76, 54, 120, 0.28)';
        ctx.lineWidth = 1.2;
        for (let bx = p.x + 56; bx < p.x + p.w - 24; bx += 72) {
          ctx.beginPath();
          ctx.moveTo(bx, p.y + 10);
          ctx.lineTo(bx, p.y + Math.min(p.h - 6, 44));
          ctx.stroke();
        }
      }

      if (p.ornate) {
        if (isForestTerrain) {
          // Lush emerald forest moss cap & twisting woodland root veins
          const mossGrad = ctx.createLinearGradient(p.x, p.y, p.x, p.y + (isEchoForest ? 18 : 14));
          mossGrad.addColorStop(0, isEchoForest ? '#4EA15C' : '#36684D');
          mossGrad.addColorStop(0.6, isEchoForest ? '#285C37' : '#1E3F31');
          mossGrad.addColorStop(1, 'rgba(12, 26, 18, 0)');
          ctx.fillStyle = mossGrad;
          ctx.fillRect(p.x, p.y, p.w, isEchoForest ? 18 : 14);

          // Swaying emerald grass blades & fern leaves along top rim
          ctx.strokeStyle = isEchoForest ? '#74C778' : '#4B8B68';
          ctx.lineWidth = isEchoForest ? 1.8 : 1.5;
          for (let gx = p.x + 12; gx < p.x + p.w - 12; gx += isEchoForest ? 20 : 26) {
            const sway = Math.sin(time * 2 + gx * 0.05) * 2.8;
            ctx.beginPath();
            ctx.moveTo(gx, p.y + 1);
            ctx.quadraticCurveTo(gx + sway, p.y - 7, gx + sway * 1.4, p.y - (isEchoForest ? 12 : 10));
            ctx.moveTo(gx + 5, p.y + 1);
            ctx.quadraticCurveTo(gx + 6 + sway, p.y - 5, gx + 8 + sway, p.y - 8);
            ctx.stroke();
          }

          // Twisting forest roots & glowing woodland spore buds under surface edges
          ctx.strokeStyle = isEchoForest ? 'rgba(74, 222, 128, 0.35)' : 'rgba(147, 51, 234, 0.36)';
          ctx.lineWidth = 2;
          for (let rx = p.x + 36; rx < p.x + p.w - 30; rx += 92) {
            ctx.beginPath();
            ctx.moveTo(rx, p.y + 15);
            ctx.quadraticCurveTo(rx + 18, p.y + 26, rx + 42, p.y + 19);
            ctx.stroke();
          }
        } else if (isAwakeningValley) {
          // Weathered gothic mossy stone trim & creeping dark root tendrils
          const trimGrad = ctx.createLinearGradient(p.x, p.y, p.x, p.y + 12);
          trimGrad.addColorStop(0, '#3C4641');
          trimGrad.addColorStop(1, 'rgba(22, 24, 32, 0)');
          ctx.fillStyle = trimGrad;
          ctx.fillRect(p.x, p.y, p.w, 12);

          ctx.strokeStyle = 'rgba(196, 181, 253, 0.32)';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y + 1);
          ctx.lineTo(p.x + p.w, p.y + 1);
          ctx.stroke();

          ctx.strokeStyle = '#0B0A10';
          ctx.lineWidth = 2.4;
          for (let rx = p.x + 32; rx < p.x + p.w - 28; rx += 84) {
            ctx.beginPath();
            ctx.moveTo(rx, p.y + 12);
            ctx.quadraticCurveTo(rx + 18, p.y + 22, rx + 36, p.y + 16);
            ctx.stroke();
          }
        } else {
          ctx.fillStyle = '#2F2250';
          ctx.fillRect(p.x, p.y, p.w, 12);
          ctx.strokeStyle = '#6D4CB8';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y + 1);
          ctx.lineTo(p.x + p.w, p.y + 1);
          ctx.stroke();

          ctx.strokeStyle = 'rgba(196, 181, 253, 0.28)';
          ctx.lineWidth = 1.4;
          for (let rx = p.x + 24; rx < p.x + p.w - 20; rx += 46) {
            ctx.beginPath();
            ctx.arc(rx, p.y + 20, 7, 0, Math.PI * 2);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(rx - 4, p.y + 20);
            ctx.lineTo(rx + 4, p.y + 20);
            ctx.stroke();
          }
        }
      }

      ctx.strokeStyle = isEchoForest
        ? '#2F6644'
        : isAwakeningValley
        ? '#4B5266'
        : isPhase1TealStone
        ? '#2C5E6B'
        : isPhase1CrystalCave
        ? '#6D28D9'
        : isPhase1Sanctum
        ? '#7C3AED'
        : isForestTerrain
        ? '#382B59'
        : '#3B2A63';
      ctx.lineWidth = 2;
      ctx.strokeRect(p.x, p.y, p.w, p.h);
    }
    ctx.restore();
  }
}

export function drawCrystalCluster(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: 'sm' | 'md' | 'lg',
  time: number
): void {
  const scale = size === 'sm' ? 0.78 : size === 'lg' ? 1.32 : 1.02;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const pulse = 1 + 0.14 * Math.sin(time * 3.2 + x * 0.05);
  const glow = ctx.createRadialGradient(0, -14, 2, 0, -14, 44 * pulse);
  glow.addColorStop(0, 'rgba(233, 223, 255, 0.7)');
  glow.addColorStop(0.4, 'rgba(196, 181, 253, 0.36)');
  glow.addColorStop(0.75, 'rgba(139, 92, 246, 0.14)');
  glow.addColorStop(1, 'rgba(139, 92, 246, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, -14, 44 * pulse, 0, Math.PI * 2);
  ctx.fill();

  const shards = [
    { dx: -11, dy: 0, w: 9, h: 22, tilt: -0.25 },
    { dx: 10, dy: 0, w: 9, h: 20, tilt: 0.28 },
    { dx: 0, dy: 0, w: 12, h: 32, tilt: 0.04 },
  ];

  shards.forEach((s, idx) => {
    ctx.save();
    ctx.translate(s.dx, s.dy);
    ctx.rotate(s.tilt);
    const shimmer = 0.8 + 0.2 * Math.sin(time * 3.5 + idx + x);
    ctx.fillStyle = idx === 2 ? '#C4B5FD' : '#8B5CF6';
    ctx.globalAlpha = shimmer;
    ctx.beginPath();
    ctx.moveTo(-s.w / 2, 0);
    ctx.lineTo(-s.w * 0.35, -s.h * 0.72);
    ctx.lineTo(0, -s.h);
    ctx.lineTo(s.w * 0.35, -s.h * 0.72);
    ctx.lineTo(s.w / 2, 0);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#E9DFFF';
    ctx.globalAlpha = 0.65;
    ctx.beginPath();
    ctx.moveTo(0, -s.h);
    ctx.lineTo(-s.w * 0.2, -s.h * 0.65);
    ctx.lineTo(0, -3);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  });

  ctx.fillStyle = '#E9DFFF';
  for (let i = 0; i < 3; i++) {
    const t = (time * 0.8 + i * 0.33 + x * 0.01) % 1;
    const sx = Math.sin(t * 6 + i * 2) * 14;
    const sy = -10 - t * 34;
    ctx.globalAlpha = (1 - t) * 0.75;
    ctx.beginPath();
    ctx.arc(sx, sy, 1.8, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

export function drawErenNpc(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  playerNear: boolean,
  time: number
): void {
  ctx.save();
  ctx.translate(x, y);

  const breathe = Math.sin(time * 2.1) * 1.4;
  const runePulse = 0.72 + Math.sin(time * 3.1) * 0.25;

  // Warm candle + arcane cyan/violet aura around Eren's cartographer robes
  const glow = ctx.createRadialGradient(8, -38, 6, 8, -38, 86);
  glow.addColorStop(0, 'rgba(56, 189, 248, 0.24)');
  glow.addColorStop(0.45, 'rgba(139, 92, 246, 0.22)');
  glow.addColorStop(1, 'rgba(139, 92, 246, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(8, -38, 86, 0, Math.PI * 2);
  ctx.fill();

  // Hooded veteran cartographer plum-brown robes with ornate gold trim
  ctx.fillStyle = '#251524';
  ctx.strokeStyle = '#D4AF37';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-26, 0);
  ctx.quadraticCurveTo(-24, -52 - breathe, -4, -60 - breathe);
  ctx.lineTo(6, -60 - breathe);
  ctx.quadraticCurveTo(26, -52 - breathe, 28, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Ornate gold chest chain & medallion clasps
  ctx.strokeStyle = '#FACC15';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-12, -48 - breathe);
  ctx.quadraticCurveTo(0, -39 - breathe, 12, -48 - breathe);
  ctx.stroke();
  ctx.fillStyle = '#FDE047';
  ctx.beginPath();
  ctx.arc(-12, -48 - breathe, 2.5, 0, Math.PI * 2);
  ctx.arc(12, -48 - breathe, 2.5, 0, Math.PI * 2);
  ctx.fill();

  // Deep pointed cartographer hood
  ctx.fillStyle = '#2D1A2B';
  ctx.strokeStyle = '#D4AF37';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(-16, -52 - breathe);
  ctx.quadraticCurveTo(-18, -79 - breathe, 0, -83 - breathe);
  ctx.quadraticCurveTo(18, -79 - breathe, 16, -52 - breathe);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Shadowed hood interior & weathered face
  ctx.fillStyle = '#0D0710';
  ctx.beginPath();
  ctx.ellipse(0, -64 - breathe, 11, 13, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#B88D74';
  ctx.beginPath();
  ctx.ellipse(0, -63 - breathe, 7.5, 9.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#140E1A';
  ctx.beginPath();
  ctx.ellipse(-3, -64 - breathe, 1.8, 2.1, 0, 0, Math.PI * 2);
  ctx.ellipse(3, -64 - breathe, 1.8, 2.1, 0, 0, Math.PI * 2);
  ctx.fill();

  // Floating illuminated Nymora map scroll & crimson destiny threads in front of Eren
  ctx.fillStyle = '#C7B899';
  ctx.strokeStyle = '#78350F';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(14, -22);
  ctx.lineTo(44, -26);
  ctx.lineTo(40, -10);
  ctx.lineTo(10, -7);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Red destiny threads suspended between Eren's hand and map pins
  ctx.strokeStyle = `rgba(248, 113, 113, ${runePulse})`;
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(12, -44 - breathe);
  ctx.lineTo(22, -18);
  ctx.moveTo(12, -44 - breathe);
  ctx.lineTo(35, -20);
  ctx.moveTo(12, -44 - breathe);
  ctx.lineTo(28, -12);
  ctx.stroke();

  // Floating cyan & violet cartographer runes
  ctx.fillStyle = `rgba(56, 189, 248, ${runePulse})`;
  ctx.beginPath();
  ctx.arc(28, -38 + Math.sin(time * 2.5) * 3, 2.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = `rgba(192, 132, 252, ${runePulse})`;
  ctx.beginPath();
  ctx.arc(-22, -46 + Math.cos(time * 2.2) * 3, 2.2, 0, Math.PI * 2);
  ctx.fill();

  const bob = Math.sin(time * 2.8) * 3.5;
  ctx.fillStyle = '#100A20';
  ctx.strokeStyle = playerNear ? '#FDE68A' : '#D4AF37';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(-18, -118 + bob, 36, 20, 10);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FDE68A';
  for (let i = -1; i <= 1; i++) {
    const dotBounce = Math.sin(time * 5 + i * 1.1) * 1.3;
    ctx.beginPath();
    ctx.arc(i * 7, -108 + bob + dotBounce, 2, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

export function drawNox(
  ctx: CanvasRenderingContext2D,
  p: PlayerRenderState,
  time: number
): void {
  // Larger, clear Metroidvania proportions (hitbox 44x68 -> ~1.31x scale)
  for (const img of p.afterimages) {
    ctx.save();
    ctx.globalAlpha = img.alpha * 0.48;
    ctx.fillStyle = p.hasEchoDash ? '#E9DFFF' : '#8B5CF6';
    ctx.beginPath();
    ctx.ellipse(img.x + p.w / 2, img.y + p.h / 2, 21, 32, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  ctx.save();
  if (p.isDying) {
    ctx.globalAlpha = Math.max(0, 1 - (p.deathTimer ?? 0) * 1.2);
  } else if (p.invulnTimer > 0 && Math.floor(p.invulnTimer * 18) % 2 === 0) {
    ctx.globalAlpha = 0.45;
  }

  const cx = p.x + p.w / 2;
  const bottomY = p.y + p.h;
  const charScale = p.h / 52;
  const topY = bottomY - 52;
  const speedRatio = Math.min(1, Math.abs(p.vx) / 260);
  const swimSpeedRatio = Math.min(1, Math.hypot(p.vx, p.vy) / 260);
  const isSwimming = Boolean(p.isSwimming);
  const isRunning = !isSwimming && p.onGround && speedRatio > 0.15;
  const isAirborne = !isSwimming && !p.onGround;
  const walkBob = isSwimming
    ? Math.sin(time * 4.5) * 2.5
    : isRunning
    ? Math.abs(Math.sin(p.animTime * 13)) * 3.8
    : Math.sin(time * 2.4) * 1.3;
  const lean = isSwimming
    ? p.facing * (0.14 + swimSpeedRatio * 0.2) + Math.max(-0.22, Math.min(0.22, p.vy * 0.0006)) * p.facing
    : isRunning
    ? p.facing * 0.08 * speedRatio
    : isAirborne
    ? p.facing * 0.04
    : 0;

  // Bênção das Três Marés: blue & violet luminous aura around Nox
  if (p.hasTideBlessing) {
    ctx.save();
    const tideAura = ctx.createRadialGradient(cx, p.y + p.h * 0.5, 6, cx, p.y + p.h * 0.5, 58);
    tideAura.addColorStop(0, 'rgba(56, 189, 248, 0.24)');
    tideAura.addColorStop(0.55, 'rgba(139, 92, 246, 0.20)');
    tideAura.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = tideAura;
    ctx.beginPath();
    ctx.arc(cx, p.y + p.h * 0.5, 58, 0, Math.PI * 2);
    ctx.fill();

    for (let i = 0; i < 3; i++) {
      const ang = time * 2.6 + (i * Math.PI * 2) / 3;
      const ox = cx + Math.cos(ang) * 28;
      const oy = p.y + p.h * 0.5 + Math.sin(ang * 1.3) * 18;
      ctx.fillStyle = i % 2 === 0 ? '#38BDF8' : '#C084FC';
      ctx.shadowColor = '#38BDF8';
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.arc(ox, oy, 2.7, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Exclusive Double-Jump spectral lantern wing & ring burst
  if ((p.doubleJumpTimer ?? 0) > 0) {
    const djRatio = Math.min(1, (p.doubleJumpTimer ?? 0) / 0.42);
    ctx.save();
    ctx.globalAlpha = djRatio * 0.85;
    ctx.strokeStyle = '#67E8F9';
    ctx.shadowColor = '#8B5CF6';
    ctx.shadowBlur = 14;
    ctx.lineWidth = 2.6;
    const ringRadius = 18 + (1 - djRatio) * 26;
    ctx.beginPath();
    ctx.ellipse(cx, bottomY - 4, ringRadius, 8, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Spectral wing arcs flanking Nox during mid-air leap
    ctx.fillStyle = 'rgba(196, 181, 253, 0.34)';
    ctx.strokeStyle = '#E9DFFF';
    ctx.lineWidth = 1.6;
    for (const side of [-1, 1] as const) {
      ctx.beginPath();
      ctx.moveTo(cx + side * 6, p.y + p.h * 0.42);
      ctx.quadraticCurveTo(cx + side * (32 + (1 - djRatio) * 14), p.y + p.h * 0.14, cx + side * 26, p.y + p.h * 0.68);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }

  ctx.save();
  ctx.translate(cx, bottomY);
  ctx.scale(charScale, charScale);
  ctx.rotate(lean);
  ctx.translate(-cx, -bottomY);

  // Cloak outline stays true to Nox's violet-abyss identity
  ctx.fillStyle = '#120E1D';
  ctx.strokeStyle = '#8B5CF6';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(cx - p.facing * 4, topY + 19 - walkBob);
  const capeLift = isSwimming
    ? Math.sin(time * 7) * 5 - 4
    : isAirborne
    ? Math.max(-14, Math.min(14, -p.vy * 0.025))
    : 0;
  const trailX = cx - p.facing * (18 + (isSwimming ? swimSpeedRatio * 14 : speedRatio * 18) + Math.sin(time * 8) * 3.5);
  const trailY = bottomY - 4 + capeLift;
  ctx.quadraticCurveTo(cx - p.facing * (16 + speedRatio * 6), topY + 32, trailX, trailY);
  ctx.lineTo(cx - p.facing * 7, bottomY - 7);
  ctx.lineTo(cx + p.facing * 5, bottomY - 5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Explorer backpack + bedroll
  ctx.save();
  ctx.translate(cx - p.facing * 12, topY + 26 - walkBob);
  ctx.fillStyle = '#4A3931';
  ctx.strokeStyle = '#6D529E';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.roundRect(-7, -4, 14, 18, 4);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#634E44';
  ctx.beginPath();
  ctx.roundRect(-8, -10, 16, 7, 3.5);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Legs stride (flutter-kick when swimming!)
  const legSwing = isSwimming
    ? Math.sin(time * 11) * 7.5
    : isRunning
    ? Math.sin(p.animTime * 13) * 8.5 * speedRatio
    : isAirborne
    ? (p.vy < 0 ? 5 : -3)
    : 0;
  ctx.strokeStyle = '#0B0812';
  ctx.lineWidth = 4.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - 4, bottomY - 12);
  ctx.lineTo(cx - 4 - legSwing, bottomY - (isSwimming ? -1 : 2));
  ctx.moveTo(cx + 4, bottomY - 12);
  ctx.lineTo(cx + 4 + legSwing, bottomY - (isSwimming ? -1 : 2));
  ctx.stroke();

  // Tunic body
  ctx.fillStyle = '#181224';
  ctx.strokeStyle = '#7353B8';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cx - 10, topY + 21 - walkBob);
  ctx.lineTo(cx + 10, topY + 21 - walkBob);
  ctx.lineTo(cx + 13, bottomY - 9);
  ctx.lineTo(cx + 5, bottomY - 12);
  ctx.lineTo(cx, bottomY - 8);
  ctx.lineTo(cx - 6, bottomY - 12);
  ctx.lineTo(cx - 13, bottomY - 9);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Leather belt
  ctx.strokeStyle = '#594238';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(cx - 9, topY + 35 - walkBob);
  ctx.lineTo(cx + 9, topY + 35 - walkBob);
  ctx.stroke();

  // Pointed Hood with violet rim highlight
  ctx.save();
  ctx.translate(cx, topY + 14 - walkBob);
  ctx.fillStyle = '#1A1429';
  ctx.strokeStyle = '#8B5CF6';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-14, 9);
  ctx.quadraticCurveTo(-15, -13, 0, -16);
  const tipLift = isSwimming ? Math.sin(time * 5) * 3 : isAirborne ? Math.max(-5, Math.min(5, p.vy * 0.01)) : 0;
  ctx.quadraticCurveTo(-p.facing * 20, -18 + tipLift, -p.facing * 22, -13 + tipLift);
  ctx.quadraticCurveTo(-p.facing * 12, -5, p.facing * 14, 9);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Deep shadow inside hood
  ctx.fillStyle = '#040208';
  ctx.beginPath();
  ctx.ellipse(p.facing * 2, 0, 10.5, 11.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Bright luminous white eyes
  const blink = Math.sin(time * 0.9) > 0.985 ? 0.2 : p.attackTimer > 0 ? 0.72 : 1;
  ctx.shadowColor = '#E9DFFF';
  ctx.shadowBlur = sb(10);
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.ellipse(p.facing * 4 - 3.5, 0, 2.7, 4.9 * blink, 0, 0, Math.PI * 2);
  ctx.ellipse(p.facing * 4 + 3.8, 0, 2.7, 4.9 * blink, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.restore();

  // Held Iron Lantern — ALWAYS VIOLET & scaling brighter/larger with discovery level + Ecos!
  const lanternLag = -p.vx * 0.018;
  const lanternX = cx + p.facing * 18 + lanternLag;
  const lanternY = topY + 33 - walkBob + Math.sin(time * 4) * 1.5;
  const discBonus = Math.min(46, Math.max(0, (p.discoveryLevel ?? 1) - 1) * 1.45);
  const lanternR =
    (48 + discBonus) * (p.hasFlameEco ? 1.28 : 1) * (p.hasStepsLumSynergy ? 1.18 : 1);
  const lanternGlow = ctx.createRadialGradient(lanternX, lanternY + 4, 2, lanternX, lanternY + 4, lanternR);
  lanternGlow.addColorStop(0, 'rgba(233, 223, 255, 0.95)');
  lanternGlow.addColorStop(0.38, 'rgba(196, 181, 253, 0.45)');
  lanternGlow.addColorStop(0.72, 'rgba(139, 92, 246, 0.18)');
  lanternGlow.addColorStop(1, 'rgba(109, 40, 217, 0)');
  ctx.fillStyle = lanternGlow;
  ctx.beginPath();
  ctx.arc(lanternX, lanternY + 4, lanternR, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#382B52';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(lanternX, lanternY - 4, 3, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#181226';
  ctx.fillRect(lanternX - 5, lanternY - 1, 10, 12);
  ctx.fillStyle = '#E9DFFF';
  ctx.fillRect(lanternX - 3, lanternY + 1, 6, 8);

  if (p.chargeRatio > 0.15) {
    ctx.strokeStyle = p.chargeRatio >= 1 ? (p.swordColor ?? '#E9DFFF') : (p.swordGlow ?? '#8B5CF6');
    ctx.lineWidth = 2.5;
    ctx.globalAlpha = 0.55 + p.chargeRatio * 0.4;
    ctx.beginPath();
    ctx.arc(cx, topY + 26, 28 + Math.sin(time * 18) * 3, 0, Math.PI * 2 * p.chargeRatio);
    ctx.stroke();
  }

  if (p.isHealing) {
    ctx.strokeStyle = '#C4B5FD';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, topY + 26, 34, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Thalassa Water Chains visual shackles when bound
  if ((p.boundTimer ?? 0) > 0) {
    ctx.save();
    ctx.strokeStyle = '#22D3EE';
    ctx.shadowColor = '#06B6D4';
    ctx.shadowBlur = 10;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(cx, topY + 28, 17, 7, 0.25, 0, Math.PI * 2);
    ctx.ellipse(cx, topY + 38, 16, 6, -0.25, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // 3-Step Combo & Directional Sword Crescent Slash using unlocked Sword Color & Tier!
  if (p.attackTimer > 0) {
    const progress = 1 - p.attackTimer / 0.18;
    const step = p.comboStep ?? 1;
    const tierBonus = ((p.swordLevel ?? 1) - 1) * 8;
    const reach = (p.hasMemoryBlade ? 68 : 54) + tierBonus + (step === 3 ? 12 : 0);
    const bladePrimary = p.swordColor ?? (p.hasMemoryBlade ? '#E9DFFF' : '#C4B5FD');
    const bladeGlow = p.swordGlow ?? '#8B5CF6';
    ctx.save();
    ctx.translate(cx, topY + 26);
    let angle = 0;
    if (p.attackDir === 'left') angle = Math.PI;
    else if (p.attackDir === 'up') angle = -Math.PI / 2;
    else if (p.attackDir === 'down') angle = Math.PI / 2;
    ctx.rotate(angle);

    const reverseSweep = step === 2 ? -1 : 1;
    const bladeSweep = (-0.85 + progress * 1.7) * reverseSweep;
    ctx.save();
    ctx.rotate(bladeSweep);
    ctx.strokeStyle = bladePrimary;
    ctx.lineWidth = (step === 3 ? 4.6 : 3.6) + ((p.swordLevel ?? 1) - 1) * 0.6;
    ctx.beginPath();
    ctx.moveTo(8, 0);
    ctx.lineTo(reach * 0.85, 0);
    ctx.stroke();
    ctx.restore();

    ctx.globalAlpha = Math.max(0, 1 - progress * 0.85);
    ctx.strokeStyle = step === 3 ? bladePrimary : bladeGlow;
    ctx.lineWidth = (p.hasMemoryBlade ? 9 : 6) + ((p.swordLevel ?? 1) - 1) * 1.5 + (step === 3 ? 3 : 0);
    ctx.shadowColor = bladeGlow;
    ctx.shadowBlur = sb(16);
    ctx.beginPath();
    ctx.arc(8, 0, reach, -0.92, 0.92);
    ctx.stroke();
    if (step === 3 || (p.swordLevel ?? 1) >= 2) {
      ctx.lineWidth = 3;
      ctx.strokeStyle = bladePrimary;
      ctx.beginPath();
      ctx.arc(8, 0, reach * 1.15, -0.75, 0.75);
      ctx.stroke();
    }
    ctx.restore();
  }

  ctx.restore();
  ctx.restore();
}

export function drawEnemy(
  ctx: CanvasRenderingContext2D,
  e: EnemyRenderState,
  time: number
): void {
  if (e.dead) return;
  ctx.save();
  const cx = e.x + e.w / 2;
  const cy = e.y + e.h / 2;

  if (e.state === 'dying') {
    const isBossType =
      e.type.includes('miniboss') ||
      e.type === 'corrupted_commander' ||
      e.type === 'abyss_king' ||
      e.type === 'root_guardian' ||
      e.type === 'mother_of_echoes' ||
      e.type === 'sunken_warden' ||
      e.type === 'spore_matriarch' ||
      e.type === 'excavator_colossus' ||
      e.type === 'tower_sentinel' ||
      e.type === 'abyss_vessel' ||
      e.type === 'forgotten_leviathan' ||
      e.type === 'root_guardian_phase1' ||
      e.type.startsWith('siren_');
    const maxDur = isBossType ? 0.55 : 0.34;
    const ratio = Math.max(0, Math.min(1, e.stateTimer / maxDur));
    const shrink = 0.55 + ratio * 0.45;
    ctx.globalAlpha = ratio;
    ctx.translate(cx, cy - (1 - ratio) * 14);
    ctx.scale(shrink, shrink);
    ctx.translate(-cx, -cy);

    ctx.save();
    ctx.strokeStyle = '#DDD6FE';
    ctx.lineWidth = 2.2;
    ctx.globalAlpha = ratio * 0.85;
    ctx.beginPath();
    ctx.arc(cx, cy, Math.max(e.w, e.h) * (0.42 + (1 - ratio) * 0.72), 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  if (e.hitFlash > 0 && !rendererQuality.reduceFlashes) {
    ctx.shadowColor = '#E9DFFF';
    ctx.shadowBlur = sb(18);
  }

  if (e.type === 'ruin_sentinel') {
    // Sleek dark-indigo hooded sentinel guard with dark sword (cohesive with stage style)
    const s = e.h / 52;
    const stride = e.state === 'patrol' ? Math.sin(time * 7 + e.x * 0.05) * 4.5 : 0;
    const bob = Math.abs(stride) * 0.5;
    const bottom = e.y + e.h;

    ctx.save();
    ctx.translate(cx, bottom);
    ctx.scale(s, s);
    ctx.translate(-cx, -bottom);

    const ly = bottom - 52;
    const lcy = ly + 26;

    // Boots
    ctx.fillStyle = '#07050F';
    ctx.fillRect(cx - 10 - stride * 0.6, bottom - 10, 7, 10);
    ctx.fillRect(cx + 3 + stride * 0.6, bottom - 10, 7, 10);

    // Jagged dark-indigo tattered cloak
    ctx.fillStyle = e.hitFlash > 0 ? '#E9DFFF' : '#120F4D';
    ctx.strokeStyle = e.state === 'windup' ? '#93C5FD' : '#3B32A8';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(cx - 13, ly + 22 - bob);
    ctx.lineTo(cx + 13, ly + 22 - bob);
    ctx.lineTo(cx + 17, bottom - 9);
    ctx.lineTo(cx + 9, bottom - 13);
    ctx.lineTo(cx + 2, bottom - 8);
    ctx.lineTo(cx - 6, bottom - 13);
    ctx.lineTo(cx - 16, bottom - 9);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Pointed jagged hood
    ctx.fillStyle = e.hitFlash > 0 ? '#E9DFFF' : '#161259';
    ctx.beginPath();
    ctx.moveTo(cx - 15, ly + 22 - bob);
    ctx.quadraticCurveTo(cx - 15, ly + 2 - bob, cx, ly - 3 - bob);
    ctx.quadraticCurveTo(cx + 15, ly + 2 - bob, cx + 15, ly + 22 - bob);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Shadowed hood face & glowing blue eyes
    ctx.fillStyle = '#05030B';
    ctx.beginPath();
    ctx.ellipse(cx + e.facing * 2, ly + 13 - bob, 8.5, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.shadowColor = '#3B82F6';
    ctx.shadowBlur = 8;
    ctx.fillStyle = e.state === 'windup' ? '#FFFFFF' : '#60A5FA';
    ctx.beginPath();
    ctx.ellipse(cx + e.facing * 3 - 3, ly + 12.5 - bob, 2.5, 1.8, 0.2, 0, Math.PI * 2);
    ctx.ellipse(cx + e.facing * 3 + 3, ly + 12.5 - bob, 2.5, 1.8, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    // Dark-forged sword thrust
    const thrust = e.state === 'attack' ? 16 : e.state === 'windup' ? -7 : 0;
    ctx.strokeStyle = '#93C5FD';
    ctx.fillStyle = '#1B1740';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx + e.facing * 6, lcy + 4 - bob);
    ctx.lineTo(cx + e.facing * (31 + thrust), lcy + 1 - bob);
    ctx.lineTo(cx + e.facing * (25 + thrust), lcy + 6 - bob);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  } else if (e.type === 'abyss_wisp') {
    const s = e.w / 34;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(s, s);
    ctx.translate(-cx, -cy);
    const hover = Math.sin(time * 5 + e.x * 0.05) * 6;
    const glow = ctx.createRadialGradient(cx, cy + hover, 3, cx, cy + hover, 30);
    glow.addColorStop(0, '#E9DFFF');
    glow.addColorStop(0.45, 'rgba(139, 92, 246, 0.65)');
    glow.addColorStop(1, 'rgba(8, 6, 16, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(cx, cy + hover, 30, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(196, 181, 253, 0.45)';
    ctx.lineWidth = 2;
    for (let t = -1; t <= 1; t++) {
      ctx.beginPath();
      ctx.moveTo(cx + t * 5, cy + hover + 6);
      ctx.quadraticCurveTo(
        cx + t * 8 + Math.sin(time * 8 + t) * 5,
        cy + hover + 18,
        cx + t * 4,
        cy + hover + 26
      );
      ctx.stroke();
    }

    const flap = Math.sin(time * 13) * 8;
    ctx.fillStyle = e.hitFlash > 0 ? '#E9DFFF' : '#1A1030';
    ctx.strokeStyle = '#8B5CF6';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(cx, cy + hover);
    ctx.quadraticCurveTo(cx - 22, cy + hover - 14 + flap, cx - 18, cy + hover + 8);
    ctx.closePath();
    ctx.moveTo(cx, cy + hover);
    ctx.quadraticCurveTo(cx + 22, cy + hover - 14 + flap, cx + 18, cy + hover + 8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#E9DFFF';
    ctx.beginPath();
    ctx.arc(cx, cy + hover, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  } else if (e.type === 'abyss_stalker') {
    // AGILE PREDATOR: ESPREITADOR DO ABISMO (hunched shadow prowler with spines, claws, and magenta-lilac eyes)
    const bottom = e.y + e.h;
    const stride = e.state === 'patrol' ? Math.sin(time * 12 + e.x * 0.06) * 5 : 0;
    const crouch = e.state === 'windup' ? 8 : e.state === 'attack' ? -4 : 0;

    ctx.save();
    ctx.translate(cx, bottom);
    ctx.scale(e.facing, 1);
    ctx.translate(-cx, -bottom);

    // Subtle dark aura
    const aura = ctx.createRadialGradient(cx, cy + crouch, 4, cx, cy + crouch, 38);
    aura.addColorStop(0, e.state === 'windup' ? 'rgba(232, 121, 249, 0.35)' : 'rgba(139, 92, 246, 0.2)');
    aura.addColorStop(1, 'rgba(8, 6, 16, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(cx, cy + crouch, 38, 0, Math.PI * 2);
    ctx.fill();

    // Prowling legs
    ctx.fillStyle = '#07040F';
    ctx.strokeStyle = '#6D28D9';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(cx - 14 - stride * 0.6, bottom);
    ctx.lineTo(cx - 8, bottom - 18 + crouch * 0.5);
    ctx.lineTo(cx - 3 - stride * 0.4, bottom);
    ctx.moveTo(cx + 8 + stride * 0.6, bottom);
    ctx.lineTo(cx + 12, bottom - 18 + crouch * 0.5);
    ctx.lineTo(cx + 18 + stride * 0.4, bottom);
    ctx.stroke();

    // Hunched spiked carapace body
    ctx.fillStyle = e.hitFlash > 0 ? '#E9DFFF' : '#120826';
    ctx.strokeStyle = e.state === 'windup' ? '#F0ABFC' : '#7C3AED';
    ctx.lineWidth = 1.9;
    ctx.beginPath();
    ctx.moveTo(cx - 22, bottom - 15 + crouch);
    ctx.quadraticCurveTo(cx - 16, bottom - 40 + crouch, cx - 4, bottom - 42 + crouch);
    ctx.lineTo(cx + 2, bottom - 48 + crouch);
    ctx.lineTo(cx + 7, bottom - 40 + crouch);
    ctx.quadraticCurveTo(cx + 22, bottom - 34 + crouch, cx + 23, bottom - 18 + crouch);
    ctx.lineTo(cx + 10, bottom - 12 + crouch);
    ctx.lineTo(cx - 12, bottom - 11 + crouch);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Swept horns & snapping jaw
    ctx.fillStyle = '#090514';
    ctx.strokeStyle = '#A855F7';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(cx + 4, bottom - 38 + crouch);
    ctx.lineTo(cx - 10, bottom - 51 + crouch);
    ctx.lineTo(cx + 11, bottom - 35 + crouch);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Predatory glowing eyes & claws
    ctx.shadowColor = '#E879F9';
    ctx.shadowBlur = 10;
    ctx.fillStyle = e.state === 'windup' ? '#FFFFFF' : '#F0ABFC';
    ctx.beginPath();
    ctx.ellipse(cx + 13, bottom - 27 + crouch, 3.8, 2.2, -0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    if (e.state === 'attack' || e.state === 'windup') {
      ctx.strokeStyle = '#F5D0FE';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx + 18, bottom - 18 + crouch);
      ctx.lineTo(cx + 30, bottom - 12 + crouch);
      ctx.moveTo(cx + 18, bottom - 14 + crouch);
      ctx.lineTo(cx + 29, bottom - 7 + crouch);
      ctx.stroke();
    }
    ctx.restore();
  } else if (e.type === 'crystal_golem') {
    // ARMORED CONSTRUCT: GUARDIÃO DE CRISTAL (obsidian armor + glowing violet crystal shoulders & chest core)
    const bottom = e.y + e.h;
    const walkBob = e.state === 'patrol' ? Math.abs(Math.sin(time * 4.5 + e.x * 0.03)) * 3 : 0;
    const raiseArms = e.state === 'windup' ? -10 : e.state === 'attack' ? 6 : 0;

    ctx.save();
    // Ambient arcane glow
    const glow = ctx.createRadialGradient(cx, cy, 8, cx, cy, 62);
    glow.addColorStop(0, e.state === 'windup' ? 'rgba(192, 132, 252, 0.42)' : 'rgba(139, 92, 246, 0.22)');
    glow.addColorStop(1, 'rgba(8, 6, 16, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(cx, cy, 62, 0, Math.PI * 2);
    ctx.fill();

    // Pillar legs
    ctx.fillStyle = '#090612';
    ctx.strokeStyle = '#4C1D95';
    ctx.lineWidth = 2;
    ctx.fillRect(cx - 21, bottom - 24, 15, 24);
    ctx.strokeRect(cx - 21, bottom - 24, 15, 24);
    ctx.fillRect(cx + 6, bottom - 24, 15, 24);
    ctx.strokeRect(cx + 6, bottom - 24, 15, 24);

    // Shoulder crystal spires
    ctx.fillStyle = e.state === 'windup' ? '#F5F3FF' : '#9333EA';
    ctx.strokeStyle = '#E9DFFF';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(cx - 29, bottom - 62 - walkBob);
    ctx.lineTo(cx - 35, bottom - 86 - walkBob);
    ctx.lineTo(cx - 17, bottom - 68 - walkBob);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(cx + 29, bottom - 62 - walkBob);
    ctx.lineTo(cx + 35, bottom - 86 - walkBob);
    ctx.lineTo(cx + 17, bottom - 68 - walkBob);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Heavy stone torso
    ctx.fillStyle = e.hitFlash > 0 ? '#E9DFFF' : '#160E2E';
    ctx.strokeStyle = '#7C3AED';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(cx - 26, bottom - 66 - walkBob);
    ctx.lineTo(cx + 26, bottom - 66 - walkBob);
    ctx.lineTo(cx + 21, bottom - 22 - walkBob);
    ctx.lineTo(cx - 21, bottom - 22 - walkBob);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Armored helm & glowing slit eyes
    ctx.fillStyle = '#0D081D';
    ctx.strokeStyle = '#A78BFA';
    ctx.lineWidth = 1.8;
    ctx.fillRect(cx - 13, bottom - 82 - walkBob, 26, 20);
    ctx.strokeRect(cx - 13, bottom - 82 - walkBob, 26, 20);
    ctx.fillStyle = e.state === 'windup' ? '#FFFFFF' : '#C4B5FD';
    ctx.fillRect(cx + e.facing * 2 - 7, bottom - 74 - walkBob, 5, 4);
    ctx.fillRect(cx + e.facing * 2 + 2, bottom - 74 - walkBob, 5, 4);

    // Chest Crystal Core
    ctx.shadowColor = '#C084FC';
    ctx.shadowBlur = e.state === 'windup' ? 16 : 8;
    ctx.fillStyle = e.state === 'windup' ? '#FFFFFF' : '#A855F7';
    ctx.beginPath();
    ctx.moveTo(cx, bottom - 56 - walkBob);
    ctx.lineTo(cx + 9, bottom - 44 - walkBob);
    ctx.lineTo(cx, bottom - 32 - walkBob);
    ctx.lineTo(cx - 9, bottom - 44 - walkBob);
    ctx.closePath();
    ctx.fill();
    ctx.shadowBlur = 0;

    // Massive Stone Fists
    ctx.fillStyle = '#120B24';
    ctx.strokeStyle = '#6D28D9';
    ctx.lineWidth = 1.9;
    ctx.fillRect(cx - 35, bottom - 50 - walkBob + raiseArms, 12, 22);
    ctx.strokeRect(cx - 35, bottom - 50 - walkBob + raiseArms, 12, 22);
    ctx.fillRect(cx + 23, bottom - 50 - walkBob + raiseArms, 12, 22);
    ctx.strokeRect(cx + 23, bottom - 50 - walkBob + raiseArms, 12, 22);
    ctx.restore();
  } else if (e.type === 'corrupted_commander') {
    // STAGE VILLAIN: SENTINELA CORROMPIDO (Modeled after dark-indigo hooded jagged-cloak warrior with glowing blue eyes, chained gauntlets, NO lantern, WITH Abyssal Sword!)
    const s = e.h / 96;
    const bottom = e.y + e.h;
    ctx.save();
    ctx.translate(cx, bottom);
    ctx.scale(s, s);
    ctx.translate(-cx, -bottom);
    const localY = bottom - 96;
    const localCy = localY + 48;

    const breathe = Math.sin(time * 3.4) * 1.8;
    const moveFlutter = Math.sin(time * 7 + e.x * 0.04) * 3.5;
    const isIntro = e.state === 'intro';
    ctx.globalAlpha = isIntro ? Math.max(0.25, 1 - e.stateTimer * 0.6) : 1;

    // Subtle blue-violet abyssal aura
    const aura = ctx.createRadialGradient(cx, localCy, 8, cx, localCy, 80);
    aura.addColorStop(0, e.state === 'windup' ? 'rgba(59, 130, 246, 0.35)' : 'rgba(99, 102, 241, 0.25)');
    aura.addColorStop(1, 'rgba(6, 4, 14, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(cx, localCy, 80, 0, Math.PI * 2);
    ctx.fill();

    // Heavy dark cuffed boots
    ctx.fillStyle = '#07050D';
    ctx.strokeStyle = '#2B256B';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(cx - 16, bottom - 15, 13, 15, 3);
    ctx.roundRect(cx + 3, bottom - 15, 13, 15, 3);
    ctx.fill();
    ctx.stroke();
    // Boot cuff rim
    ctx.fillStyle = '#120F2E';
    ctx.fillRect(cx - 17, bottom - 17, 15, 4);
    ctx.fillRect(cx + 2, bottom - 17, 15, 4);

    // Back jagged midnight-indigo cloak tail & layered feathered skirt
    const cloakPrimary = e.hitFlash > 0 ? '#E9DFFF' : '#120E59';
    const cloakShade = e.hitFlash > 0 ? '#C4B5FD' : '#0B083B';
    const inkOutline = '#05030C';

    ctx.fillStyle = cloakShade;
    ctx.strokeStyle = inkOutline;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(cx - 20, localY + 42 - breathe);
    ctx.lineTo(cx + 20, localY + 42 - breathe);
    ctx.lineTo(cx + 28 + moveFlutter * 0.4, bottom - 16);
    ctx.lineTo(cx + 20, bottom - 23);
    ctx.lineTo(cx + 15, bottom - 13);
    ctx.lineTo(cx + 7, bottom - 21);
    ctx.lineTo(cx, bottom - 11);
    ctx.lineTo(cx - 8, bottom - 21);
    ctx.lineTo(cx - 16, bottom - 13);
    ctx.lineTo(cx - 22, bottom - 23);
    ctx.lineTo(cx - 29 - moveFlutter * 0.4, bottom - 16);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Front tattered cloak torso & pointed feathered mantle
    ctx.fillStyle = cloakPrimary;
    ctx.strokeStyle = '#2E2894';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(cx - 16, localY + 38 - breathe);
    ctx.lineTo(cx + 16, localY + 38 - breathe);
    ctx.lineTo(cx + 24, localY + 72 - breathe);
    ctx.lineTo(cx + 12, localY + 66 - breathe);
    ctx.lineTo(cx + 5, localY + 76 - breathe);
    ctx.lineTo(cx, localY + 68 - breathe);
    ctx.lineTo(cx - 6, localY + 76 - breathe);
    ctx.lineTo(cx - 13, localY + 66 - breathe);
    ctx.lineTo(cx - 24, localY + 72 - breathe);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Shoulder feathered jagged mantle flare
    ctx.fillStyle = cloakPrimary;
    ctx.strokeStyle = inkOutline;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 26, localY + 45 - breathe);
    ctx.lineTo(cx - 17, localY + 35 - breathe);
    ctx.lineTo(cx + 17, localY + 35 - breathe);
    ctx.lineTo(cx + 26, localY + 45 - breathe);
    ctx.lineTo(cx + 18, localY + 51 - breathe);
    ctx.lineTo(cx + 9, localY + 47 - breathe);
    ctx.lineTo(cx, localY + 55 - breathe);
    ctx.lineTo(cx - 9, localY + 47 - breathe);
    ctx.lineTo(cx - 18, localY + 51 - breathe);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Chained armored forearm bracer on off-hand (NO lantern)
    const offArmX = cx - e.facing * 21;
    const offArmY = localY + 54 - breathe;
    ctx.strokeStyle = '#090714';
    ctx.lineWidth = 6.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - e.facing * 13, localY + 43 - breathe);
    ctx.lineTo(offArmX, offArmY);
    ctx.stroke();
    // Metallic cuff rings + chain links on bracer
    ctx.strokeStyle = '#64748B';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(offArmX - 3, offArmY - 6);
    ctx.lineTo(offArmX + 3, offArmY - 6);
    ctx.moveTo(offArmX - 3, offArmY - 2);
    ctx.lineTo(offArmX + 3, offArmY - 2);
    ctx.stroke();

    // Sword Arm + Long Dark-Forged Abyssal Sword (NO lantern!)
    ctx.save();
    ctx.translate(cx + e.facing * 14, localY + 48 - breathe);
    const swordAngle =
      e.state === 'windup' && e.attackKind === 'ashes'
        ? -e.facing * 1.45
        : e.state === 'attack' && e.attackKind === 'ashes'
        ? e.facing * 1.15
        : e.state === 'windup' && e.attackKind === 'lunge'
        ? -e.facing * 0.25
        : e.state === 'attack' && e.attackKind === 'lunge'
        ? e.facing * 0.1
        : e.state === 'windup' && e.attackKind === 'blast'
        ? -e.facing * 1.55
        : e.facing * 0.55;
    ctx.rotate(swordAngle);

    // Chained gauntlet gripping hilt
    ctx.fillStyle = '#090714';
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(-4, -3, 12, 8, 2);
    ctx.fill();
    ctx.stroke();
    // Hanging wrist chain detail
    ctx.strokeStyle = '#94A3B8';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(2, 6, 2.2, 0, Math.PI * 2);
    ctx.arc(1, 10, 2.0, 0, Math.PI * 2);
    ctx.stroke();

    // Crossguard & dark-forged Abyssal Blade
    ctx.fillStyle = '#1E1B4B';
    ctx.strokeStyle = '#60A5FA';
    ctx.lineWidth = 1.8;
    ctx.fillRect(6, -8, 4, 18);
    ctx.strokeRect(6, -8, 4, 18);

    ctx.shadowColor = e.state === 'attack' || e.state === 'windup' ? '#3B82F6' : '#6366F1';
    ctx.shadowBlur = e.state === 'attack' ? 16 : 7;
    ctx.fillStyle = e.hitFlash > 0 ? '#FFFFFF' : '#141136';
    ctx.strokeStyle = e.state === 'attack' ? '#93C5FD' : '#60A5FA';
    ctx.lineWidth = 1.9;
    ctx.beginPath();
    ctx.moveTo(10, -4.5);
    ctx.lineTo(54, -2.5);
    ctx.lineTo(64, 0.5);
    ctx.lineTo(54, 4);
    ctx.lineTo(10, 5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Bright runic central fuller line
    ctx.strokeStyle = '#BFDBFE';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(14, 0.5);
    ctx.lineTo(50, 0.5);
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.restore();

    // Iconic Pointed Jagged Midnight-Indigo Hood (matching image_be4e4bc5.png silhouette!)
    ctx.save();
    ctx.translate(cx, localY + 21 - breathe);

    ctx.fillStyle = cloakPrimary;
    ctx.strokeStyle = inkOutline;
    ctx.lineWidth = 2.3;
    ctx.beginPath();
    ctx.moveTo(-21, 15);
    // Left jagged cheek tufts
    ctx.lineTo(-24, 9);
    ctx.lineTo(-19, 6);
    ctx.quadraticCurveTo(-22, -13, -1, -24);
    // Pointed curved hood tip
    ctx.quadraticCurveTo(-e.facing * 8, -26, 2, -23);
    ctx.quadraticCurveTo(22, -13, 19, 6);
    // Right jagged cheek tufts
    ctx.lineTo(24, 9);
    ctx.lineTo(21, 15);
    ctx.quadraticCurveTo(10, 21, 0, 21);
    ctx.quadraticCurveTo(-10, 21, -21, 15);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Crisp indigo hood crease highlights
    ctx.strokeStyle = '#312A9C';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-12, -12);
    ctx.quadraticCurveTo(0, -18, 12, -12);
    ctx.stroke();

    // Deep pitch-black inner hood void
    ctx.fillStyle = '#040208';
    ctx.beginPath();
    ctx.ellipse(e.facing * 2, 3, 13.5, 13.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Dark pointed lower face mask (V-cut beneath the eyes)
    ctx.fillStyle = '#0D0A45';
    ctx.strokeStyle = '#05030C';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-12, 8);
    ctx.lineTo(e.facing * 2, 3.5);
    ctx.lineTo(13, 8);
    ctx.quadraticCurveTo(8, 17, 0, 17.5);
    ctx.quadraticCurveTo(-8, 17, -12, 8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Glowing Electric-Blue Eyes (matching image_be4e4bc5.png!)
    ctx.shadowColor = '#3B82F6';
    ctx.shadowBlur = e.state === 'windup' ? 15 : 10;
    ctx.fillStyle = e.state === 'windup' ? '#BAE6FD' : '#2563EB';
    ctx.beginPath();
    ctx.ellipse(e.facing * 2 - 5.5, 0, 4.6, 3.6, 0.25, 0, Math.PI * 2);
    ctx.ellipse(e.facing * 2 + 5.5, 0, 4.6, 3.6, -0.25, 0, Math.PI * 2);
    ctx.fill();
    // Bright cyan-blue inner flame core
    ctx.fillStyle = e.state === 'windup' ? '#FFFFFF' : '#60A5FA';
    ctx.beginPath();
    ctx.ellipse(e.facing * 2 - 5.5, 0.3, 2.7, 2.1, 0.25, 0, Math.PI * 2);
    ctx.ellipse(e.facing * 2 + 5.5, 0.3, 2.7, 2.1, -0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.restore();

    // Abyssal charge glow at sword/hand when winding up Explosão Corrompida
    if (e.attackKind === 'blast' && e.state === 'windup') {
      const orbX = cx + e.facing * 22;
      const orbY = localY + 46 - breathe;
      const orbR = 16 + Math.sin(time * 24) * 3;
      const orbGrad = ctx.createRadialGradient(orbX, orbY, 2, orbX, orbY, orbR * 2);
      orbGrad.addColorStop(0, '#FFFFFF');
      orbGrad.addColorStop(0.35, '#60A5FA');
      orbGrad.addColorStop(0.75, 'rgba(139, 92, 246, 0.45)');
      orbGrad.addColorStop(1, 'rgba(8, 6, 16, 0)');
      ctx.fillStyle = orbGrad;
      ctx.beginPath();
      ctx.arc(orbX, orbY, orbR * 2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  } else if (e.type === 'abyss_king') {
    // MAIN VILLAIN: REI DO ABISMO (scaled ~1.31x -> 112x204 towering silhouette!)
    const s = e.h / 156;
    const bottom = e.y + e.h;
    ctx.save();
    ctx.translate(cx, bottom);
    ctx.scale(s, s);
    ctx.translate(-cx, -bottom);
    const localY = bottom - 156;
    const localCy = localY + 78;

    const phase2 = e.phase === 2;
    const hover = Math.sin(time * 2.4) * 5;
    const breathe = Math.sin(time * 3.1) * 2.5;
    ctx.globalAlpha = e.state === 'intro' ? Math.max(0.2, 1 - e.stateTimer * 0.5) : 1;

    // Sovereign Abyssal Aura
    const auraRadius = phase2 ? 145 : 115;
    const aura = ctx.createRadialGradient(cx, localCy + hover, 16, cx, localCy + hover, auraRadius);
    aura.addColorStop(0, phase2 ? 'rgba(192, 132, 252, 0.45)' : 'rgba(139, 92, 246, 0.30)');
    aura.addColorStop(0.6, 'rgba(36, 20, 62, 0.25)');
    aura.addColorStop(1, 'rgba(8, 6, 16, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(cx, localCy + hover, auraRadius, 0, Math.PI * 2);
    ctx.fill();

    // Swirling shadow tendrils forming lower body
    ctx.fillStyle = '#07040E';
    ctx.strokeStyle = phase2 ? '#C4B5FD' : '#6D4CB8';
    ctx.lineWidth = 2;
    for (let t = -2; t <= 2; t++) {
      const sway = Math.sin(time * 4 + t * 1.3) * 10;
      ctx.beginPath();
      ctx.moveTo(cx + t * 12, localY + 82 + hover);
      ctx.quadraticCurveTo(cx + t * 16 + sway, localY + 125 + hover, cx + t * 10 - sway * 0.5, bottom + hover);
      ctx.lineTo(cx + t * 10 + 10, localY + 82 + hover);
      ctx.closePath();
      ctx.fill();
    }

    // Majestic tattered black royal mantle
    const cloakFlutter = Math.sin(time * 5) * 12;
    ctx.fillStyle = e.hitFlash > 0 ? '#E9DFFF' : '#0B0614';
    ctx.strokeStyle = phase2 ? '#E9DFFF' : '#8B5CF6';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(cx - 28, localY + 42 + hover - breathe);
    ctx.lineTo(cx + 28, localY + 42 + hover - breathe);
    ctx.lineTo(cx + 46 + cloakFlutter, bottom - 8 + hover);
    ctx.lineTo(cx + 16, bottom - 22 + hover);
    ctx.lineTo(cx, bottom - 6 + hover);
    ctx.lineTo(cx - 22, bottom - 22 + hover);
    ctx.lineTo(cx - 46 - cloakFlutter, bottom - 8 + hover);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Inner violet shadow core on chest
    const chestCore = ctx.createRadialGradient(cx, localY + 68 + hover, 2, cx, localY + 68 + hover, 26);
    chestCore.addColorStop(0, phase2 ? '#E9DFFF' : '#C4B5FD');
    chestCore.addColorStop(0.5, 'rgba(139, 92, 246, 0.55)');
    chestCore.addColorStop(1, 'rgba(8, 6, 16, 0)');
    ctx.fillStyle = chestCore;
    ctx.beginPath();
    ctx.arc(cx, localY + 68 + hover, 26, 0, Math.PI * 2);
    ctx.fill();

    // Sovereign Shadow Head & Glowing Violet Eyes
    ctx.fillStyle = '#05030A';
    ctx.strokeStyle = phase2 ? '#E9DFFF' : '#7C5AC7';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(cx, localY + 26 + hover - breathe, 18, 22, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.shadowColor = '#C4B5FD';
    ctx.shadowBlur = 14;
    ctx.fillStyle = phase2 ? '#FFFFFF' : '#C4B5FD';
    ctx.beginPath();
    ctx.ellipse(cx + e.facing * 3 - 6, localY + 26 + hover - breathe, 3.6, 6.2, 0.12, 0, Math.PI * 2);
    ctx.ellipse(cx + e.facing * 3 + 6, localY + 26 + hover - breathe, 3.6, 6.2, -0.12, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    // Broken Floating Obsidian Crown
    ctx.save();
    ctx.translate(cx, localY - 4 + hover - breathe);
    ctx.fillStyle = '#1E1436';
    ctx.strokeStyle = phase2 ? '#FFFFFF' : '#C4B5FD';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-22, 6);
    ctx.lineTo(-26, -16);
    ctx.lineTo(-10, -4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-6, -2);
    ctx.lineTo(0, -26 - Math.sin(time * 3) * 2);
    ctx.lineTo(6, -2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(10, -4);
    ctx.lineTo(27, -14);
    ctx.lineTo(22, 6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    ctx.restore();
  } else if (e.type === 'spectral_moth') {
    // HIGH-DETAIL MARIPOSA ESPECTRAL (matching image_76ae6b55.png: 4-lobed purple-veined wings, concentric eyespots, swallowtail tips, plumed antennae)
    const s = Math.max(1, e.h / 48);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(s, s);
    ctx.translate(-cx, -cy);

    const hover = Math.sin(time * 4.2 + e.x * 0.04) * 5;
    const flap = Math.sin(time * 10.5 + e.x * 0.08);
    const wingSpanX = 29 + flap * 4.5;
    const wingLift = flap * 8.5;

    const glow = ctx.createRadialGradient(cx, cy + hover, 4, cx, cy + hover, 44);
    glow.addColorStop(0, e.friendly ? 'rgba(233, 223, 255, 0.72)' : 'rgba(192, 132, 252, 0.56)');
    glow.addColorStop(0.55, 'rgba(126, 34, 206, 0.28)');
    glow.addColorStop(1, 'rgba(8, 6, 16, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(cx, cy + hover, 44, 0, Math.PI * 2);
    ctx.fill();

    // Rich plum-violet wing gradient
    const wingGrad = ctx.createRadialGradient(cx, cy + hover, 2, cx, cy + hover, 34);
    wingGrad.addColorStop(0, e.hitFlash > 0 ? '#FFFFFF' : '#9333EA');
    wingGrad.addColorStop(0.6, e.hitFlash > 0 ? '#F5F3FF' : '#581C87');
    wingGrad.addColorStop(1, e.hitFlash > 0 ? '#DDD6FE' : '#240B42');

    // Left & Right Upper Forewings + Scalloped Swallowtail Lower Hindwings
    for (const side of [-1, 1] as const) {
      // Lower swallowtail hindwing
      ctx.fillStyle = wingGrad;
      ctx.strokeStyle = '#0D051A';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(cx + side * 2, cy + hover + 2);
      ctx.quadraticCurveTo(cx + side * (wingSpanX * 0.85), cy + hover + 6 + wingLift * 0.4, cx + side * (wingSpanX * 0.72), cy + hover + 19);
      ctx.lineTo(cx + side * (wingSpanX * 0.58), cy + hover + 28);
      ctx.quadraticCurveTo(cx + side * (wingSpanX * 0.35), cy + hover + 21, cx + side * 3, cy + hover + 13);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Upper sweeping forewing
      ctx.beginPath();
      ctx.moveTo(cx + side * 2, cy + hover - 3);
      ctx.quadraticCurveTo(cx + side * (wingSpanX * 0.7), cy + hover - 23 + wingLift, cx + side * wingSpanX, cy + hover - 14 + wingLift * 0.8);
      ctx.quadraticCurveTo(cx + side * (wingSpanX * 0.94), cy + hover + 4 + wingLift * 0.4, cx + side * (wingSpanX * 0.56), cy + hover + 9);
      ctx.lineTo(cx + side * 2, cy + hover + 5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Dark outer scalloped wing band & vein lines
      ctx.strokeStyle = 'rgba(13, 5, 26, 0.85)';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(cx + side * 5, cy + hover - 1);
      ctx.lineTo(cx + side * (wingSpanX * 0.78), cy + hover - 10 + wingLift * 0.7);
      ctx.moveTo(cx + side * 5, cy + hover + 2);
      ctx.lineTo(cx + side * (wingSpanX * 0.72), cy + hover + 1 + wingLift * 0.3);
      ctx.moveTo(cx + side * 5, cy + hover + 6);
      ctx.lineTo(cx + side * (wingSpanX * 0.56), cy + hover + 18);
      ctx.stroke();

      // Concentric ringed forewing eyespot (signature pattern from image_76ae6b55.png)
      const ex = cx + side * (wingSpanX * 0.58);
      const ey = cy + hover - 7 + wingLift * 0.55;
      ctx.fillStyle = '#0D051A';
      ctx.beginPath();
      ctx.ellipse(ex, ey, 5.2, 4.2, side * -0.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = e.friendly ? '#F5F3FF' : '#D8B4FE';
      ctx.beginPath();
      ctx.ellipse(ex, ey, 3.6, 2.8, side * -0.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1E0836';
      ctx.beginPath();
      ctx.arc(ex, ey, 1.7, 0, Math.PI * 2);
      ctx.fill();

      // Smaller lower hindwing eyespot
      const lx = cx + side * (wingSpanX * 0.42);
      const ly = cy + hover + 13 + wingLift * 0.2;
      ctx.fillStyle = '#0D051A';
      ctx.beginPath();
      ctx.arc(lx, ly, 3.0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#C084FC';
      ctx.beginPath();
      ctx.arc(lx, ly, 1.6, 0, Math.PI * 2);
      ctx.fill();
    }

    // Fuzzy plum thorax & segmented tapered abdomen
    ctx.fillStyle = '#1A0B30';
    ctx.strokeStyle = '#C084FC';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.ellipse(cx, cy + hover + 4, 4.6, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = 'rgba(216, 180, 254, 0.45)';
    ctx.lineWidth = 1;
    for (let seg = -2; seg <= 6; seg += 3) {
      ctx.beginPath();
      ctx.moveTo(cx - 3.2, cy + hover + 4 + seg);
      ctx.lineTo(cx + 3.2, cy + hover + 4 + seg);
      ctx.stroke();
    }

    // Large plumed/feathered moth antennae
    ctx.strokeStyle = '#D8B4FE';
    ctx.lineWidth = 1.5;
    for (const side of [-1, 1] as const) {
      ctx.beginPath();
      ctx.moveTo(cx + side * 1.8, cy + hover - 6);
      ctx.quadraticCurveTo(cx + side * 6, cy + hover - 17, cx + side * 11, cy + hover - 20);
      ctx.stroke();
      ctx.lineWidth = 0.9;
      for (let f = 0; f < 4; f++) {
        const fx = cx + side * (3 + f * 2.1);
        const fy = cy + hover - 9 - f * 2.6;
        ctx.beginPath();
        ctx.moveTo(fx, fy);
        ctx.lineTo(fx + side * 3, fy - 2.2);
        ctx.stroke();
      }
      ctx.lineWidth = 1.5;
    }
    ctx.restore();
  } else if (e.type === 'wandering_root') {
    const bottom = e.y + e.h;
    if (e.state === 'burrowed') {
      // Mossy root mound with glowing buds waiting under the forest soil
      ctx.fillStyle = '#190D30';
      ctx.strokeStyle = '#7C3AED';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, bottom, 20, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#2B5942';
      ctx.beginPath();
      ctx.arc(cx - 4, bottom - 13, 8, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = `rgba(216, 180, 254, ${0.45 + 0.4 * Math.sin(time * 4)})`;
      ctx.beginPath();
      ctx.arc(cx - 5, bottom - 8, 2.3, 0, Math.PI * 2);
      ctx.arc(cx + 5, bottom - 8, 2.3, 0, Math.PI * 2);
      ctx.fill();
    } else {
      const sway = Math.sin(time * 9 + e.x * 0.04) * 5;
      const rootGrad = ctx.createLinearGradient(cx, bottom - 54, cx, bottom);
      rootGrad.addColorStop(0, e.hitFlash > 0 ? '#FFFFFF' : '#4C1D95');
      rootGrad.addColorStop(1, e.hitFlash > 0 ? '#E9DFFF' : '#16092B');
      ctx.fillStyle = rootGrad;
      ctx.strokeStyle = e.state === 'windup' ? '#F0ABFC' : '#9333EA';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(cx - 19, bottom);
      ctx.quadraticCurveTo(cx - 15 + sway, bottom - 28, cx - 7, bottom - 48);
      ctx.lineTo(cx, bottom - 55);
      ctx.lineTo(cx + 8, bottom - 48);
      ctx.quadraticCurveTo(cx + 16 + sway, bottom - 28, cx + 19, bottom);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Bark vein striations
      ctx.strokeStyle = 'rgba(216, 180, 254, 0.45)';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(cx - 8, bottom - 4);
      ctx.quadraticCurveTo(cx - 4 + sway * 0.5, bottom - 25, cx - 2, bottom - 46);
      ctx.moveTo(cx + 7, bottom - 4);
      ctx.quadraticCurveTo(cx + 4 + sway * 0.5, bottom - 24, cx + 3, bottom - 44);
      ctx.stroke();

      // Thorny whip tendrils
      ctx.strokeStyle = '#A855F7';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(cx - 11, bottom - 29);
      ctx.quadraticCurveTo(cx - 21, bottom - 34, cx - 26, bottom - 41 + sway);
      ctx.moveTo(cx + 11, bottom - 29);
      ctx.quadraticCurveTo(cx + 21, bottom - 34, cx + 26, bottom - 41 - sway);
      ctx.stroke();

      ctx.shadowColor = '#E879F9';
      ctx.shadowBlur = 8;
      ctx.fillStyle = '#F5D0FE';
      ctx.beginPath();
      ctx.arc(cx + e.facing * 4 - 4.2, bottom - 35, 2.5, 0, Math.PI * 2);
      ctx.arc(cx + e.facing * 4 + 4.2, bottom - 35, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  } else if (e.type === 'hollow_stag') {
    // HIGH-DETAIL CERVO OCO (matching image_18ffd67b.png: swirling violet mist, muscular root-veined bark anatomy, 4 legs, proud multi-tined antlers, glowing violet eyes!)
    const s = Math.max(1, e.h / 78);
    const bottom = e.y + e.h;
    const stride = e.vx !== 0 ? Math.sin(time * 11) * 6 : 0;

    ctx.save();
    ctx.translate(cx, bottom);
    ctx.scale(e.facing * s, s);
    ctx.translate(-cx, -bottom);
    if (e.state === 'phasing') ctx.globalAlpha = 0.44;

    // Swirling violet mist aura rising behind neck & back (matching image_18ffd67b.png!)
    const mistGrad = ctx.createRadialGradient(cx - 4, bottom - 42, 6, cx - 4, bottom - 42, 56);
    mistGrad.addColorStop(0, e.friendly ? 'rgba(216, 180, 254, 0.46)' : 'rgba(168, 85, 247, 0.42)');
    mistGrad.addColorStop(0.55, 'rgba(109, 40, 217, 0.22)');
    mistGrad.addColorStop(1, 'rgba(8, 6, 16, 0)');
    ctx.fillStyle = mistGrad;
    ctx.beginPath();
    ctx.arc(cx - 4, bottom - 42, 56, 0, Math.PI * 2);
    ctx.fill();

    // Rising translucent violet smoke wisps
    ctx.fillStyle = 'rgba(192, 132, 252, 0.24)';
    for (let m = 0; m < 3; m++) {
      const mx = cx - 14 + m * 12 + Math.sin(time * 2.5 + m) * 4;
      const my = bottom - 52 - ((time * 18 + m * 14) % 24);
      ctx.beginPath();
      ctx.arc(mx, my, 8 - m * 1.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Far-side shadowed legs (rear left + front left)
    ctx.strokeStyle = '#180B2B';
    ctx.lineWidth = 4.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - 17, bottom - 31);
    ctx.lineTo(cx - 21 + stride * 0.6, bottom - 14);
    ctx.lineTo(cx - 19 + stride * 0.8, bottom);
    ctx.moveTo(cx + 12, bottom - 32);
    ctx.lineTo(cx + 9 - stride * 0.7, bottom - 15);
    ctx.lineTo(cx + 11 - stride * 0.8, bottom);
    ctx.stroke();

    // Muscular root-bark torso gradient
    const bodyGrad = ctx.createLinearGradient(cx - 26, bottom - 50, cx + 22, bottom - 22);
    bodyGrad.addColorStop(0, e.hitFlash > 0 ? '#FFFFFF' : '#2E144D');
    bodyGrad.addColorStop(0.55, e.hitFlash > 0 ? '#F5F3FF' : '#4C1D7A');
    bodyGrad.addColorStop(1, e.hitFlash > 0 ? '#DDD6FE' : '#1E0D36');

    ctx.fillStyle = bodyGrad;
    ctx.strokeStyle = '#0B0414';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(cx - 25, bottom - 36);
    ctx.quadraticCurveTo(cx - 24, bottom - 50, cx - 8, bottom - 49);
    ctx.quadraticCurveTo(cx + 8, bottom - 49, cx + 21, bottom - 46);
    ctx.quadraticCurveTo(cx + 25, bottom - 34, cx + 17, bottom - 24);
    ctx.quadraticCurveTo(cx + 2, bottom - 22, cx - 18, bottom - 25);
    ctx.quadraticCurveTo(cx - 27, bottom - 29, cx - 25, bottom - 36);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Near-side muscular legs with purple root veins
    ctx.strokeStyle = '#3B1863';
    ctx.lineWidth = 5.2;
    ctx.beginPath();
    ctx.moveTo(cx - 14, bottom - 29);
    ctx.lineTo(cx - 19 - stride * 0.7, bottom - 14);
    ctx.lineTo(cx - 16 - stride * 0.8, bottom);
    ctx.moveTo(cx + 14, bottom - 29);
    ctx.lineTo(cx + 18 + stride * 0.7, bottom - 14);
    ctx.lineTo(cx + 15 + stride * 0.8, bottom);
    ctx.stroke();

    // Proud arched neck, chest mane & sculpted stag head
    ctx.fillStyle = bodyGrad;
    ctx.strokeStyle = '#0B0414';
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.moveTo(cx + 6, bottom - 42);
    ctx.quadraticCurveTo(cx + 14, bottom - 56, cx + 15, bottom - 68);
    ctx.lineTo(cx + 26, bottom - 66);
    ctx.lineTo(cx + 34, bottom - 59);
    ctx.lineTo(cx + 28, bottom - 54);
    ctx.quadraticCurveTo(cx + 24, bottom - 40, cx + 19, bottom - 28);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Ears
    ctx.fillStyle = '#2E144D';
    ctx.beginPath();
    ctx.ellipse(cx + 14, bottom - 65, 5.5, 2.2, -0.5, 0, Math.PI * 2);
    ctx.fill();

    // Twisting luminous purple root-vein striations across torso, shoulder & neck
    ctx.strokeStyle = e.friendly ? '#E9DFFF' : '#C084FC';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(cx - 20, bottom - 34);
    ctx.quadraticCurveTo(cx - 6, bottom - 42, cx + 8, bottom - 36);
    ctx.moveTo(cx - 14, bottom - 28);
    ctx.quadraticCurveTo(cx + 2, bottom - 35, cx + 16, bottom - 48);
    ctx.moveTo(cx + 13, bottom - 33);
    ctx.quadraticCurveTo(cx + 18, bottom - 46, cx + 20, bottom - 60);
    ctx.stroke();

    // Towering multi-tined branching root antlers (matching image_18ffd67b.png)
    ctx.strokeStyle = e.friendly ? '#E9DFFF' : '#A855F7';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    // Main back beam
    ctx.moveTo(cx + 18, bottom - 66);
    ctx.quadraticCurveTo(cx + 10, bottom - 82, cx + 4, bottom - 95);
    ctx.moveTo(cx + 12, bottom - 79);
    ctx.quadraticCurveTo(cx + 2, bottom - 84, cx - 4, bottom - 91);
    ctx.moveTo(cx + 8, bottom - 86);
    ctx.lineTo(cx + 11, bottom - 97);
    // Second forward crown beam
    ctx.moveTo(cx + 21, bottom - 66);
    ctx.quadraticCurveTo(cx + 24, bottom - 82, cx + 28, bottom - 96);
    ctx.moveTo(cx + 23, bottom - 78);
    ctx.quadraticCurveTo(cx + 31, bottom - 80, cx + 35, bottom - 88);
    ctx.moveTo(cx + 25, bottom - 86);
    ctx.lineTo(cx + 19, bottom - 94);
    ctx.stroke();

    // Piercing glowing violet-white eyes
    ctx.shadowColor = '#F0ABFC';
    ctx.shadowBlur = 12;
    ctx.fillStyle = e.state === 'windup' ? '#FFFFFF' : '#F5D0FE';
    ctx.beginPath();
    ctx.ellipse(cx + 25, bottom - 61, 2.7, 2.1, -0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.restore();
  } else if (e.type === 'lost_echo') {
    // HIGH-DETAIL ECO PERDIDO (matching image_32b22517.png: tattered dark-teal hooded cloak, pitch-black hollow hood, exposed pale ribcage filaments, outstretched skeletal claw hands, and glowing cyan ethereal flames dissolving at base)
    const s = Math.max(1, e.h / 84);
    const bottom = e.y + e.h;
    const hover = Math.sin(time * 2.5 + e.x * 0.04) * 5;
    const isCasting = e.state === 'windup' || e.state === 'attack';
    const armLift = isCasting ? -11 : Math.sin(time * 2.2) * 3;
    const armSpread = isCasting ? 8 : 0;

    ctx.save();
    ctx.translate(cx, bottom);
    ctx.scale(s, s);
    ctx.translate(-cx, -bottom);
    ctx.globalAlpha = 0.88 + 0.1 * Math.sin(time * 3);

    // Cold cyan-azure mist glow rising from the lower cloak
    const aura = ctx.createRadialGradient(cx, bottom - 28 + hover, 6, cx, bottom - 34 + hover, 60);
    aura.addColorStop(0, isCasting ? 'rgba(103, 232, 249, 0.52)' : 'rgba(34, 211, 238, 0.34)');
    aura.addColorStop(0.55, 'rgba(14, 116, 144, 0.18)');
    aura.addColorStop(1, 'rgba(8, 6, 16, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(cx, bottom - 34 + hover, 60, 0, Math.PI * 2);
    ctx.fill();

    // Shredded outer cloak tatters drifting in the wind
    ctx.strokeStyle = '#15252E';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    for (let t = -2; t <= 2; t++) {
      if (t === 0) continue;
      const flutter = Math.sin(time * 4.2 + t * 1.3) * 5;
      ctx.beginPath();
      ctx.moveTo(cx + t * 8, bottom - 52 + hover);
      ctx.quadraticCurveTo(cx + t * 15 + flutter, bottom - 28 + hover, cx + t * 13 - flutter * 0.6, bottom - 4 + hover);
      ctx.stroke();
    }

    // Layered dark slate-teal tattered cloak silhouette
    const robeGrad = ctx.createLinearGradient(cx, bottom - 80 + hover, cx, bottom + hover);
    robeGrad.addColorStop(0, e.hitFlash > 0 ? '#FFFFFF' : '#2C4954');
    robeGrad.addColorStop(0.45, e.hitFlash > 0 ? '#E0F2FE' : '#162730');
    robeGrad.addColorStop(1, 'rgba(14, 116, 144, 0.18)');
    ctx.fillStyle = robeGrad;
    ctx.strokeStyle = '#4B7484';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(cx - 21, bottom - 5 + hover);
    ctx.quadraticCurveTo(cx - 19, bottom - 46 + hover, cx - 12, bottom - 65 + hover);
    ctx.quadraticCurveTo(cx - 5, bottom - 79 + hover, cx, bottom - 83 + hover);
    ctx.quadraticCurveTo(cx + 5, bottom - 79 + hover, cx + 12, bottom - 65 + hover);
    ctx.quadraticCurveTo(cx + 19, bottom - 46 + hover, cx + 21, bottom - 5 + hover);
    ctx.lineTo(cx + 12, bottom - 15 + hover);
    ctx.lineTo(cx + 5, bottom - 2 + hover);
    ctx.lineTo(cx, bottom - 13 + hover);
    ctx.lineTo(cx - 6, bottom - 3 + hover);
    ctx.lineTo(cx - 13, bottom - 16 + hover);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Glowing cyan/aquamarine ethereal wisps dissolving at bottom hem
    ctx.shadowColor = '#22D3EE';
    ctx.shadowBlur = 10;
    for (let f = -2; f <= 2; f++) {
      const fx = cx + f * 6.5 + Math.sin(time * 5 + f) * 2.5;
      const fh = 15 + ((Math.sin(time * 4 + f * 2) + 1) * 5);
      const flameGrad = ctx.createLinearGradient(fx, bottom + hover, fx, bottom - fh + hover);
      flameGrad.addColorStop(0, 'rgba(165, 243, 252, 0.9)');
      flameGrad.addColorStop(0.5, 'rgba(34, 211, 238, 0.55)');
      flameGrad.addColorStop(1, 'rgba(34, 211, 238, 0)');
      ctx.fillStyle = flameGrad;
      ctx.beginPath();
      ctx.moveTo(fx - 4, bottom - 2 + hover);
      ctx.quadraticCurveTo(fx + Math.sin(time * 6 + f) * 3, bottom - fh * 0.6 + hover, fx, bottom - fh + hover);
      ctx.quadraticCurveTo(fx - Math.sin(time * 6 + f) * 2, bottom - fh * 0.5 + hover, fx + 4, bottom - 2 + hover);
      ctx.closePath();
      ctx.fill();
    }
    ctx.shadowBlur = 0;

    // Pale exposed spectral ribcage lattice across chest
    ctx.strokeStyle = isCasting ? '#A5F3FC' : 'rgba(165, 243, 252, 0.72)';
    ctx.lineWidth = 1.15;
    ctx.beginPath();
    ctx.moveTo(cx, bottom - 57 + hover);
    ctx.lineTo(cx, bottom - 36 + hover);
    for (let r = 0; r < 4; r++) {
      const ry = bottom - 54 + r * 4.5 + hover;
      const rw = 8.5 - r * 1.1;
      ctx.moveTo(cx - rw, ry);
      ctx.quadraticCurveTo(cx, ry + 2.5, cx + rw, ry);
    }
    ctx.stroke();

    // Outstretched withered skeletal arms and clawed hands (raised wide like image_32b22517.png)
    for (const side of [-1, 1] as const) {
      const shX = cx + side * 12;
      const shY = bottom - 57 + hover;
      const handX = cx + side * (27 + armSpread);
      const handY = bottom - 51 + armLift + hover;

      // Draped sleeve shadow
      ctx.fillStyle = '#14232B';
      ctx.beginPath();
      ctx.moveTo(shX, shY - 3);
      ctx.lineTo(handX - side * 5, handY + 2);
      ctx.lineTo(handX - side * 12, handY + 15);
      ctx.closePath();
      ctx.fill();

      // Skeletal forearm & splayed clawed fingers
      ctx.strokeStyle = isCasting ? '#A5F3FC' : '#7BA1B0';
      ctx.lineWidth = 2.1;
      ctx.beginPath();
      ctx.moveTo(shX, shY);
      ctx.lineTo(handX, handY);
      ctx.stroke();

      ctx.lineWidth = 1.4;
      for (const ang of [-0.65, -0.2, 0.25, 0.7]) {
        const fingerLen = 7.5;
        const fx = handX + Math.cos(ang) * side * fingerLen;
        const fy = handY + Math.sin(ang) * fingerLen - 2;
        ctx.beginPath();
        ctx.moveTo(handX, handY);
        ctx.lineTo(fx, fy);
        ctx.stroke();
      }
    }

    // Sharp hooded cowl with hollow pitch-black face void
    ctx.fillStyle = '#1E333C';
    ctx.strokeStyle = '#608E9E';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(cx - 11, bottom - 60 + hover);
    ctx.quadraticCurveTo(cx - 12, bottom - 78 + hover, cx, bottom - 85 + hover);
    ctx.quadraticCurveTo(cx + 12, bottom - 78 + hover, cx + 11, bottom - 60 + hover);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#030508';
    ctx.beginPath();
    ctx.ellipse(cx + e.facing * 1.2, bottom - 70 + hover, 5.8, 8.2, 0, 0, Math.PI * 2);
    ctx.fill();

    // Subtle eerie cyan pinpoint glints inside the darkness when casting
    if (isCasting || e.hitFlash > 0) {
      ctx.shadowColor = '#67E8F9';
      ctx.shadowBlur = 8;
      ctx.fillStyle = '#A5F3FC';
      ctx.beginPath();
      ctx.arc(cx + e.facing * 1.5 - 2.1, bottom - 71 + hover, 1.3, 0, Math.PI * 2);
      ctx.arc(cx + e.facing * 1.5 + 2.1, bottom - 71 + hover, 1.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    }

    ctx.restore();
  } else if (e.type === 'ancient_fungus') {
    // HIGH-DETAIL FUNGUS ANCIÃO (mossy bark stem + layered burnt-orange/plum shelf-fungi caps + glowing violet spore gill core)
    const s = Math.max(1, e.h / 78);
    const bottom = e.y + e.h;
    const pulse = 1 + 0.08 * Math.sin(time * 3.5);
    ctx.save();
    ctx.translate(cx, bottom);
    ctx.scale(s, s);
    ctx.translate(-cx, -bottom);

    const glow = ctx.createRadialGradient(cx, cy, 8, cx, cy, 64 * pulse);
    glow.addColorStop(0, e.state === 'windup' ? 'rgba(240, 171, 252, 0.54)' : 'rgba(139, 92, 246, 0.32)');
    glow.addColorStop(1, 'rgba(8, 6, 16, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(cx, cy, 64 * pulse, 0, Math.PI * 2);
    ctx.fill();

    // Gnarled mossy root stem
    const stemGrad = ctx.createLinearGradient(cx - 19, bottom - 52, cx + 19, bottom);
    stemGrad.addColorStop(0, e.hitFlash > 0 ? '#FFFFFF' : '#261C34');
    stemGrad.addColorStop(1, '#10091A');
    ctx.fillStyle = stemGrad;
    ctx.strokeStyle = '#6D28D9';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 21, bottom);
    ctx.quadraticCurveTo(cx - 17, bottom - 28, cx - 15, bottom - 50);
    ctx.lineTo(cx + 15, bottom - 50);
    ctx.quadraticCurveTo(cx + 17, bottom - 28, cx + 21, bottom);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Green forest moss cushions on stem base & shoulder
    ctx.fillStyle = '#36693A';
    ctx.beginPath();
    ctx.ellipse(cx - 13, bottom - 12, 9, 5, 0.2, 0, Math.PI * 2);
    ctx.ellipse(cx + 12, bottom - 22, 8, 4.5, -0.3, 0, Math.PI * 2);
    ctx.fill();

    // Layered burnt-orange shelf-fungi brackets flanking the upper cap
    const shelfGrad = ctx.createLinearGradient(cx, bottom - 76, cx, bottom - 40);
    shelfGrad.addColorStop(0, e.hitFlash > 0 ? '#FFFFFF' : '#D96B38');
    shelfGrad.addColorStop(0.55, e.hitFlash > 0 ? '#FDE68A' : '#9A3D1D');
    shelfGrad.addColorStop(1, '#3B1018');
    ctx.fillStyle = shelfGrad;
    ctx.strokeStyle = '#E07A48';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(cx, bottom - 47, 36, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Glowing violet gill underside & secondary fungus lobes
    ctx.fillStyle = '#1E0C38';
    ctx.beginPath();
    ctx.ellipse(cx, bottom - 46, 35, 8.5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#7E22CE';
    ctx.beginPath();
    ctx.ellipse(cx - 20, bottom - 58, 13, 5.5, -0.35, 0, Math.PI * 2);
    ctx.ellipse(cx + 19, bottom - 59, 14, 5.5, 0.3, 0, Math.PI * 2);
    ctx.fill();

    // Bioluminescent spores & piercing violet eyes in stem shadow
    ctx.fillStyle = '#F5D0FE';
    ctx.beginPath();
    ctx.arc(cx - 14, bottom - 63, 3.8, 0, Math.PI * 2);
    ctx.arc(cx + 10, bottom - 68, 4.5, 0, Math.PI * 2);
    ctx.arc(cx + 21, bottom - 55, 2.8, 0, Math.PI * 2);
    ctx.fill();

    ctx.shadowColor = '#F0ABFC';
    ctx.shadowBlur = 10;
    ctx.fillStyle = e.state === 'windup' ? '#FFFFFF' : '#F0ABFC';
    ctx.beginPath();
    ctx.arc(cx + e.facing * 3 - 5.8, bottom - 31, 3.1, 0, Math.PI * 2);
    ctx.arc(cx + e.facing * 3 + 5.8, bottom - 31, 3.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.restore();
  } else if (e.type === 'root_guardian') {
    // MINI-CHEFE: GUARDIÃO DAS RAÍZES (matching image_38bb8bf0.png: towering mossy forest-earth colossus, lush green leaves over shoulders, layered rust-orange shelf fungi, heavy clawed gauntlets, and a glowing jagged violet maw inside the chest!)
    const s = Math.max(1, e.h / 154);
    const bottom = e.y + e.h;
    ctx.save();
    ctx.translate(cx, bottom);
    ctx.scale(s, s);
    ctx.translate(-cx, -bottom);

    const walkBob = e.state === 'patrol' ? Math.abs(Math.sin(time * 3.8 + e.x * 0.02)) * 4 : 0;
    const isWindup = e.state === 'windup';
    const isSlam = e.state === 'slam';
    const raise = isWindup ? -18 : isSlam ? 11 : Math.sin(time * 2) * 2.5;

    // Deep forest-teal & violet-core atmospheric aura
    const aura = ctx.createRadialGradient(cx, bottom - 80, 16, cx, bottom - 80, 128);
    aura.addColorStop(0, isWindup ? 'rgba(216, 180, 254, 0.52)' : 'rgba(139, 92, 246, 0.34)');
    aura.addColorStop(0.55, 'rgba(20, 83, 65, 0.22)');
    aura.addColorStop(1, 'rgba(8, 6, 16, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(cx, bottom - 80, 128, 0, Math.PI * 2);
    ctx.fill();

    // Thick mossy root-stone legs
    for (const side of [-1, 1] as const) {
      const lx = cx + side * 26;
      const legGrad = ctx.createLinearGradient(lx - 14, bottom - 48, lx + 14, bottom);
      legGrad.addColorStop(0, e.hitFlash > 0 ? '#FFFFFF' : '#242D22');
      legGrad.addColorStop(1, '#0F1310');
      ctx.fillStyle = legGrad;
      ctx.strokeStyle = '#365E39';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(lx - 13, bottom - 48);
      ctx.lineTo(lx + 13, bottom - 48);
      ctx.lineTo(lx + 16, bottom);
      ctx.lineTo(lx - 16, bottom);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Moss patch & orange fungus scale on leg
      ctx.fillStyle = '#4B7D41';
      ctx.beginPath();
      ctx.ellipse(lx + side * 4, bottom - 26, 8, 5, side * 0.3, 0, Math.PI * 2);
      ctx.fill();
    }

    // Colossal dark rocky-bark hunched torso
    const torsoGrad = ctx.createRadialGradient(cx, bottom - 92 - walkBob, 12, cx, bottom - 86 - walkBob, 76);
    torsoGrad.addColorStop(0, e.hitFlash > 0 ? '#FFFFFF' : '#2A1D33');
    torsoGrad.addColorStop(0.65, e.hitFlash > 0 ? '#E9DFFF' : '#1A211B');
    torsoGrad.addColorStop(1, '#0D110F');
    ctx.fillStyle = torsoGrad;
    ctx.strokeStyle = '#3C623D';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(cx - 44, bottom - 42 - walkBob);
    ctx.quadraticCurveTo(cx - 60, bottom - 94 - walkBob, cx - 34, bottom - 134 - walkBob);
    ctx.quadraticCurveTo(cx, bottom - 152 - walkBob, cx + 34, bottom - 134 - walkBob);
    ctx.quadraticCurveTo(cx + 60, bottom - 94 - walkBob, cx + 44, bottom - 42 - walkBob);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Lush mossy crown & green forest foliage clusters over shoulders and back
    const mossOffsets = [
      { x: -34, y: -124, rx: 18, ry: 9, rot: -0.45 },
      { x: -16, y: -138, rx: 19, ry: 10, rot: -0.18 },
      { x: 6, y: -141, rx: 20, ry: 10, rot: 0.15 },
      { x: 30, y: -128, rx: 17, ry: 9, rot: 0.4 },
    ];
    for (const m of mossOffsets) {
      ctx.fillStyle = '#366637';
      ctx.beginPath();
      ctx.ellipse(cx + m.x, bottom + m.y - walkBob, m.rx, m.ry, m.rot, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#659B47';
      ctx.beginPath();
      ctx.ellipse(cx + m.x - 2, bottom + m.y - 3 - walkBob, m.rx * 0.55, m.ry * 0.45, m.rot, 0, Math.PI * 2);
      ctx.fill();
    }

    // Layered burnt-orange / terracotta shelf-fungi brackets (matching image_38bb8bf0.png!)
    const shelves = [
      { x: -24, y: -120, rx: 15, ry: 7, rot: -0.35 },
      { x: 18, y: -116, rx: 19, ry: 8.5, rot: 0.3 },
      { x: 26, y: -96, rx: 17, ry: 7.5, rot: 0.45 },
      { x: -25, y: -94, rx: 14, ry: 6.5, rot: -0.45 },
      { x: 0, y: -124, rx: 18, ry: 7.5, rot: 0.05 },
      { x: 6, y: -56, rx: 20, ry: 6.5, rot: -0.1 },
    ];
    for (const sh of shelves) {
      const shGrad = ctx.createLinearGradient(cx + sh.x - sh.rx, bottom + sh.y - walkBob, cx + sh.x + sh.rx, bottom + sh.y + sh.ry - walkBob);
      shGrad.addColorStop(0, e.hitFlash > 0 ? '#FFFFFF' : '#E07A48');
      shGrad.addColorStop(0.55, '#B24722');
      shGrad.addColorStop(1, '#581D10');
      ctx.fillStyle = shGrad;
      ctx.strokeStyle = '#3B130B';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(cx + sh.x, bottom + sh.y - walkBob, sh.rx, sh.ry, sh.rot, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Glowing purple jagged abyssal MAW inside the fungal chest cavity!
    const mawY = bottom - 86 - walkBob;
    const mawPulse = 1 + 0.12 * Math.sin(time * 5.5);

    // Radiating violet vein fractures around the chest maw
    ctx.strokeStyle = isWindup ? '#F0ABFC' : 'rgba(192, 132, 252, 0.78)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(cx - 14, mawY - 8);
    ctx.lineTo(cx - 32, mawY - 14);
    ctx.moveTo(cx - 12, mawY + 8);
    ctx.lineTo(cx - 29, mawY + 18);
    ctx.moveTo(cx + 15, mawY - 6);
    ctx.lineTo(cx + 33, mawY - 11);
    ctx.moveTo(cx + 14, mawY + 10);
    ctx.lineTo(cx + 30, mawY + 18);
    ctx.stroke();

    // Inner glowing magenta-violet throat
    const mawGrad = ctx.createRadialGradient(cx + 4, mawY, 2, cx, mawY, 24 * mawPulse);
    mawGrad.addColorStop(0, '#FFFFFF');
    mawGrad.addColorStop(0.35, '#E879F9');
    mawGrad.addColorStop(0.75, '#7E22CE');
    mawGrad.addColorStop(1, '#1E0836');
    ctx.shadowColor = '#E879F9';
    ctx.shadowBlur = 16;
    ctx.fillStyle = mawGrad;
    ctx.beginPath();
    ctx.ellipse(cx, mawY, 17 * mawPulse, 20 * mawPulse, 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    // Jagged dark-bark teeth biting inward around the glowing maw
    ctx.fillStyle = '#180B24';
    for (let t = 0; t < 8; t++) {
      const ang = (t / 8) * Math.PI * 2;
      const tx = cx + Math.cos(ang) * 16;
      const ty = mawY + Math.sin(ang) * 19;
      const ix = cx + Math.cos(ang) * 8;
      const iy = mawY + Math.sin(ang) * 10;
      ctx.beginPath();
      ctx.moveTo(tx - Math.sin(ang) * 3.5, ty + Math.cos(ang) * 3.5);
      ctx.lineTo(ix, iy);
      ctx.lineTo(tx + Math.sin(ang) * 3.5, ty - Math.cos(ang) * 3.5);
      ctx.closePath();
      ctx.fill();
    }

    // Massive mossy stone-bark arms & clawed gauntlets
    for (const side of [-1, 1] as const) {
      const shX = cx + side * 46;
      const shY = bottom - 106 - walkBob;
      const fistX = cx + side * 59;
      const fistY = bottom - 48 - walkBob + raise;

      ctx.strokeStyle = e.hitFlash > 0 ? '#E9DFFF' : '#1F2920';
      ctx.lineWidth = 17;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(shX, shY);
      ctx.quadraticCurveTo(cx + side * 66, shY + 26, fistX, fistY);
      ctx.stroke();

      // Moss tufts along forearms
      ctx.fillStyle = '#4B7D41';
      ctx.beginPath();
      ctx.ellipse(cx + side * 56, shY + 14, 9, 5, side * 0.4, 0, Math.PI * 2);
      ctx.fill();

      // Clawed stone gauntlet fingers
      ctx.fillStyle = '#121814';
      ctx.strokeStyle = '#5B8F4C';
      ctx.lineWidth = 1.4;
      for (let c = -1; c <= 1; c++) {
        ctx.beginPath();
        ctx.moveTo(fistX + c * 5, fistY + 4);
        ctx.lineTo(fistX + c * 6 + side * 2, fistY + 17);
        ctx.lineTo(fistX + c * 3, fistY + 7);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    }

    // Deeply recessed glowing violet eyes under mossy shelf-brow
    ctx.shadowColor = '#F0ABFC';
    ctx.shadowBlur = 12;
    ctx.fillStyle = isWindup ? '#FFFFFF' : '#F0ABFC';
    ctx.beginPath();
    ctx.ellipse(cx + e.facing * 5 - 11, bottom - 116 - walkBob, 4.2, 2.7, 0.22, 0, Math.PI * 2);
    ctx.ellipse(cx + e.facing * 5 + 11, bottom - 116 - walkBob, 4.2, 2.7, -0.22, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.restore();
  } else if (e.type === 'mother_of_echoes') {
    // CHEFE DA REGIÃO: A MÃE DOS ECOS (3 phases: Bark Mantle -> Echo Awakening -> Exposed Heartwood Sun, with sweeping tattered echo wings, mossy antler crown, weeping spirit veil, and orbiting memory orbs)
    const s = Math.max(1, e.h / 196);
    const bottom = e.y + e.h;
    ctx.save();
    ctx.translate(cx, bottom);
    ctx.scale(s, s);
    ctx.translate(-cx, -bottom);

    const p = e.phase ?? 1;
    const hover = Math.sin(time * 2.1) * 5;
    const auraR = p === 3 ? 190 : p === 2 ? 158 : 132;
    const wingBeat = Math.sin(time * (2.6 + p * 0.5)) * 7;

    // Monumental twilight & violet forest halo
    const aura = ctx.createRadialGradient(cx, bottom - 96 + hover, 20, cx, bottom - 96 + hover, auraR);
    aura.addColorStop(0, p === 3 ? 'rgba(240, 171, 252, 0.6)' : 'rgba(139, 92, 246, 0.42)');
    aura.addColorStop(0.55, 'rgba(67, 20, 120, 0.25)');
    aura.addColorStop(1, 'rgba(8, 6, 16, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(cx, bottom - 96 + hover, auraR, 0, Math.PI * 2);
    ctx.fill();

    // Sweeping tattered echo-silk & weeping-root wings behind shoulders
    for (const side of [-1, 1] as const) {
      const wingGrad = ctx.createLinearGradient(cx, bottom - 140 + hover, cx + side * 88, bottom - 40 + hover);
      wingGrad.addColorStop(0, e.hitFlash > 0 ? '#FFFFFF' : p === 3 ? '#4C1D95' : '#261147');
      wingGrad.addColorStop(0.6, 'rgba(88, 28, 135, 0.55)');
      wingGrad.addColorStop(1, 'rgba(14, 116, 144, 0)');
      ctx.fillStyle = wingGrad;
      ctx.strokeStyle = p === 3 ? '#F5D0FE' : '#9333EA';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(cx + side * 16, bottom - 134 + hover);
      ctx.quadraticCurveTo(cx + side * 78, bottom - 154 + hover - wingBeat, cx + side * 92, bottom - 92 + hover + wingBeat);
      ctx.quadraticCurveTo(cx + side * 72, bottom - 56 + hover, cx + side * 46, bottom - 34 + hover);
      ctx.lineTo(cx + side * 24, bottom - 68 + hover);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // Flowing lower weeping roots & spirit silk ribbons
    for (let r = -3; r <= 3; r++) {
      const sway = Math.sin(time * 3.2 + r * 0.9) * 11;
      ctx.strokeStyle = r % 2 === 0 ? (p === 3 ? '#F5D0FE' : '#8B5CF6') : '#22D3EE';
      ctx.lineWidth = r === 0 ? 5.5 : 3.6;
      ctx.beginPath();
      ctx.moveTo(cx + r * 11, bottom - 84 + hover);
      ctx.quadraticCurveTo(cx + r * 17 + sway, bottom - 42 + hover, cx + r * 15 - sway * 0.4, bottom + hover);
      ctx.stroke();
    }

    // Sculpted bark-and-velvet corset mantle with mossy shoulder pads & shelf-fungi trim
    const mantleGrad = ctx.createLinearGradient(cx, bottom - 136 + hover, cx, bottom - 26 + hover);
    mantleGrad.addColorStop(0, e.hitFlash > 0 ? '#FFFFFF' : p === 3 ? '#3B156E' : '#1E0E3B');
    mantleGrad.addColorStop(1, e.hitFlash > 0 ? '#E9DFFF' : '#0B0516');
    ctx.fillStyle = mantleGrad;
    ctx.strokeStyle = p === 3 ? '#F5F0FF' : p === 2 ? '#C084FC' : '#8B5CF6';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(cx - 38, bottom - 132 + hover);
    ctx.quadraticCurveTo(cx, bottom - 144 + hover, cx + 38, bottom - 132 + hover);
    ctx.lineTo(cx + 52, bottom - 42 + hover);
    ctx.lineTo(cx, bottom - 22 + hover);
    ctx.lineTo(cx - 52, bottom - 42 + hover);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Mossy shoulder crests & glowing bark sap veins
    ctx.fillStyle = '#2F5E38';
    ctx.beginPath();
    ctx.ellipse(cx - 34, bottom - 128 + hover, 14, 7, -0.35, 0, Math.PI * 2);
    ctx.ellipse(cx + 34, bottom - 128 + hover, 14, 7, 0.35, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = p === 3 ? 'rgba(240, 171, 252, 0.8)' : 'rgba(103, 232, 249, 0.42)';
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.moveTo(cx - 28, bottom - 122 + hover);
    ctx.quadraticCurveTo(cx - 12, bottom - 82 + hover, cx - 32, bottom - 44 + hover);
    ctx.moveTo(cx + 28, bottom - 122 + hover);
    ctx.quadraticCurveTo(cx + 12, bottom - 82 + hover, cx + 32, bottom - 44 + hover);
    ctx.stroke();

    // Heartwood ribcage opening & multi-ring pulsing Core (evolves Phases 1 -> 2 -> 3)
    const coreY = bottom - 84 + hover;
    const coreR = p === 3 ? 25 + Math.sin(time * 8) * 3 : p === 2 ? 17 + Math.sin(time * 5) * 2 : 10 + Math.sin(time * 3) * 1.5;
    const coreGrad = ctx.createRadialGradient(cx, coreY, 2, cx, coreY, coreR * 2);
    coreGrad.addColorStop(0, '#FFFFFF');
    coreGrad.addColorStop(0.4, p === 3 ? '#F0ABFC' : '#A855F7');
    coreGrad.addColorStop(0.75, p === 3 ? 'rgba(34, 211, 238, 0.45)' : 'rgba(139, 92, 246, 0.28)');
    coreGrad.addColorStop(1, 'rgba(139, 92, 246, 0)');
    ctx.fillStyle = coreGrad;
    ctx.beginPath();
    ctx.arc(cx, coreY, coreR * 2, 0, Math.PI * 2);
    ctx.fill();

    // Ribbed root bars crossing the core in Phase 1/2, shattered open in Phase 3
    if (p < 3) {
      ctx.strokeStyle = '#4C1D95';
      ctx.lineWidth = 2.6;
      for (let b = -1; b <= 1; b++) {
        ctx.beginPath();
        ctx.moveTo(cx + b * 12, coreY - 18);
        ctx.quadraticCurveTo(cx + b * 5, coreY, cx + b * 12, coreY + 18);
        ctx.stroke();
      }
    }

    // Regal porcelain-wood mask head & deeply hollowed weeping eyes
    ctx.fillStyle = '#0D061C';
    ctx.strokeStyle = '#EDE9FE';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(cx - 21, bottom - 154 + hover);
    ctx.quadraticCurveTo(cx, bottom - 178 + hover, cx + 21, bottom - 154 + hover);
    ctx.quadraticCurveTo(cx + 22, bottom - 130 + hover, cx, bottom - 118 + hover);
    ctx.quadraticCurveTo(cx - 22, bottom - 130 + hover, cx - 21, bottom - 154 + hover);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Towering multi-tined antler crown with hanging spirit blossoms
    ctx.strokeStyle = p === 3 ? '#FFFFFF' : '#C4B5FD';
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    for (const side of [-1, 1] as const) {
      ctx.beginPath();
      ctx.moveTo(cx + side * 14, bottom - 168 + hover);
      ctx.quadraticCurveTo(cx + side * 46, bottom - 208 + hover, cx + side * 62, bottom - 184 + hover);
      ctx.moveTo(cx + side * 32, bottom - 188 + hover);
      ctx.lineTo(cx + side * 38, bottom - 210 + hover);
      ctx.moveTo(cx + side * 46, bottom - 192 + hover);
      ctx.lineTo(cx + side * 56, bottom - 206 + hover);
      ctx.stroke();

      // Hanging glowing memory blossom lantern on crown tip
      const tipX = cx + side * 62;
      const tipY = bottom - 184 + hover;
      ctx.shadowColor = '#67E8F9';
      ctx.shadowBlur = 10;
      ctx.fillStyle = p === 3 ? '#F0ABFC' : '#A5F3FC';
      ctx.beginPath();
      ctx.arc(tipX, tipY + 7, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    }

    // Orbiting memory echo orbs around the Region Boss
    const orbCount = 2 + p;
    for (let o = 0; o < orbCount; o++) {
      const ang = time * (1.4 + p * 0.35) + (o / orbCount) * Math.PI * 2;
      const ox = cx + Math.cos(ang) * (70 + p * 8);
      const oy = coreY + Math.sin(ang * 2) * 24;
      ctx.fillStyle = o % 2 === 0 ? '#E9DFFF' : '#67E8F9';
      ctx.beginPath();
      ctx.arc(ox, oy, 3.6, 0, Math.PI * 2);
      ctx.fill();
    }

    // Luminous sorrowful eyes & weeping echo streaks
    ctx.shadowColor = '#F0ABFC';
    ctx.shadowBlur = 14;
    ctx.fillStyle = p === 3 ? '#FFFFFF' : '#E9DFFF';
    ctx.beginPath();
    ctx.ellipse(cx - 7.5, bottom - 148 + hover, 3.6, 6, 0.16, 0, Math.PI * 2);
    ctx.ellipse(cx + 7.5, bottom - 148 + hover, 3.6, 6, -0.16, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.restore();
  } else if (e.type === 'mine_crawler') {
    const bottom = e.y + e.h;
    const bob = Math.sin(time * 9 + e.x * 0.05) * 2;
    ctx.fillStyle = e.hitFlash > 0 ? '#FFFFFF' : '#261C18';
    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(cx, bottom - 16 + bob, 24, 15, 0, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FBBF24';
    ctx.beginPath();
    ctx.arc(cx + e.facing * 12, bottom - 14 + bob, 3.4, 0, Math.PI * 2);
    ctx.fill();
    for (let l = -2; l <= 2; l++) {
      ctx.beginPath();
      ctx.moveTo(cx + l * 8, bottom - 4);
      ctx.lineTo(cx + l * 10 + Math.sin(time * 12 + l) * 3, bottom);
      ctx.stroke();
    }
  } else if (e.type === 'spore_drifter') {
    const floatY = cy + Math.sin(time * 3 + e.x * 0.03) * 7;
    const capGlow = ctx.createRadialGradient(cx, floatY, 4, cx, floatY, 34);
    capGlow.addColorStop(0, 'rgba(110, 231, 183, 0.72)');
    capGlow.addColorStop(1, 'rgba(16, 185, 129, 0)');
    ctx.fillStyle = capGlow;
    ctx.beginPath();
    ctx.arc(cx, floatY, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = e.hitFlash > 0 ? '#FFFFFF' : '#113A2A';
    ctx.strokeStyle = '#6EE7B7';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, floatY, 17, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    for (let t = -1; t <= 1; t++) {
      ctx.beginPath();
      ctx.moveTo(cx + t * 7, floatY);
      ctx.quadraticCurveTo(cx + t * 9 + Math.sin(time * 5 + t) * 4, floatY + 14, cx + t * 7, floatY + 24);
      ctx.stroke();
    }
  } else if (e.type === 'drowned_knight') {
    const bottom = e.y + e.h;
    ctx.fillStyle = e.hitFlash > 0 ? '#FFFFFF' : '#0D2933';
    ctx.strokeStyle = '#5EEAD4';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(cx - 18, bottom - 68, 36, 68, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#99F6E4';
    ctx.fillRect(cx + e.facing * 4 - 4, bottom - 56, 8, 4);
    ctx.strokeStyle = '#2DD4BF';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx + e.facing * 18, bottom - 34);
    ctx.lineTo(cx + e.facing * 42, bottom - 52);
    ctx.stroke();
  } else if (e.type === 'royal_automaton') {
    const bottom = e.y + e.h;
    ctx.fillStyle = e.hitFlash > 0 ? '#FFFFFF' : '#251742';
    ctx.strokeStyle = '#FCD34D';
    ctx.lineWidth = 2.2;
    ctx.fillRect(cx - 18, bottom - 70, 36, 66);
    ctx.strokeRect(cx - 18, bottom - 70, 36, 66);
    ctx.fillStyle = '#FDE68A';
    ctx.beginPath();
    ctx.arc(cx, bottom - 50, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#EDE9FE';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx + e.facing * 16, bottom - 40);
    ctx.lineTo(cx + e.facing * 44, bottom - 22);
    ctx.stroke();
  } else if (
    e.type === 'sunken_warden' ||
    e.type === 'spore_matriarch' ||
    e.type === 'excavator_colossus' ||
    e.type === 'tower_sentinel' ||
    e.type === 'abyss_vessel'
  ) {
    const bottom = e.y + e.h;
    const hover = Math.sin(time * 2.8) * 6;
    const isVessel = e.type === 'abyss_vessel';
    const isSpore = e.type === 'spore_matriarch';
    const isExcavator = e.type === 'excavator_colossus';
    const isTower = e.type === 'tower_sentinel';
    const accent = isSpore ? '#34D399' : isExcavator ? '#F59E0B' : isTower ? '#FCD34D' : isVessel ? '#E879F9' : '#2DD4BF';
    const bodyFill = e.hitFlash > 0 ? '#FFFFFF' : isSpore ? '#0C2D1F' : isExcavator ? '#241812' : isTower ? '#1E1138' : isVessel ? '#090314' : '#09242D';

    const aura = ctx.createRadialGradient(cx, cy + hover, 10, cx, cy + hover, isVessel ? 110 : 84);
    aura.addColorStop(0, `${accent}55`);
    aura.addColorStop(1, 'rgba(8, 6, 16, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(cx, cy + hover, isVessel ? 110 : 84, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = bodyFill;
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(cx - e.w * 0.42, bottom - 16 + hover);
    ctx.lineTo(cx - e.w * 0.32, e.y + 18 + hover);
    ctx.quadraticCurveTo(cx, e.y - 12 + hover, cx + e.w * 0.32, e.y + 18 + hover);
    ctx.lineTo(cx + e.w * 0.42, bottom - 16 + hover);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Glowing core & menacing eyes
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(cx, cy + 8 + hover, isVessel ? 16 : 11, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(cx - 12, e.y + 34 + hover, 4, 0, Math.PI * 2);
    ctx.arc(cx + 12, e.y + 34 + hover, 4, 0, Math.PI * 2);
    ctx.fill();

    if (e.state === 'windup') {
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy + hover, e.w * 0.62, 0, Math.PI * 2);
      ctx.stroke();
    }
  } else if (e.type === 'crystal_eel') {
    // Enguia de Cristal: sinuous electric bioluminescent abyssal eel
    const wave = Math.sin(time * 9 + e.x * 0.04);
    ctx.save();
    const eelGlow = ctx.createRadialGradient(cx, cy, 4, cx, cy, 48);
    eelGlow.addColorStop(0, e.state === 'windup' ? 'rgba(103, 232, 249, 0.85)' : 'rgba(168, 85, 247, 0.45)');
    eelGlow.addColorStop(1, 'rgba(15, 23, 42, 0)');
    ctx.fillStyle = eelGlow;
    ctx.beginPath();
    ctx.arc(cx, cy, 48, 0, Math.PI * 2);
    ctx.fill();

    // Flowing serpentine segments
    for (let seg = 4; seg >= 0; seg--) {
      const sx = cx - e.facing * seg * 12;
      const sy = cy + Math.sin(time * 10 - seg * 0.9) * (4 + seg * 1.4);
      const r = seg === 0 ? 13 : Math.max(5, 12 - seg * 1.5);
      ctx.fillStyle = e.hitFlash > 0 ? '#FFFFFF' : seg % 2 === 0 ? '#162C46' : '#311B5E';
      ctx.strokeStyle = seg === 0 ? '#67E8F9' : '#C084FC';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.ellipse(sx, sy, r, r * 0.72, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Crystal dorsal spikes
      if (seg > 0 && seg < 4) {
        ctx.fillStyle = '#67E8F9';
        ctx.beginPath();
        ctx.moveTo(sx - 3, sy - r * 0.6);
        ctx.lineTo(sx - e.facing * 6, sy - r * 1.35 + wave * 2);
        ctx.lineTo(sx + 4, sy - r * 0.6);
        ctx.closePath();
        ctx.fill();
      }
    }
    // Glowing eyes & crystal whiskers
    ctx.shadowColor = '#67E8F9';
    ctx.shadowBlur = 10;
    ctx.fillStyle = e.state === 'windup' ? '#FFFFFF' : '#67E8F9';
    ctx.beginPath();
    ctx.arc(cx + e.facing * 7, cy - 2, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.restore();
  } else if (e.type === 'ruins_octopus') {
    // Polvo das Ruínas: emerald & violet abyssal octopus with undulating tentacles
    const bob = Math.sin(time * 3.5 + e.x * 0.03) * 4;
    ctx.save();
    const octGlow = ctx.createRadialGradient(cx, cy + bob, 6, cx, cy + bob, 56);
    octGlow.addColorStop(0, 'rgba(52, 211, 153, 0.35)');
    octGlow.addColorStop(1, 'rgba(139, 92, 246, 0)');
    ctx.fillStyle = octGlow;
    ctx.beginPath();
    ctx.arc(cx, cy + bob, 56, 0, Math.PI * 2);
    ctx.fill();

    // 6 curling tentacles
    ctx.lineCap = 'round';
    for (let t = -2; t <= 2; t++) {
      const sway = Math.sin(time * 5 + t * 1.1) * 9;
      ctx.strokeStyle = e.hitFlash > 0 ? '#FFFFFF' : t % 2 === 0 ? '#0F766E' : '#6D28D9';
      ctx.lineWidth = 4.6;
      ctx.beginPath();
      ctx.moveTo(cx + t * 8, cy + 4 + bob);
      ctx.quadraticCurveTo(cx + t * 14 + sway, cy + 20 + bob, cx + t * 18 - sway * 0.6, e.y + e.h - 2);
      ctx.stroke();
    }

    // Bulbous emerald-violet mantle
    ctx.fillStyle = e.hitFlash > 0 ? '#FFFFFF' : '#113038';
    ctx.strokeStyle = '#34D399';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(cx, cy - 10 + bob, 24, 21, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Glowing eyes
    ctx.fillStyle = '#F0ABFC';
    ctx.shadowColor = '#E879F9';
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.arc(cx - 8 + e.facing * 3, cy - 6 + bob, 3.6, 0, Math.PI * 2);
    ctx.arc(cx + 8 + e.facing * 3, cy - 6 + bob, 3.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.restore();
  } else if (e.type === 'forgotten_leviathan') {
    // O LEVIATÃ ESQUECIDO: colossal abyssal sea serpent boss
    ctx.save();
    const swimWave = Math.sin(time * 4.2);
    const aura = ctx.createRadialGradient(cx, cy, 18, cx, cy, 145);
    aura.addColorStop(0, 'rgba(34, 211, 238, 0.34)');
    aura.addColorStop(0.6, 'rgba(88, 28, 135, 0.22)');
    aura.addColorStop(1, 'rgba(4, 10, 20, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(cx, cy, 145, 0, Math.PI * 2);
    ctx.fill();

    // Undulating colossal tail segments behind head
    for (let seg = 6; seg >= 1; seg--) {
      const sx = cx - e.facing * seg * 22;
      const sy = cy + Math.sin(time * 5.2 - seg * 0.75) * (6 + seg * 2);
      const rx = Math.max(12, 30 - seg * 2.8);
      const ry = Math.max(10, 25 - seg * 2.4);
      ctx.fillStyle = e.hitFlash > 0 ? '#FFFFFF' : seg % 2 === 0 ? '#0A2533' : '#1E1038';
      ctx.strokeStyle = e.phase === 2 ? '#F0ABFC' : '#22D3EE';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.ellipse(sx, sy, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Bioluminescent fin spines
      ctx.strokeStyle = '#67E8F9';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(sx, sy - ry);
      ctx.lineTo(sx - e.facing * 10, sy - ry - 14 + swimWave * 3);
      ctx.stroke();
    }

    // Armored horned skull head
    ctx.fillStyle = e.hitFlash > 0 ? '#FFFFFF' : '#0B1E2E';
    ctx.strokeStyle = e.phase === 2 ? '#F5D0FE' : '#67E8F9';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.ellipse(cx + e.facing * 14, cy, 38, 28, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Bone crest horns & open abyssal maw
    ctx.fillStyle = '#E0F2FE';
    ctx.beginPath();
    ctx.moveTo(cx - e.facing * 6, cy - 22);
    ctx.lineTo(cx - e.facing * 32, cy - 42);
    ctx.lineTo(cx + e.facing * 6, cy - 26);
    ctx.closePath();
    ctx.fill();

    ctx.shadowColor = e.phase === 2 ? '#F0ABFC' : '#22D3EE';
    ctx.shadowBlur = 16;
    ctx.fillStyle = e.state === 'windup' ? '#FFFFFF' : e.phase === 2 ? '#F0ABFC' : '#67E8F9';
    ctx.beginPath();
    ctx.ellipse(cx + e.facing * 24, cy - 6, 5.5, 4, e.facing * 0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.restore();
  } else if (e.type === 'siren_nerissa' || e.type === 'siren_meliora' || e.type === 'siren_thalassa') {
    // AS TRÊS IRMÃS DAS PROFUNDEZAS
    if (e.state === 'wait_stage') {
      ctx.restore();
      return;
    }
    const hover = Math.sin(time * 4 + e.x * 0.02) * 5;
    const isNerissa = e.type === 'siren_nerissa';
    const isMeliora = e.type === 'siren_meliora';
    const primary = isNerissa ? '#38BDF8' : isMeliora ? '#E879F9' : '#2DD4BF';
    const secondary = isNerissa ? '#FB7185' : isMeliora ? '#C4B5FD' : '#3B82F6';

    ctx.save();
    if (e.isDecoy) {
      ctx.globalAlpha = 0.56 + 0.16 * Math.sin(time * 12);
    }

    const aura = ctx.createRadialGradient(cx, cy + hover, 6, cx, cy + hover, 68);
    aura.addColorStop(0, `${primary}66`);
    aura.addColorStop(1, 'rgba(8, 12, 26, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(cx, cy + hover, 68, 0, Math.PI * 2);
    ctx.fill();

    // Graceful sinuous siren mermaid tail sweeping downward
    const tailWag = Math.sin(time * (isNerissa ? 9 : 5)) * 10;
    ctx.fillStyle = e.hitFlash > 0 ? '#FFFFFF' : '#0E1F33';
    ctx.strokeStyle = primary;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(cx - 12, cy + 4 + hover);
    ctx.quadraticCurveTo(cx - 10 + tailWag * 0.5, cy + 28 + hover, cx + tailWag, e.y + e.h - 4);
    ctx.lineTo(cx + tailWag + 14, e.y + e.h + 4);
    ctx.lineTo(cx + tailWag - 12, e.y + e.h + 4);
    ctx.quadraticCurveTo(cx + 12 + tailWag * 0.5, cy + 26 + hover, cx + 12, cy + 4 + hover);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Flowing aquatic fins / silk cloak
    ctx.strokeStyle = secondary;
    ctx.lineWidth = 2.4;
    for (const side of [-1, 1] as const) {
      ctx.beginPath();
      ctx.moveTo(cx + side * 8, cy - 12 + hover);
      ctx.quadraticCurveTo(cx + side * 30, cy - 22 + hover + Math.sin(time * 6) * 5, cx + side * 26, cy + 12 + hover);
      ctx.stroke();
    }

    // Torso & Crown/Visor
    ctx.fillStyle = e.hitFlash > 0 ? '#FFFFFF' : '#161430';
    ctx.strokeStyle = primary;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(cx, cy - 4 + hover, 13, 18, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Head & distinct sister crest
    ctx.fillStyle = '#090717';
    ctx.strokeStyle = '#E9DFFF';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(cx, cy - 26 + hover, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    if (isNerissa) {
      // Blade-like tide crest fins
      ctx.fillStyle = '#FB7185';
      ctx.beginPath();
      ctx.moveTo(cx - 8, cy - 34 + hover);
      ctx.lineTo(cx - 22, cy - 48 + hover);
      ctx.lineTo(cx - 2, cy - 36 + hover);
      ctx.moveTo(cx + 8, cy - 34 + hover);
      ctx.lineTo(cx + 22, cy - 48 + hover);
      ctx.lineTo(cx + 2, cy - 36 + hover);
      ctx.fill();
    } else if (isMeliora) {
      // Resonant siren harp halo
      ctx.strokeStyle = '#F0ABFC';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(cx, cy - 26 + hover, 19, Math.PI * 0.8, Math.PI * 2.2);
      ctx.stroke();
    } else {
      // Thalassa coral-current crown
      ctx.strokeStyle = '#2DD4BF';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(cx - 10, cy - 36 + hover);
      ctx.lineTo(cx - 14, cy - 49 + hover);
      ctx.moveTo(cx, cy - 37 + hover);
      ctx.lineTo(cx, cy - 53 + hover);
      ctx.moveTo(cx + 10, cy - 36 + hover);
      ctx.lineTo(cx + 14, cy - 49 + hover);
      ctx.stroke();
    }

    // Luminous eyes
    ctx.shadowColor = primary;
    ctx.shadowBlur = 10;
    ctx.fillStyle = e.state === 'windup' ? '#FFFFFF' : primary;
    ctx.beginPath();
    ctx.arc(cx + e.facing * 3 - 4, cy - 26 + hover, 2.5, 0, Math.PI * 2);
    ctx.arc(cx + e.facing * 3 + 4, cy - 26 + hover, 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.restore();
  } else if (e.type === 'pitch_beetle') {
    // BESOURO DO BREU (Ref: dark obsidian armored carapace + glowing violet crystal spikes + purple crystal teeth + magenta eyes)
    const bottom = e.y + e.h;
    const isHit = e.hitFlash > 0;
    const scuttle = Math.sin(time * 14 + e.x * 0.06) * 3.2;
    const crouch = e.isGuarding ? 4 : e.state === 'windup' ? 3 : 0;
    const f = e.facing;

    ctx.save();
    ctx.translate(cx, bottom);
    ctx.scale(f, 1);

    // Subtle violet threat glow when winding up or charging
    if (e.state === 'windup' || e.state === 'attack') {
      const aura = ctx.createRadialGradient(0, -18, 4, 0, -18, 44);
      aura.addColorStop(0, 'rgba(192, 132, 252, 0.42)');
      aura.addColorStop(1, 'rgba(88, 28, 135, 0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(0, -18, 44, 0, Math.PI * 2);
      ctx.fill();
    }

    // Articulated black chitinous claws / legs
    ctx.strokeStyle = isHit ? '#FFFFFF' : '#09060E';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    const legOffsets = [-16, -2, 13];
    for (let i = 0; i < legOffsets.length; i++) {
      const swing = (i % 2 === 0 ? 1 : -1) * scuttle;
      ctx.beginPath();
      ctx.moveTo(legOffsets[i], -12 + crouch);
      ctx.lineTo(legOffsets[i] + (i === 2 ? 7 : -4) + swing * 0.5, -5);
      ctx.lineTo(legOffsets[i] + (i === 2 ? 10 : -7) + swing, 0);
      ctx.stroke();
    }

    // Muscular dark-lavender lower body & jaw
    ctx.fillStyle = isHit ? '#FFFFFF' : '#583A6E';
    ctx.strokeStyle = '#140B1C';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(-2, -13 + crouch, 20, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Heavy obsidian-charcoal armored dorsal shell
    ctx.fillStyle = isHit ? '#FFFFFF' : '#1A1622';
    ctx.strokeStyle = '#4C1D95';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-25, -14 + crouch);
    ctx.quadraticCurveTo(-18, -36 + crouch, 4, -34 + crouch);
    ctx.quadraticCurveTo(25, -30 + crouch, 26, -15 + crouch);
    ctx.quadraticCurveTo(8, -10 + crouch, -25, -14 + crouch);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Jagged glowing violet-magenta crystal spikes bristling along dorsal carapace
    const spikes: Array<[number, number, number, number]> = [
      [-18, -24 + crouch, -27, -43 + crouch],
      [-7, -30 + crouch, -11, -46 + crouch],
      [4, -32 + crouch, 6, -47 + crouch],
      [15, -28 + crouch, 24, -40 + crouch],
      [-21, -17 + crouch, -31, -24 + crouch],
    ];
    for (const [bx, by, tx, ty] of spikes) {
      ctx.fillStyle = isHit ? '#FFFFFF' : '#A855F7';
      ctx.strokeStyle = '#F0ABFC';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(bx - 4, by);
      ctx.lineTo(tx, ty);
      ctx.lineTo(bx + 4, by + 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // Glowing magenta crystal teeth & fierce glowing eyes
    ctx.fillStyle = '#D946EF';
    ctx.beginPath();
    ctx.moveTo(14, -12 + crouch);
    ctx.lineTo(20, -6 + crouch);
    ctx.lineTo(24, -12 + crouch);
    ctx.closePath();
    ctx.fill();

    ctx.shadowColor = '#F0ABFC';
    ctx.shadowBlur = 9;
    ctx.fillStyle = e.state === 'windup' ? '#FFFFFF' : '#F0ABFC';
    ctx.beginPath();
    ctx.ellipse(16, -20 + crouch, 4.2, 2.7, -0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.restore();
  } else if (e.type === 'spore_leaper') {
    const bottom = e.y + e.h;
    const crouch = e.state === 'windup' ? 5 : 0;
    ctx.fillStyle = e.hitFlash > 0 ? '#FFFFFF' : '#2E1045';
    ctx.strokeStyle = '#E879F9';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(cx, bottom - 18 + crouch, 17, 15 - crouch * 0.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#F5D0FE';
    ctx.beginPath();
    ctx.arc(cx - 5, bottom - 24 + crouch, 2.5, 0, Math.PI * 2);
    ctx.arc(cx + 6, bottom - 21 + crouch, 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(cx + e.facing * 6, bottom - 16 + crouch, 2.5, 0, Math.PI * 2);
    ctx.fill();
  } else if (e.type === 'pale_bat') {
    // MORCEGO PÁLIDO (Ref: dark-violet bat with large pointed ears, huge glowing pink-magenta eyes, wide ribbed wings & lower secondary wings)
    const flap = Math.sin(time * (e.state === 'attack' ? 22 : 14) + e.x * 0.05) * 12;
    const isHit = e.hitFlash > 0;

    ctx.save();
    ctx.translate(cx, cy);

    // Subtle chain link crest when cruising calmly
    if (e.state === 'patrol' && !e.alerted) {
      ctx.strokeStyle = 'rgba(124, 58, 237, 0.55)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, -14);
      ctx.lineTo(0, -28);
      ctx.stroke();
    }

    // Wide ribbed dark-violet upper wings + smaller secondary lower wings
    ctx.fillStyle = isHit ? '#FFFFFF' : '#311042';
    ctx.strokeStyle = '#7E22CE';
    ctx.lineWidth = 1.8;
    for (const side of [-1, 1] as const) {
      // Main bat wing
      ctx.beginPath();
      ctx.moveTo(side * 4, -4);
      ctx.quadraticCurveTo(side * 22, -22 + flap * 0.8, side * 34, -4 + flap);
      ctx.quadraticCurveTo(side * 24, 6 + flap * 0.5, side * 16, 4 + flap * 0.3);
      ctx.quadraticCurveTo(side * 10, 9, side * 4, 5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Secondary lower winglet
      ctx.fillStyle = isHit ? '#FFFFFF' : '#240B33';
      ctx.beginPath();
      ctx.moveTo(side * 3, 5);
      ctx.quadraticCurveTo(side * 15, 6 - flap * 0.25, side * 19, 14 - flap * 0.2);
      ctx.quadraticCurveTo(side * 10, 16, side * 3, 10);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = isHit ? '#FFFFFF' : '#311042';
    }

    // Pointed bat ears
    ctx.fillStyle = isHit ? '#FFFFFF' : '#260C36';
    ctx.strokeStyle = '#A855F7';
    ctx.lineWidth = 1.6;
    for (const side of [-1, 1] as const) {
      ctx.beginPath();
      ctx.moveTo(side * 5, -9);
      ctx.lineTo(side * 12, -22);
      ctx.lineTo(side * 12, -5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // Round plush dark-purple head & compact body
    ctx.fillStyle = isHit ? '#FFFFFF' : '#2A0F3B';
    ctx.beginPath();
    ctx.ellipse(0, 0, 12, 11.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(0, 11, 7.5, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Giant luminous neon-magenta/pink eyes
    ctx.shadowColor = '#F472B6';
    ctx.shadowBlur = e.state === 'windup' || e.state === 'attack' ? 14 : 9;
    ctx.fillStyle = e.state === 'windup' ? '#FFFFFF' : '#F472B6';
    ctx.beginPath();
    ctx.ellipse(-4.5, -1, 3.6, 4.4, -0.15, 0, Math.PI * 2);
    ctx.ellipse(4.5, -1, 3.6, 4.4, 0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FDF2F8';
    ctx.beginPath();
    ctx.arc(-4.5, -1.6, 1.5, 0, Math.PI * 2);
    ctx.arc(4.5, -1.6, 1.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.restore();
  } else if (e.type === 'ash_crow') {
    // CORVO DAS CINZAS (Ref: hunched muscular ash-slate crow warrior, spiked feathered crest, curved beak, violet eyes, cyan chest runes, clawed armored arms)
    const bottom = e.y + e.h;
    const isHit = e.hitFlash > 0;
    const f = e.facing;
    const stride = Math.sin(time * 10 + e.x * 0.05) * 4;
    const crouch = e.state === 'windup' ? 6 : 0;
    const slashArm = e.state === 'attack' ? 22 : e.state === 'windup' ? -12 : Math.sin(time * 4) * 3;

    ctx.save();
    ctx.translate(cx, bottom);
    ctx.scale(f, 1);

    // Jagged dark-ash tail & trailing feathered wing mantle
    ctx.fillStyle = isHit ? '#FFFFFF' : '#1E2430';
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-6, -42 + crouch);
    ctx.lineTo(-34, -56 + crouch);
    ctx.lineTo(-28, -42 + crouch);
    ctx.lineTo(-38, -30 + crouch);
    ctx.lineTo(-24, -22 + crouch);
    ctx.lineTo(-30, -10 + crouch);
    ctx.lineTo(-8, -14 + crouch);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Muscular bird-warrior legs & sharp taloned feet
    ctx.strokeStyle = isHit ? '#FFFFFF' : '#181C26';
    ctx.lineWidth = 5.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-6, -24 + crouch);
    ctx.lineTo(-10 - stride * 0.6, -12);
    ctx.lineTo(-4 - stride, 0);
    ctx.moveTo(6, -24 + crouch);
    ctx.lineTo(4 + stride * 0.6, -12);
    ctx.lineTo(11 + stride, 0);
    ctx.stroke();

    // Hunched dark-slate torso
    ctx.fillStyle = isHit ? '#FFFFFF' : '#282C3A';
    ctx.strokeStyle = '#64748B';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, -38 + crouch, 16, 21, 0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Glowing cyan chest runes (matching reference)
    ctx.fillStyle = e.state === 'windup' ? '#A5F3FC' : '#22D3EE';
    ctx.shadowColor = '#22D3EE';
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.moveTo(6, -42 + crouch);
    ctx.lineTo(13, -39 + crouch);
    ctx.lineTo(8, -35 + crouch);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.arc(8, -30 + crouch, 2.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    // Jagged feathered crow head crest & sharp curved black beak
    ctx.fillStyle = isHit ? '#FFFFFF' : '#222634';
    ctx.strokeStyle = '#64748B';
    ctx.beginPath();
    ctx.moveTo(-4, -56 + crouch);
    ctx.lineTo(-14, -73 + crouch);
    ctx.lineTo(-2, -67 + crouch);
    ctx.lineTo(4, -76 + crouch);
    ctx.lineTo(10, -64 + crouch);
    ctx.lineTo(16, -58 + crouch);
    ctx.lineTo(6, -49 + crouch);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Curved raven beak
    ctx.fillStyle = '#090B10';
    ctx.beginPath();
    ctx.moveTo(13, -58 + crouch);
    ctx.quadraticCurveTo(26, -57 + crouch, 23, -46 + crouch);
    ctx.lineTo(12, -50 + crouch);
    ctx.closePath();
    ctx.fill();

    // Piercing glowing magenta-violet eyes
    ctx.shadowColor = '#D946EF';
    ctx.shadowBlur = 10;
    ctx.fillStyle = '#E879F9';
    ctx.beginPath();
    ctx.ellipse(10, -58 + crouch, 3.2, 2.2, -0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    // Spiked slate-grey armored forearm gauntlet & long razor talons
    ctx.fillStyle = isHit ? '#FFFFFF' : '#3B4254';
    ctx.strokeStyle = '#94A3B8';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.roundRect(4 + slashArm * 0.35, -43 + crouch, 15, 22, 5);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 2;
    for (let c = 0; c < 3; c++) {
      ctx.beginPath();
      ctx.moveTo(15 + slashArm * 0.45, -24 + crouch + c * 3);
      ctx.lineTo(28 + slashArm * 0.65, -18 + crouch + c * 4);
      ctx.stroke();
    }

    ctx.restore();
  } else if (e.type === 'moss_slug') {
    const bottom = e.y + e.h;
    const ripple = Math.sin(time * 6 + e.x * 0.04) * 2;
    ctx.fillStyle = e.hitFlash > 0 ? '#FFFFFF' : '#133128';
    ctx.strokeStyle = '#4ADE80';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(cx, bottom - 12, 23 + ripple, 12 - ripple * 0.5, 0, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#A7F3D0';
    ctx.beginPath();
    ctx.arc(cx + e.facing * 12, bottom - 12, 2.5, 0, Math.PI * 2);
    ctx.arc(cx - 4, bottom - 19, 3, 0, Math.PI * 2);
    ctx.fill();
  } else if (e.type === 'crystal_watcher_miniboss') {
    // 1º Mini-Chefe (Missão 4 — Caminho Antigo): ARACNÍDEO DE CRISTAL (Ref: dark etched obsidian spider + glowing cyan/emerald crystal clusters & turquoise eyes)
    const bottom = e.y + e.h;
    const isHit = e.hitFlash > 0;
    const f = e.facing;
    const p2 = e.phase === 2;
    const step = Math.sin(time * (p2 ? 11 : 7)) * 7;
    const bob = e.state === 'windup' ? 8 : Math.sin(time * 3.2) * 3;

    ctx.save();
    ctx.translate(cx, bottom);
    ctx.scale(f, 1);

    // Emerald-aquamarine cavern aura
    const aura = ctx.createRadialGradient(0, -52, 10, 0, -52, 92);
    aura.addColorStop(0, p2 ? 'rgba(45, 212, 191, 0.36)' : 'rgba(34, 211, 238, 0.28)');
    aura.addColorStop(1, 'rgba(6, 20, 28, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, -52, 92, 0, Math.PI * 2);
    ctx.fill();

    // Articulated spiky dark-obsidian spider legs (4 per side silhouette)
    ctx.strokeStyle = isHit ? '#FFFFFF' : '#0B131A';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    const legSpecs = [
      { bx: -22, ky: -76, fx: -56, fy: -8, dir: 1 },
      { bx: -8, ky: -80, fx: -36, fy: 0, dir: -1 },
      { bx: 8, ky: -78, fx: 34, fy: 0, dir: 1 },
      { bx: 22, ky: -74, fx: 58, fy: -6, dir: -1 },
    ];
    for (const lg of legSpecs) {
      const s = step * lg.dir;
      ctx.beginPath();
      ctx.moveTo(lg.bx, -48 + bob);
      ctx.lineTo(lg.fx * 0.72 + s * 0.4, lg.ky + bob);
      ctx.lineTo(lg.fx + s, lg.fy);
      ctx.stroke();
      ctx.strokeStyle = '#2DD4BF';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(lg.fx * 0.72 + s * 0.4, lg.ky + bob);
      ctx.lineTo(lg.fx * 0.85 + s * 0.7, (lg.ky + lg.fy) * 0.5);
      ctx.stroke();
      ctx.strokeStyle = isHit ? '#FFFFFF' : '#0B131A';
      ctx.lineWidth = 5;
    }

    // Bulbous etched obsidian abdomen
    ctx.fillStyle = isHit ? '#FFFFFF' : '#0E1722';
    ctx.strokeStyle = '#38BDF8';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(-18, -62 + bob, 34, 30, -0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Intricate glowing filigree swirls & crystal gems on abdomen
    ctx.strokeStyle = 'rgba(103, 232, 249, 0.45)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(-20, -64 + bob, 16, 0.2, Math.PI * 1.6);
    ctx.stroke();
    ctx.fillStyle = '#2DD4BF';
    ctx.beginPath();
    ctx.arc(-24, -68 + bob, 4.5, 0, Math.PI * 2);
    ctx.arc(-10, -56 + bob, 3.5, 0, Math.PI * 2);
    ctx.fill();

    // Jagged emerald-cyan crystal spines crowning back
    const backCrystals = [
      [-34, -84 + bob, -44, -104 + bob],
      [-20, -90 + bob, -22, -112 + bob],
      [-4, -88 + bob, 2, -108 + bob],
    ];
    for (const [x1, y1, tx, ty] of backCrystals) {
      ctx.fillStyle = p2 ? '#34D399' : '#22D3EE';
      ctx.strokeStyle = '#CFFAFE';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(x1 - 5, y1);
      ctx.lineTo(tx, ty);
      ctx.lineTo(x1 + 5, y1 + 3);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // Cephalothorax head & fierce glowing cluster of turquoise spider eyes + fangs
    ctx.fillStyle = isHit ? '#FFFFFF' : '#131F2C';
    ctx.strokeStyle = '#2DD4BF';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(20, -48 + bob, 18, 15, 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.shadowColor = '#22D3EE';
    ctx.shadowBlur = 11;
    ctx.fillStyle = e.state === 'windup' ? '#FFFFFF' : '#67E8F9';
    const eyes = [
      [28, -50],
      [23, -53],
      [33, -47],
      [25, -44],
      [31, -43],
    ];
    for (const [ex, ey] of eyes) {
      ctx.beginPath();
      ctx.arc(ex, ey + bob, ex === 28 ? 2.8 : 1.9, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.shadowBlur = 0;

    // Pedipalp fangs
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(32, -40 + bob);
    ctx.lineTo(41, -30 + bob);
    ctx.lineTo(36, -24 + bob);
    ctx.stroke();

    ctx.restore();
  } else if (e.type === 'memory_herald_miniboss') {
    // 2º Mini-Chefe (Missão 7 — Santuário das Memórias): ESPECTRO DO SINO (Ref: cracked violet cursed bell with red eyes, bared teeth, twin clawed indigo spectral wings)
    const hover = Math.sin(time * 2.8) * 8;
    const isHit = e.hitFlash > 0;
    const p2 = e.phase === 2;
    const wingFlap = Math.sin(time * (e.state === 'windup' ? 14 : 5.5)) * 14;

    ctx.save();
    ctx.translate(cx, cy + hover);

    const aura = ctx.createRadialGradient(0, 0, 12, 0, 0, 96);
    aura.addColorStop(0, p2 ? 'rgba(239, 68, 68, 0.35)' : 'rgba(168, 85, 247, 0.38)');
    aura.addColorStop(1, 'rgba(20, 6, 36, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, 0, 96, 0, Math.PI * 2);
    ctx.fill();

    // Twin colossal dark-indigo clawed spectral wings sprouting from crown rings
    for (const side of [-1, 1] as const) {
      ctx.fillStyle = isHit ? '#FFFFFF' : '#24083E';
      ctx.strokeStyle = p2 ? '#F43F5E' : '#9333EA';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(side * 16, -42);
      ctx.quadraticCurveTo(side * 58, -32 + wingFlap, side * 66, 22 + wingFlap * 0.6);
      ctx.lineTo(side * 50, 44 + wingFlap * 0.4);
      ctx.quadraticCurveTo(side * 45, 24, side * 38, 36);
      ctx.quadraticCurveTo(side * 30, 16, side * 26, 28);
      ctx.quadraticCurveTo(side * 24, -4, side * 14, -22);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // Bell crown shackles
    ctx.strokeStyle = '#C084FC';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, -52, 9, Math.PI, 0);
    ctx.stroke();

    // Ornate cracked metallic purple cursed bell body
    const bellGrad = ctx.createLinearGradient(-28, -46, 28, 42);
    bellGrad.addColorStop(0, isHit ? '#FFFFFF' : '#7E22CE');
    bellGrad.addColorStop(0.55, isHit ? '#FFFFFF' : '#4C1D95');
    bellGrad.addColorStop(1, isHit ? '#FFFFFF' : '#2E1065');
    ctx.fillStyle = bellGrad;
    ctx.strokeStyle = '#D8B4FE';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-18, -44);
    ctx.lineTo(18, -44);
    ctx.quadraticCurveTo(22, -4, 34, 32);
    ctx.ellipse(0, 32, 34, 11, 0, 0, Math.PI);
    ctx.quadraticCurveTo(-22, -4, -18, -44);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Dark cavernous mouth underneath bell
    ctx.fillStyle = '#07030D';
    ctx.beginPath();
    ctx.ellipse(0, 32, 26, 7.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Feral glowing crimson eyes & bared jagged teeth inside bell face
    ctx.shadowColor = '#EF4444';
    ctx.shadowBlur = 12;
    ctx.fillStyle = e.state === 'windup' ? '#FFFFFF' : '#EF4444';
    ctx.beginPath();
    ctx.arc(-11, 6, 5.2, 0, Math.PI * 2);
    ctx.arc(11, 6, 5.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    // Jagged bared teeth
    ctx.fillStyle = '#FDE68A';
    ctx.beginPath();
    ctx.moveTo(-9, 13);
    ctx.lineTo(9, 13);
    ctx.lineTo(7, 21);
    ctx.lineTo(-7, 21);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#1C0A24';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-4, 13);
    ctx.lineTo(-4, 21);
    ctx.moveTo(0, 13);
    ctx.lineTo(0, 21);
    ctx.moveTo(4, 13);
    ctx.lineTo(4, 21);
    ctx.stroke();

    ctx.restore();
  } else if (e.type === 'runic_sentinel_miniboss') {
    // 3º Mini-Chefe (Missão 9 — Câmara do Guardião): SENTINELA RÚNICA
    const bottom = e.y + e.h;
    const isHit = e.hitFlash > 0;
    const f = e.facing;
    const p2 = e.phase === 2;
    const breathe = Math.sin(time * 2.8) * 2.5;
    const swing = e.state === 'attack' ? 24 : e.state === 'windup' ? -14 : 0;

    ctx.save();
    ctx.translate(cx, bottom);
    ctx.scale(f, 1);

    // Tattered emerald-obsidian cloak behind armor
    ctx.fillStyle = isHit ? '#FFFFFF' : '#0F1C1E';
    ctx.strokeStyle = '#34D399';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-16, -124 + breathe);
    ctx.lineTo(-40, 0);
    ctx.lineTo(20, -10);
    ctx.lineTo(14, -124 + breathe);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Heavy armored obsidian-jade sentinel torso & pauldrons
    ctx.fillStyle = isHit ? '#FFFFFF' : '#18282C';
    ctx.strokeStyle = p2 ? '#FDE68A' : '#6EE7B7';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.roundRect(-28, -122 + breathe, 56, 114, 12);
    ctx.fill();
    ctx.stroke();

    // Sculpted shoulder pauldrons
    ctx.fillStyle = isHit ? '#FFFFFF' : '#21363B';
    ctx.beginPath();
    ctx.ellipse(-26, -112 + breathe, 14, 11, -0.25, 0, Math.PI * 2);
    ctx.ellipse(26, -112 + breathe, 14, 11, 0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Helm & glowing visor slit
    ctx.fillStyle = isHit ? '#FFFFFF' : '#122024';
    ctx.beginPath();
    ctx.moveTo(-14, -120 + breathe);
    ctx.lineTo(0, -148 + breathe);
    ctx.lineTo(14, -120 + breathe);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.shadowColor = '#6EE7B7';
    ctx.shadowBlur = 10;
    ctx.fillStyle = '#A7F3D0';
    ctx.fillRect(-8, -128 + breathe, 18, 4.5);
    ctx.shadowBlur = 0;

    // Carved glowing chest rune
    ctx.strokeStyle = e.state === 'windup' ? '#FDE68A' : '#34D399';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(0, -92 + breathe);
    ctx.lineTo(15, -72 + breathe);
    ctx.lineTo(0, -52 + breathe);
    ctx.lineTo(-15, -72 + breathe);
    ctx.closePath();
    ctx.stroke();

    // Ornate golden-runic halberd
    ctx.strokeStyle = '#FCD34D';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(22 + swing * 0.4, -16);
    ctx.lineTo(44 + swing, -142 + breathe);
    ctx.stroke();
    ctx.fillStyle = '#FDE68A';
    ctx.beginPath();
    ctx.moveTo(44 + swing, -146 + breathe);
    ctx.lineTo(62 + swing, -124 + breathe);
    ctx.lineTo(42 + swing, -112 + breathe);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  } else if (e.type === 'root_guardian_phase1') {
    // CHEFE PRINCIPAL DE FASE 1 (Exclusivo Missão 10 — Torre do Cartógrafo): COLOSSO ESQUECIDO (Ref: wood-bark & tangled black roots colossus, slotted wooden mask face, radiant amethyst crystal heart, amethyst crystals on left shoulder, right forearm & shin)
    const bottom = e.y + e.h;
    const isHit = e.hitFlash > 0;
    const isP2 = e.phase === 2;
    const f = e.facing;
    const breathe = Math.sin(time * (isP2 ? 4.2 : 2.5)) * 4;
    const armSwing = e.state === 'attack' ? 28 : e.state === 'windup' ? -18 : Math.sin(time * 2.8) * 7;

    ctx.save();
    ctx.translate(cx, bottom);
    ctx.scale(f, 1);

    // Towering amethyst-void colossus aura
    const aura = ctx.createRadialGradient(0, -98, 16, 0, -98, 146);
    aura.addColorStop(0, isP2 ? 'rgba(217, 70, 239, 0.44)' : 'rgba(139, 92, 246, 0.38)');
    aura.addColorStop(0.55, 'rgba(30, 14, 58, 0.22)');
    aura.addColorStop(1, 'rgba(8, 6, 16, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, -98, 146, 0, Math.PI * 2);
    ctx.fill();

    // Tangled black abyssal root legs & gnarled feet
    ctx.strokeStyle = isHit ? '#FFFFFF' : '#120C1A';
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-22, -72 + breathe);
    ctx.quadraticCurveTo(-30, -34, -26, -4);
    ctx.moveTo(22, -72 + breathe);
    ctx.quadraticCurveTo(28, -34, 24, -4);
    ctx.stroke();

    // Front shin amethyst crystal spike (matching right shin crystal in reference)
    ctx.fillStyle = isHit ? '#FFFFFF' : '#9333EA';
    ctx.strokeStyle = '#E9D5FF';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(14, -42);
    ctx.lineTo(24, -74);
    ctx.lineTo(31, -44);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Twisted dark-root & weathered ancient bark torso
    ctx.fillStyle = isHit ? '#FFFFFF' : '#1B1324';
    ctx.strokeStyle = isP2 ? '#E879F9' : '#6B5450';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-42, -138 + breathe);
    ctx.lineTo(42, -138 + breathe);
    ctx.lineTo(26, -68 + breathe);
    ctx.lineTo(-26, -68 + breathe);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Weathered bark armor rib-plates across chest & shoulders
    ctx.fillStyle = isHit ? '#FFFFFF' : '#5E4B45';
    ctx.strokeStyle = '#291D24';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-36, -130 + breathe);
    ctx.lineTo(-6, -116 + breathe);
    ctx.lineTo(-10, -100 + breathe);
    ctx.lineTo(-34, -110 + breathe);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(36, -130 + breathe);
    ctx.lineTo(6, -116 + breathe);
    ctx.lineTo(10, -100 + breathe);
    ctx.lineTo(34, -110 + breathe);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Branching gnarled tree-root crown behind head
    ctx.strokeStyle = isHit ? '#FFFFFF' : '#3F2D33';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-24, -142 + breathe);
    ctx.quadraticCurveTo(-48, -168 + breathe, -58, -184 + breathe);
    ctx.moveTo(-14, -148 + breathe);
    ctx.lineTo(-24, -186 + breathe);
    ctx.moveTo(14, -148 + breathe);
    ctx.lineTo(26, -184 + breathe);
    ctx.stroke();

    // Jagged glowing amethyst crystal cluster on shoulder
    const shoulderSpikes = [
      [-36, -136 + breathe, -52, -172 + breathe],
      [-26, -142 + breathe, -34, -178 + breathe],
      [-44, -128 + breathe, -62, -152 + breathe],
    ];
    for (const [bx, by, tx, ty] of shoulderSpikes) {
      ctx.fillStyle = isHit ? '#FFFFFF' : isP2 ? '#D946EF' : '#A855F7';
      ctx.strokeStyle = '#F3E8FF';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(bx - 6, by);
      ctx.lineTo(tx, ty);
      ctx.lineTo(bx + 6, by + 4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // Slotted ancient wooden mask-face helm (matching reference!)
    ctx.fillStyle = isHit ? '#FFFFFF' : '#746059';
    ctx.strokeStyle = '#1E1520';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-16, -170 + breathe);
    ctx.lineTo(16, -170 + breathe);
    ctx.lineTo(13, -138 + breathe);
    ctx.lineTo(0, -132 + breathe);
    ctx.lineTo(-13, -138 + breathe);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Vertical carved bark grooves & glowing dark eye slits
    ctx.strokeStyle = '#1A111C';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-3, -170 + breathe);
    ctx.lineTo(-3, -134 + breathe);
    ctx.moveTo(3, -170 + breathe);
    ctx.lineTo(3, -134 + breathe);
    ctx.stroke();
    ctx.fillStyle = isP2 ? '#F0ABFC' : '#C084FC';
    ctx.beginPath();
    ctx.ellipse(-7, -151 + breathe, 4.2, 2.1, 0.25, 0, Math.PI * 2);
    ctx.ellipse(7, -151 + breathe, 4.2, 2.1, -0.25, 0, Math.PI * 2);
    ctx.fill();

    // Radiant violet-magenta crystal heart core in chest
    ctx.shadowColor = isP2 ? '#F0ABFC' : '#A855F7';
    ctx.shadowBlur = 18;
    ctx.fillStyle = isP2 ? '#F5D0FE' : '#C084FC';
    ctx.beginPath();
    ctx.moveTo(0, -116 + breathe);
    ctx.lineTo(8, -106 + breathe);
    ctx.lineTo(0, -96 + breathe);
    ctx.lineTo(-8, -106 + breathe);
    ctx.closePath();
    ctx.fill();
    ctx.shadowBlur = 0;

    // Massive root-clawed arms + forearm amethyst shards
    ctx.strokeStyle = isHit ? '#FFFFFF' : '#24182B';
    ctx.lineWidth = 12;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(36, -126 + breathe);
    ctx.quadraticCurveTo(56 + armSwing * 0.4, -92 + breathe, 46 + armSwing, -46);
    ctx.moveTo(-38, -126 + breathe);
    ctx.quadraticCurveTo(-56 - armSwing * 0.2, -92 + breathe, -48 - armSwing * 0.3, -48);
    ctx.stroke();

    // Giant claw pincers & forearm crystal cluster
    ctx.fillStyle = '#A855F7';
    ctx.strokeStyle = '#E9D5FF';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(42 + armSwing * 0.6, -86);
    ctx.lineTo(58 + armSwing * 0.7, -106);
    ctx.lineTo(52 + armSwing * 0.6, -78);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#120A18';
    ctx.beginPath();
    ctx.arc(46 + armSwing, -44, 13, 0, Math.PI * 2);
    ctx.arc(-48 - armSwing * 0.3, -46, 13, 0, Math.PI * 2);
    ctx.fill();

    // Phase 2 orbiting amethyst splinters
    if (isP2) {
      for (let s = 0; s < 4; s++) {
        const ang = time * 2.8 + (s * Math.PI) / 2;
        const sx = Math.cos(ang) * 62;
        const sy = -104 + Math.sin(ang) * 26;
        ctx.fillStyle = '#E879F9';
        ctx.beginPath();
        ctx.moveTo(sx, sy - 7);
        ctx.lineTo(sx + 5, sy);
        ctx.lineTo(sx, sy + 7);
        ctx.lineTo(sx - 5, sy);
        ctx.closePath();
        ctx.fill();
      }
    }

    ctx.restore();
  } else if (e.type === 'pitch_mite') {
    // ÁCARO DE BREU (compact armored void-mite, quick skittering legs, glowing dorsal spines)
    const bottom = e.y + e.h;
    const isHit = e.hitFlash > 0;
    const isAmbushIdle = e.behavior === 'ambush' && !e.alerted;
    const stride = isAmbushIdle ? 0 : Math.sin(time * (e.state === 'attack' ? 24 : 14) + e.x * 0.08) * 3.5;
    const crouch = e.state === 'windup' ? 3 : isAmbushIdle ? 2 : 0;

    ctx.save();
    ctx.translate(cx, bottom);
    ctx.scale(e.facing, 1);

    // 4 quick articulated legs
    ctx.strokeStyle = isHit ? '#FFFFFF' : '#4C1D95';
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    for (const [lx, phase] of [
      [-12, 1],
      [-4, -1],
      [4, 1],
      [11, -1],
    ] as const) {
      ctx.beginPath();
      ctx.moveTo(lx, -8 + crouch);
      ctx.lineTo(lx + phase * stride * 0.7, -3);
      ctx.lineTo(lx + phase * stride, 0);
      ctx.stroke();
    }

    // Domed dark-plum carapace
    ctx.fillStyle = isHit ? '#FFFFFF' : '#1E0B33';
    ctx.strokeStyle = e.state === 'windup' ? '#F0ABFC' : '#8B5CF6';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(0, -13 + crouch, 17, 11 - crouch * 0.4, 0, Math.PI, Math.PI * 2);
    ctx.lineTo(17, -7 + crouch);
    ctx.quadraticCurveTo(0, -4 + crouch, -17, -7 + crouch);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Dorsal amethyst spikes
    ctx.fillStyle = isHit ? '#FFFFFF' : '#A855F7';
    for (const [sx, sy, h] of [
      [-9, -21, 7],
      [-1, -24, 9],
      [7, -21, 6],
    ] as const) {
      ctx.beginPath();
      ctx.moveTo(sx - 3, sy + crouch);
      ctx.lineTo(sx - 1, sy - h + crouch);
      ctx.lineTo(sx + 3, sy + crouch);
      ctx.closePath();
      ctx.fill();
    }

    // Sensory antennae & dual glowing violet eyes
    ctx.strokeStyle = '#C4B5FD';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(12, -16 + crouch);
    ctx.quadraticCurveTo(18, -23 + crouch + Math.sin(time * 8) * 1.5, 20, -20 + crouch);
    ctx.stroke();

    ctx.fillStyle = e.state === 'windup' ? '#FFFFFF' : '#F0ABFC';
    ctx.shadowColor = '#E879F9';
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.arc(10, -12 + crouch, 2.3, 0, Math.PI * 2);
    ctx.arc(14.5, -10.5 + crouch, 1.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.restore();
  } else if (e.type === 'ash_moth') {
    // TRAÇA DAS CINZAS (small ember-violet moth with fluttering ribbed wings & feathered antennae)
    const isHit = e.hitFlash > 0;
    const isPerched = e.behavior === 'ambush' && !e.alerted;
    const flapSpeed = isPerched ? 4 : e.state === 'attack' || e.state === 'windup' ? 24 : 15;
    const flap = Math.sin(time * flapSpeed + e.x * 0.06) * (isPerched ? 3.5 : 9.5);

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(e.facing, 1);

    // Pair of ribbed violet-ash wings
    for (const side of [-1, 1] as const) {
      ctx.fillStyle = isHit ? '#FFFFFF' : side === -1 ? '#2E104E' : '#3B1663';
      ctx.strokeStyle = e.state === 'windup' ? '#FDE68A' : '#A78BFA';
      ctx.lineWidth = 1.5;
      // Forewing
      ctx.beginPath();
      ctx.moveTo(side * 2, -3);
      ctx.quadraticCurveTo(side * 15, -18 + flap, side * 20, -4 + flap * 0.9);
      ctx.quadraticCurveTo(side * 14, 5 + flap * 0.4, side * 3, 4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Inner glowing ember-lilac wing vein eye
      ctx.fillStyle = e.state === 'windup' ? '#FDE68A' : '#C084FC';
      ctx.beginPath();
      ctx.arc(side * 11, -5 + flap * 0.5, 2.1, 0, Math.PI * 2);
      ctx.fill();
    }

    // Segmented plum thorax & abdomen
    ctx.fillStyle = isHit ? '#FFFFFF' : '#1E1133';
    ctx.strokeStyle = '#DDD6FE';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.ellipse(0, 1, 5.2, 9.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Feathered antennae
    ctx.strokeStyle = '#E9DFFF';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-2, -8);
    ctx.quadraticCurveTo(-7, -15, -10, -14);
    ctx.moveTo(2, -8);
    ctx.quadraticCurveTo(7, -15, 10, -14);
    ctx.stroke();

    // Warm glowing moth eyes
    ctx.shadowColor = '#FDE68A';
    ctx.shadowBlur = 8;
    ctx.fillStyle = e.state === 'windup' ? '#FFFFFF' : '#FDE68A';
    ctx.beginPath();
    ctx.arc(3.2, -5.2, 1.9, 0, Math.PI * 2);
    ctx.arc(-1.8, -5.2, 1.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.restore();
  }

  // Frontal Guard Shield Arc (tactical AI block indicator!)
  if (e.isGuarding && !e.dead && e.state !== 'dying') {
    ctx.save();
    ctx.strokeStyle = '#67E8F9';
    ctx.shadowColor = '#38BDF8';
    ctx.shadowBlur = 12;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.arc(cx + e.facing * (e.w * 0.25), cy, e.h * 0.44, e.facing === 1 ? -1.0 : Math.PI - 1.0, e.facing === 1 ? 1.0 : Math.PI + 1.0);
    ctx.stroke();
    ctx.restore();
  }

  if (
    !e.friendly &&
    !e.isDecoy &&
    e.state !== 'dying' &&
    e.type !== 'corrupted_commander' &&
    e.type !== 'abyss_king' &&
    e.type !== 'root_guardian' &&
    e.type !== 'mother_of_echoes' &&
    e.type !== 'sunken_warden' &&
    e.type !== 'spore_matriarch' &&
    e.type !== 'excavator_colossus' &&
    e.type !== 'tower_sentinel' &&
    e.type !== 'abyss_vessel' &&
    e.type !== 'forgotten_leviathan' &&
    e.type !== 'siren_nerissa' &&
    e.type !== 'siren_meliora' &&
    e.type !== 'siren_thalassa' &&
    e.type !== 'crystal_watcher_miniboss' &&
    e.type !== 'memory_herald_miniboss' &&
    e.type !== 'runic_sentinel_miniboss' &&
    e.type !== 'root_guardian_phase1' &&
    e.hp < e.maxHp
  ) {
    const bw = 36;
    const bx = cx - bw / 2;
    const by = e.y - 12;
    ctx.fillStyle = 'rgba(8, 6, 16, 0.8)';
    ctx.fillRect(bx, by, bw, 5);
    ctx.fillStyle = '#8B5CF6';
    ctx.fillRect(bx, by, bw * (e.hp / e.maxHp), 5);
  }

  ctx.restore();
}

export function drawLockedGate(
  ctx: CanvasRenderingContext2D,
  gate: { x: number; y: number; w: number; h: number; label: string },
  unlocked: boolean,
  time: number
): void {
  if (unlocked) return;
  ctx.save();
  // Heavy iron-stone slab & glowing seal chains
  const grad = ctx.createLinearGradient(gate.x, gate.y, gate.x + gate.w, gate.y);
  grad.addColorStop(0, '#0D0919');
  grad.addColorStop(0.5, '#1F1538');
  grad.addColorStop(1, '#0D0919');
  ctx.fillStyle = grad;
  ctx.fillRect(gate.x, gate.y, gate.w, gate.h);

  ctx.strokeStyle = '#6D4CB8';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(gate.x, gate.y, gate.w, gate.h);

  // Horizontal iron bars & rune seal
  ctx.strokeStyle = '#3B2863';
  ctx.lineWidth = 3;
  for (let yy = gate.y + 24; yy < gate.y + gate.h - 14; yy += 32) {
    ctx.beginPath();
    ctx.moveTo(gate.x + 3, yy);
    ctx.lineTo(gate.x + gate.w - 3, yy);
    ctx.stroke();
  }

  const pulse = 0.55 + 0.35 * Math.sin(time * 3);
  ctx.strokeStyle = `rgba(196, 181, 253, ${pulse})`;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(gate.x + gate.w / 2, gate.y + gate.h / 2, 13, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

export function drawMechanismProp(
  ctx: CanvasRenderingContext2D,
  mech: {
    x: number;
    y: number;
    kind: 'ancient_gear' | 'cathedral_altar' | 'corruption_core' | 'sanctuary_bell' | 'mine_elevator' | 'abyss_seal';
    label: string;
  },
  active: boolean,
  time: number
): void {
  ctx.save();
  ctx.translate(mech.x, mech.y);

  if (mech.kind === 'ancient_gear') {
    // Ancient stone pedestal with interlocking runic gear wheel
    ctx.fillStyle = '#1D1433';
    ctx.strokeStyle = active ? '#C4B5FD' : '#533E85';
    ctx.lineWidth = 2;
    ctx.fillRect(-26, -24, 52, 24);
    ctx.strokeRect(-26, -24, 52, 24);

    ctx.save();
    ctx.translate(0, -44);
    ctx.rotate(active ? time * 1.4 : 0.25);
    ctx.strokeStyle = active ? '#E9DFFF' : '#6D4CB8';
    ctx.fillStyle = active ? 'rgba(139, 92, 246, 0.35)' : '#120C22';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, 17, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 14, Math.sin(a) * 14);
      ctx.lineTo(Math.cos(a) * 23, Math.sin(a) * 23);
      ctx.stroke();
    }
    ctx.restore();
  } else if (mech.kind === 'cathedral_altar' || mech.kind === 'sanctuary_bell') {
    ctx.fillStyle = '#1B1130';
    ctx.strokeStyle = active ? '#F5F0FF' : '#7C5AC4';
    ctx.lineWidth = 2;
    ctx.fillRect(-24, -34, 48, 34);
    ctx.strokeRect(-24, -34, 48, 34);
    const orbY = -52 + Math.sin(time * 2.2) * 3;
    const glow = ctx.createRadialGradient(0, orbY, 2, 0, orbY, active ? 46 : 26);
    glow.addColorStop(0, active ? '#F5F0FF' : '#C4B5FD');
    glow.addColorStop(1, 'rgba(139, 92, 246, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, orbY, active ? 46 : 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = active ? '#F5F0FF' : '#8B5CF6';
    ctx.beginPath();
    ctx.moveTo(0, orbY - 12);
    ctx.lineTo(10, orbY);
    ctx.lineTo(0, orbY + 12);
    ctx.lineTo(-10, orbY);
    ctx.closePath();
    ctx.fill();
  } else {
    // Corruption Core in Root Cavern
    const pulse = 1 + 0.14 * Math.sin(time * 3.4);
    const glow = ctx.createRadialGradient(0, -48, 6, 0, -48, 72 * pulse);
    if (active) {
      glow.addColorStop(0, 'rgba(233, 223, 255, 0.9)');
      glow.addColorStop(0.5, 'rgba(167, 139, 250, 0.35)');
      glow.addColorStop(1, 'rgba(139, 92, 246, 0)');
    } else {
      glow.addColorStop(0, 'rgba(232, 121, 249, 0.92)');
      glow.addColorStop(0.45, 'rgba(126, 34, 206, 0.5)');
      glow.addColorStop(1, 'rgba(88, 28, 135, 0)');
    }
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, -48, 72 * pulse, 0, Math.PI * 2);
    ctx.fill();

    // Twisting roots cradling the core
    ctx.strokeStyle = active ? '#4C3678' : '#2E164A';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-28, 0);
    ctx.quadraticCurveTo(-22, -40, -6, -64);
    ctx.moveTo(28, 0);
    ctx.quadraticCurveTo(22, -40, 6, -64);
    ctx.stroke();

    ctx.fillStyle = active ? '#E9DFFF' : '#C026D3';
    ctx.strokeStyle = '#F5F0FF';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(0, -76);
    ctx.lineTo(18, -48);
    ctx.lineTo(0, -22);
    ctx.lineTo(-18, -48);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

export function drawClueNode(
  ctx: CanvasRenderingContext2D,
  clue: { x: number; y: number; kind: 'inscription' | 'cocoon' | 'journal' | 'reflection' | 'echo_stone' },
  inspected: boolean,
  time: number
): void {
  ctx.save();
  ctx.translate(clue.x, clue.y);
  const pulse = inspected ? 0.35 : 0.7 + 0.3 * Math.sin(time * 3);

  if (clue.kind === 'cocoon') {
    if (!inspected) {
      const g = ctx.createRadialGradient(0, -22, 2, 0, -22, 34);
      g.addColorStop(0, 'rgba(216, 180, 254, 0.55)');
      g.addColorStop(1, 'rgba(139, 92, 246, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, -22, 34, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = inspected ? '#1B142C' : '#311B52';
    ctx.strokeStyle = inspected ? '#533E85' : '#D8B4FE';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(0, -22, 13, 21, 0.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-10, -26);
    ctx.lineTo(10, -18);
    ctx.moveTo(-9, -15);
    ctx.lineTo(9, -27);
    ctx.stroke();
  } else if (clue.kind === 'journal') {
    ctx.fillStyle = '#23193D';
    ctx.strokeStyle = inspected ? '#533E85' : '#E9DFFF';
    ctx.lineWidth = 1.6;
    ctx.fillRect(-13, -16, 26, 16);
    ctx.strokeRect(-13, -16, 26, 16);
    ctx.beginPath();
    ctx.moveTo(0, -16);
    ctx.lineTo(0, 0);
    ctx.stroke();
  } else if (clue.kind === 'reflection') {
    // Rippling mirror pool marker
    const glow = ctx.createRadialGradient(0, -10, 2, 0, -10, 32);
    glow.addColorStop(0, `rgba(233, 223, 255, ${pulse * 0.7})`);
    glow.addColorStop(1, 'rgba(139, 92, 246, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, -10, 32, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = inspected ? '#533E85' : '#E9DFFF';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(0, -4, 20, 7, 0, 0, Math.PI * 2);
    ctx.stroke();
  } else {
    // Ancient stone tablet / echo_stone inscription
    ctx.fillStyle = '#19112D';
    ctx.strokeStyle = inspected ? '#4B3973' : '#C4B5FD';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-14, 0);
    ctx.lineTo(-12, -34);
    ctx.arc(0, -34, 12, Math.PI, 0);
    ctx.lineTo(14, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = `rgba(233, 223, 255, ${pulse})`;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-5, -30);
    ctx.lineTo(5, -30);
    ctx.moveTo(-6, -22);
    ctx.lineTo(6, -22);
    ctx.moveTo(-4, -14);
    ctx.lineTo(4, -14);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawExitPortals(
  ctx: CanvasRenderingContext2D,
  room: RoomData,
  playerCx: number,
  playerCy: number,
  worldFlags: {
    defeatedBoss?: boolean;
    ruinsGateOpen?: boolean;
    cathedralGateOpen?: boolean;
  },
  time: number
): void {
  for (const ex of room.exits) {
    if (ex.id === 'exit_2_to_3' && !worldFlags.ruinsGateOpen) continue;
    if (ex.id === 'exit_5_to_6' && !worldFlags.cathedralGateOpen) continue;
    const exCx = ex.rect.x + ex.rect.w / 2;
    const exCy = ex.rect.y + ex.rect.h / 2;

    ctx.save();
    const mist = ctx.createRadialGradient(exCx, exCy, 6, exCx, exCy, Math.max(ex.rect.w, ex.rect.h) * 0.65);
    mist.addColorStop(0, 'rgba(233, 223, 255, 0.24)');
    mist.addColorStop(0.5, 'rgba(139, 92, 246, 0.14)');
    mist.addColorStop(1, 'rgba(8, 6, 16, 0)');
    ctx.fillStyle = mist;
    ctx.beginPath();
    ctx.arc(exCx, exCy, Math.max(ex.rect.w, ex.rect.h) * 0.65, 0, Math.PI * 2);
    ctx.fill();

    // Clear high-contrast directional doorway sign when Nox approaches
    const dist = Math.hypot(playerCx - exCx, playerCy - exCy);
    if (dist < 280 && ex.hint) {
      const alpha = Math.min(1, (280 - dist) / 110);
      const bob = Math.sin(time * 2.5) * 2.5;
      const label =
        ex.direction === 'left'
          ? `← ${ex.hint}`
          : ex.direction === 'right'
          ? `${ex.hint} →`
          : ex.direction === 'up'
          ? `↑ ${ex.hint}`
          : `↓ ${ex.hint}`;
      const labelX =
        ex.direction === 'left'
          ? ex.rect.x + 86
          : ex.direction === 'right'
          ? ex.rect.x - 76
          : exCx;
      const labelY =
        ex.direction === 'up'
          ? ex.rect.y + 82 + bob
          : ex.direction === 'down'
          ? ex.rect.y - 38 + bob
          : ex.rect.y + 42 + bob;

      ctx.globalAlpha = alpha;
      ctx.font = '600 14px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.shadowColor = 'rgba(4, 2, 10, 0.98)';
      ctx.shadowBlur = 10;
      ctx.fillStyle = '#F5F0FF';
      ctx.fillText(label, labelX, labelY);
    }
    ctx.restore();
  }
}

export function drawMovingPlatforms(
  ctx: CanvasRenderingContext2D,
  platforms: Array<{ x: number; y: number; w: number; h: number; kind?: 'vine' | 'floating' | 'lift' }>,
  time: number
): void {
  for (const p of platforms) {
    ctx.save();
    const isVine = p.kind === 'vine';
    const isLift = p.kind === 'lift';
    if (isLift) {
      ctx.strokeStyle = 'rgba(252, 211, 77, 0.32)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(p.x + 12, p.y - 260);
      ctx.lineTo(p.x + 12, p.y);
      ctx.moveTo(p.x + p.w - 12, p.y - 260);
      ctx.lineTo(p.x + p.w - 12, p.y);
      ctx.stroke();
    }
    const glow = ctx.createLinearGradient(p.x, p.y, p.x + p.w, p.y);
    glow.addColorStop(0, isVine ? '#163322' : isLift ? '#3B2816' : '#2B194D');
    glow.addColorStop(0.5, isVine ? '#2C6140' : isLift ? '#784A1E' : '#4C1D95');
    glow.addColorStop(1, isVine ? '#163322' : isLift ? '#3B2816' : '#2B194D');
    ctx.fillStyle = glow;
    ctx.strokeStyle = isVine ? '#6EE7B7' : isLift ? '#FCD34D' : '#C4B5FD';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(p.x, p.y, p.w, p.h, 6);
    ctx.fill();
    ctx.stroke();

    if (isVine) {
      ctx.fillStyle = '#4BA35C';
      ctx.fillRect(p.x + 6, p.y, p.w - 12, 4);
      ctx.strokeStyle = 'rgba(110, 231, 183, 0.55)';
      ctx.lineWidth = 1.8;
      for (let i = 18; i < p.w - 14; i += 28) {
        const sway = Math.sin(time * 2.5 + i) * 3;
        ctx.beginPath();
        ctx.moveTo(p.x + i, p.y + p.h);
        ctx.quadraticCurveTo(p.x + i + sway, p.y + p.h + 14, p.x + i + sway * 1.4, p.y + p.h + 26);
        ctx.stroke();
      }
    }
    ctx.restore();
  }
}

export function drawRootGates(
  ctx: CanvasRenderingContext2D,
  gates: Array<{ id: string; x: number; y: number; w: number; h: number; switchId: string; invert?: boolean }>,
  activeSwitchIds: string[],
  time: number
): void {
  for (const g of gates) {
    const toggled = activeSwitchIds.includes(g.switchId);
    const isSolid = g.invert ? toggled : !toggled;
    ctx.save();
    if (!isSolid) {
      // Retracted root gate silhouette
      ctx.globalAlpha = 0.22;
      ctx.strokeStyle = '#34D399';
      ctx.setLineDash([6, 6]);
      ctx.strokeRect(g.x, g.y, g.w, g.h);
      ctx.restore();
      continue;
    }

    ctx.fillStyle = '#0E2418';
    ctx.strokeStyle = '#4ADE80';
    ctx.lineWidth = 2.4;
    ctx.fillRect(g.x, g.y, g.w, g.h);
    ctx.strokeRect(g.x, g.y, g.w, g.h);

    // Interlaced living green thorny vines
    ctx.strokeStyle = '#86EFAC';
    ctx.lineWidth = 2;
    for (let yy = g.y + 12; yy < g.y + g.h - 10; yy += 24) {
      const wobble = Math.sin(time * 2 + yy * 0.1) * 3;
      ctx.beginPath();
      ctx.moveTo(g.x, yy);
      ctx.quadraticCurveTo(g.x + g.w / 2 + wobble, yy + 10, g.x + g.w, yy);
      ctx.stroke();
    }
    ctx.restore();
  }
}

export function drawRootSwitches(
  ctx: CanvasRenderingContext2D,
  switches: Array<{ id: string; x: number; y: number; label: string }>,
  activeSwitchIds: string[],
  time: number
): void {
  for (const sw of switches) {
    const active = activeSwitchIds.includes(sw.id);
    ctx.save();
    ctx.translate(sw.x, sw.y);
    const glow = ctx.createRadialGradient(0, -24, 3, 0, -24, 38);
    glow.addColorStop(0, active ? 'rgba(209, 250, 229, 0.9)' : 'rgba(74, 222, 128, 0.6)');
    glow.addColorStop(1, 'rgba(8, 24, 14, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, -24, 38, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#11261A';
    ctx.strokeStyle = active ? '#D1FAE5' : '#4ADE80';
    ctx.lineWidth = 2;
    ctx.fillRect(-10, -34, 20, 34);
    ctx.strokeRect(-10, -34, 20, 34);

    // Pulsing emerald root bulb
    ctx.fillStyle = active ? '#ECFDF5' : '#6EE7B7';
    ctx.beginPath();
    ctx.arc(0, -36 + Math.sin(time * 4) * 1.5, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

export function drawSoundChimeNodes(
  ctx: CanvasRenderingContext2D,
  nodes: Array<{ id: string; x: number; y: number; toneIndex: number; label: string }>,
  activeFlash: Record<string, number>,
  solved: boolean,
  time: number
): void {
  const romans = ['I', 'II', 'III', 'IV'];
  for (const n of nodes) {
    const flash = activeFlash[n.id] ?? 0;
    ctx.save();
    ctx.translate(n.x, n.y);
    const glowR = solved || flash > 0 ? 52 : 30;
    const glow = ctx.createRadialGradient(0, -34, 4, 0, -34, glowR);
    glow.addColorStop(0, flash > 0 ? 'rgba(255, 255, 255, 0.92)' : solved ? 'rgba(167, 243, 208, 0.78)' : 'rgba(110, 231, 183, 0.45)');
    glow.addColorStop(1, 'rgba(8, 24, 16, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, -34, glowR, 0, Math.PI * 2);
    ctx.fill();

    // Bell stand
    ctx.strokeStyle = '#3F8C5F';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-14, 0);
    ctx.lineTo(-14, -54);
    ctx.lineTo(14, -54);
    ctx.lineTo(14, 0);
    ctx.stroke();

    // Suspended harmonic crystal chime
    const swing = flash > 0 ? Math.sin(time * 28) * 4 : Math.sin(time * 2 + n.toneIndex) * 1.2;
    ctx.fillStyle = flash > 0 ? '#FFFFFF' : solved ? '#D1FAE5' : '#34D399';
    ctx.strokeStyle = '#ECFDF5';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(swing, -50);
    ctx.lineTo(10 + swing, -28);
    ctx.lineTo(swing, -16);
    ctx.lineTo(-10 + swing, -28);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.font = '700 13px "Cinzel", serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ECFDF5';
    ctx.fillText(romans[n.toneIndex - 1] ?? String(n.toneIndex), 0, -64);
    ctx.restore();
  }
}

export function drawWaterReflectionZones(
  ctx: CanvasRenderingContext2D,
  zones: Array<{ id: string; x: number; y: number; w: number; h: number; kind?: 'reflection' | 'acid' | 'submerged' }>,
  player: PlayerRenderState,
  time: number
): void {
  for (const z of zones) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(z.x, z.y, z.w, z.h);
    ctx.clip();

    const isAcid = z.kind === 'acid';
    const isSubmerged = z.kind === 'submerged';

    const waterGrad = ctx.createLinearGradient(z.x, z.y, z.x, z.y + z.h);
    if (isAcid) {
      waterGrad.addColorStop(0, 'rgba(74, 222, 128, 0.84)');
      waterGrad.addColorStop(0.5, 'rgba(21, 128, 61, 0.90)');
      waterGrad.addColorStop(1, 'rgba(5, 46, 22, 0.96)');
    } else if (isSubmerged) {
      waterGrad.addColorStop(0, 'rgba(20, 184, 166, 0.55)');
      waterGrad.addColorStop(1, 'rgba(6, 40, 52, 0.88)');
    } else {
      waterGrad.addColorStop(0, 'rgba(13, 74, 58, 0.65)');
      waterGrad.addColorStop(1, 'rgba(4, 22, 18, 0.90)');
    }
    ctx.fillStyle = waterGrad;
    ctx.fillRect(z.x, z.y, z.w, z.h);

    if (isAcid) {
      // Glowing cellular acid/spore caustics
      ctx.fillStyle = 'rgba(190, 242, 100, 0.45)';
      for (let bx = z.x + 24; bx < z.x + z.w - 20; bx += 54) {
        const by = z.y + 14 + Math.sin(time * 3 + bx * 0.05) * 6;
        ctx.beginPath();
        ctx.arc(bx, by, 4 + Math.sin(time * 4 + bx) * 2, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (isSubmerged) {
      // Diagonal underwater light rays & rising bubbles
      ctx.save();
      for (let rx = z.x + 60; rx < z.x + z.w - 40; rx += 190) {
        const shift = Math.sin(time * 0.8 + rx * 0.01) * 18;
        const rayGrad = ctx.createLinearGradient(rx + shift, z.y, rx - 40 + shift, z.y + z.h);
        rayGrad.addColorStop(0, 'rgba(94, 234, 212, 0.22)');
        rayGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.fillStyle = rayGrad;
        ctx.beginPath();
        ctx.moveTo(rx + shift - 22, z.y);
        ctx.lineTo(rx + shift + 22, z.y);
        ctx.lineTo(rx + shift + 75, z.y + z.h);
        ctx.lineTo(rx + shift - 55, z.y + z.h);
        ctx.closePath();
        ctx.fill();
      }
      ctx.fillStyle = 'rgba(186, 230, 253, 0.45)';
      for (let bx = z.x + 40; bx < z.x + z.w - 30; bx += 78) {
        const progress = ((time * 38 + bx * 0.7) % Math.max(80, z.h)) / Math.max(80, z.h);
        const by = z.y + z.h - progress * z.h;
        const bRadius = 2.2 + (bx % 3);
        ctx.beginPath();
        ctx.arc(bx + Math.sin(time * 3 + bx) * 6, by, bRadius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    } else if (!isSubmerged) {
      const px = player.x + player.w / 2;
      if (px >= z.x - 40 && px <= z.x + z.w + 40) {
        ctx.globalAlpha = 0.3 + 0.08 * Math.sin(time * 4);
        ctx.fillStyle = z.id === 'water_p1_lake' ? '#C4B5FD' : '#A7F3D0';
        const rx = px + Math.sin(time * 5) * 2;
        const ry = z.y + 22;
        ctx.beginPath();
        ctx.ellipse(rx, ry, 14, 19, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      if (z.id === 'water_p1_lake') {
        // Swimming golden & pale carp silhouettes + drifting lilac ripples in Lago das Memórias
        for (let f = 0; f < 4; f++) {
          const fx = z.x + ((time * (28 + f * 7) + f * 310) % Math.max(120, z.w - 40));
          const fy = z.y + 24 + (f % 3) * 14 + Math.sin(time * 3 + f) * 3;
          ctx.globalAlpha = 0.65;
          ctx.fillStyle = f % 2 === 0 ? '#FBBF24' : '#FDE68A';
          ctx.beginPath();
          ctx.ellipse(fx, fy, 11, 4.2, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          ctx.moveTo(fx - 10, fy);
          ctx.lineTo(fx - 17, fy - 4);
          ctx.lineTo(fx - 17, fy + 4);
          ctx.closePath();
          ctx.fill();
        }
      } else {
        ctx.globalAlpha = 0.38 + 0.14 * Math.sin(time * 2.4);
        ctx.font = '700 15px "Cinzel", serif';
        ctx.fillStyle = '#A7F3D0';
        ctx.textAlign = 'center';
        ctx.fillText('I  ·  III  ·  II  ·  IV', z.x + z.w * 0.5, z.y + 34);
      }
    }

    ctx.globalAlpha = 0.85;
    ctx.strokeStyle = isAcid ? '#BEF264' : isSubmerged ? '#5EEAD4' : '#6EE7B7';
    ctx.lineWidth = isAcid ? 2.4 : 1.8;
    ctx.beginPath();
    for (let xx = z.x; xx <= z.x + z.w; xx += 24) {
      const yy = z.y + 2 + Math.sin(time * (isAcid ? 4.2 : 3) + xx * 0.05) * 1.8;
      if (xx === z.x) ctx.moveTo(xx, yy);
      else ctx.lineTo(xx, yy);
    }
    ctx.stroke();
    ctx.restore();
  }
}

export function drawWhirlpools(
  ctx: CanvasRenderingContext2D,
  whirlpools: WhirlpoolZone[],
  currents: Array<{ id: string; x: number; y: number; w: number; h: number; vx: number; vy: number }>,
  time: number
): void {
  for (const c of currents) {
    ctx.save();
    ctx.strokeStyle = 'rgba(103, 232, 249, 0.36)';
    ctx.lineWidth = 2;
    const dirX = Math.sign(c.vx);
    for (let row = 0; row < 4; row++) {
      const sy = c.y + ((row + 0.5) / 4) * c.h;
      const offset = ((time * 95 * (dirX || 1)) % c.w + c.w) % c.w;
      const sx = c.x + offset;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(Math.min(c.x + c.w, sx + 48), sy + Math.sign(c.vy) * 6);
      ctx.stroke();
    }
    ctx.restore();
  }

  for (const w of whirlpools) {
    const fade = Math.min(1, w.life * 2);
    ctx.save();
    ctx.globalAlpha = fade * 0.82;
    const grad = ctx.createRadialGradient(w.x, w.y, 6, w.x, w.y, w.radius);
    grad.addColorStop(0, 'rgba(34, 211, 238, 0.55)');
    grad.addColorStop(0.65, 'rgba(59, 130, 246, 0.25)');
    grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(w.x, w.y, w.radius, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#67E8F9';
    ctx.lineWidth = 2.2;
    for (let ring = 1; ring <= 3; ring++) {
      const r = (w.radius * ring) / 3.4;
      const rot = time * (5.5 - ring) + ring;
      ctx.beginPath();
      ctx.arc(w.x, w.y, r, rot, rot + Math.PI * 1.35);
      ctx.stroke();
    }
    ctx.restore();
  }
}

export function drawWhisperCaption(
  ctx: CanvasRenderingContext2D,
  text: string,
  speaker: string | undefined,
  alpha: number,
  viewW: number
): void {
  if (!text || alpha <= 0.02) return;
  ctx.save();
  ctx.globalAlpha = Math.min(1, alpha);
  const cy = 118;
  ctx.font = 'italic 500 15px "Plus Jakarta Sans", sans-serif';
  const tw = Math.min(viewW - 120, Math.max(280, ctx.measureText(text).width + 48));
  const bx = viewW / 2 - tw / 2;

  ctx.fillStyle = 'rgba(8, 5, 18, 0.78)';
  ctx.strokeStyle = 'rgba(196, 181, 253, 0.45)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.roundRect(bx, cy - 22, tw, speaker ? 54 : 38, 6);
  ctx.fill();
  ctx.stroke();

  ctx.textAlign = 'center';
  if (speaker) {
    ctx.font = '600 11px "Cinzel", serif';
    ctx.fillStyle = '#C4B5FD';
    ctx.fillText(speaker.toUpperCase(), viewW / 2, cy - 4);
  }
  ctx.font = 'italic 500 14px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#F5F0FF';
  ctx.fillText(text, viewW / 2, speaker ? cy + 16 : cy + 3);
  ctx.restore();
}

export function drawMiralNpc(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  playerNear: boolean,
  time: number
): void {
  ctx.save();
  ctx.translate(x, y);
  const breathe = Math.sin(time * 2.2) * 1.5;
  const glow = ctx.createRadialGradient(0, -40, 6, 0, -40, 66);
  glow.addColorStop(0, 'rgba(233, 223, 255, 0.45)');
  glow.addColorStop(1, 'rgba(139, 92, 246, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, -40, 66, 0, Math.PI * 2);
  ctx.fill();

  // Flowing weaver's cloak
  ctx.fillStyle = '#1D123B';
  ctx.strokeStyle = '#A78BFA';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-22, 0);
  ctx.quadraticCurveTo(-18, -50 - breathe, 0, -58 - breathe);
  ctx.quadraticCurveTo(18, -50 - breathe, 22, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Silver veil & peaceful mask
  ctx.fillStyle = '#E9DFFF';
  ctx.beginPath();
  ctx.ellipse(0, -64 - breathe, 9, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#120B24';
  ctx.beginPath();
  ctx.arc(-3.5, -64 - breathe, 2.1, 0, Math.PI * 2);
  ctx.arc(3.5, -64 - breathe, 2.1, 0, Math.PI * 2);
  ctx.fill();

  // Orbiting glowing echo spools
  for (let i = 0; i < 3; i++) {
    const a = time * 1.8 + (i * Math.PI * 2) / 3;
    ctx.fillStyle = '#DDD6FE';
    ctx.beginPath();
    ctx.arc(Math.cos(a) * 26, -38 + Math.sin(a) * 10, 2.8, 0, Math.PI * 2);
    ctx.fill();
  }

  const bob = Math.sin(time * 2.8) * 3.5;
  ctx.fillStyle = '#100A20';
  ctx.strokeStyle = playerNear ? '#E9DFFF' : '#8B5CF6';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(-18, -110 + bob, 36, 20, 10);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#E9DFFF';
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    ctx.arc(i * 7, -100 + bob, 2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawAbyssPillar(ctx: CanvasRenderingContext2D, p: AbyssPillar): void {
  ctx.save();
  const isRoot = p.variant === 'root';
  if (p.warnTimer > 0) {
    const alpha = 0.4 + 0.5 * Math.sin(p.warnTimer * 22);
    ctx.strokeStyle = isRoot ? `rgba(216, 180, 254, ${alpha})` : `rgba(233, 223, 255, ${alpha})`;
    ctx.fillStyle = isRoot ? `rgba(126, 34, 206, ${alpha * 0.4})` : `rgba(139, 92, 246, ${alpha * 0.35})`;
    ctx.lineWidth = 2;
    ctx.fillRect(p.x, p.y + p.h - 14, p.w, 14);
    ctx.strokeRect(p.x, p.y + p.h - 14, p.w, 14);
  } else if (p.activeTimer > 0) {
    if (isRoot) {
      // Jagged thorny root spike eruption
      ctx.fillStyle = '#2E1065';
      ctx.strokeStyle = '#E9DFFF';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y + p.h);
      ctx.lineTo(p.x + p.w * 0.35, p.y + 18);
      ctx.lineTo(p.x + p.w * 0.5, p.y);
      ctx.lineTo(p.x + p.w * 0.65, p.y + 20);
      ctx.lineTo(p.x + p.w, p.y + p.h);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else {
      const grad = ctx.createLinearGradient(p.x, p.y, p.x + p.w, p.y);
      grad.addColorStop(0, 'rgba(139, 92, 246, 0.15)');
      grad.addColorStop(0.5, 'rgba(233, 223, 255, 0.92)');
      grad.addColorStop(1, 'rgba(139, 92, 246, 0.15)');
      ctx.fillStyle = grad;
      ctx.fillRect(p.x, p.y, p.w, p.h);
      ctx.strokeStyle = '#C4B5FD';
      ctx.lineWidth = 2;
      ctx.strokeRect(p.x + 2, p.y, p.w - 4, p.h);
    }
  }
  ctx.restore();
}

export function drawBouncyMushrooms(
  ctx: CanvasRenderingContext2D,
  mushrooms: Array<{ id: string; x: number; y: number; w?: number; color?: string }>,
  bounceTimers: Record<string, number>,
  time: number
): void {
  for (const m of mushrooms) {
    const w = m.w ?? 64;
    const bounce = bounceTimers[m.id] ?? 0;
    const squishY = bounce > 0 ? Math.sin(bounce * 26) * 6 : 0;
    const col = m.color ?? '#A78BFA';
    ctx.save();
    ctx.translate(m.x, m.y);
    const glow = ctx.createRadialGradient(0, -18, 4, 0, -18, w * 0.78);
    glow.addColorStop(0, `${col}66`);
    glow.addColorStop(1, 'rgba(8, 6, 16, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, -18, w * 0.78, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#241838';
    ctx.fillRect(-9, -18 + squishY * 0.4, 18, 18 - squishY * 0.4);

    ctx.fillStyle = col;
    ctx.strokeStyle = '#ECFDF5';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, -18 + squishY, w / 2, 13 - squishY * 0.4, 0, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#FFFFFF';
    ctx.globalAlpha = 0.75 + 0.2 * Math.sin(time * 4 + m.x);
    ctx.beginPath();
    ctx.arc(-w * 0.18, -23 + squishY, 3, 0, Math.PI * 2);
    ctx.arc(w * 0.14, -25 + squishY, 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

export function drawSwayPlants(
  ctx: CanvasRenderingContext2D,
  plants: Array<{ x: number; y: number; h?: number; kind?: 'fern' | 'vine' | 'spore_reed' }>,
  playerX: number,
  playerY: number,
  time: number
): void {
  for (const p of plants) {
    const h = p.h ?? 58;
    const dx = playerX - p.x;
    const dy = playerY - (p.y - h * 0.5);
    const near = Math.abs(dx) < 62 && Math.abs(dy) < 70;
    const push = near ? (dx >= 0 ? -1 : 1) * (1 - Math.abs(dx) / 62) * 20 : 0;
    const sway = Math.sin(time * 2.4 + p.x * 0.04) * 5 + push;

    ctx.save();
    ctx.strokeStyle = p.kind === 'spore_reed' ? '#6EE7B7' : p.kind === 'vine' ? '#8B5CF6' : '#4ADE80';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    for (let b = -1; b <= 1; b++) {
      ctx.beginPath();
      ctx.moveTo(p.x + b * 6, p.y);
      ctx.quadraticCurveTo(p.x + b * 10 + sway * 0.5, p.y - h * 0.55, p.x + b * 14 + sway, p.y - h + Math.abs(b) * 8);
      ctx.stroke();
    }
    if (p.kind === 'spore_reed') {
      ctx.fillStyle = '#D9F99D';
      ctx.beginPath();
      ctx.arc(p.x + sway, p.y - h, 3.6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}

export function drawDestructibles(
  ctx: CanvasRenderingContext2D,
  props: Array<{ id: string; x: number; y: number; w: number; h: number; kind: 'cage' | 'urn' | 'spore_pod' }>,
  brokenIds: string[],
  time: number
): void {
  for (const d of props) {
    if (brokenIds.includes(d.id)) continue;
    ctx.save();
    if (d.kind === 'cage') {
      ctx.strokeStyle = '#64748B';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(d.x + d.w / 2, d.y - 60);
      ctx.lineTo(d.x + d.w / 2, d.y);
      ctx.stroke();
      ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
      ctx.strokeStyle = '#94A3B8';
      ctx.fillRect(d.x, d.y, d.w, d.h);
      ctx.strokeRect(d.x, d.y, d.w, d.h);
    } else if (d.kind === 'spore_pod') {
      const pulse = 1 + 0.06 * Math.sin(time * 4 + d.x);
      ctx.fillStyle = '#14532D';
      ctx.strokeStyle = '#86EFAC';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(d.x + d.w / 2, d.y + d.h / 2, (d.w / 2) * pulse, (d.h / 2) * pulse, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.fillStyle = '#2A1D42';
      ctx.strokeStyle = '#A78BFA';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(d.x + 4, d.y + 8, d.w - 8, d.h - 8, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillRect(d.x + 7, d.y, d.w - 14, 10);
    }
    ctx.restore();
  }
}

export function drawShortcutGates(
  ctx: CanvasRenderingContext2D,
  shortcuts: Array<{ id: string; x: number; y: number; w: number; h: number; flag: string; switchX: number; switchY: number; label: string }>,
  unlockedFlags: Record<string, boolean>,
  time: number
): void {
  for (const s of shortcuts) {
    const open = Boolean(unlockedFlags[s.flag]);
    ctx.save();
    // Switch lever
    ctx.fillStyle = '#1D1433';
    ctx.strokeStyle = open ? '#6EE7B7' : '#FCD34D';
    ctx.lineWidth = 2;
    ctx.fillRect(s.switchX - 10, s.switchY - 14, 20, 14);
    ctx.strokeRect(s.switchX - 10, s.switchY - 14, 20, 14);
    ctx.beginPath();
    ctx.moveTo(s.switchX, s.switchY - 14);
    ctx.lineTo(s.switchX + (open ? 12 : -12), s.switchY - 36);
    ctx.stroke();

    if (!open) {
      ctx.fillStyle = 'rgba(20, 12, 38, 0.9)';
      ctx.strokeStyle = '#FCD34D';
      ctx.lineWidth = 2.4;
      ctx.fillRect(s.x, s.y, s.w, s.h);
      ctx.strokeRect(s.x, s.y, s.w, s.h);
      ctx.globalAlpha = 0.5 + 0.3 * Math.sin(time * 3);
      ctx.fillStyle = '#FCD34D';
      ctx.font = '600 10px "Cinzel", serif';
      ctx.textAlign = 'center';
      ctx.fillText('ATALHO SELADO', s.x + s.w / 2, s.y + s.h / 2 + 4);
    }
    ctx.restore();
  }
}

export function drawVesperaNpc(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  playerNear: boolean,
  time: number
): void {
  ctx.save();
  ctx.translate(x, y);
  const breathe = Math.sin(time * 2) * 1.4;
  const glow = ctx.createRadialGradient(0, -40, 6, 0, -40, 64);
  glow.addColorStop(0, 'rgba(94, 234, 212, 0.45)');
  glow.addColorStop(1, 'rgba(13, 148, 136, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, -40, 64, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#0B242B';
  ctx.strokeStyle = '#2DD4BF';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-21, 0);
  ctx.quadraticCurveTo(-17, -50 - breathe, 0, -58 - breathe);
  ctx.quadraticCurveTo(17, -50 - breathe, 21, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#CCFBF1';
  ctx.beginPath();
  ctx.ellipse(0, -64 - breathe, 9, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#092229';
  ctx.beginPath();
  ctx.arc(-3.5, -64 - breathe, 2, 0, Math.PI * 2);
  ctx.arc(3.5, -64 - breathe, 2, 0, Math.PI * 2);
  ctx.fill();

  const bob = Math.sin(time * 2.8) * 3.5;
  ctx.fillStyle = '#091A21';
  ctx.strokeStyle = playerNear ? '#CCFBF1' : '#2DD4BF';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(-18, -110 + bob, 36, 20, 10);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#CCFBF1';
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    ctx.arc(i * 7, -100 + bob, 2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawKaelNpc(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  playerNear: boolean,
  time: number
): void {
  ctx.save();
  ctx.translate(x, y);
  const breathe = Math.sin(time * 2.2) * 1.3;
  const glow = ctx.createRadialGradient(0, -40, 6, 0, -40, 64);
  glow.addColorStop(0, 'rgba(251, 191, 36, 0.42)');
  glow.addColorStop(1, 'rgba(180, 83, 9, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, -40, 64, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#241813';
  ctx.strokeStyle = '#F59E0B';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-24, 0);
  ctx.lineTo(-19, -56 - breathe);
  ctx.lineTo(19, -56 - breathe);
  ctx.lineTo(24, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#FDE68A';
  ctx.beginPath();
  ctx.roundRect(-10, -76 - breathe, 20, 22, 6);
  ctx.fill();
  ctx.fillStyle = '#1C1410';
  ctx.fillRect(-7, -68 - breathe, 14, 4);

  const bob = Math.sin(time * 2.8) * 3.5;
  ctx.fillStyle = '#18110E';
  ctx.strokeStyle = playerNear ? '#FEF3C7' : '#F59E0B';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(-18, -110 + bob, 36, 20, 10);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FEF3C7';
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    ctx.arc(i * 7, -100 + bob, 2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawTrissNpc(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  playerNear: boolean,
  time: number
): void {
  ctx.save();
  ctx.translate(x, y);
  const breathe = Math.sin(time * 2.1) * 1.4;
  // Crimson-gold & violet sorceress aura
  const glow = ctx.createRadialGradient(0, -44, 6, 0, -44, 72);
  glow.addColorStop(0, 'rgba(245, 158, 11, 0.28)');
  glow.addColorStop(0.5, 'rgba(168, 85, 247, 0.24)');
  glow.addColorStop(1, 'rgba(8, 6, 16, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, -44, 72, 0, Math.PI * 2);
  ctx.fill();

  // Flowing dark-violet, emerald-hem & crimson-lined sorceress cloak
  const cloakGrad = ctx.createLinearGradient(-28, -56, 28, 0);
  cloakGrad.addColorStop(0, '#7F1D1D');
  cloakGrad.addColorStop(0.5, '#3B0764');
  cloakGrad.addColorStop(1, '#0F766E');
  ctx.fillStyle = cloakGrad;
  ctx.strokeStyle = '#FACC15';
  ctx.lineWidth = 1.9;
  ctx.beginPath();
  ctx.moveTo(-29, 0);
  ctx.quadraticCurveTo(-22, -48 - breathe, -9, -58 - breathe);
  ctx.lineTo(9, -58 - breathe);
  ctx.quadraticCurveTo(22, -48 - breathe, 29, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Ornate black & gold-embroidered bodice
  ctx.fillStyle = '#140C1C';
  ctx.strokeStyle = '#EAB308';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-10, -28 - breathe);
  ctx.lineTo(-8, -56 - breathe);
  ctx.lineTo(8, -56 - breathe);
  ctx.lineTo(10, -28 - breathe);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Gold belt & violet gem pendant
  ctx.strokeStyle = '#FACC15';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-10, -34 - breathe);
  ctx.lineTo(10, -34 - breathe);
  ctx.stroke();
  ctx.fillStyle = '#C084FC';
  ctx.beginPath();
  ctx.arc(0, -51 - breathe, 2.5, 0, Math.PI * 2);
  ctx.fill();

  // Fiery golden-orange curly cascading hair behind face
  const hairGrad = ctx.createLinearGradient(-15, -80, 15, -45);
  hairGrad.addColorStop(0, '#F59E0B');
  hairGrad.addColorStop(0.55, '#EA580C');
  hairGrad.addColorStop(1, '#9A3412');
  ctx.fillStyle = hairGrad;
  ctx.strokeStyle = '#FDBA74';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.ellipse(0, -64 - breathe, 15.5, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Porcelain face, emerald eyes & crimson lips
  ctx.fillStyle = '#FCE7D6';
  ctx.beginPath();
  ctx.ellipse(0, -65 - breathe, 8.2, 10.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#10B981';
  ctx.beginPath();
  ctx.arc(-3.1, -65.5 - breathe, 2.1, 0, Math.PI * 2);
  ctx.arc(3.1, -65.5 - breathe, 2.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#DC2626';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-2.5, -59.5 - breathe);
  ctx.quadraticCurveTo(0, -58 - breathe, 2.5, -59.5 - breathe);
  ctx.stroke();

  // Floating ember-magenta & amethyst magic spark above extended hand
  const orbY = -44 + Math.sin(time * 4) * 3.5;
  ctx.fillStyle = '#F0ABFC';
  ctx.shadowColor = '#F59E0B';
  ctx.shadowBlur = 12;
  ctx.beginPath();
  ctx.arc(-22, orbY, 4.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;

  const bob = Math.sin(time * 2.8) * 3.5;
  ctx.fillStyle = '#160B18';
  ctx.strokeStyle = playerNear ? '#FDE68A' : '#F59E0B';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(-18, -114 + bob, 36, 20, 10);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FDE68A';
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    ctx.arc(i * 7, -104 + bob, 2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawKuroNpc(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  playerNear: boolean,
  time: number
): void {
  ctx.save();
  ctx.translate(x, y);
  const breathe = Math.sin(time * 2.3) * 1.4;
  // All-purple shadow merchant aura
  const glow = ctx.createRadialGradient(0, -40, 6, 0, -40, 66);
  glow.addColorStop(0, 'rgba(168, 85, 247, 0.45)');
  glow.addColorStop(1, 'rgba(88, 28, 135, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, -40, 66, 0, Math.PI * 2);
  ctx.fill();

  // Heavy relic backpack strapped behind Kuro
  ctx.fillStyle = '#2E1065';
  ctx.strokeStyle = '#C084FC';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(-25, -52 - breathe, 18, 32, 5);
  ctx.fill();
  ctx.stroke();

  // Purple ninja cloak & tunic
  ctx.fillStyle = '#3B0764';
  ctx.strokeStyle = '#A855F7';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-20, 0);
  ctx.lineTo(-14, -55 - breathe);
  ctx.lineTo(14, -55 - breathe);
  ctx.lineTo(20, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Purple ninja hood & mask
  ctx.fillStyle = '#4C1D95';
  ctx.beginPath();
  ctx.arc(0, -64 - breathe, 12.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#1E0B3B';
  ctx.fillRect(-10, -64 - breathe, 20, 10);

  // Glowing purple ninja eyes
  ctx.fillStyle = '#F5D0FE';
  ctx.shadowColor = '#D946EF';
  ctx.shadowBlur = 8;
  ctx.beginPath();
  ctx.ellipse(-4, -67 - breathe, 2.4, 1.8, 0.15, 0, Math.PI * 2);
  ctx.ellipse(4, -67 - breathe, 2.4, 1.8, -0.15, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;

  const bob = Math.sin(time * 2.8) * 3.5;
  ctx.fillStyle = '#140826';
  ctx.strokeStyle = playerNear ? '#F5D0FE' : '#A855F7';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(-18, -110 + bob, 36, 20, 10);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#E9DFFF';
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    ctx.arc(i * 7, -100 + bob, 2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
