import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { audioEngine } from '../game/audio';
import { pollGamepadState } from '../game/controls';
import { getT } from '../game/i18n';
import { GameOptions, SavedProgress } from '../game/types';
import { WORLD_ROOMS } from '../game/worldData';
import { AchievementsModal } from './AchievementsModal';
import { EchoesPointerArrow } from './EchoesOrnament';
import { SettingsModal } from './SettingsModal';

export type MenuModalType = 'NONE' | 'OPTIONS' | 'ACHIEVEMENTS';

interface MainMenuProps {
  existingSave: SavedProgress | null;
  options: GameOptions;
  unlockedAchievements: string[];
  suspended?: boolean;
  onStartNew: () => void;
  onContinue: () => void;
  onUpdateOptions: (next: GameOptions) => void;
  onOpenCalibration: (mode: 'scale' | 'brightness') => void;
  onResetSave: () => void;
}

interface MenuItem {
  id: 'start' | 'continue' | 'options' | 'achievements';
  label: string;
  disabled?: boolean;
  subtitle?: string;
}

const TitleOrnamentTop: React.FC = () => (
  <svg viewBox="0 0 360 54" fill="none" className="mx-auto w-72 sm:w-96 text-[#E9DFFF]/85" aria-hidden="true">
    <path d="M180 6 L186 15 L180 24 L174 15 Z" fill="#E9DFFF" fillOpacity="0.9" />
    <path
      d="M168 15 C140 15, 132 34, 96 34 C72 34, 58 22, 34 26 C18 28, 12 38, 4 40"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
    />
    <path
      d="M192 15 C220 15, 228 34, 264 34 C288 34, 302 22, 326 26 C342 28, 348 38, 356 40"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
    />
    <path
      d="M148 22 C136 10, 118 10, 112 20 C108 26, 116 30, 122 25"
      stroke="#C4B5FD"
      strokeWidth="1.1"
      strokeLinecap="round"
    />
    <path
      d="M212 22 C224 10, 242 10, 248 20 C252 26, 244 30, 238 25"
      stroke="#C4B5FD"
      strokeWidth="1.1"
      strokeLinecap="round"
    />
    <circle cx="96" cy="34" r="2.2" fill="#C4B5FD" />
    <circle cx="264" cy="34" r="2.2" fill="#C4B5FD" />
  </svg>
);

const TitleOrnamentBottom: React.FC = () => (
  <svg viewBox="0 0 360 32" fill="none" className="mx-auto w-64 sm:w-80 text-[#E9DFFF]/75" aria-hidden="true">
    <path d="M24 16 L160 16 M200 16 L336 16" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    <path d="M180 7 L190 16 L180 25 L170 16 Z" stroke="#E9DFFF" strokeWidth="1.3" fill="#24143E" />
    <path
      d="M120 16 C132 6, 146 6, 154 16 M240 16 C228 6, 214 6, 206 16"
      stroke="#C4B5FD"
      strokeWidth="1"
      strokeLinecap="round"
    />
  </svg>
);

export const MainMenu: React.FC<MainMenuProps> = ({
  existingSave,
  options,
  unlockedAchievements,
  suspended = false,
  onStartNew,
  onContinue,
  onUpdateOptions,
  onOpenCalibration,
  onResetSave,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const grainPatternRef = useRef<CanvasPattern | null>(null);
  const [selectedIdx, setSelectedIdx] = useState(existingSave ? 1 : 0);
  const [modal, setModal] = useState<MenuModalType>('NONE');
  const tr = getT(options.language).mainMenu;

  const items: MenuItem[] = [
    { id: 'start', label: tr.startGame },
    {
      id: 'continue',
      label: tr.continue,
      disabled: !existingSave,
      subtitle: existingSave
        ? `${WORLD_ROOMS[existingSave.roomId]?.name ?? 'Vale dos Esquecidos'} · ${existingSave.fragments} ${tr.fragments}`
        : tr.noSave,
    },
    { id: 'options', label: tr.options },
    { id: 'achievements', label: tr.achievements },
  ];

  // Rich animated subterranean cavern canvas with volumetric shafts, embers, spectral moths, swaying chains & Nox
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const particles = Array.from({ length: 82 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.9 + (i % 4) * 0.75,
      vy: -(0.012 + Math.random() * 0.028),
      vx: (Math.random() - 0.5) * 0.009,
      phase: Math.random() * Math.PI * 2,
      isEmber: i % 3 === 0,
    }));

    const embers = Array.from({ length: 34 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      len: 8 + (i % 5) * 4,
      vy: -(0.065 + Math.random() * 0.085),
      vx: (Math.random() - 0.45) * 0.025,
      phase: Math.random() * Math.PI * 2,
    }));

    const moths = Array.from({ length: 5 }, (_, i) => ({
      baseX: 0.16 + i * 0.17,
      baseY: 0.24 + (i % 2) * 0.16,
      speed: 0.65 + i * 0.14,
      phase: i * 1.7,
    }));

    const wisps = Array.from({ length: 6 }, (_, i) => ({
      x: 0.1 + i * 0.16,
      y: 0.4 + (i % 2) * 0.2,
      speed: 0.24 + i * 0.07,
      phase: i * 1.4,
    }));

    let raf = 0;
    const start = performance.now();

    const render = (now: number) => {
      raf = requestAnimationFrame(render);
      const t = (now - start) / 1000;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }

      const particleMult =
        options.particleIntensity === 'low'
          ? 0.4
          : options.particleIntensity === 'medium'
          ? 0.7
          : options.particleIntensity === 'ultra'
          ? 1.25
          : 1;

      ctx.save();
      ctx.scale(dpr, dpr);

      // Deep subterranean radial backdrop
      const bg = ctx.createRadialGradient(
        w * 0.5,
        h * 0.24,
        20,
        w * 0.5,
        h * 0.52,
        Math.max(w, h) * 0.88
      );
      bg.addColorStop(0, '#241447');
      bg.addColorStop(0.42, '#100921');
      bg.addColorStop(1, '#05030A');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Distant ruined cathedral rose window & towering silhouettes
      ctx.save();
      ctx.strokeStyle = 'rgba(167, 139, 250, 0.11)';
      ctx.lineWidth = 1.6;
      const rwX = w * 0.5;
      const rwY = h * 0.34;
      const rwR = Math.min(w, h) * 0.21;
      ctx.beginPath();
      ctx.arc(rwX, rwY, rwR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(rwX, rwY, rwR * 0.72, 0, Math.PI * 2);
      ctx.stroke();
      for (let s = 0; s < 8; s++) {
        const ang = (s / 8) * Math.PI * 2 + t * 0.025;
        ctx.beginPath();
        ctx.moveTo(rwX + Math.cos(ang) * rwR * 0.2, rwY + Math.sin(ang) * rwR * 0.2);
        ctx.lineTo(rwX + Math.cos(ang) * rwR, rwY + Math.sin(ang) * rwR);
        ctx.stroke();
      }
      ctx.restore();

      // Flanking gothic arches & pulsing arcane runes
      [0.2, 0.8].forEach((rx, idx) => {
        const ax = w * rx;
        ctx.strokeStyle = 'rgba(139, 92, 246, 0.15)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(ax - 74, h);
        ctx.lineTo(ax - 74, h * 0.43);
        ctx.quadraticCurveTo(ax, h * 0.2, ax + 74, h * 0.43);
        ctx.lineTo(ax + 74, h);
        ctx.stroke();

        // Subtle glowing diamond rune inside each arch pillar
        const runePulse = 0.28 + 0.22 * Math.sin(t * 2.1 + idx * 1.9);
        ctx.fillStyle = `rgba(196, 181, 253, ${runePulse})`;
        ctx.beginPath();
        ctx.moveTo(ax - 74, h * 0.56 - 7);
        ctx.lineTo(ax - 69, h * 0.56);
        ctx.lineTo(ax - 74, h * 0.56 + 7);
        ctx.lineTo(ax - 79, h * 0.56);
        ctx.closePath();
        ctx.fill();
      });

      // Curved subterranean cavern stalactites
      ctx.fillStyle = '#070410';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      for (let i = 0; i <= 10; i++) {
        const sx = (i / 10) * w;
        const depth = 38 + Math.sin(i * 1.85) * 32;
        ctx.quadraticCurveTo(sx - w * 0.04, depth * 0.6, sx, depth);
      }
      ctx.lineTo(w, 0);
      ctx.closePath();
      ctx.fill();

      // Slowly swaying abyssal chains hanging from ceiling
      [0.11, 0.31, 0.69, 0.89].forEach((cxRatio, idx) => {
        const baseX = w * cxRatio;
        const sway = Math.sin(t * 0.9 + idx * 1.4) * 9;
        const chainLen = h * (0.2 + (idx % 2) * 0.08);
        ctx.strokeStyle = 'rgba(196, 181, 253, 0.16)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(baseX, 0);
        ctx.quadraticCurveTo(baseX + sway * 0.5, chainLen * 0.5, baseX + sway, chainLen);
        ctx.stroke();

        ctx.fillStyle = 'rgba(233, 223, 255, 0.3)';
        ctx.beginPath();
        ctx.arc(baseX + sway, chainLen + 4, 3, 0, Math.PI * 2);
        ctx.fill();
      });

      // Volumetric abyssal light shafts & breathing sanctuary glow pools
      if (options.volumetricLight) {
        ctx.save();
        ctx.globalCompositeOperation = 'screen';

        const beamConfigs = [
          { x: w * 0.34, width: w * 0.13, drift: 0.4, alpha: 0.07 },
          { x: w * 0.5, width: w * 0.19, drift: 0.28, alpha: 0.1 },
          { x: w * 0.67, width: w * 0.12, drift: 0.46, alpha: 0.065 },
        ];
        beamConfigs.forEach((b, idx) => {
          const offset = Math.sin(t * b.drift + idx) * 24;
          const beamGrad = ctx.createLinearGradient(b.x + offset, 0, b.x - 60 + offset, h);
          beamGrad.addColorStop(0, `rgba(233, 223, 255, ${b.alpha})`);
          beamGrad.addColorStop(0.55, `rgba(139, 92, 246, ${b.alpha * 0.48})`);
          beamGrad.addColorStop(1, 'rgba(8, 6, 16, 0)');
          ctx.fillStyle = beamGrad;
          ctx.beginPath();
          ctx.moveTo(b.x - b.width * 0.35 + offset, 0);
          ctx.lineTo(b.x + b.width * 0.35 + offset, 0);
          ctx.lineTo(b.x + b.width * 0.9 + offset - 70, h);
          ctx.lineTo(b.x - b.width * 0.9 + offset - 70, h);
          ctx.closePath();
          ctx.fill();
        });

        const pools = [
          { x: w * 0.28, y: h * 0.34, r: h * 0.52, alpha: 0.12 },
          { x: w * 0.5, y: h * 0.28, r: h * 0.66, alpha: 0.19 },
          { x: w * 0.72, y: h * 0.36, r: h * 0.5, alpha: 0.11 },
        ];
        pools.forEach((p, idx) => {
          const driftX = Math.sin(t * 0.32 + idx) * 20;
          const driftY = Math.cos(t * 0.24 + idx) * 12;
          const glow = ctx.createRadialGradient(
            p.x + driftX,
            p.y + driftY,
            10,
            p.x + driftX,
            p.y + driftY,
            p.r
          );
          glow.addColorStop(0, `rgba(233, 223, 255, ${p.alpha})`);
          glow.addColorStop(0.42, `rgba(139, 92, 246, ${p.alpha * 0.52})`);
          glow.addColorStop(1, 'rgba(8, 6, 16, 0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(p.x + driftX, p.y + driftY, p.r, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.restore();
      }

      // Drifting abyssal wisps
      for (const wp of wisps) {
        const wx = wp.x * w + Math.sin(t * wp.speed + wp.phase) * 58;
        const wy = wp.y * h + Math.cos(t * wp.speed * 0.8 + wp.phase) * 28;
        const wGlow = ctx.createRadialGradient(wx, wy, 4, wx, wy, 78);
        wGlow.addColorStop(0, 'rgba(55, 29, 96, 0.55)');
        wGlow.addColorStop(1, 'rgba(8, 6, 16, 0)');
        ctx.fillStyle = wGlow;
        ctx.beginPath();
        ctx.arc(wx, wy, 78, 0, Math.PI * 2);
        ctx.fill();
      }

      // Spectral moths fluttering gently in upper arches
      for (const m of moths) {
        const mx = m.baseX * w + Math.sin(t * m.speed + m.phase) * 44;
        const my = m.baseY * h + Math.cos(t * m.speed * 1.3 + m.phase) * 24;
        const flap = 0.4 + 0.6 * Math.abs(Math.sin(t * 9.5 + m.phase));
        ctx.save();
        ctx.translate(mx, my);
        ctx.fillStyle = 'rgba(233, 223, 255, 0.55)';
        ctx.beginPath();
        ctx.ellipse(-3.5, 0, 4 * flap, 2.2, -0.35, 0, Math.PI * 2);
        ctx.ellipse(3.5, 0, 4 * flap, 2.2, 0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Rising luminous abyssal embers with directional streaks
      const emberCount = Math.min(embers.length, Math.round(embers.length * particleMult));
      for (let i = 0; i < emberCount; i++) {
        const em = embers[i];
        em.y += em.vy * 0.016;
        em.x += em.vx * 0.016 + Math.sin(t * 2 + em.phase) * 0.0005;
        if (em.y < -0.06) {
          em.y = 1.04;
          em.x = Math.random();
        }
        const ex = em.x * w;
        const ey = em.y * h;
        const alpha = 0.35 + 0.4 * Math.sin(t * 4 + em.phase);
        ctx.save();
        ctx.strokeStyle = i % 2 === 0 ? `rgba(216, 180, 254, ${alpha})` : `rgba(244, 114, 182, ${alpha * 0.72})`;
        ctx.lineWidth = 1.5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(ex, ey);
        ctx.lineTo(ex - em.vx * 110, ey - em.vy * em.len * 1.9);
        ctx.stroke();
        ctx.restore();
      }

      // Bottom rocky cavern floor silhouette
      ctx.fillStyle = '#05030A';
      ctx.beginPath();
      ctx.moveTo(0, h);
      ctx.lineTo(0, h - 75);
      ctx.quadraticCurveTo(w * 0.25, h - 108, w * 0.5, h - 76);
      ctx.quadraticCurveTo(w * 0.78, h - 46, w, h - 92);
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();

      // Subtle glowing crystals along bottom ledges
      const crystalSpots = [w * 0.14, w * 0.85];
      crystalSpots.forEach((cx, idx) => {
        const cy = idx === 0 ? h - 86 : h - 72;
        const pulse = 0.9 + Math.sin(t * 2.4 + idx) * 0.12;
        const cg = ctx.createRadialGradient(cx, cy - 12, 2, cx, cy - 12, 62 * pulse);
        cg.addColorStop(0, 'rgba(196, 181, 253, 0.62)');
        cg.addColorStop(0.5, 'rgba(139, 92, 246, 0.24)');
        cg.addColorStop(1, 'rgba(8, 6, 16, 0)');
        ctx.fillStyle = cg;
        ctx.beginPath();
        ctx.arc(cx, cy - 12, 62 * pulse, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#8B5CF6';
        ctx.beginPath();
        ctx.moveTo(cx - 8, cy);
        ctx.lineTo(cx, cy - 28);
        ctx.lineTo(cx + 8, cy);
        ctx.closePath();
        ctx.fill();
      });

      // Nox silhouette standing quietly on the left ledge with animated cloak & swaying lantern
      const nx = w * 0.19;
      const ny = h - 88;
      const cloakWave = Math.sin(t * 2.3) * 3.5;
      const lanternSwayX = Math.sin(t * 2.1) * 2.5;
      const lanternPulse = 1 + Math.sin(t * 3.1) * 0.1;

      const lx = nx + 24 + lanternSwayX;
      const ly = ny - 22;
      const lGlow = ctx.createRadialGradient(lx, ly, 2, lx, ly, 68 * lanternPulse);
      lGlow.addColorStop(0, 'rgba(245, 240, 255, 0.95)');
      lGlow.addColorStop(0.35, 'rgba(167, 139, 250, 0.42)');
      lGlow.addColorStop(1, 'rgba(8, 6, 16, 0)');
      ctx.fillStyle = lGlow;
      ctx.beginPath();
      ctx.arc(lx, ly, 68 * lanternPulse, 0, Math.PI * 2);
      ctx.fill();

      // Tiny swaying lantern casing
      ctx.strokeStyle = '#C4B5FD';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(nx + 13, ny - 32);
      ctx.lineTo(lx, ly - 5);
      ctx.stroke();
      ctx.fillStyle = '#F5F0FF';
      ctx.beginPath();
      ctx.arc(lx, ly, 3.2, 0, Math.PI * 2);
      ctx.fill();

      // Nox dark cloak & pointed hood silhouette with gentle wind sway
      ctx.fillStyle = '#090612';
      ctx.strokeStyle = '#4B3678';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(nx - 15 - cloakWave * 0.6, ny);
      ctx.lineTo(nx - 12, ny - 34);
      ctx.quadraticCurveTo(nx - 14, ny - 54, nx, ny - 58);
      ctx.lineTo(nx - 19 - cloakWave * 0.4, ny - 52);
      ctx.quadraticCurveTo(nx + 12, ny - 46, nx + 14, ny - 28);
      ctx.lineTo(nx + 13, ny);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Nox glowing eyes
      ctx.fillStyle = '#E9DFFF';
      ctx.beginPath();
      ctx.ellipse(nx + 2, ny - 42, 2.2, 4, 0, 0, Math.PI * 2);
      ctx.ellipse(nx + 8, ny - 42, 2.2, 4, 0, 0, Math.PI * 2);
      ctx.fill();

      // Drifting luminous memory dust particles
      const activeCount = Math.min(particles.length, Math.round(particles.length * particleMult));
      for (let i = 0; i < activeCount; i++) {
        const p = particles[i];
        p.y += p.vy * 0.016;
        p.x += p.vx * 0.016 + Math.sin(t + p.phase) * 0.0003;
        if (p.y < -0.05) {
          p.y = 1.05;
          p.x = Math.random();
        }
        const alpha = 0.25 + 0.35 * Math.sin(t * 2.2 + p.phase);
        ctx.fillStyle = p.isEmber ? '#F5F0FF' : '#C4B5FD';
        ctx.globalAlpha = Math.max(0.08, alpha);
        ctx.beginPath();
        ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Rolling foreground abyssal mist near bottom edge
      const mistOffset = Math.sin(t * 0.45) * 45;
      const mist = ctx.createLinearGradient(0, h - 140, 0, h);
      mist.addColorStop(0, 'rgba(139, 92, 246, 0)');
      mist.addColorStop(0.6, 'rgba(88, 45, 160, 0.14)');
      mist.addColorStop(1, 'rgba(5, 3, 10, 0.85)');
      ctx.fillStyle = mist;
      ctx.fillRect(mistOffset - 60, h - 140, w + 120, 140);

      // Subtle atmospheric vignette
      const vig = ctx.createRadialGradient(w / 2, h / 2, h * 0.25, w / 2, h / 2, Math.max(w, h) * 0.78);
      vig.addColorStop(0, 'rgba(8, 6, 16, 0)');
      vig.addColorStop(1, 'rgba(5, 3, 10, 0.75)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, w, h);

      // Optional film grain texture on title screen
      if (options.filmGrain) {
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
              img.data[p + 2] = Math.min(255, v + 10);
              img.data[p + 3] = 255;
            }
            tctx.putImageData(img, 0, 0);
            grainPatternRef.current = ctx.createPattern(tile, 'repeat');
          }
        }
        if (grainPatternRef.current) {
          ctx.save();
          ctx.globalAlpha = 0.04;
          const ox = Math.floor((t * 360) % 96);
          const oy = Math.floor((t * 250) % 96);
          ctx.translate(-ox, -oy);
          ctx.fillStyle = grainPatternRef.current;
          ctx.fillRect(ox, oy, w + 96, h + 96);
          ctx.restore();
        }
      }

      ctx.restore();
    };

    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, [options.particleIntensity, options.volumetricLight, options.filmGrain]);

  const activateItem = (item: MenuItem) => {
    if (item.disabled) return;
    audioEngine.startAmbient();
    audioEngine.playMenuConfirm();
    if (item.id === 'start') onStartNew();
    else if (item.id === 'continue') onContinue();
    else if (item.id === 'options') setModal('OPTIONS');
    else if (item.id === 'achievements') setModal('ACHIEVEMENTS');
  };

  useEffect(() => {
    if (suspended || modal !== 'NONE') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'ArrowUp' || e.code === 'KeyW') {
        e.preventDefault();
        audioEngine.startAmbient();
        audioEngine.playMenuMove();
        setSelectedIdx((idx) => (idx - 1 + items.length) % items.length);
      } else if (e.code === 'ArrowDown' || e.code === 'KeyS') {
        e.preventDefault();
        audioEngine.startAmbient();
        audioEngine.playMenuMove();
        setSelectedIdx((idx) => (idx + 1) % items.length);
      } else if (e.code === 'Enter' || e.code === 'Space') {
        e.preventDefault();
        activateItem(items[selectedIdx]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const padPrevRef = useRef(pollGamepadState());
  useEffect(() => {
    if (suspended || modal !== 'NONE') return;
    const id = window.setInterval(() => {
      const snap = pollGamepadState();
      const prev = padPrevRef.current;
      if (snap.navUp && !prev.navUp) {
        audioEngine.startAmbient();
        audioEngine.playMenuMove();
        setSelectedIdx((idx) => (idx - 1 + items.length) % items.length);
      } else if (snap.navDown && !prev.navDown) {
        audioEngine.startAmbient();
        audioEngine.playMenuMove();
        setSelectedIdx((idx) => (idx + 1) % items.length);
      } else if (snap.confirm && !prev.confirm) {
        activateItem(items[selectedIdx]);
      }
      padPrevRef.current = snap;
    }, 80);
    return () => window.clearInterval(id);
  });

  return (
    <div className="relative flex h-screen w-screen flex-col items-center justify-between overflow-hidden bg-[#080610] py-10 px-4 select-none">
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" />

      {/* Top Centered Ornate Title Block */}
      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mt-2 sm:mt-6 flex flex-col items-center text-center"
      >
        <TitleOrnamentTop />
        <h1 className="font-display mt-2 text-3xl sm:text-5xl md:text-6xl font-bold tracking-[0.14em] text-[#E9DFFF] drop-shadow-[0_0_28px_rgba(196,181,253,0.45)]">
          ECHOES OF THE ABYSS
        </h1>
        <p className="font-display mt-2 text-xs sm:text-sm tracking-[0.3em] text-[#C4B5FD]/80">
          {tr.subtitle}
        </p>
        <div className="mt-2">
          <TitleOrnamentBottom />
        </div>
      </motion.header>

      {/* Centered Vertical Menu Options */}
      <motion.nav
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        aria-label="Menu Principal"
        className="relative z-10 flex flex-col items-center gap-2.5 sm:gap-3 my-auto"
      >
        {items.map((item, idx) => {
          const isSelected = selectedIdx === idx;
          return (
            <div key={item.id} className="flex flex-col items-center">
              <button
                type="button"
                disabled={item.disabled}
                onMouseEnter={() => setSelectedIdx(idx)}
                onFocus={() => setSelectedIdx(idx)}
                onClick={() => activateItem(item)}
                className={`group relative flex items-center justify-center gap-4 px-6 py-1.5 font-display text-base sm:text-xl tracking-[0.18em] transition-all duration-200 whitespace-nowrap focus-visible:outline-none ${
                  item.disabled
                    ? 'cursor-not-allowed text-[#C4B5FD]/25'
                    : isSelected
                    ? 'text-[#E9DFFF] scale-105 drop-shadow-[0_0_16px_rgba(233,223,255,0.65)]'
                    : 'text-[#C4B5FD]/70 hover:text-[#E9DFFF]'
                }`}
              >
                <EchoesPointerArrow active={isSelected && !item.disabled} />
                <span>{item.label}</span>
                <EchoesPointerArrow flip active={isSelected && !item.disabled} />
              </button>
              {item.subtitle && isSelected && (
                <span className="text-[11px] tracking-wide text-[#C4B5FD]/65 mt-0.5">
                  {item.subtitle}
                </span>
              )}
            </div>
          );
        })}
      </motion.nav>

      {/* Quiet Footer Guidance */}
      <footer className="relative z-10 text-center text-[11px] tracking-[0.16em] text-[#C4B5FD]/45">
        {tr.footerHint}
      </footer>

      {/* ================= UNIFIED SETTINGS OVERLAY ================= */}
      <AnimatePresence>
        {modal === 'OPTIONS' && (
          <SettingsModal
            mode="menu"
            options={options}
            suspended={suspended}
            existingSave={existingSave}
            onUpdateOptions={onUpdateOptions}
            onOpenCalibration={onOpenCalibration}
            onResume={() => setModal('NONE')}
            onResetSave={onResetSave}
          />
        )}
      </AnimatePresence>

      {/* ================= ACHIEVEMENTS OVERLAY ================= */}
      <AnimatePresence>
        {modal === 'ACHIEVEMENTS' && (
          <AchievementsModal
            unlockedAchievements={unlockedAchievements}
            language={options.language}
            blurEnabled={!options.highReadability && options.blurQuality !== 'low'}
            onClose={() => setModal('NONE')}
          />
        )}
      </AnimatePresence>
    </div>
  );
};
