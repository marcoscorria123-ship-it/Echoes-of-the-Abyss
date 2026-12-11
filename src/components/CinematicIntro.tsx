import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROLOGUE_LINES } from '../game/worldData';

interface CinematicIntroProps {
  onComplete: () => void;
}

const INTRO_SCENES = [
  {
    src: '/assets/aistudio/image_1e6a754c.png',
    label: 'O Reino de Nymora',
  },
  {
    src: '/assets/aistudio/image_472fa8b2.png',
    label: 'Câmaras de Cristal',
  },
  {
    src: '/assets/aistudio/image_1e6a754c.png',
    label: 'Memórias Cristalizadas',
  },
  {
    src: '/assets/aistudio/image_472fa8b2.png',
    label: 'O Esquecimento',
  },
  {
    src: '/assets/aistudio/image_c5f4a3d3.png',
    label: 'O Despertar nas Profundezas',
  },
];

export const CinematicIntro: React.FC<CinematicIntroProps> = ({ onComplete }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [lineIdx, setLineIdx] = useState(0);
  const [wakingUp, setWakingUp] = useState(false);

  // Subtle auto-progression timer (can also click "Continuar" or "Pular Introdução")
  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (lineIdx < PROLOGUE_LINES.length - 1) {
        setLineIdx((i) => i + 1);
      } else if (!wakingUp) {
        setWakingUp(true);
      }
    }, 4600);
    return () => window.clearTimeout(timer);
  }, [lineIdx, wakingUp]);

  useEffect(() => {
    if (!wakingUp) return;
    const t = window.setTimeout(onComplete, 2200);
    return () => window.clearTimeout(t);
  }, [wakingUp, onComplete]);

  // Animated cavern awakening sequence canvas (Nox silhouette & ambient embers layered seamlessly over scenes)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    const startTime = performance.now();

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      const t = (now - startTime) / 1000;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);

      const stageProgress = Math.min(1, (lineIdx + (wakingUp ? 1.5 : 0.35)) / PROLOGUE_LINES.length);
      const lightLevel = Math.min(1, t * 0.14 + stageProgress * 0.65);

      ctx.clearRect(0, 0, w, h);

      // Soft radial subterranean glow (no harsh linear stripe artifacts)
      const cx = w * 0.5;
      const cy = h * 0.46;
      const cavGlow = ctx.createRadialGradient(cx, cy - 30, 12, cx, cy, Math.max(w, h) * 0.55);
      cavGlow.addColorStop(0, `rgba(196, 181, 253, ${0.22 * lightLevel})`);
      cavGlow.addColorStop(0.45, `rgba(139, 92, 246, ${0.14 * lightLevel})`);
      cavGlow.addColorStop(1, 'rgba(4, 2, 8, 0)');
      ctx.fillStyle = cavGlow;
      ctx.fillRect(0, 0, w, h);

      // Stone awakening dais silhouette
      const groundY = cy + 118;
      ctx.fillStyle = 'rgba(7, 4, 14, 0.88)';
      ctx.beginPath();
      ctx.moveTo(0, h);
      ctx.lineTo(0, groundY + 12);
      ctx.quadraticCurveTo(w * 0.5, groundY - 12, w, groundY + 14);
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = `rgba(139, 92, 246, ${0.32 * lightLevel})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(cx - 260, groundY);
      ctx.lineTo(cx + 260, groundY);
      ctx.stroke();

      // Nox silhouette awakening in Vale dos Esquecidos
      const eyeIgnition = Math.max(0, Math.min(1, (lineIdx - 0.5) * 0.45 + (wakingUp ? 0.65 : 0)));
      const riseOffset = wakingUp ? Math.min(14, (t % 3) * 7) : 0;
      const nx = cx;
      const ny = groundY - riseOffset;

      if (eyeIgnition > 0.2) {
        const lg = ctx.createRadialGradient(nx + 28, ny - 20, 2, nx + 28, ny - 20, 74 * eyeIgnition);
        lg.addColorStop(0, `rgba(233, 223, 255, ${0.9 * eyeIgnition})`);
        lg.addColorStop(0.45, `rgba(196, 181, 253, ${0.38 * eyeIgnition})`);
        lg.addColorStop(1, 'rgba(8, 6, 16, 0)');
        ctx.fillStyle = lg;
        ctx.beginPath();
        ctx.arc(nx + 28, ny - 20, 74 * eyeIgnition, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = '#07040E';
      ctx.strokeStyle = `rgba(196, 181, 253, ${0.42 * lightLevel})`;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(nx - 18, ny);
      ctx.lineTo(nx - 15, ny - 36);
      ctx.quadraticCurveTo(nx - 16, ny - 60, nx, ny - 65);
      ctx.lineTo(nx - 22, ny - 57);
      ctx.quadraticCurveTo(nx + 14, ny - 52, nx + 16, ny - 32);
      ctx.lineTo(nx + 15, ny);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      if (eyeIgnition > 0.05) {
        ctx.save();
        ctx.globalAlpha = eyeIgnition;
        ctx.shadowColor = '#C4B5FD';
        ctx.shadowBlur = 14;
        ctx.fillStyle = '#E9DFFF';
        ctx.beginPath();
        ctx.ellipse(nx - 2, ny - 47, 2.8, 5, 0, 0, Math.PI * 2);
        ctx.ellipse(nx + 7, ny - 47, 2.8, 5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Floating spirit embers
      for (let i = 0; i < 24; i++) {
        const px = cx - 280 + ((i * 73 + t * 18) % 560);
        const py = groundY - ((i * 41 + t * 24) % 300);
        ctx.fillStyle = '#C4B5FD';
        ctx.globalAlpha = lightLevel * (0.25 + 0.35 * Math.sin(t * 2 + i));
        ctx.beginPath();
        ctx.arc(px, py, (i % 2) + 1.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (wakingUp) {
        ctx.fillStyle = 'rgba(233, 223, 255, 0.08)';
        ctx.fillRect(0, 0, w, h);
      }

      ctx.restore();
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [lineIdx, wakingUp]);

  const handleAdvance = () => {
    if (wakingUp) return;
    if (lineIdx < PROLOGUE_LINES.length - 1) {
      setLineIdx((i) => i + 1);
    } else {
      setWakingUp(true);
    }
  };

  const scene = INTRO_SCENES[Math.min(lineIdx, INTRO_SCENES.length - 1)];

  return (
    <div className="relative flex h-screen w-screen flex-col items-center justify-end overflow-hidden bg-[#040208] px-6 pb-12 sm:pb-16 select-none">
      {/* Mysterious Nymora Scenic Backdrop Crossfading per Chapter */}
      <AnimatePresence mode="wait">
        <motion.div
          key={scene.src + lineIdx}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: wakingUp ? 0.14 : 0.34, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
          className="pointer-events-none fixed inset-0"
        >
          <img
            src={scene.src}
            alt={scene.label}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover blur-[1px]"
          />
        </motion.div>
      </AnimatePresence>

      {/* Deep Vignette Scrim */}
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(16,10,32,0.45) 0%, rgba(5,3,10,0.88) 65%, rgba(4,2,8,0.98) 100%)',
        }}
      />

      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" />

      {/* Top Left Chapter Label & Top Right Skip Action */}
      <div className="fixed left-6 top-6 z-20">
        <span className="font-display text-[11px] tracking-[0.24em] text-[#C4B5FD]/70 uppercase">
          {wakingUp ? 'Vale dos Esquecidos' : scene.label}
        </span>
      </div>

      <div className="fixed right-6 top-6 z-20">
        <button
          type="button"
          onClick={onComplete}
          className="font-display border border-[#8B5CF6]/45 bg-[#080610]/85 px-4 py-2 text-xs tracking-[0.18em] text-[#C4B5FD] hover:border-[#E9DFFF] hover:text-[#E9DFFF] transition-colors whitespace-nowrap"
        >
          PULAR INTRODUÇÃO
        </button>
      </div>

      {/* Narrative Phrase Overlay */}
      <div className="relative z-10 max-w-2xl text-center">
        <AnimatePresence mode="wait">
          {!wakingUp ? (
            <motion.div
              key={lineIdx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              <p className="font-display text-lg sm:text-2xl md:text-3xl font-medium leading-relaxed text-[#E9DFFF] drop-shadow-[0_0_24px_rgba(196,181,253,0.45)] text-balance">
                “{PROLOGUE_LINES[lineIdx]}”
              </p>

              <div className="flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={handleAdvance}
                  className="font-display border border-[#C4B5FD]/50 bg-[#100A20]/85 px-6 py-2 text-xs tracking-[0.2em] text-[#E9DFFF] hover:bg-[#24143E] transition-colors"
                >
                  {lineIdx < PROLOGUE_LINES.length - 1 ? 'CONTINUAR' : 'DESPERTAR'}
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.p
              key="awakening"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="font-display text-base sm:text-xl tracking-[0.26em] text-[#C4B5FD]"
            >
              VALE DOS ESQUECIDOS
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
