import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { audioEngine } from '../game/audio';
import { pollGamepadState } from '../game/controls';
import { getT } from '../game/i18n';
import { LocaleCode } from '../game/types';
import { ACHIEVEMENTS_CATALOG } from '../game/worldData';
import {
  AchievementEmblemIcon,
  EchoesDivider,
  EchoesPointerArrow,
  EchoesScrollSpire,
} from './EchoesOrnament';

interface AchievementsModalProps {
  unlockedAchievements: string[];
  language?: LocaleCode;
  blurEnabled?: boolean;
  onClose: () => void;
}

export const AchievementsModal: React.FC<AchievementsModalProps> = ({
  unlockedAchievements,
  language = 'pt-BR',
  blurEnabled = true,
  onClose,
}) => {
  const tr = getT(language).mainMenu;
  const listRef = useRef<HTMLDivElement | null>(null);
  const [scrollRatio, setScrollRatio] = useState(0);
  const [hoverBack, setHoverBack] = useState(true);

  const updateScrollRatio = () => {
    const el = listRef.current;
    if (!el) return;
    const maxScroll = Math.max(1, el.scrollHeight - el.clientHeight);
    setScrollRatio(el.scrollTop / maxScroll);
  };

  const jumpScrollToRatio = (ratio: number) => {
    const el = listRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollHeight - el.clientHeight);
    el.scrollTo({ top: ratio * maxScroll, behavior: 'smooth' });
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Escape' || e.code === 'Enter' || e.code === 'Space') {
        e.preventDefault();
        e.stopPropagation();
        audioEngine.playMenuConfirm();
        onClose();
      } else if (e.code === 'ArrowDown' || e.code === 'KeyS') {
        e.preventDefault();
        e.stopPropagation();
        listRef.current?.scrollBy({ top: 78, behavior: 'smooth' });
      } else if (e.code === 'ArrowUp' || e.code === 'KeyW') {
        e.preventDefault();
        e.stopPropagation();
        listRef.current?.scrollBy({ top: -78, behavior: 'smooth' });
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [onClose]);

  const padPrevRef = useRef(pollGamepadState());
  useEffect(() => {
    const id = window.setInterval(() => {
      const snap = pollGamepadState();
      const prev = padPrevRef.current;
      if (snap.navDown) {
        listRef.current?.scrollBy({ top: 44 });
      } else if (snap.navUp) {
        listRef.current?.scrollBy({ top: -44 });
      } else if ((snap.confirm && !prev.confirm) || (snap.back && !prev.back)) {
        audioEngine.playMenuConfirm();
        onClose();
      }
      padPrevRef.current = snap;
    }, 60);
    return () => window.clearInterval(id);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-between px-4 py-8 sm:py-10 select-none overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse at 50% 24%, rgba(36, 20, 62, 0.94) 0%, rgba(16, 10, 32, 0.97) 54%, rgba(5, 3, 10, 0.99) 100%)',
        backdropFilter: blurEnabled ? 'blur(6px)' : 'none',
      }}
    >
      {/* Subtle center abyssal light shaft */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute left-1/2 top-0 h-full w-[560px] -translate-x-1/2 opacity-30"
          style={{
            background:
              'linear-gradient(180deg, rgba(196,181,253,0.18) 0%, rgba(139,92,246,0.08) 55%, rgba(8,6,16,0) 100%)',
            filter: 'blur(42px)',
          }}
        />
      </div>

      {/* Header */}
      <header className="relative z-10 flex w-full max-w-2xl flex-col items-center text-center pt-1">
        <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-[0.2em] text-[#F5F0FF] drop-shadow-[0_0_24px_rgba(196,181,253,0.45)]">
          {tr.achievementsTitle}
        </h2>
        <p className="mt-1 text-xs tracking-[0.14em] text-[#C4B5FD]/75 tabular-nums">
          {unlockedAchievements.length} / {ACHIEVEMENTS_CATALOG.length} {tr.achievementsCount}
        </p>
        <EchoesDivider />
      </header>

      {/* Centered List + Right Ornate Vertical Spire */}
      <div className="relative z-10 my-auto flex w-full max-w-4xl items-center justify-center gap-6 sm:gap-10 py-4">
        <div
          ref={listRef}
          onScroll={updateScrollRatio}
          className="max-h-[56vh] w-full max-w-2xl space-y-3 overflow-y-auto pr-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {ACHIEVEMENTS_CATALOG.map((ach) => {
            const unlocked = unlockedAchievements.includes(ach.id);
            return (
              <div
                key={ach.id}
                className={`flex items-center gap-4 px-3 py-2 transition-colors ${
                  unlocked ? 'hover:bg-[#190F30]/45' : 'opacity-70 hover:bg-[#120A24]/30'
                }`}
              >
                <AchievementEmblemIcon achievementId={ach.id} unlocked={unlocked} />

                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3
                      className={`font-display text-sm sm:text-base tracking-[0.12em] uppercase truncate ${
                        unlocked
                          ? 'text-[#F5F0FF] drop-shadow-[0_0_10px_rgba(233,223,255,0.4)]'
                          : 'text-[#C4B5FD]/65'
                      }`}
                    >
                      {ach.title}
                    </h3>
                  </div>
                  <p
                    className={`mt-0.5 text-xs sm:text-sm leading-snug ${
                      unlocked ? 'text-[#D8CCFF]/90' : 'text-[#9E8EC4]/70'
                    }`}
                  >
                    {unlocked ? ach.description : ach.hint}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <EchoesScrollSpire ratio={scrollRatio} onJumpToRatio={jumpScrollToRatio} />
      </div>

      {/* Bottom Back Action */}
      <footer className="relative z-10 pb-1">
        <button
          type="button"
          onMouseEnter={() => setHoverBack(true)}
          onClick={() => {
            audioEngine.playMenuConfirm();
            onClose();
          }}
          className="group flex items-center justify-center gap-3 px-6 py-2 font-display text-base sm:text-lg tracking-[0.2em] text-[#F5F0FF] hover:text-white transition-all focus-visible:outline-none"
        >
          <EchoesPointerArrow active={hoverBack} />
          <span>{tr.back}</span>
          <EchoesPointerArrow flip active={hoverBack} />
        </button>
      </footer>
    </motion.div>
  );
};
