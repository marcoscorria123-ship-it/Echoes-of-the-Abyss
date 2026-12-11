import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { audioEngine } from '../game/audio';
import { getT } from '../game/i18n';
import { LocaleCode } from '../game/types';
import { NoxPortraitSvg } from './NoxIcons';

interface CalibrationOverlayProps {
  mode: 'scale' | 'brightness';
  value: number;
  language?: LocaleCode;
  onChange: (nextValue: number) => void;
  onDone: () => void;
}

const FrameCorner: React.FC<{ position: 'tl' | 'tr' | 'bl' | 'br' }> = ({ position }) => {
  const transformClass =
    position === 'tr'
      ? 'scale-x-[-1]'
      : position === 'bl'
      ? 'scale-y-[-1]'
      : position === 'br'
      ? 'scale-[-1]'
      : '';

  return (
    <svg
      viewBox="0 0 110 110"
      fill="none"
      className={`h-20 w-20 sm:h-24 sm:w-24 text-[#F4EEFF] drop-shadow-[0_0_10px_rgba(196,181,253,0.55)] ${transformClass}`}
      aria-hidden="true"
    >
      <path
        d="M4 106 L4 18 C4 9, 9 4, 18 4 L106 4"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M12 72 C12 42, 18 22, 34 16 C40 14, 43 20, 38 24 C34 27, 29 24, 31 20"
        stroke="#C4B5FD"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M72 12 C42 12, 22 18, 16 34 C14 40, 20 43, 24 38 C27 34, 24 29, 20 31"
        stroke="#C4B5FD"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="14" cy="14" r="3" fill="#F4EEFF" />
    </svg>
  );
};

const SmallWingArrow: React.FC<{ flip?: boolean }> = ({ flip = false }) => (
  <svg
    viewBox="0 0 24 14"
    fill="none"
    className={`h-3.5 w-6 text-[#E9DFFF]/80 ${flip ? 'scale-x-[-1]' : ''}`}
    aria-hidden="true"
  >
    <path
      d="M2 7 L19 7 M13 2 L20 7 L13 12 M7 4 L10 7 L7 10"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const CalibrationOverlay: React.FC<CalibrationOverlayProps> = ({
  mode,
  value,
  language = 'pt-BR',
  onChange,
  onDone,
}) => {
  const tr = getT(language).calibration;
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
        e.preventDefault();
        e.stopPropagation();
        if (mode === 'scale') {
          onChange(Math.max(0, Math.round(value - 1)));
        } else {
          onChange(Math.max(0.65, Number((value - 0.05).toFixed(2))));
        }
      } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
        e.preventDefault();
        e.stopPropagation();
        if (mode === 'scale') {
          onChange(Math.min(10, Math.round(value + 1)));
        } else {
          onChange(Math.min(1.45, Number((value + 0.05).toFixed(2))));
        }
      } else if (e.code === 'Enter' || e.code === 'Space' || e.code === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        audioEngine.playMenuConfirm();
        onDone();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [mode, value, onChange, onDone]);

  const insetPx = mode === 'scale' ? 8 + value * 6 : 0;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-[#06040C]/95 p-6 select-none"
    >
      {/* Ornate Edge Framing for Screen Scale Mode */}
      {mode === 'scale' && (
        <div
          className="pointer-events-none fixed inset-0 transition-all duration-150"
          style={{ padding: `${insetPx}px` }}
        >
          <div className="relative h-full w-full border border-[#8B5CF6]/25">
            <div className="absolute -left-1 -top-1">
              <FrameCorner position="tl" />
            </div>
            <div className="absolute -right-1 -top-1">
              <FrameCorner position="tr" />
            </div>
            <div className="absolute -bottom-1 -left-1">
              <FrameCorner position="bl" />
            </div>
            <div className="absolute -bottom-1 -right-1">
              <FrameCorner position="br" />
            </div>
          </div>
        </div>
      )}

      <div className="relative z-10 flex w-full max-w-lg flex-col items-center text-center">
        {/* Live Brightness Preview Frame */}
        {mode === 'brightness' && (
          <div className="mb-8 w-full max-w-md overflow-hidden border border-[#8B5CF6]/45 bg-[#040208] shadow-[0_0_45px_rgba(8,6,16,0.95)]">
            <div
              className="relative aspect-[16/9] w-full overflow-hidden transition-all duration-100"
              style={{ filter: `brightness(${value})` }}
            >
              <img
                src="/assets/aistudio/image_472fa8b2.png"
                alt="Prévia de brilho em Nymora"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080610]/70 via-transparent to-[#080610]/40" />
              <div className="absolute bottom-3 left-6 flex items-center gap-2">
                <NoxPortraitSvg className="h-8 w-8 drop-shadow-[0_0_10px_rgba(233,223,255,0.7)]" />
                <span className="font-display text-xs tracking-wider text-[#F4EEFF] text-legible">
                  {tr.previewCaption}
                </span>
              </div>
            </div>
          </div>
        )}

        <p className="font-display text-lg sm:text-xl leading-relaxed text-[#F4EEFF] text-legible max-w-md">
          {mode === 'scale' ? tr.scalePrompt : tr.brightnessPrompt}
        </p>

        {/* Minimal Filigree Slider Row */}
        <div className="mt-8 flex w-full max-w-md items-center justify-center gap-4">
          <SmallWingArrow />
          <span className="font-display text-sm sm:text-base tracking-[0.16em] text-[#F4EEFF] whitespace-nowrap">
            {mode === 'scale' ? tr.scaleLabel : tr.brightnessLabel}
          </span>

          <input
            type="range"
            min={mode === 'scale' ? 0 : 0.65}
            max={mode === 'scale' ? 10 : 1.45}
            step={mode === 'scale' ? 1 : 0.05}
            value={value}
            onChange={(e) => onChange(parseFloat(e.target.value))}
            className="abyss-slider flex-1"
            aria-label={mode === 'scale' ? tr.scaleLabel : tr.brightnessLabel}
          />

          <span className="font-display w-12 text-right text-sm sm:text-base text-[#E9DFFF] tabular-nums">
            {mode === 'scale' ? Math.round(value) : `${Math.round(value * 100)}%`}
          </span>
          <SmallWingArrow flip />
        </div>

        <button
          type="button"
          onClick={() => {
            audioEngine.playMenuConfirm();
            onDone();
          }}
          className="font-display mt-10 px-8 py-2 text-base tracking-[0.2em] text-[#F4EEFF] hover:text-white hover:drop-shadow-[0_0_14px_rgba(233,223,255,0.85)] transition-all"
        >
          {tr.done}
        </button>
      </div>
    </motion.div>
  );
};
