import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { audioEngine } from '../game/audio';
import { pollGamepadState } from '../game/controls';
import { getT } from '../game/i18n';
import { LocaleCode, SaveSlotId, SaveSlotsMap, SavedProgress } from '../game/types';
import {
  ABILITIES_CATALOG,
  calculateCompletionPct,
  formatPlayTime,
  LORE_MEMORIES,
  WORLD_ROOMS,
} from '../game/worldData';
import { EchoesDivider, EchoesPointerArrow } from './EchoesOrnament';
import { CrystalIconSvg, NoxFaceHealthIcon, NoxPortraitSvg } from './NoxIcons';

interface SaveProfileScreenProps {
  slots: SaveSlotsMap;
  activeSlot: SaveSlotId;
  language?: LocaleCode;
  onSelectSlot: (slotId: SaveSlotId, existing: SavedProgress | null) => void;
  onDeleteSlot: (slotId: SaveSlotId) => void;
  onBack: () => void;
}

const SLOT_IDS: SaveSlotId[] = [1, 2, 3, 4];

// Clean panoramic stage backdrops matching each region
function getSlotBannerImage(roomId: string): string {
  const room = WORLD_ROOMS[roomId];
  if (room?.backdropImage) return room.backdropImage;
  if (roomId === 'room_3' || roomId === 'room_5' || roomId === 'room_6') {
    return '/assets/aistudio/image_1e6a754c.png';
  }
  return '/assets/aistudio/image_472fa8b2.png';
}

const CornerFiligree: React.FC<{ active?: boolean; bottomRight?: boolean }> = ({
  active = false,
  bottomRight = false,
}) => (
  <svg
    viewBox="0 0 112 34"
    fill="none"
    className={`pointer-events-none h-8 w-28 transition-colors duration-200 ${
      bottomRight ? 'scale-[-1]' : ''
    } ${active ? 'text-[#F5F0FF]' : 'text-[#C4B5FD]/65'}`}
    aria-hidden="true"
  >
    <path
      d="M3 30 C3 14, 7 5, 22 5 L110 5 M7 28 C10 17, 17 11, 26 11 C31 11, 33 16, 28 19 C24 21, 21 19, 23 16 M34 5 C42 12, 48 12, 54 5"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
    />
    <circle cx="15" cy="14" r="1.8" fill="currentColor" />
  </svg>
);

const OrnateVesselCrest: React.FC<{ save: SavedProgress }> = ({ save }) => {
  // Visual crest tier evolves with Nox's journey
  const tier: 'classic' | 'gilded' | 'tides' | 'abyssal' = save.defeatedAbyssKing
    ? 'abyssal'
    : save.abilities.includes('bencao_tres_mares')
    ? 'tides'
    : save.defeatedBoss || save.abilities.length >= 2
    ? 'gilded'
    : 'classic';

  const rimColor =
    tier === 'abyssal'
      ? '#E9DFFF'
      : tier === 'tides'
      ? '#67E8F9'
      : tier === 'gilded'
      ? '#E5C98B'
      : '#D8CCFF';
  const wingFill =
    tier === 'abyssal'
      ? '#1A1530'
      : tier === 'tides'
      ? '#0D2230'
      : tier === 'gilded'
      ? '#241B14'
      : '#161124';
  const wingStroke =
    tier === 'abyssal'
      ? '#A855F7'
      : tier === 'tides'
      ? '#22D3EE'
      : tier === 'gilded'
      ? '#C79F59'
      : '#9C87D4';

  return (
    <div className="relative flex h-16 w-20 shrink-0 items-center justify-center">
      <svg
        viewBox="0 0 96 72"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`crestGlow-${tier}`} cx="45%" cy="50%" r="52%">
            <stop offset="0%" stopColor={rimColor} stopOpacity="0.34" />
            <stop offset="100%" stopColor="#080610" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="38" cy="36" r="32" fill={`url(#crestGlow-${tier})`} />
        <path
          d="M16 26 C18 10, 34 4, 54 7 C70 9, 82 14, 93 12 C82 20, 68 24, 55 24 L42 28 Z"
          fill={wingFill}
          stroke={wingStroke}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M14 42 C14 58, 28 67, 46 66 C56 65, 65 60, 74 53 C61 57, 48 56, 38 51 Z"
          fill={wingFill}
          stroke={wingStroke}
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <circle cx="37" cy="36" r="22" fill="#080610" stroke={rimColor} strokeWidth="2" />
        <circle cx="37" cy="36" r="18.5" stroke={wingStroke} strokeOpacity="0.65" strokeWidth="1" />
        <circle cx="9" cy="24" r="2.2" fill={rimColor} fillOpacity="0.85" />
        <circle cx="6" cy="36" r="1.5" fill={rimColor} fillOpacity="0.6" />
        <circle cx="10" cy="48" r="2.2" fill={rimColor} fillOpacity="0.85" />
      </svg>

      <NoxPortraitSvg className="relative z-10 -ml-3 h-11 w-11 drop-shadow-[0_0_12px_rgba(233,223,255,0.55)]" />
    </div>
  );
};

export const SaveProfileScreen: React.FC<SaveProfileScreenProps> = ({
  slots,
  activeSlot,
  language = 'pt-BR',
  onSelectSlot,
  onDeleteSlot,
  onBack,
}) => {
  const tr = getT(language).saveProfiles;
  const totalAbilities = Object.keys(ABILITIES_CATALOG).length;
  const totalLore = Object.keys(LORE_MEMORIES).length;

  // focusIndex 0..3 = slots 1..4, 4 = VOLTAR button
  const [focusIdx, setFocusIdx] = useState<number>(activeSlot - 1);
  const [confirmDelete, setConfirmDelete] = useState<SaveSlotId | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        if (confirmDelete) {
          setConfirmDelete(null);
        } else {
          audioEngine.playMenuConfirm();
          onBack();
        }
        return;
      }
      if (e.code === 'ArrowUp' || e.code === 'KeyW') {
        e.preventDefault();
        e.stopPropagation();
        audioEngine.playMenuMove();
        setFocusIdx((i) => (i - 1 + 5) % 5);
      } else if (e.code === 'ArrowDown' || e.code === 'KeyS') {
        e.preventDefault();
        e.stopPropagation();
        audioEngine.playMenuMove();
        setFocusIdx((i) => (i + 1) % 5);
      } else if (e.code === 'Enter' || e.code === 'Space') {
        e.preventDefault();
        e.stopPropagation();
        audioEngine.playMenuConfirm();
        if (focusIdx === 4) {
          onBack();
        } else {
          const slotId = (focusIdx + 1) as SaveSlotId;
          onSelectSlot(slotId, slots[slotId] ?? null);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [focusIdx, slots, confirmDelete, onSelectSlot, onBack]);

  const padPrevRef = useRef(pollGamepadState());
  useEffect(() => {
    const id = window.setInterval(() => {
      const snap = pollGamepadState();
      const prev = padPrevRef.current;
      if (snap.navUp && !prev.navUp) {
        audioEngine.playMenuMove();
        setFocusIdx((i) => (i - 1 + 5) % 5);
      } else if (snap.navDown && !prev.navDown) {
        audioEngine.playMenuMove();
        setFocusIdx((i) => (i + 1) % 5);
      } else if (snap.confirm && !prev.confirm) {
        audioEngine.playMenuConfirm();
        if (focusIdx === 4) {
          onBack();
        } else {
          const slotId = (focusIdx + 1) as SaveSlotId;
          onSelectSlot(slotId, slots[slotId] ?? null);
        }
      } else if (snap.back && !prev.back) {
        if (confirmDelete) setConfirmDelete(null);
        else {
          audioEngine.playMenuConfirm();
          onBack();
        }
      }
      padPrevRef.current = snap;
    }, 80);
    return () => window.clearInterval(id);
  }, [focusIdx, slots, confirmDelete, onSelectSlot, onBack]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#040308] p-4 sm:p-8 select-none overflow-y-auto"
    >
      {/* Volumetric Abyssal Sanctuary Backdrop */}
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 58% at 50% 34%, rgba(124, 90, 199, 0.28) 0%, rgba(44, 24, 78, 0.44) 38%, rgba(7, 5, 13, 0.96) 82%, #030206 100%)',
        }}
      />
      <div
        className="pointer-events-none fixed inset-0 opacity-45"
        style={{
          background:
            'linear-gradient(125deg, transparent 22%, rgba(233,223,255,0.06) 36%, transparent 52%, rgba(196,181,253,0.05) 66%, transparent 80%)',
        }}
      />

      <div className="relative z-10 flex w-full max-w-5xl flex-col items-center">
        {/* Ornate Title Header */}
        <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-[0.18em] text-[#F5F0FF] text-legible">
          {tr.title}
        </h2>
        <EchoesDivider />

        {/* 4 Ornate Save Profile Rows */}
        <div className="mt-6 w-full space-y-3.5">
          {SLOT_IDS.map((slotId, idx) => {
            const save = slots[slotId] ?? null;
            const isSelected = focusIdx === idx;
            const room = save ? WORLD_ROOMS[save.roomId] : null;
            const pct = save ? calculateCompletionPct(save) : 0;
            const maxMasks = save ? Math.min(8, 5 + (save.maxHpBonus ?? 0)) : 5;
            const currentHp = save ? Math.max(1, Math.min(maxMasks, save.hp ?? maxMasks)) : 5;

            return (
              <div
                key={slotId}
                onMouseEnter={() => setFocusIdx(idx)}
                className="flex items-center justify-center gap-2 sm:gap-4"
              >
                {/* Left Echoes Filigree Selection Arrow */}
                <div className="hidden sm:block">
                  <EchoesPointerArrow active={isSelected} className="h-5 w-9" />
                </div>

                {/* Slot Row Card */}
                <button
                  type="button"
                  onClick={() => {
                    audioEngine.playMenuConfirm();
                    onSelectSlot(slotId, save);
                  }}
                  className={`group relative flex flex-1 max-w-3xl items-center overflow-hidden border-t border-b transition-all text-left focus-visible:outline-none ${
                    isSelected
                      ? 'border-[#F5F0FF]/90 shadow-[0_0_32px_rgba(139,92,246,0.34)]'
                      : 'border-[#C4B5FD]/25 hover:border-[#C4B5FD]/60'
                  }`}
                >
                  {/* Top-left filigree corner scroll */}
                  <div className="pointer-events-none absolute -left-0.5 -top-0.5 z-20">
                    <CornerFiligree active={isSelected} />
                  </div>
                  {/* Bottom-right mirrored corner scroll */}
                  <div className="pointer-events-none absolute -bottom-0.5 -right-0.5 z-20">
                    <CornerFiligree active={isSelected} bottomRight />
                  </div>

                  {save ? (
                    <>
                      <img
                        src={getSlotBannerImage(save.roomId)}
                        alt={room?.name ?? 'Nymora'}
                        referrerPolicy="no-referrer"
                        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-58 transition-transform duration-500 group-hover:scale-105"
                      />
                      <div
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background:
                            'linear-gradient(90deg, rgba(6,4,12,0.96) 0%, rgba(10,7,20,0.74) 30%, rgba(14,10,28,0.44) 55%, rgba(6,4,12,0.94) 100%)',
                        }}
                      />

                      <div className="relative z-10 flex w-full items-center justify-between gap-4 px-5 py-3 sm:px-6 sm:py-3.5">
                        <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                          <span className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F0FF] tabular-nums w-7 text-legible shrink-0">
                            {slotId}.
                          </span>

                          <OrnateVesselCrest save={save} />

                          <div className="flex flex-col gap-1 min-w-0">
                            {/* Health Masks */}
                            <div className="flex items-center gap-0.5 flex-wrap">
                              {Array.from({ length: maxMasks }).map((_, i) => (
                                <NoxFaceHealthIcon key={i} lit={i < currentHp} />
                              ))}
                            </div>

                            {/* Fragments & Progress Counters (clean unboxed metadata) */}
                            <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs sm:text-sm font-semibold text-[#F5F0FF] tabular-nums text-legible">
                              <span className="flex items-center gap-1.5">
                                <CrystalIconSvg className="h-4 w-4 shrink-0" />
                                <span>{save.fragments}</span>
                              </span>
                              <span className="text-[#C4B5FD]/70 font-normal text-xs">
                                {tr.abilitiesLabel} {save.abilities.length}/{totalAbilities} · {tr.loreLabel}{' '}
                                {save.collectedLore.length}/{totalLore}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Right Region, Room Name, Completion % & Playtime */}
                        <div className="text-right text-legible shrink-0">
                          <p className="font-display text-sm sm:text-base font-semibold tracking-[0.12em] text-[#F5F0FF]">
                            {(room?.name ?? 'Vale dos Esquecidos').toUpperCase()}
                          </p>
                          <p className="text-[11px] tracking-wider text-[#C4B5FD]/80">
                            {room?.region ?? 'Vale dos Esquecidos'}
                          </p>
                          <div className="mt-1 flex items-center justify-end gap-2.5 font-display text-xs text-[#E9DFFF]/90 tabular-nums">
                            <span>{pct}%</span>
                            <span className="text-[#C4B5FD]/40">·</span>
                            <span>{formatPlayTime(save.playTimeSeconds)}</span>
                            {save.savedAt && (
                              <>
                                <span className="hidden sm:inline text-[#C4B5FD]/40">·</span>
                                <span className="hidden sm:inline text-[11px] text-[#C4B5FD]/70">
                                  {save.savedAt}
                                </span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="relative z-10 flex w-full items-center justify-between gap-6 bg-[#07050E]/75 px-5 py-4 sm:px-6 sm:py-5">
                      <div className="flex items-center gap-6">
                        <span className="font-display text-2xl sm:text-3xl font-semibold text-[#D8CCFF]/80 tabular-nums w-7">
                          {slotId}.
                        </span>
                        <span className="font-display text-base sm:text-lg tracking-[0.2em] text-[#E9DFFF]/85 group-hover:text-white transition-colors">
                          {tr.newGame}
                        </span>
                      </div>
                      <span className="hidden sm:inline text-xs tracking-wide text-[#C4B5FD]/45">
                        {tr.emptyHint}
                      </span>
                    </div>
                  )}
                </button>

                {/* Right Echoes Filigree Selection Arrow */}
                <div className="hidden sm:block">
                  <EchoesPointerArrow flip active={isSelected} className="h-5 w-9" />
                </div>

                {/* Clear Save column */}
                <div className="w-32 sm:w-44 shrink-0 text-right">
                  {save &&
                    (confirmDelete === slotId ? (
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onDeleteSlot(slotId);
                            setConfirmDelete(null);
                          }}
                          className="font-display border border-[#F5F0FF] bg-[#24143E] px-2.5 py-1 text-[11px] tracking-wider text-[#F5F0FF] hover:bg-[#8B5CF6]/50"
                        >
                          {tr.confirmDelete}
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setConfirmDelete(null);
                          }}
                          className="font-display text-[11px] text-[#C4B5FD]/75 hover:text-white px-1.5"
                        >
                          {tr.cancelDelete}
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setConfirmDelete(slotId);
                        }}
                        className="font-display text-[11px] sm:text-xs tracking-[0.12em] text-[#D8CCFF]/75 hover:text-[#F5F0FF] transition-colors whitespace-nowrap"
                      >
                        {tr.deleteSave}
                      </button>
                    ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Back Action */}
        <button
          type="button"
          onMouseEnter={() => setFocusIdx(4)}
          onClick={() => {
            audioEngine.playMenuConfirm();
            onBack();
          }}
          className="font-display mt-8 flex items-center justify-center gap-3 px-8 py-2 text-sm sm:text-base tracking-[0.24em] text-[#E9DFFF]/90 hover:text-white hover:drop-shadow-[0_0_12px_rgba(233,223,255,0.85)] transition-all focus-visible:outline-none"
        >
          <EchoesPointerArrow active={focusIdx === 4} />
          <span>{tr.back}</span>
          <EchoesPointerArrow flip active={focusIdx === 4} />
        </button>
      </div>
    </motion.div>
  );
};
