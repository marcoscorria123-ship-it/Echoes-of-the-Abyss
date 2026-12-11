import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Settings } from 'lucide-react';
import { formatKeyCode } from '../game/controls';
import { getT } from '../game/i18n';
import { GameOptions, RoomData, SavedProgress } from '../game/types';
import { WORLD_ROOMS } from '../game/worldData';
import { HudSnapshot } from './GameCanvas';
import {
  CrystalIconSvg,
  NoxFaceHealthIcon,
  NoxHudProfilePortraitSvg,
} from './NoxIcons';

interface GameHudProps {
  hud: HudSnapshot;
  progress: SavedProgress;
  options: GameOptions;
  toastMessage: string | null;
  onOpenSettings: () => void;
  onHealClick: () => void;
}

function hasUndefeatedBoss(room: RoomData, progress: SavedProgress): boolean {
  return room.enemies.some((e) => {
    switch (e.type) {
      case 'corrupted_commander':
        return !progress.defeatedBoss;
      case 'abyss_king':
        return !progress.defeatedAbyssKing;
      case 'root_guardian':
        return !progress.defeatedRootGuardian;
      case 'mother_of_echoes':
        return !progress.defeatedMotherOfEchoes;
      case 'tower_sentinel':
        return !progress.defeatedTowerSentinel;
      case 'spore_matriarch':
        return !progress.defeatedSporeMatriarch;
      case 'excavator_colossus':
        return !progress.defeatedExcavatorColossus;
      case 'sunken_warden':
        return !progress.defeatedSunkenWarden;
      case 'abyss_vessel':
        return !progress.defeatedAbyssVessel;
      case 'forgotten_leviathan':
        return !progress.defeatedForgottenLeviathan;
      case 'siren_nerissa':
      case 'siren_meliora':
      case 'siren_thalassa':
        return !progress.defeatedThreeSisters;
      case 'crystal_watcher_miniboss':
        return !progress.defeatedCrystalWatcher;
      case 'memory_herald_miniboss':
        return !progress.defeatedMemoryHerald;
      case 'runic_sentinel_miniboss':
        return !progress.defeatedRunicSentinel;
      case 'root_guardian_phase1':
        return !progress.defeatedPhase1RootGuardian;
      default:
        return false;
    }
  });
}

function hasLockedGateInRoom(room: RoomData, progress: SavedProgress): boolean {
  if (room.lockedGates?.some((g) => !progress[g.flag])) return true;
  if (
    room.shortcuts?.some(
      (s) =>
        !(progress.unlockedShortcuts ?? []).includes(s.flag) &&
        !(s.flag === 'towerShortcutOpen' && progress.towerShortcutOpen)
    )
  ) {
    return true;
  }
  return false;
}

export const GameHud: React.FC<GameHudProps> = ({
  hud,
  progress,
  options,
  toastMessage,
  onOpenSettings,
  onHealClick,
}) => {
  const tr = getT(options.language);
  const healKey = formatKeyCode(options.keybinds.heal, options.language);
  const lanternKey = formatKeyCode(options.keybinds.lanternReveal, options.language);
  const mapKey = formatKeyCode(options.keybinds.map, options.language);
  const screenScale = options.screenScale;
  const highRead = options.highReadability;

  const energyPct = Math.max(0, Math.min(100, (hud.energy / hud.maxEnergy) * 100));
  const hasHealSkill = progress.abilities.includes('ultima_lembranca');
  const hasLanternReveal = progress.abilities.includes('lanterna_abismo');
  const hasTideBlessing = progress.abilities.includes('bencao_tres_mares');
  const lanternActive = progress.lanternRevealing !== false;

  const [maskFeedback, setMaskFeedback] = useState<'idle' | 'damage' | 'heal'>('idle');
  const prevDamageRef = useRef<number>(0);
  const prevHealRef = useRef<number>(0);

  useEffect(() => {
    const dmgAt = hud.lastDamagedAt ?? 0;
    const healAt = hud.lastHealedAt ?? 0;
    if (dmgAt > prevDamageRef.current) {
      prevDamageRef.current = dmgAt;
      setMaskFeedback('damage');
      const t = window.setTimeout(() => setMaskFeedback('idle'), 420);
      return () => window.clearTimeout(t);
    }
    if (healAt > prevHealRef.current) {
      prevHealRef.current = healAt;
      setMaskFeedback('heal');
      const t = window.setTimeout(() => setMaskFeedback('idle'), 450);
      return () => window.clearTimeout(t);
    }
  }, [hud.lastDamagedAt, hud.lastHealedAt]);

  const minimapGeometry = useMemo(() => {
    const cw = 11;
    const ch = 11;
    const padX = 5;
    const padY = 5;
    const rooms = Object.values(WORLD_ROOMS);
    const currentRoom = WORLD_ROOMS[hud.roomId] ?? WORLD_ROOMS[progress.roomId];
    const g = currentRoom?.mapGrid ?? { gx: 0, gy: 1, gw: 2, gh: 1 };
    const noxX = padX + (g.gx + Math.max(0.08, Math.min(0.92, hud.playerNormX)) * g.gw) * cw;
    const noxY = padY + (g.gy + Math.max(0.12, Math.min(0.88, hud.playerNormY)) * g.gh) * ch;
    const vbW = 164;
    const vbH = 76;
    const vbX = Math.max(0, noxX - vbW * 0.5);
    const vbY = Math.max(0, noxY - vbH * 0.5);
    return { cw, ch, padX, padY, rooms, noxX, noxY, vbX, vbY, vbW, vbH };
  }, [hud.roomId, hud.playerNormX, hud.playerNormY, progress.roomId]);

  const hudPaddingPx = 14 + Math.max(0, Math.min(10, screenScale)) * 5;
  const soulClipTop = 64 - (energyPct / 100) * 52;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-between transition-all duration-150"
      style={{ padding: `${hudPaddingPx}px` }}
    >
      {/* Top Row: Ornate Nox Vitality & Fragments | Active Boss Bar | Live Minimap & Settings Button */}
      <div className="flex items-start justify-between gap-4">
        {/* Top-Left: Ornate Crescent Portrait Medallion + Filigree Spine + Masks + Energy + Fragments */}
        <div className="relative flex items-start">
          {/* Circular Ornate Crescent Medallion */}
          <div className="relative flex h-[78px] w-[78px] shrink-0 items-center justify-center">
            <svg
              viewBox="0 0 88 88"
              fill="none"
              className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <clipPath id="hudSoulOrbClip">
                  <circle cx="48" cy="44" r="27" />
                </clipPath>
                <linearGradient id="hudSoulLiquid" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#E9DFFF" />
                  <stop offset="45%" stopColor="#8B5CF6" />
                  <stop offset="100%" stopColor="#3B0764" />
                </linearGradient>
                <linearGradient id="hudFiligreeSilver" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#F5F3FF" />
                  <stop offset="55%" stopColor="#C4B5FD" />
                  <stop offset="100%" stopColor="#8B5CF6" />
                </linearGradient>
              </defs>

              <circle cx="48" cy="44" r="28" fill="#070410" fillOpacity="0.95" />

              <g clipPath="url(#hudSoulOrbClip)">
                <rect
                  x="18"
                  y={soulClipTop}
                  width="60"
                  height="60"
                  fill="url(#hudSoulLiquid)"
                  fillOpacity="0.28"
                  className="transition-all duration-200"
                />
              </g>

              <path
                d="M32 10 C15 17, 9 32, 11 47 C13 61, 22 72, 36 78 C24 72, 18 60, 18 44 C18 28, 24 16, 32 10 Z"
                fill="url(#hudFiligreeSilver)"
                fillOpacity="0.18"
                stroke="#DDD6FE"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path
                d="M27 12 C21 6, 12 9, 14 16 C16 20, 22 18, 20 14 M22 74 C14 78, 8 72, 12 66 C15 62, 20 65, 17 69"
                stroke="#EDE9FE"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <circle cx="11.5" cy="43" r="1.9" fill="#E9DFFF" />
              <circle cx="13.5" cy="31" r="1.3" fill="#C4B5FD" />
              <circle cx="14" cy="56" r="1.3" fill="#C4B5FD" />

              <circle cx="48" cy="44" r="28" stroke="#E9DFFF" strokeOpacity="0.92" strokeWidth="1.9" />
              <circle cx="48" cy="44" r="24.5" stroke="#8B5CF6" strokeOpacity="0.48" strokeWidth="1.1" />
            </svg>

            <div className="relative z-10 ml-2 flex h-[50px] w-[50px] items-center justify-center overflow-hidden rounded-full">
              <NoxHudProfilePortraitSvg
                className="h-[50px] w-[50px] drop-shadow-[0_0_8px_rgba(233,223,255,0.4)]"
                damaged={maskFeedback === 'damage'}
              />
            </div>
          </div>

          {/* Right Side Stack: Masks Row -> Ornate Filigree Needle Spine -> Energy Bar -> Crystal Counter */}
          <div className="-ml-1 flex flex-col pt-1">
            <div className="flex items-center gap-1.5 pl-2" aria-label={`Vida: ${hud.hp} de ${hud.maxHp}`}>
              {Array.from({ length: hud.maxHp }).map((_, idx) => (
                <NoxFaceHealthIcon
                  key={idx}
                  lit={idx < hud.hp}
                  feedback={
                    maskFeedback === 'damage' && idx === hud.hp
                      ? 'damage'
                      : maskFeedback === 'heal' && idx === hud.hp - 1
                      ? 'heal'
                      : 'idle'
                  }
                />
              ))}
            </div>

            <svg
              viewBox="0 0 212 14"
              fill="none"
              className="-my-0.5 h-3.5 w-[212px] pointer-events-none"
              aria-hidden="true"
            >
              <path
                d="M0 7 H198 L210 7 M0 7 C7 2, 14 2, 20 7 C14 12, 7 12, 0 7 Z"
                stroke="#E9DFFF"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                d="M18 5 L186 6.2 L210 7 L186 7.8 L18 9 Z"
                fill="#DDD6FE"
                fillOpacity="0.82"
              />
              <path
                d="M8 2 C13 0.5, 19 3, 24 5 M8 12 C13 13.5, 19 11, 24 9"
                stroke="#C4B5FD"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>

            <div className="flex items-center gap-2 pl-2">
              <div className="relative h-2 w-36 overflow-hidden rounded-full border border-[#C4B5FD]/55 bg-[#070410]/92 shadow-[0_0_10px_rgba(139,92,246,0.28)]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#5B21B6] via-[#A78BFA] to-[#F5F3FF] transition-transform duration-150 origin-left"
                  style={{ transform: `scaleX(${energyPct / 100})` }}
                />
              </div>
              {hasHealSkill && (
                <button
                  type="button"
                  onClick={onHealClick}
                  className="pointer-events-auto border border-[#C4B5FD]/50 bg-[#0D081B]/88 px-1.5 py-0.5 font-display text-[10px] tracking-wider text-[#E9DFFF] hover:border-white hover:bg-[#24143E] transition-colors whitespace-nowrap shrink-0"
                  title={`${tr.hud.healTooltip} [${healKey}]`}
                >
                  {healKey}
                </button>
              )}
              {hasLanternReveal && (
                <span
                  className={`border px-1.5 py-0.5 font-display text-[10px] tracking-wider whitespace-nowrap shrink-0 ${
                    lanternActive
                      ? 'border-[#67E8F9]/70 bg-[#0D2131]/88 text-[#CFFAFE]'
                      : 'border-[#64748B]/45 bg-[#0D081B]/75 text-[#94A3B8]'
                  }`}
                  title={`${tr.hud.lanternTooltip} [${lanternKey}]`}
                >
                  {lanternKey}
                </span>
              )}
              {hasTideBlessing && (
                <span
                  className="border border-[#67E8F9]/75 bg-[#0A1E2E]/90 px-1.5 py-0.5 font-display text-[9px] tracking-wider text-[#A5F3FC] shadow-[0_0_8px_rgba(34,211,238,0.35)] whitespace-nowrap shrink-0"
                  title="Bênção das Três Marés (+30% Dano · Roubo de Vida Aquático)"
                >
                  {tr.hud.tideBlessing}
                </span>
              )}
              {hud.isSubmerged && (
                <span
                  className="border border-[#38BDF8]/65 bg-[#071929]/90 px-1.5 py-0.5 font-display text-[9px] tracking-wider text-[#7DD3FC] whitespace-nowrap shrink-0"
                >
                  {tr.hud.submerged}
                </span>
              )}
            </div>

            <div className="mt-1 flex items-center gap-2 pl-2 text-legible" title="Fragmentos de Memória">
              <CrystalIconSvg className="h-5 w-5 drop-shadow-[0_0_8px_rgba(129,140,248,0.65)]" />
              <span className="font-display text-lg font-semibold leading-none text-[#F8FAFC] tabular-nums drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
                {hud.fragments}
              </span>
            </div>
          </div>
        </div>

        {/* Top-Center Special Boss Bar(s) (supports multi-boss Stage 4 of Three Sisters) */}
        {(hud.bosses?.length ?? 0) > 1 ? (
          <div className="hidden md:flex flex-col items-center gap-1.5 pt-1 text-legible">
            <span className="font-display text-[10px] tracking-[0.22em] text-[#A5F3FC] uppercase">
              Ato Final · As Três Irmãs das Profundezas
            </span>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {hud.bosses!.map((b) => {
                const ratio = Math.max(0, Math.min(1, b.hp / Math.max(1, b.maxHp)));
                const barColor = b.accent ?? '#22D3EE';
                return (
                  <div key={b.id} className="flex flex-col items-center gap-0.5">
                    <div className="flex w-44 items-baseline justify-between gap-1">
                      <span className="font-display text-xs font-semibold tracking-[0.12em] text-[#F5F0FF] truncate">
                        {b.name.toUpperCase()}
                      </span>
                      <span className="font-display text-[9px] text-[#C4B5FD]/85 tabular-nums">
                        {Math.ceil(b.hp)}/{b.maxHp}
                      </span>
                    </div>
                    <div
                      className="h-2 w-44 overflow-hidden border bg-[#070812]/92 shadow-[0_0_12px_rgba(34,211,238,0.28)]"
                      style={{ borderColor: barColor }}
                    >
                      <div
                        className="h-full transition-transform duration-150 origin-left"
                        style={{
                          transform: `scaleX(${ratio})`,
                          background: `linear-gradient(90deg, ${barColor}99, ${barColor}, #F8FAFC)`,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          (hud.bosses?.[0] ?? hud.bossState) && (() => {
            const activeBoss = hud.bosses?.[0] ?? hud.bossState!;
            const accent = hud.bosses?.[0]?.accent;
            return (
              <div className="hidden md:flex flex-col items-center gap-1 pt-1 text-legible">
                <span className="font-display text-[11px] tracking-[0.2em] text-[#E9DFFF] uppercase">
                  {activeBoss.subtitle}
                  {activeBoss.phase
                    ? ` · Fase ${
                        activeBoss.phase === 3 ? 'III' : activeBoss.phase === 2 ? 'II' : 'I'
                      }`
                    : ''}
                </span>
                <span className="font-display text-base font-semibold tracking-[0.14em] text-[#F5F0FF]">
                  {activeBoss.name.toUpperCase()}
                </span>
                <div
                  className={`h-2.5 w-80 overflow-hidden border bg-[#080610]/92 ${
                    (activeBoss.phase ?? 1) >= 2
                      ? 'border-[#F4EEFF] shadow-[0_0_16px_rgba(168,85,247,0.5)]'
                      : 'border-[#C4B5FD]/65'
                  }`}
                  style={accent ? { borderColor: accent } : undefined}
                >
                  <div
                    className={`h-full transition-transform duration-150 origin-left ${
                      accent
                        ? ''
                        : activeBoss.phase === 3
                        ? 'bg-gradient-to-r from-[#701A75] via-[#E879F9] to-[#FFFFFF]'
                        : activeBoss.phase === 2
                        ? 'bg-gradient-to-r from-[#581C87] via-[#A855F7] to-[#F5F3FF]'
                        : 'bg-gradient-to-r from-[#6D28D9] via-[#8B5CF6] to-[#E9DFFF]'
                    }`}
                    style={{
                      transform: `scaleX(${Math.max(0, activeBoss.hp / Math.max(1, activeBoss.maxHp))})`,
                      ...(accent
                        ? { background: `linear-gradient(90deg, ${accent}99, ${accent}, #F8FAFC)` }
                        : {}),
                    }}
                  />
                </div>
              </div>
            );
          })()
        )}

        {/* Top-Right: Live Metroidvania Minimap + Discrete Settings Button */}
        <div className="flex items-start gap-2.5 shrink-0">
          <div className="hidden sm:flex flex-col border border-[#C4B5FD]/40 bg-[#080511]/82 px-2 py-1.5 backdrop-blur-[2px] shadow-[0_0_18px_rgba(8,5,17,0.85)]">
            <svg
              viewBox={`${minimapGeometry.vbX} ${minimapGeometry.vbY} ${minimapGeometry.vbW} ${minimapGeometry.vbH}`}
              className="h-[72px] w-[156px]"
              aria-label="Minimapa de Nymora"
            >
              {minimapGeometry.rooms.map((rm) => {
                const discovered = progress.discoveredRooms.includes(rm.id) || rm.id === hud.roomId;
                if (!discovered) return null;

                const g = rm.mapGrid ?? { gx: 0, gy: 1, gw: 2, gh: 1 };
                const rx = minimapGeometry.padX + g.gx * minimapGeometry.cw;
                const ry = minimapGeometry.padY + g.gy * minimapGeometry.ch;
                const rw = g.gw * minimapGeometry.cw - 1.5;
                const rh = g.gh * minimapGeometry.ch - 1.5;
                const isCurr = rm.id === hud.roomId;
                const hasSave = rm.saveLanterns.length > 0;
                const bossPending = hasUndefeatedBoss(rm, progress);
                const gateLocked = hasLockedGateInRoom(rm, progress);

                return (
                  <g key={rm.id}>
                    <rect
                      x={rx}
                      y={ry}
                      width={rw}
                      height={rh}
                      rx="1"
                      fill={isCurr ? '#5B21B6' : '#261742'}
                      fillOpacity={0.92}
                      stroke={isCurr ? '#F5F3FF' : '#A78BFA'}
                      strokeWidth={isCurr ? 1.15 : 0.75}
                    />
                    {hasSave && (
                      <circle cx={rx + 3.2} cy={ry + 3.2} r="1.4" fill="#FBBF24" />
                    )}
                    {bossPending && (
                      <circle cx={rx + rw - 3.2} cy={ry + 3.2} r="1.5" fill="#F43F5E" />
                    )}
                    {gateLocked && !bossPending && (
                      <rect x={rx + rw - 3.8} y={ry + rh - 3.8} width="2.4" height="2.4" fill="#F59E0B" />
                    )}
                  </g>
                );
              })}

              {/* Pulsing Nox Current Location Marker */}
              <circle
                cx={minimapGeometry.noxX}
                cy={minimapGeometry.noxY}
                r="3.2"
                fill="#FFFFFF"
                fillOpacity="0.28"
              />
              <circle
                cx={minimapGeometry.noxX}
                cy={minimapGeometry.noxY}
                r="1.9"
                fill="#FFFFFF"
                stroke="#C4B5FD"
                strokeWidth="0.7"
              />
            </svg>
            <div className="mt-0.5 flex items-center justify-between gap-2 border-t border-[#2A1D42]/80 pt-0.5 text-[9px] leading-none text-[#D8CCFF]/90">
              <span className={`max-w-[125px] truncate font-display tracking-wide ${highRead ? 'text-[11px] text-white' : ''}`}>
                {hud.roomName}
              </span>
              <span className={`font-display ${highRead ? 'text-[11px] text-white font-semibold' : 'text-[#C4B5FD]/80'}`}>
                [{mapKey}]
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenSettings}
            title={tr.hud.settingsTooltip}
            aria-label={tr.hud.settingsTooltip}
            className="pointer-events-auto group relative flex h-10 w-10 items-center justify-center border border-[#C4B5FD]/45 bg-[#0A0614]/82 text-[#E9DFFF] backdrop-blur-[2px] hover:border-[#F5F0FF] hover:bg-[#1B1033]/92 hover:shadow-[0_0_16px_rgba(139,92,246,0.45)] transition-all shrink-0"
          >
            <span className="pointer-events-none absolute inset-0.5 border border-[#8B5CF6]/30" />
            <Settings className="h-4 w-4 text-[#D8CCFF] group-hover:text-white group-hover:rotate-45 transition-all duration-200" />
          </button>
        </div>
      </div>

      {/* Bottom Row: Transient Atmospheric Toast & Contextual Interact Prompt */}
      <div className="flex flex-col items-center gap-3 pb-2">
        {toastMessage && (
          <div
            className={`border px-5 py-1.5 font-display font-medium tracking-wide text-[#F5F0FF] shadow-[0_0_22px_rgba(139,92,246,0.32)] ${
              highRead
                ? 'border-[#F5F0FF]/85 bg-[#05030A]/98 text-sm sm:text-base'
                : 'border-[#C4B5FD]/55 bg-[#0A0614]/92 text-xs sm:text-sm'
            }`}
          >
            {toastMessage}
          </div>
        )}

        {hud.interactPrompt && (
          <div
            className={`border px-4 py-1.5 font-display font-medium tracking-wider text-[#F5F0FF] shadow-[0_0_18px_rgba(139,92,246,0.28)] ${
              highRead
                ? 'border-[#FFFFFF]/90 bg-[#05030A]/98 text-sm sm:text-base'
                : 'border-[#E9DFFF]/65 bg-[#0A0614]/92 text-xs sm:text-sm'
            }`}
          >
            {hud.interactPrompt}
          </div>
        )}
      </div>
    </div>
  );
};
