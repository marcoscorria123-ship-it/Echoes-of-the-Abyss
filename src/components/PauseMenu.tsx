import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { audioEngine } from '../game/audio';
import { pollGamepadState } from '../game/controls';
import { getT } from '../game/i18n';
import { BlurQualityOption, LocaleCode } from '../game/types';
import {
  EchoesPauseCrestBottom,
  EchoesPauseCrestTop,
  EchoesPointerArrow,
} from './EchoesOrnament';

interface PauseMenuProps {
  language?: LocaleCode;
  blurQuality?: BlurQualityOption;
  highReadability?: boolean;
  roomName?: string;
  region?: string;
  onResume: () => void;
  onOpenOptions: () => void;
  onQuitToMenu: () => void;
}

export const PauseMenu: React.FC<PauseMenuProps> = ({
  language = 'pt-BR',
  blurQuality = 'high',
  highReadability = false,
  roomName,
  region,
  onResume,
  onOpenOptions,
  onQuitToMenu,
}) => {
  const tr = getT(language).pauseMenu;
  const [selectedIdx, setSelectedIdx] = useState(0);

  const items = [
    { id: 'resume', label: tr.resume, action: onResume },
    { id: 'options', label: tr.options, action: onOpenOptions },
    { id: 'quit', label: tr.quitToMenu, action: onQuitToMenu },
  ];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'ArrowUp' || e.code === 'KeyW') {
        e.preventDefault();
        e.stopPropagation();
        audioEngine.playMenuMove();
        setSelectedIdx((i) => (i - 1 + items.length) % items.length);
      } else if (e.code === 'ArrowDown' || e.code === 'KeyS') {
        e.preventDefault();
        e.stopPropagation();
        audioEngine.playMenuMove();
        setSelectedIdx((i) => (i + 1) % items.length);
      } else if (e.code === 'Enter' || e.code === 'Space') {
        e.preventDefault();
        e.stopPropagation();
        audioEngine.playMenuConfirm();
        items[selectedIdx].action();
      } else if (e.code === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        audioEngine.playMenuConfirm();
        onResume();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  });

  const padPrevRef = useRef(pollGamepadState());
  useEffect(() => {
    const id = window.setInterval(() => {
      const snap = pollGamepadState();
      const prev = padPrevRef.current;
      if (snap.navUp && !prev.navUp) {
        audioEngine.playMenuMove();
        setSelectedIdx((i) => (i - 1 + items.length) % items.length);
      } else if (snap.navDown && !prev.navDown) {
        audioEngine.playMenuMove();
        setSelectedIdx((i) => (i + 1) % items.length);
      } else if (snap.confirm && !prev.confirm) {
        audioEngine.playMenuConfirm();
        items[selectedIdx].action();
      } else if ((snap.back && !prev.back) || (snap.pause && !prev.pause)) {
        audioEngine.playMenuConfirm();
        onResume();
      }
      padPrevRef.current = snap;
    }, 80);
    return () => window.clearInterval(id);
  });

  const backdropBlur =
    highReadability || blurQuality === 'low'
      ? 'none'
      : blurQuality === 'medium'
      ? 'blur(3px)'
      : 'blur(6px)';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.16 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center px-4 select-none"
      style={{
        background:
          'radial-gradient(ellipse at 50% 48%, rgba(22, 12, 42, 0.72) 0%, rgba(8, 5, 16, 0.84) 56%, rgba(4, 2, 9, 0.93) 100%)',
        backdropFilter: backdropBlur,
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 6 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 6 }}
        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center text-center"
      >
        <EchoesPauseCrestTop />

        {roomName && region && (
          <p className="mt-1 text-[11px] tracking-[0.18em] text-[#C4B5FD]/65">
            {roomName} · {region}
          </p>
        )}

        <nav
          aria-label="Menu de Pause"
          className="mt-5 mb-5 flex flex-col items-center gap-3"
        >
          {items.map((item, idx) => {
            const active = selectedIdx === idx;
            return (
              <button
                key={item.id}
                type="button"
                onMouseEnter={() => {
                  if (selectedIdx !== idx) {
                    audioEngine.playMenuMove();
                    setSelectedIdx(idx);
                  }
                }}
                onFocus={() => setSelectedIdx(idx)}
                onClick={() => {
                  audioEngine.playMenuConfirm();
                  item.action();
                }}
                className={`group flex items-center justify-center gap-3.5 px-6 py-1 font-display text-lg sm:text-xl tracking-[0.18em] transition-all duration-150 whitespace-nowrap focus-visible:outline-none ${
                  active
                    ? 'text-[#F5F0FF] scale-[1.04] drop-shadow-[0_0_16px_rgba(233,223,255,0.75)]'
                    : 'text-[#C4B5FD]/72 hover:text-[#F5F0FF]'
                }`}
              >
                <EchoesPointerArrow active={active} />
                <span>{item.label}</span>
                <EchoesPointerArrow flip active={active} />
              </button>
            );
          })}
        </nav>

        <EchoesPauseCrestBottom />
      </motion.div>
    </motion.div>
  );
};
