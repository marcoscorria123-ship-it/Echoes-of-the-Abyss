import React, { useEffect, useState } from 'react';
import { ChevronDown, FastForward, Map, Sparkles, Sword, X } from 'lucide-react';
import {
  AbilityId,
  BladeColorId,
  DialogueChoice,
  DialogueLine,
  EcoArcanoId,
  SavedProgress,
} from '../game/types';
import { ABILITIES_CATALOG, ECOS_CATALOG, SWORD_COLORS } from '../game/worldData';
import {
  AbyssKingPortraitSvg,
  CrystalIconSvg,
  ErenPortraitSvg,
  KaelPortraitSvg,
  KuroPortraitSvg,
  LeviathanPortraitSvg,
  MiralPortraitSvg,
  MotherOfEchoesPortraitSvg,
  NoxPortraitSvg,
  SirenPortraitSvg,
  TrissPortraitSvg,
  VesperaPortraitSvg,
} from './NoxIcons';

interface DialogueBoxProps {
  lines: DialogueLine[];
  progress: SavedProgress;
  showErenShop: boolean;
  showKuroShop?: boolean;
  onBuyAbility: (abilityId: AbilityId, cost: number) => void;
  onBuyEco?: (ecoId: EcoArcanoId, cost: number) => void;
  onBuyEcoSlot?: (cost: number) => void;
  onBuySwordUpgrade?: (targetLevel: 2 | 3, cost: number) => void;
  onBuySwordColor?: (colorId: BladeColorId, cost: number) => void;
  onSelectChoice: (choice: DialogueChoice) => void;
  onClose: () => void;
}

const SHOP_ABILITIES: AbilityId[] = [
  'ultima_lembranca',
  'lamina_memoria',
  'passo_eco',
  'lanca_abissal',
  'explosao_abismo',
];

const KURO_ECOS: EcoArcanoId[] = [
  'eco_lamina_fendida',
  'eco_passos_sombrios',
  'eco_seiva_eterna',
  'eco_cristal_ressonante',
  'eco_esporo_espinho',
  'eco_coroa_abismo',
];

const KURO_COLORS: BladeColorId[] = ['amethyst', 'crimson', 'emerald', 'gold'];

const DialogueFiligreeBorder: React.FC = () => (
  <svg
    viewBox="0 0 760 190"
    preserveAspectRatio="none"
    fill="none"
    className="pointer-events-none absolute -inset-1.5 h-[calc(100%+12px)] w-[calc(100%+12px)] overflow-visible"
    aria-hidden="true"
  >
    {/* Main Double Gothic Violet Border */}
    <rect
      x="14"
      y="10"
      width="732"
      height="164"
      rx="10"
      stroke="#7C3AED"
      strokeOpacity="0.88"
      strokeWidth="1.8"
    />
    <rect
      x="18"
      y="14"
      width="724"
      height="156"
      rx="8"
      stroke="#A78BFA"
      strokeOpacity="0.28"
      strokeWidth="1"
    />

    {/* Four Corner Ornate Gothic Flourishes */}
    <path
      d="M8 32 C4 14, 14 4, 34 6 C22 10, 16 18, 18 28 M36 8 C46 2, 54 6, 48 13 C45 16, 40 14, 42 10"
      stroke="#A78BFA"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M752 32 C756 14, 746 4, 726 6 C738 10, 744 18, 742 28 M724 8 C714 2, 706 6, 712 13 C715 16, 720 14, 718 10"
      stroke="#A78BFA"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M8 152 C4 170, 14 180, 34 178 C22 174, 16 166, 18 156 M36 176 C46 182, 54 178, 48 171 C45 168, 40 170, 42 174"
      stroke="#A78BFA"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M752 152 C756 170, 746 180, 726 178 C738 174, 744 166, 742 156 M724 176 C714 182, 706 178, 712 171 C715 168, 720 170, 718 174"
      stroke="#A78BFA"
      strokeWidth="2"
      strokeLinecap="round"
    />

    {/* Bottom Center Ornate Diamond & Winged Tendrils */}
    <path
      d="M320 174 C340 183, 360 179, 370 174 M440 174 C420 183, 400 179, 390 174 M346 174 C354 167, 366 167, 372 174 M414 174 C406 167, 394 167, 388 174"
      stroke="#A78BFA"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <path
      d="M380 165 L389 174 L380 183 L371 174 Z"
      fill="#160E2B"
      stroke="#DDD6FE"
      strokeWidth="1.6"
    />
    <circle cx="380" cy="174" r="2.2" fill="#C4B5FD" />
  </svg>
);

export const DialogueBox: React.FC<DialogueBoxProps> = ({
  lines,
  progress,
  showErenShop,
  showKuroShop = false,
  onBuyAbility,
  onBuyEco,
  onBuyEcoSlot,
  onBuySwordUpgrade,
  onBuySwordColor,
  onSelectChoice,
  onClose,
}) => {
  const [lineIndex, setLineIndex] = useState(0);
  const [tab, setTab] = useState<'dialogue' | 'shop'>('dialogue');
  const [kuroCategory, setKuroCategory] = useState<'ecos' | 'sword' | 'skills'>('ecos');
  const [revealedChars, setRevealedChars] = useState(0);

  const hasShop = showErenShop || showKuroShop;

  useEffect(() => {
    setLineIndex(0);
    setRevealedChars(0);
    setTab('dialogue');
  }, [lines]);

  const currentLine = lines[Math.min(lineIndex, Math.max(0, lines.length - 1))];
  const isLastLine = lineIndex >= lines.length - 1;
  const fullText = currentLine?.text ?? '';
  const isTyping = tab === 'dialogue' && revealedChars < fullText.length;

  useEffect(() => {
    if (!currentLine || tab !== 'dialogue') return;
    setRevealedChars(0);
    const interval = window.setInterval(() => {
      setRevealedChars((prev) => {
        if (prev >= fullText.length) {
          window.clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 18);
    return () => window.clearInterval(interval);
  }, [lineIndex, fullText, tab, currentLine]);

  const handleAdvance = () => {
    if (!currentLine) {
      onClose();
      return;
    }
    if (isTyping) {
      setRevealedChars(fullText.length);
      return;
    }
    if (currentLine.choices && currentLine.choices.length > 0) {
      return;
    }
    if (!isLastLine) {
      setLineIndex((i) => i + 1);
    } else if (hasShop) {
      setTab('shop');
    } else {
      onClose();
    }
  };

  const handleSkip = () => {
    if (isTyping) {
      setRevealedChars(fullText.length);
      return;
    }
    const nextChoiceIdx = lines.findIndex(
      (l, idx) => idx >= lineIndex && l.choices && l.choices.length > 0
    );
    if (nextChoiceIdx >= 0 && nextChoiceIdx !== lineIndex) {
      setLineIndex(nextChoiceIdx);
      setRevealedChars(lines[nextChoiceIdx].text.length);
      return;
    }
    if (currentLine?.choices && currentLine.choices.length > 0) return;
    if (hasShop) {
      setTab('shop');
    } else {
      onClose();
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (tab !== 'dialogue' || !currentLine) return;
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        handleAdvance();
      } else if (!isTyping && currentLine.choices && currentLine.choices.length > 0) {
        const idx = e.key === '1' ? 0 : e.key === '2' ? 1 : e.key === '3' ? 2 : -1;
        if (idx >= 0 && currentLine.choices[idx]) {
          e.preventDefault();
          onSelectChoice(currentLine.choices[idx]);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const renderPortrait = () => {
    if (!currentLine) return null;
    if (currentLine.portrait === 'eren') {
      return <ErenPortraitSvg className="h-16 w-16" expression={currentLine.expression} />;
    }
    if (currentLine.portrait === 'triss') {
      return <TrissPortraitSvg className="h-16 w-16" expression={currentLine.expression} />;
    }
    if (currentLine.portrait === 'kuro') {
      return <KuroPortraitSvg className="h-16 w-16" expression={currentLine.expression} />;
    }
    if (currentLine.portrait === 'abyss_king') {
      return <AbyssKingPortraitSvg className="h-16 w-16" expression={currentLine.expression} />;
    }
    if (currentLine.portrait === 'miral') {
      return <MiralPortraitSvg className="h-16 w-16" expression={currentLine.expression} />;
    }
    if (currentLine.portrait === 'mother_echoes') {
      return <MotherOfEchoesPortraitSvg className="h-16 w-16" expression={currentLine.expression} />;
    }
    if (currentLine.portrait === 'vespera') {
      return <VesperaPortraitSvg className="h-16 w-16" expression={currentLine.expression} />;
    }
    if (currentLine.portrait === 'kael') {
      return <KaelPortraitSvg className="h-16 w-16" expression={currentLine.expression} />;
    }
    if (
      currentLine.portrait === 'nerissa' ||
      currentLine.portrait === 'meliora' ||
      currentLine.portrait === 'thalassa'
    ) {
      return (
        <SirenPortraitSvg
          className="h-16 w-16"
          expression={currentLine.expression}
          sister={currentLine.portrait}
        />
      );
    }
    if (currentLine.portrait === 'leviathan') {
      return <LeviathanPortraitSvg className="h-16 w-16" expression={currentLine.expression} />;
    }
    return <NoxPortraitSvg className="h-16 w-16" expression={currentLine.expression} />;
  };

  const hasChoicesReady =
    !isTyping && Boolean(currentLine?.choices && currentLine.choices.length > 0);

  const maxEcoSlots = progress.maxEcoSlots ?? 3;
  const nextSlotCost = 45 + Math.max(0, maxEcoSlots - 3) * 35;
  const swordLevel = progress.swordLevel ?? 1;
  const unlockedEcos = progress.unlockedEcos ?? [];
  const unlockedColors = progress.unlockedSwordColors ?? ['violet'];

  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center bg-[#040208]/42 p-4 pb-7 sm:p-8">
      <div className="relative w-full max-w-[780px] rounded-xl bg-[#07050F]/95 px-6 py-5 sm:px-7 sm:py-6 shadow-[0_12px_55px_rgba(4,2,10,0.96)] backdrop-blur-[3px]">
        <DialogueFiligreeBorder />

        {/* Top Utility Strip */}
        <div className="relative z-10 mb-2 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {hasShop && (
              <>
                <button
                  type="button"
                  onClick={() => setTab('dialogue')}
                  className={`font-display px-3 py-1 text-[11px] tracking-wider transition-colors whitespace-nowrap shrink-0 ${
                    tab === 'dialogue'
                      ? 'bg-[#21143B] text-[#F5F0FF] border border-[#A78BFA]/70'
                      : 'border border-transparent text-[#C4B5FD]/70 hover:text-[#F5F0FF]'
                  }`}
                >
                  CONVERSA
                </button>
                <button
                  type="button"
                  onClick={() => setTab('shop')}
                  className={`font-display flex items-center gap-1.5 px-3 py-1 text-[11px] tracking-wider transition-colors whitespace-nowrap shrink-0 ${
                    tab === 'shop'
                      ? 'bg-[#21143B] text-[#F5F0FF] border border-[#A78BFA]/70'
                      : 'border border-transparent text-[#C4B5FD]/70 hover:text-[#F5F0FF]'
                  }`}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{showKuroShop ? 'TENDA DE KURO' : 'APRIMORAMENTOS'}</span>
                </button>
              </>
            )}
          </div>

          <div className="flex items-center gap-3 ml-auto">
            {hasShop && (
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#F5F0FF] tabular-nums">
                <CrystalIconSvg className="h-4 w-4" />
                <span>{progress.fragments}</span>
              </div>
            )}
            {tab === 'dialogue' && currentLine && (!isLastLine || isTyping) && !hasChoicesReady && (
              <button
                type="button"
                onClick={handleSkip}
                className="flex items-center gap-1 px-2 py-0.5 text-[11px] text-[#C4B5FD]/70 hover:text-[#F5F0FF] transition-colors whitespace-nowrap shrink-0"
              >
                <FastForward className="h-3 w-3" />
                <span>Pular</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="rounded p-1 text-[#C4B5FD]/70 hover:bg-[#24143E] hover:text-[#F5F0FF] transition-colors"
              aria-label="Fechar diálogo"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {tab === 'dialogue' && currentLine ? (
          <div className="relative z-10 flex items-center gap-5">
            <div className="relative flex h-[84px] w-[84px] shrink-0 items-center justify-center rounded-full border-2 border-[#7C3AED]/65 bg-[#090612] shadow-[inset_0_0_22px_rgba(124,58,237,0.28),0_0_20px_rgba(139,92,246,0.22)]">
              <div className="pointer-events-none absolute inset-1 rounded-full border border-[#C4B5FD]/25" />
              {renderPortrait()}
            </div>

            <div className="relative flex-1 min-w-0 pr-5">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-display text-base sm:text-lg font-semibold tracking-wide text-[#A78BFA]">
                  {currentLine.speaker}
                </h3>
                {lines.length > 1 && (
                  <span className="text-[11px] text-[#C4B5FD]/50 tabular-nums">
                    {lineIndex + 1}/{lines.length}
                  </span>
                )}
              </div>

              <p
                onClick={handleAdvance}
                className="mt-1 min-h-[3.2rem] cursor-pointer text-sm sm:text-base leading-relaxed text-[#F5F3FF]"
              >
                {fullText.slice(0, revealedChars)}
                {isTyping && (
                  <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 animate-pulse bg-[#C4B5FD]" />
                )}
              </p>

              {hasChoicesReady && currentLine.choices && (
                <div className="mt-3 flex flex-col gap-2 border-t border-[#2E1E4E]/80 pt-3">
                  {currentLine.choices.map((choice, idx) => (
                    <button
                      key={choice.consequenceId}
                      type="button"
                      onClick={() => onSelectChoice(choice)}
                      className="flex items-center justify-between gap-3 border border-[#7C3AED]/55 bg-[#120A24]/92 px-3.5 py-2 text-left text-xs sm:text-sm text-[#F5F0FF] hover:border-[#DDD6FE] hover:bg-[#24143E] transition-colors"
                    >
                      <span>
                        <span className="mr-2 font-display text-[11px] text-[#A78BFA]">{idx + 1}.</span>
                        {choice.label}
                      </span>
                      <span className="font-display text-[10px] tracking-wider text-[#C4B5FD]/75">
                        ◆
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {!hasChoicesReady && (
                <button
                  type="button"
                  onClick={handleAdvance}
                  aria-label="Avançar diálogo"
                  title="Espaço / Clique para avançar"
                  className="absolute -bottom-1 right-0 flex items-center gap-1.5 text-xs text-[#A78BFA] hover:text-[#E9DFFF] transition-colors"
                >
                  {isLastLine && hasShop && !isTyping && (
                    <span className="font-display text-[10px] tracking-wider text-[#C4B5FD]">
                      {showKuroShop ? 'TENDA' : 'MELHORIAS'}
                    </span>
                  )}
                  <ChevronDown className="h-4 w-4 animate-bounce fill-[#8B5CF6] text-[#C4B5FD]" />
                </button>
              )}
            </div>
          </div>
        ) : showKuroShop ? (
          <div className="relative z-10 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2A1B47] pb-2">
              <div className="flex items-center gap-1.5">
                {[
                  { id: 'ecos' as const, label: 'Ecos Arcanos & Slots' },
                  { id: 'sword' as const, label: 'Espada & Cores' },
                  { id: 'skills' as const, label: 'Poderes' },
                ].map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setKuroCategory(c.id)}
                    className={`px-2.5 py-1 font-display text-[10px] tracking-wider transition-colors ${
                      kuroCategory === c.id
                        ? 'border border-[#A78BFA] bg-[#24143E] text-[#F5F0FF]'
                        : 'border border-transparent text-[#C4B5FD]/70 hover:text-white'
                    }`}
                  >
                    {c.label.toUpperCase()}
                  </button>
                ))}
              </div>
              <span className="text-[11px] text-[#C4B5FD]/80">
                Slots de Eco: <strong className="text-white">{maxEcoSlots}/6</strong> · Lâmina Nv.{' '}
                <strong className="text-white">{swordLevel}</strong>
              </span>
            </div>

            <div className="grid max-h-[42vh] gap-2 overflow-y-auto pr-1">
              {kuroCategory === 'ecos' && (
                <>
                  {/* Extra Eco Slot Purchase */}
                  <div className="flex items-center justify-between gap-4 border border-[#5B21B6]/70 bg-[#140B29]/85 p-3">
                    <div>
                      <span className="font-display text-sm font-semibold text-[#E9DFFF]">
                        Engaste Adicional de Eco ({maxEcoSlots}/6)
                      </span>
                      <p className="mt-0.5 text-xs text-[#C4B5FD]/80">
                        Amplia sua capacidade máxima de Ecos Arcanos equipáveis simultaneamente.
                      </p>
                    </div>
                    {maxEcoSlots >= 6 ? (
                      <span className="text-xs font-medium text-[#6EE7B7] whitespace-nowrap shrink-0">
                        Máximo
                      </span>
                    ) : (
                      <button
                        type="button"
                        disabled={progress.fragments < nextSlotCost || !onBuyEcoSlot}
                        onClick={() => onBuyEcoSlot?.(nextSlotCost)}
                        className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                          progress.fragments >= nextSlotCost
                            ? 'bg-[#8B5CF6] text-[#080610] hover:bg-[#C4B5FD]'
                            : 'bg-[#24143E]/70 text-[#C4B5FD]/45 cursor-not-allowed'
                        }`}
                      >
                        <CrystalIconSvg className="h-3.5 w-3.5" />
                        <span className="tabular-nums">{nextSlotCost}</span>
                      </button>
                    )}
                  </div>

                  {KURO_ECOS.map((ecoId) => {
                    const eco = ECOS_CATALOG[ecoId];
                    const owned = unlockedEcos.includes(ecoId);
                    const canAfford = progress.fragments >= eco.cost;
                    return (
                      <div
                        key={eco.id}
                        className="flex items-center justify-between gap-4 border border-[#24143E] bg-[#080610]/78 p-3"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-display text-sm font-semibold" style={{ color: eco.accent }}>
                              {eco.name}
                            </span>
                            <span className="text-[11px] text-[#C4B5FD]/75">· {eco.slots} slot(s)</span>
                          </div>
                          <p className="mt-0.5 text-xs text-[#C4B5FD]/82">{eco.effectText}</p>
                        </div>
                        {owned ? (
                          <span className="text-xs font-medium text-[#6EE7B7] whitespace-nowrap shrink-0">
                            No Inventário
                          </span>
                        ) : (
                          <button
                            type="button"
                            disabled={!canAfford || !onBuyEco}
                            onClick={() => onBuyEco?.(eco.id, eco.cost)}
                            className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                              canAfford
                                ? 'bg-[#8B5CF6] text-[#080610] hover:bg-[#C4B5FD]'
                                : 'bg-[#24143E]/70 text-[#C4B5FD]/45 cursor-not-allowed'
                            }`}
                          >
                            <CrystalIconSvg className="h-3.5 w-3.5" />
                            <span className="tabular-nums">{eco.cost}</span>
                          </button>
                        )}
                      </div>
                    );
                  })}
                </>
              )}

              {kuroCategory === 'sword' && (
                <>
                  {[
                    {
                      level: 2 as const,
                      title: 'Forja II — Lâmina Temperada de Nymora',
                      desc: 'Aumenta o dano base da espada (+1), amplia o corte e fortalece o golpe pogo.',
                      cost: 55,
                    },
                    {
                      level: 3 as const,
                      title: 'Forja III — Lâmina Soberana do Abismo',
                      desc: 'Evolução máxima de aço arcano: +2 de dano total, maior alcance e onda carregada veloz.',
                      cost: 95,
                    },
                  ].map((up) => {
                    const owned = swordLevel >= up.level;
                    const lockedPrev = up.level === 3 && swordLevel < 2;
                    const canAfford = progress.fragments >= up.cost && !lockedPrev;
                    return (
                      <div
                        key={up.level}
                        className="flex items-center justify-between gap-4 border border-[#3B2561] bg-[#0B0718]/85 p-3"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <Sword className="h-3.5 w-3.5 text-[#E9DFFF]" />
                            <span className="font-display text-sm font-semibold text-[#E9DFFF]">
                              {up.title}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-[#C4B5FD]/82">{up.desc}</p>
                        </div>
                        {owned ? (
                          <span className="text-xs font-medium text-[#6EE7B7] whitespace-nowrap shrink-0">
                            Forjada
                          </span>
                        ) : (
                          <button
                            type="button"
                            disabled={!canAfford || !onBuySwordUpgrade}
                            onClick={() => onBuySwordUpgrade?.(up.level, up.cost)}
                            className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                              canAfford
                                ? 'bg-[#8B5CF6] text-[#080610] hover:bg-[#C4B5FD]'
                                : 'bg-[#24143E]/70 text-[#C4B5FD]/45 cursor-not-allowed'
                            }`}
                          >
                            <CrystalIconSvg className="h-3.5 w-3.5" />
                            <span className="tabular-nums">{lockedPrev ? 'Req. II' : up.cost}</span>
                          </button>
                        )}
                      </div>
                    );
                  })}

                  {KURO_COLORS.map((colorId) => {
                    const def = SWORD_COLORS[colorId];
                    const owned = unlockedColors.includes(colorId);
                    const canAfford = progress.fragments >= def.cost;
                    return (
                      <div
                        key={def.id}
                        className="flex items-center justify-between gap-4 border border-[#24143E] bg-[#080610]/78 p-3"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className="h-5 w-5 shrink-0 border border-white/40"
                            style={{ background: def.glow, boxShadow: `0 0 10px ${def.glow}` }}
                          />
                          <div>
                            <span className="font-display text-sm font-semibold text-[#F5F0FF]">
                              Essência de Lâmina: {def.name}
                            </span>
                            <p className="text-xs text-[#C4B5FD]/78">{def.unlockHint}</p>
                          </div>
                        </div>
                        {owned ? (
                          <span className="text-xs font-medium text-[#6EE7B7] whitespace-nowrap shrink-0">
                            Desbloqueada
                          </span>
                        ) : (
                          <button
                            type="button"
                            disabled={!canAfford || !onBuySwordColor}
                            onClick={() => onBuySwordColor?.(def.id, def.cost)}
                            className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                              canAfford
                                ? 'bg-[#8B5CF6] text-[#080610] hover:bg-[#C4B5FD]'
                                : 'bg-[#24143E]/70 text-[#C4B5FD]/45 cursor-not-allowed'
                            }`}
                          >
                            <CrystalIconSvg className="h-3.5 w-3.5" />
                            <span className="tabular-nums">{def.cost}</span>
                          </button>
                        )}
                      </div>
                    );
                  })}
                </>
              )}

              {kuroCategory === 'skills' &&
                SHOP_ABILITIES.map((id) => {
                  const info = ABILITIES_CATALOG[id];
                  const owned = progress.abilities.includes(id);
                  const canAfford = progress.fragments >= info.cost;
                  return (
                    <div
                      key={id}
                      className="flex items-center justify-between gap-4 border border-[#24143E] bg-[#080610]/78 p-3"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-display text-sm font-semibold text-[#E9DFFF]">
                            {info.name}
                          </span>
                          <span className="text-xs text-[#C4B5FD]/70">· {info.subtitle}</span>
                        </div>
                        <p className="mt-0.5 text-xs text-[#C4B5FD]/80">{info.description}</p>
                      </div>
                      {owned ? (
                        <span className="text-xs font-medium text-[#6EE7B7] whitespace-nowrap shrink-0">
                          Adquirida
                        </span>
                      ) : (
                        <button
                          type="button"
                          disabled={!canAfford}
                          onClick={() => onBuyAbility(id, info.cost)}
                          className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                            canAfford
                              ? 'bg-[#8B5CF6] text-[#080610] hover:bg-[#C4B5FD]'
                              : 'bg-[#24143E]/70 text-[#C4B5FD]/45 cursor-not-allowed'
                          }`}
                        >
                          <CrystalIconSvg className="h-3.5 w-3.5" />
                          <span className="tabular-nums">{info.cost}</span>
                        </button>
                      )}
                    </div>
                  );
                })}
            </div>
          </div>
        ) : (
          <div className="relative z-10 space-y-3">
            <div className="flex items-center gap-2 text-xs text-[#C4B5FD]/85">
              <Map className="h-4 w-4 text-[#8B5CF6]" />
              <span>Eren já traçou as câmaras do Vale dos Esquecidos no seu minimapa.</span>
            </div>

            <div className="grid gap-2.5">
              {SHOP_ABILITIES.map((id) => {
                const info = ABILITIES_CATALOG[id];
                const owned = progress.abilities.includes(id);
                const canAfford = progress.fragments >= info.cost;

                return (
                  <div
                    key={id}
                    className="flex items-center justify-between gap-4 border border-[#24143E] bg-[#080610]/70 p-3"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-display text-sm font-semibold text-[#E9DFFF]">
                          {info.name}
                        </span>
                        <span className="text-xs text-[#C4B5FD]/70">· {info.subtitle}</span>
                      </div>
                      <p className="mt-0.5 text-xs text-[#C4B5FD]/80">{info.description}</p>
                    </div>

                    {owned ? (
                      <span className="text-xs font-medium text-[#C4B5FD] whitespace-nowrap shrink-0">
                        Adquirida
                      </span>
                    ) : (
                      <button
                        type="button"
                        disabled={!canAfford}
                        onClick={() => onBuyAbility(id, info.cost)}
                        className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                          canAfford
                            ? 'bg-[#8B5CF6] text-[#080610] hover:bg-[#C4B5FD]'
                            : 'bg-[#24143E]/70 text-[#C4B5FD]/45 cursor-not-allowed'
                        }`}
                      >
                        <CrystalIconSvg className="h-3.5 w-3.5" />
                        <span className="tabular-nums">{info.cost}</span>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

