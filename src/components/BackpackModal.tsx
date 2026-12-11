import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { BookMarked, BookOpen, Check, Compass, Lock, Shield, Sparkles, Sword, Wrench, X } from 'lucide-react';
import { CLUES_CATALOG, evaluateQuests } from '../game/quests';
import { BladeColorId, EcoArcanoId, SavedProgress } from '../game/types';
import {
  ABILITIES_CATALOG,
  calculateCompletionPct,
  ECOS_CATALOG,
  ECO_SYNERGIES,
  getActiveSynergies,
  getDiscoveryLevel,
  LORE_MEMORIES,
  SWORD_COLORS,
  WORLD_ROOMS,
} from '../game/worldData';
import { HudSnapshot } from './GameCanvas';
import { CrystalIconSvg } from './NoxIcons';
import { NymoraParchmentMap } from './NymoraParchmentMap';

export type BackpackTabId = 'gear' | 'ecos' | 'journal' | 'map' | 'memories' | 'controls';

interface BackpackModalProps {
  progress: SavedProgress;
  hud?: HudSnapshot;
  initialTab?: BackpackTabId;
  onPinQuest?: (questId: string) => void;
  onToggleEquipEco?: (ecoId: EcoArcanoId) => void;
  onSelectSwordColor?: (colorId: BladeColorId) => void;
  onClose: () => void;
}

interface InventoryEntry {
  id: string;
  name: string;
  category: 'Equipamento' | 'Arma' | 'Habilidade' | 'Relíquia' | 'Memória';
  slotLabel?: string;
  unlocked: boolean;
  count?: number;
  icon:
    | 'hood'
    | 'cloak'
    | 'boots'
    | 'sword'
    | 'lantern'
    | 'map'
    | 'feather'
    | 'wind'
    | 'heart'
    | 'crystal'
    | 'lore'
    | 'seal'
    | 'rune'
    | 'lance'
    | 'pulse'
    | 'root_fragment'
    | 'ascend'
    | 'roots'
    | 'tides';
  description: string;
  requirement: string;
}

const SlotGlyphSvg: React.FC<{
  icon: InventoryEntry['icon'];
  unlocked: boolean;
  upgraded?: boolean;
}> = ({ icon, unlocked, upgraded }) => {
  const stroke = !unlocked ? '#4D4266' : upgraded ? '#93C5FD' : '#F4EEFF';
  const accent = !unlocked ? '#2D2442' : upgraded ? '#C4B5FD' : '#C89B54';

  return (
    <svg viewBox="0 0 40 40" fill="none" className="h-9 w-9" aria-hidden="true">
      {icon === 'hood' && (
        <path
          d="M11 30 C11 18, 14 9, 21 7 C26 6, 30 9, 28 15 L29 30 Z M16 19 A1.5 2.5 0 1 1 16 24 M23 19 A1.5 2.5 0 1 1 23 24"
          stroke={stroke}
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      )}
      {icon === 'cloak' && (
        <path
          d="M13 10 L27 10 L31 30 L24 27 L20 32 L16 27 L9 30 Z"
          fill={unlocked ? '#291547' : 'none'}
          stroke={stroke}
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      )}
      {icon === 'boots' && (
        <path
          d="M11 12 V26 H18 V30 H9 V12 Z M22 12 V26 H30 V30 H20 V12 Z"
          stroke={stroke}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      )}
      {icon === 'sword' && (
        <path
          d="M10 30 L30 10 M24 10 H30 V16 M12 24 L17 29"
          stroke={stroke}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {icon === 'lantern' && (
        <>
          <path d="M20 8 V12 M14 12 H26 L24 28 H16 Z" stroke={stroke} strokeWidth="1.7" />
          <rect x="18" y="16" width="4" height="8" fill={accent} />
        </>
      )}
      {icon === 'map' && (
        <path
          d="M9 12 L16 9 L24 12 L31 9 V28 L24 31 L16 28 L9 31 Z M16 9 V28 M24 12 V31"
          stroke={stroke}
          strokeWidth="1.5"
        />
      )}
      {icon === 'feather' && (
        <path
          d="M11 29 C13 18, 20 11, 29 9 C27 18, 22 24, 13 26 M10 31 H28"
          stroke={stroke}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      )}
      {icon === 'wind' && (
        <path
          d="M8 15 H26 C29 15, 29 11, 26 11 M10 21 H31 C33 21, 33 25, 30 25 M8 27 H23"
          stroke={stroke}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      )}
      {icon === 'heart' && (
        <path
          d="M20 30 C12 24, 10 18, 13 14 C16 11, 19 13, 20 16 C21 13, 24 11, 27 14 C30 18, 28 24, 20 30 Z"
          fill={unlocked ? '#4ADE80' : 'none'}
          fillOpacity={unlocked ? 0.32 : 0}
          stroke={unlocked ? '#6EE7B7' : stroke}
          strokeWidth="1.7"
        />
      )}
      {icon === 'crystal' && (
        <path
          d="M20 7 L28 16 L24 31 L20 33 L16 31 L12 16 Z"
          fill={unlocked ? '#8B5CF6' : 'none'}
          fillOpacity="0.45"
          stroke={stroke}
          strokeWidth="1.6"
        />
      )}
      {icon === 'lore' && (
        <path
          d="M12 10 H28 V30 H12 Z M16 16 H24 M16 21 H24 M16 26 H21"
          stroke={stroke}
          strokeWidth="1.5"
        />
      )}
      {icon === 'seal' && (
        <path
          d="M20 7 L31 20 L20 33 L9 20 Z M20 13 L26 20 L20 27 L14 20 Z"
          stroke={accent}
          strokeWidth="1.6"
        />
      )}
      {icon === 'rune' && (
        <path
          d="M20 7 V33 M13 13 L27 27 M27 13 L13 27 M20 7 L26 13 L20 19 L14 13 Z"
          stroke={unlocked ? '#6EE7B7' : stroke}
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      )}
      {icon === 'lance' && (
        <path
          d="M8 28 L30 10 M22 10 L31 9 L29 18 M11 21 L17 27"
          stroke={unlocked ? '#E9DFFF' : stroke}
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {icon === 'pulse' && (
        <>
          <circle cx="20" cy="20" r="11" stroke={unlocked ? '#C084FC' : stroke} strokeWidth="1.6" strokeDasharray="3 2" />
          <circle cx="20" cy="20" r="5" fill={unlocked ? '#E9DFFF' : 'none'} stroke={stroke} strokeWidth="1.6" />
        </>
      )}
      {icon === 'root_fragment' && (
        <>
          <path
            d="M20 7 C25 13, 28 20, 20 33 C12 20, 15 13, 20 7 Z"
            fill={unlocked ? '#10B981' : 'none'}
            fillOpacity={unlocked ? 0.35 : 0}
            stroke={unlocked ? '#6EE7B7' : stroke}
            strokeWidth="1.7"
          />
          <circle cx="20" cy="19" r="3" fill={unlocked ? '#ECFDF5' : 'none'} stroke={stroke} strokeWidth="1.2" />
        </>
      )}
      {icon === 'ascend' && (
        <>
          <path
            d="M20 8 L28 19 H23 V32 H17 V19 H12 Z"
            fill={unlocked ? '#FDE68A' : 'none'}
            fillOpacity={unlocked ? 0.28 : 0}
            stroke={unlocked ? '#FDE68A' : stroke}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path d="M10 28 Q20 22 30 28" stroke={unlocked ? '#F5F3FF' : stroke} strokeWidth="1.3" strokeLinecap="round" />
        </>
      )}
      {icon === 'roots' && (
        <>
          <path
            d="M20 9 V28 M20 19 C15 17, 11 19, 10 24 M20 22 C25 20, 29 22, 30 27 M15 12 C18 9, 22 9, 25 12"
            stroke={unlocked ? '#34D399' : stroke}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="20" cy="14" r="3" fill={unlocked ? '#6EE7B7' : 'none'} stroke={stroke} strokeWidth="1.2" />
        </>
      )}
      {icon === 'tides' && (
        <>
          <path
            d="M9 17 Q14.5 11 20 17 T31 17 M9 24 Q14.5 18 20 24 T31 24 M20 8 V30"
            stroke={unlocked ? '#22D3EE' : stroke}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="20" cy="12" r="2.6" fill={unlocked ? '#C084FC' : 'none'} stroke={unlocked ? '#A5F3FC' : stroke} strokeWidth="1.2" />
        </>
      )}
    </svg>
  );
};

export const BackpackModal: React.FC<BackpackModalProps> = ({
  progress,
  hud,
  initialTab = 'gear',
  onPinQuest,
  onToggleEquipEco,
  onSelectSwordColor,
  onClose,
}) => {
  const [mainTab, setMainTab] = useState<BackpackTabId>(initialTab);
  const [bagFilter, setBagFilter] = useState<'all' | 'gear' | 'abilities' | 'lore'>('all');
  const [questFilter, setQuestFilter] = useState<'all' | 'main' | 'side'>('all');

  useEffect(() => {
    setMainTab(initialTab);
  }, [initialTab]);

  const hasBlade = progress.abilities.includes('lamina_memoria');
  const hasDoubleJump = progress.abilities.includes('salto_espectral');
  const hasEchoDash = progress.abilities.includes('passo_eco');
  const hasHeal = progress.abilities.includes('ultima_lembranca');
  const hasLance = progress.abilities.includes('lanca_abissal');
  const hasPulse = progress.abilities.includes('explosao_abismo');
  const hasAscensional = progress.abilities.includes('salto_ascensional');
  const hasRootPower = progress.abilities.includes('pulso_raizes');
  const hasLanternReveal = progress.abilities.includes('lanterna_abismo');
  const hasTideBlessing = progress.abilities.includes('bencao_tres_mares');

  const swordLevel = progress.swordLevel ?? 1;
  const swordColorId: BladeColorId = progress.swordColor ?? 'violet';
  const swordColorDef = SWORD_COLORS[swordColorId] ?? SWORD_COLORS.violet;
  const unlockedSwordColors = progress.unlockedSwordColors ?? ['violet'];
  const unlockedEcos = progress.unlockedEcos ?? ['eco_chama_viva'];
  const equippedEcos = progress.equippedEcos ?? [];
  const maxEcoSlots = progress.maxEcoSlots ?? 3;
  const usedEcoSlots = equippedEcos.reduce(
    (sum, id) => sum + (ECOS_CATALOG[id]?.slots ?? 1),
    0
  );
  const activeSynergies = useMemo(() => getActiveSynergies(equippedEcos), [equippedEcos]);
  const hasSplitBladeEco = equippedEcos.includes('eco_lamina_fendida');
  const baseAttack = 1 + (hasBlade ? 1 : 0) + (swordLevel - 1) + (hasSplitBladeEco ? 1 : 0);
  const effectiveAttack = hasTideBlessing ? (baseAttack * 1.3).toFixed(1) : String(baseAttack);
  const effectiveReach = 72 + (hasBlade ? 18 : 0) + (swordLevel - 1) * 12 + (hasSplitBladeEco ? 16 : 0);
  const discoveryRank = Math.max(1, Math.floor(getDiscoveryLevel(progress)));

  const completionPct = calculateCompletionPct(progress);
  const currentHp = hud?.hp ?? progress.hp ?? 5;
  const maxHp = hud?.maxHp ?? 5 + (progress.maxHpBonus ?? 0);
  const currentEnergy = hud?.energy ?? progress.energy ?? 60;
  const maxEnergy = hud?.maxEnergy ?? 100;
  const currentRegion = hud?.region ?? WORLD_ROOMS[progress.roomId]?.region ?? 'Vale dos Esquecidos';

  const quests = useMemo(() => evaluateQuests(progress), [progress]);
  const unlockedQuests = useMemo(() => quests.filter((q) => q.unlocked), [quests]);
  const filteredQuests = useMemo(
    () =>
      unlockedQuests.filter((q) => {
        if (questFilter === 'all') return true;
        return q.kind === questFilter;
      }),
    [unlockedQuests, questFilter]
  );

  const [selectedQuestId, setSelectedQuestId] = useState<string>(
    progress.activeQuestId ?? unlockedQuests[0]?.id ?? 'main_awakening'
  );
  const selectedQuest =
    filteredQuests.find((q) => q.id === selectedQuestId) ??
    unlockedQuests.find((q) => q.id === selectedQuestId) ??
    filteredQuests[0] ??
    unlockedQuests[0];

  const discoveredClueDefs = useMemo(
    () =>
      (progress.discoveredClues ?? [])
        .map((id) => CLUES_CATALOG[id])
        .filter(Boolean)
        .reverse(),
    [progress.discoveredClues]
  );

  const [selectedMapRoomId, setSelectedMapRoomId] = useState<string>(progress.roomId);

  const equippedEntries: InventoryEntry[] = [
    {
      id: 'eq_hood',
      name: 'Capuz das Sombras',
      category: 'Equipamento',
      slotLabel: 'CAPUZ',
      unlocked: true,
      icon: 'hood',
      description:
        'Tecido escuro que oculta o rosto de Nox e preserva os olhos luminosos contra as brumas do Abismo.',
      requirement: 'Equipamento inicial do viajante.',
    },
    {
      id: 'eq_cloak',
      name: 'Manto de Nymora',
      category: 'Equipamento',
      slotLabel: 'CAPA',
      unlocked: true,
      icon: 'cloak',
      description:
        'Capa leve com contorno violeta que acompanha os movimentos e reduz o arrasto em saltos.',
      requirement: 'Equipamento inicial do viajante.',
    },
    {
      id: 'eq_boots',
      name: hasDoubleJump ? 'Passos Espectrais' : 'Botas de Viajante',
      category: 'Equipamento',
      slotLabel: 'BOTAS',
      unlocked: true,
      icon: 'boots',
      description: hasDoubleJump
        ? 'Imbuídas pelo Altar do Salto Espectral, condensam energia lilás sob os pés para um segundo salto no ar.'
        : 'Botas gastas preparadas para longas caminhadas sobre pedras úmidas.',
      requirement: hasDoubleJump ? 'Salto Espectral ativo.' : 'Altar na Passagem dos Cristais.',
    },
    {
      id: 'eq_aura',
      name: hasEchoDash ? 'Passo do Eco' : 'Véu de Esquiva',
      category: 'Habilidade',
      slotLabel: 'AURA',
      unlocked: hasEchoDash,
      icon: 'wind',
      description: ABILITIES_CATALOG.passo_eco.description,
      requirement: 'Altar da Ponte Suspensa ou Eren (25 Fragmentos).',
    },
    {
      id: 'eq_heal',
      name: 'Última Lembrança',
      category: 'Habilidade',
      slotLabel: 'CURA',
      unlocked: hasHeal,
      icon: 'heart',
      description: ABILITIES_CATALOG.ultima_lembranca.description,
      requirement: 'Aprimoramento com Eren (15 Fragmentos).',
    },
    {
      id: 'eq_sword',
      name: `${hasBlade ? 'Lâmina da Memória' : 'Espada do Viajante'} · Nv.${swordLevel}`,
      category: 'Arma',
      slotLabel: 'ARMA',
      unlocked: true,
      icon: 'sword',
      description: `${
        hasBlade
          ? ABILITIES_CATALOG.lamina_memoria.description
          : 'Espada equilibrada para golpes rápidos e ataques para baixo no ar.'
      } Essência ativa: ${swordColorDef.name}.`,
      requirement: `Forja Nv.${swordLevel}/3 · Aprimorável com Kuro no Vilarejo ou Lago.`,
    },
    {
      id: 'eq_lantern',
      name: `Lanterna Violeta · Nv.${discoveryRank}`,
      category: 'Relíquia',
      slotLabel: 'LUZ',
      unlocked: true,
      icon: 'lantern',
      description:
        'Chama violeta eterna presa ao corpo de Nox. Brilha com mais intensidade conforme você explora Nymora e equipa Ecos luminosos.',
      requirement: `Potência luminosa atual: Nível ${discoveryRank}.`,
    },
    {
      id: 'eq_map',
      name: 'Mapa do Vale',
      category: 'Relíquia',
      slotLabel: 'MAPA',
      unlocked: progress.hasMap,
      icon: 'map',
      description:
        'Pergaminho desenhado por Eren revelando as regiões principais no mapa de Nymora.',
      requirement: progress.hasMap ? 'Obtido com o cartógrafo Eren.' : 'Converse com Eren nas ruínas.',
    },
  ];

  const relicQuickSlots: InventoryEntry[] = [
    {
      id: 'rel_fragments',
      name: 'Fragmentos de Memória',
      category: 'Relíquia',
      unlocked: true,
      count: progress.fragments,
      icon: 'crystal',
      description:
        'Cristais luminosos extraídos das cavernas e inimigos de Nymora. Usados com Eren para despertar habilidades ou canalizar cura.',
      requirement: `Acumulados: ${progress.fragments}`,
    },
    {
      id: 'rel_root_rune',
      name: 'Runa das Raízes Antigas',
      category: 'Relíquia',
      unlocked: Boolean(progress.hasRootRune),
      count: progress.hasRootRune ? 1 : 0,
      icon: 'rune',
      description:
        'Chave orgânica purificada do Núcleo da Corrupção na Gruta das Raízes. Ativa o Mecanismo Antigo das Ruínas do Cartógrafo.',
      requirement: progress.hasRootRune
        ? progress.ruinsGateOpen
          ? 'Utilizada no Mecanismo Antigo das Ruínas.'
          : 'Pronta para ativar o Mecanismo Antigo nas Ruínas.'
        : 'Investigue o sumiço das criaturas além da Passagem dos Cristais.',
    },
    {
      id: 'rel_seals',
      name: 'Selos da Catedral',
      category: 'Relíquia',
      unlocked: progress.defeatedBoss,
      count: (progress.defeatedBoss ? 1 : 0) + (progress.defeatedAbyssKing ? 1 : 0),
      icon: 'seal',
      description:
        'Marcas de triunfo sobre o Sentinela Corrompido e o Rei do Abismo nos limites da Catedral.',
      requirement: progress.defeatedAbyssKing
        ? 'Catedral e Trono conquistados.'
        : progress.defeatedBoss
        ? 'Selo do Sentinela obtido.'
        : 'Derrote o Sentinela Corrompido.',
    },
    {
      id: 'rel_first_root',
      name: 'Fragmento da Primeira Raiz',
      category: 'Relíquia',
      unlocked: Boolean(progress.hasFirstRootFragment),
      count: progress.hasFirstRootFragment ? 1 : 0,
      icon: 'root_fragment',
      description:
        'Semente ancestral despertada ao libertar A Mãe dos Ecos. Guarda a visão de uma lanterna antiga erguida diante das primeiras raízes de Nymora.',
      requirement: progress.hasFirstRootFragment
        ? 'Relíquia da Árvore Ancestral despertada.'
        : 'Enfrente A Mãe dos Ecos na Árvore Ancestral.',
    },
  ];

  const bagItems: InventoryEntry[] = [
    ...equippedEntries.filter((e) => e.id === 'eq_sword' || e.id === 'eq_lantern' || e.id === 'eq_map'),
    relicQuickSlots[1],
    relicQuickSlots[3],
    {
      id: 'ab_double',
      name: ABILITIES_CATALOG.salto_espectral.name,
      category: 'Habilidade',
      unlocked: hasDoubleJump,
      icon: 'feather',
      description: ABILITIES_CATALOG.salto_espectral.description,
      requirement: 'Altar da Passagem dos Cristais.',
    },
    {
      id: 'ab_dash',
      name: ABILITIES_CATALOG.passo_eco.name,
      category: 'Habilidade',
      unlocked: hasEchoDash,
      icon: 'wind',
      description: ABILITIES_CATALOG.passo_eco.description,
      requirement: 'Altar da Ponte Suspensa ou Eren (25 Fragmentos).',
    },
    {
      id: 'ab_blade',
      name: ABILITIES_CATALOG.lamina_memoria.name,
      category: 'Habilidade',
      unlocked: hasBlade,
      icon: 'sword',
      description: ABILITIES_CATALOG.lamina_memoria.description,
      requirement: 'Aprimoramento com Eren (20 Fragmentos).',
    },
    {
      id: 'ab_heal',
      name: ABILITIES_CATALOG.ultima_lembranca.name,
      category: 'Habilidade',
      unlocked: hasHeal,
      icon: 'heart',
      description: ABILITIES_CATALOG.ultima_lembranca.description,
      requirement: 'Aprimoramento com Eren (15 Fragmentos).',
    },
    {
      id: 'ab_lance',
      name: ABILITIES_CATALOG.lanca_abissal.name,
      category: 'Habilidade',
      unlocked: hasLance,
      icon: 'lance',
      description: ABILITIES_CATALOG.lanca_abissal.description,
      requirement: 'Altar da Floresta Corrompida ou Eren (28 Fragmentos).',
    },
    {
      id: 'ab_pulse',
      name: ABILITIES_CATALOG.explosao_abismo.name,
      category: 'Habilidade',
      unlocked: hasPulse,
      icon: 'pulse',
      description: ABILITIES_CATALOG.explosao_abismo.description,
      requirement: 'Altar da Gruta das Raízes ou Eren (35 Fragmentos).',
    },
    {
      id: 'ab_ascensional',
      name: ABILITIES_CATALOG.salto_ascensional.name,
      category: 'Habilidade',
      unlocked: hasAscensional,
      icon: 'ascend',
      description: ABILITIES_CATALOG.salto_ascensional.description,
      requirement: 'Pináculo do Rei Esquecido (Torre do Último Rei).',
    },
    {
      id: 'ab_root_power',
      name: ABILITIES_CATALOG.pulso_raizes.name,
      category: 'Habilidade',
      unlocked: hasRootPower,
      icon: 'roots',
      description: ABILITIES_CATALOG.pulso_raizes.description,
      requirement: 'Altar dos Jardins dos Esporos (após a Matriarca).',
    },
    {
      id: 'ab_lantern_reveal',
      name: ABILITIES_CATALOG.lanterna_abismo.name,
      category: 'Habilidade',
      unlocked: hasLanternReveal,
      icon: 'lantern',
      description: ABILITIES_CATALOG.lanterna_abismo.description,
      requirement: 'Altar das Forjas Esquecidas (Minas do Silêncio).',
    },
    {
      id: 'ab_tides',
      name: ABILITIES_CATALOG.bencao_tres_mares.name,
      category: 'Relíquia',
      unlocked: hasTideBlessing,
      icon: 'tides',
      description: ABILITIES_CATALOG.bencao_tres_mares.description,
      requirement: 'Derrote As Três Irmãs das Profundezas (Cidade Afundada).',
    },
    ...Object.values(LORE_MEMORIES).map((lore) => ({
      id: lore.id,
      name: progress.collectedLore.includes(lore.id) ? lore.title : 'Memória Selada',
      category: 'Memória' as const,
      unlocked: progress.collectedLore.includes(lore.id),
      icon: 'lore' as const,
      description: progress.collectedLore.includes(lore.id)
        ? lore.text
        : 'Um eco esquecido aguarda em altares ou passagens secretas desta região.',
      requirement: `Região: ${lore.region}`,
    })),
  ];

  const filteredBag = bagItems.filter((item) => {
    if (bagFilter === 'gear')
      return item.category === 'Equipamento' || item.category === 'Arma' || item.category === 'Relíquia';
    if (bagFilter === 'abilities') return item.category === 'Habilidade';
    if (bagFilter === 'lore') return item.category === 'Memória';
    return true;
  });

  const allInspectable = [...equippedEntries, ...relicQuickSlots, ...bagItems];
  const [selectedId, setSelectedId] = useState<string>('eq_sword');
  const selectedItem = allInspectable.find((i) => i.id === selectedId) ?? equippedEntries[5];

  const totalSlots = Math.max(28, Math.ceil(filteredBag.length / 4) * 4);
  const totalRooms = Object.keys(WORLD_ROOMS).length;
  const selectedMapRoom = WORLD_ROOMS[selectedMapRoomId] ?? WORLD_ROOMS[progress.roomId];
  const selectedRoomDiscovered = progress.discoveredRooms.includes(selectedMapRoom.id);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#040308]/82 p-3 sm:p-6 backdrop-blur-[3px] select-none"
    >
      {/* Top Gothic Tab Bar */}
      <div className="mb-2.5 flex flex-wrap items-center justify-center gap-2">
        {[
          { id: 'gear' as const, label: 'Inventário', Icon: Shield },
          { id: 'ecos' as const, label: 'Ecos & Lâmina', Icon: Sparkles },
          { id: 'journal' as const, label: 'Diário', Icon: BookMarked },
          { id: 'map' as const, label: 'Mapa', Icon: Compass },
          { id: 'memories' as const, label: 'Memórias', Icon: BookOpen },
          { id: 'controls' as const, label: 'Controles', Icon: Wrench },
        ].map((t) => {
          const active = mainTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setMainTab(t.id)}
              title={t.label}
              className={`flex items-center gap-2 border px-3.5 py-2 font-display text-xs tracking-[0.12em] transition-all whitespace-nowrap shrink-0 ${
                active
                  ? 'border-[#C89B54] bg-[#1D152B] text-[#F5F0FF] shadow-[0_0_16px_rgba(200,155,84,0.35)]'
                  : 'border-[#3E334D] bg-[#0B0812]/90 text-[#A89BBF] hover:border-[#8B5CF6]/70 hover:text-[#F5F0FF]'
              }`}
            >
              <t.Icon className="h-4 w-4" />
              <span className="hidden sm:inline">{t.label.toUpperCase()}</span>
            </button>
          );
        })}
      </div>

      {/* Main Gothic Frame */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 8 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-5xl border border-[#8E764E]/80 bg-[#0A0810]/96 p-3.5 sm:p-5 shadow-[0_0_65px_rgba(0,0,0,0.96)]"
      >
        <div className="pointer-events-none absolute inset-1 border border-[#3B2E4E]/75" />

        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 z-20 border border-[#6E5C42]/70 bg-[#120D1C] p-1 text-[#D8CCFF] hover:border-[#F5F0FF] hover:text-white transition-colors"
          aria-label="Fechar"
        >
          <X className="h-4 w-4" />
        </button>

        {/* ================= INVENTORY TAB ================= */}
        {mainTab === 'gear' && (
          <div className="relative z-10 grid gap-3.5 lg:grid-cols-[225px_1fr_275px]">
            <div className="flex flex-col justify-between border border-[#4D3F30]/80 bg-[#0D0A14]/95 p-3.5">
              <div>
                <h2 className="font-display text-center text-sm font-semibold tracking-[0.16em] text-[#F4EEFF] border-b border-[#3B2E4E] pb-2">
                  {currentRegion.toUpperCase()}
                </h2>

                <div className="mt-2.5 flex items-center justify-between text-xs border-b border-[#251C36] pb-2">
                  <span className="font-display tracking-wider text-[#C4B5FD]">ECO DO REINO</span>
                  <span className="font-display text-sm font-bold text-[#F5F0FF] tabular-nums">
                    {completionPct}%
                  </span>
                </div>

                <div className="mt-2 flex items-center justify-between text-[11px] text-[#B8A9D4] border-b border-[#251C36] pb-2">
                  <span>DESCOBERTA</span>
                  <span className="tabular-nums text-[#F4EEFF]">
                    {progress.discoveredRooms.length}/{totalRooms} Câmaras
                  </span>
                </div>

                <div className="mt-3 space-y-2 text-xs">
                  {[
                    { label: 'VIDA', val: `${currentHp}/${maxHp}`, bonus: hasTideBlessing ? '(+1 Marés)' : null },
                    { label: 'ENERGIA', val: `${currentEnergy}/${maxEnergy}`, bonus: null },
                    {
                      label: 'ATAQUE',
                      val: effectiveAttack,
                      bonus:
                        baseAttack > 1 || hasTideBlessing
                          ? `(${[
                              hasBlade ? 'Memória' : null,
                              swordLevel > 1 ? `Forja ${swordLevel}` : null,
                              hasSplitBladeEco ? 'Eco' : null,
                              hasTideBlessing ? '+30%' : null,
                            ]
                              .filter(Boolean)
                              .join(' · ')})`
                          : null,
                    },
                    {
                      label: 'ALCANCE',
                      val: String(effectiveReach),
                      bonus: effectiveReach > 72 ? `(+${effectiveReach - 72})` : null,
                    },
                    { label: 'LANTERNA', val: `Violeta Nv.${discoveryRank}`, bonus: null },
                    {
                      label: 'SALTO',
                      val: hasAscensional ? 'Ascensional' : hasDoubleJump ? 'Duplo' : '1x',
                      bonus: hasAscensional ? '(+2)' : hasDoubleJump ? '(+1)' : null,
                    },
                    { label: 'ESQUIVA', val: hasEchoDash ? 'Eco' : 'Normal', bonus: null },
                    { label: 'CURA', val: hasHeal ? 'Ativa' : 'Selada', bonus: null },
                  ].map((st) => (
                    <div key={st.label} className="flex items-center justify-between border-b border-[#1E1630]/80 pb-1">
                      <span className="font-display tracking-wider text-[#B6A7D6]">{st.label}</span>
                      <div className="flex items-center gap-1.5 tabular-nums font-medium">
                        {st.bonus && <span className="text-[#6EE7B7]">{st.bonus}</span>}
                        <span className="text-[#F5F0FF]">{st.val}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 space-y-1.5 border-t border-[#3B2E4E] pt-3 text-xs">
                <div className="flex items-center justify-between border border-[#2C223D] bg-[#08060D] px-2.5 py-1.5">
                  <div className="flex items-center gap-2 text-[#D8CCFF]">
                    <CrystalIconSvg className="h-4 w-4" />
                    <span>Fragmentos</span>
                  </div>
                  <span className="font-display font-semibold text-[#F5F0FF] tabular-nums">
                    {progress.fragments}
                  </span>
                </div>
                <div className="flex items-center justify-between border border-[#2C223D] bg-[#08060D] px-2.5 py-1.5">
                  <span className="text-[#D8CCFF]">Habilidades</span>
                  <span className="font-display font-semibold text-[#F5F0FF] tabular-nums">
                    {progress.abilities.length}/{Object.keys(ABILITIES_CATALOG).length}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex items-start justify-center gap-3 border border-[#4D3F30]/80 bg-[#0D0A14]/90 p-3.5">
                <div className="grid grid-cols-3 gap-2">
                  {equippedEntries.map((eq) => {
                    const selected = selectedItem.id === eq.id;
                    return (
                      <button
                        key={eq.id}
                        type="button"
                        onClick={() => setSelectedId(eq.id)}
                        className={`relative flex h-16 w-16 flex-col items-center justify-center border transition-all ${
                          selected
                            ? 'border-[#E6BE68] bg-[#1E1630] shadow-[0_0_16px_rgba(230,190,104,0.35)]'
                            : eq.unlocked
                            ? 'border-[#544434] bg-[#100C1A] hover:border-[#C89B54]'
                            : 'border-[#2E263D] bg-[#08060D] opacity-55 hover:opacity-85'
                        }`}
                      >
                        <SlotGlyphSvg
                          icon={eq.icon}
                          unlocked={eq.unlocked}
                          upgraded={eq.id === 'eq_sword' && hasBlade}
                        />
                        <span className="pointer-events-none absolute bottom-0.5 text-[8px] font-display tracking-wider text-[#B6A7D6]/80">
                          {eq.slotLabel}
                        </span>
                      </button>
                    );
                  })}
                  <div className="flex h-16 w-16 flex-col items-center justify-center border border-[#2E263D] bg-[#09070F] px-1 text-center">
                    <span className="font-display text-[8px] tracking-widest text-[#C89B54]">ZONA</span>
                    <span className="mt-0.5 text-[9px] leading-tight text-[#E9DFFF] line-clamp-2">
                      {hud?.roomName ?? WORLD_ROOMS[progress.roomId]?.name ?? 'Nymora'}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5 pl-2 border-l border-[#2C223D]">
                  {relicQuickSlots.map((rel) => {
                    const selected = selectedItem.id === rel.id;
                    return (
                      <button
                        key={rel.id}
                        type="button"
                        onClick={() => setSelectedId(rel.id)}
                        className={`relative flex h-12 w-12 items-center justify-center rounded-full border transition-all ${
                          selected
                            ? 'border-[#E6BE68] bg-[#1E1630] shadow-[0_0_14px_rgba(230,190,104,0.35)]'
                            : 'border-[#544434] bg-[#100C1A] hover:border-[#C89B54]'
                        }`}
                      >
                        <SlotGlyphSvg icon={rel.icon} unlocked={rel.unlocked} />
                        {typeof rel.count === 'number' && (
                          <span className="absolute -bottom-0.5 right-0 bg-[#080610] px-1 font-display text-[10px] font-bold text-[#F5F0FF] tabular-nums border border-[#544434]">
                            {rel.count}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex-1 border border-[#4D3F30]/80 bg-[#0C0913]/95 p-4">
                <div className="flex items-baseline justify-between gap-2 border-b border-[#251C36] pb-2">
                  <h3
                    className={`font-display text-base font-semibold tracking-wide ${
                      selectedItem.unlocked ? 'text-[#6EE7B7]' : 'text-[#C4B5FD]'
                    }`}
                  >
                    {selectedItem.name}
                  </h3>
                  <span className="font-display text-xs text-[#E6BE68]">{selectedItem.category}</span>
                </div>
                <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#E9DFFF]/90">
                  {selectedItem.description}
                </p>
                <p className="mt-3 text-[11px] text-[#C4B5FD]/75">
                  {selectedItem.unlocked ? '◆ Ativo · ' : '◇ Bloqueado · '}
                  {selectedItem.requirement}
                </p>
              </div>
            </div>

            <div className="flex flex-col border border-[#4D3F30]/80 bg-[#0D0A14]/95 p-3">
              <div className="mb-2.5 flex items-center justify-between gap-1 border-b border-[#2C223D] pb-2">
                {[
                  { id: 'all' as const, label: 'Tudo' },
                  { id: 'gear' as const, label: 'Equip.' },
                  { id: 'abilities' as const, label: 'Ecos' },
                  { id: 'lore' as const, label: 'Notas' },
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setBagFilter(f.id)}
                    className={`flex-1 py-1 font-display text-[10px] tracking-wider transition-colors ${
                      bagFilter === f.id
                        ? 'border border-[#C89B54] bg-[#211833] text-[#F5F0FF]'
                        : 'border border-transparent text-[#A89BBF] hover:text-[#F5F0FF]'
                    }`}
                  >
                    {f.label.toUpperCase()}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-4 gap-1.5">
                {Array.from({ length: totalSlots }).map((_, idx) => {
                  const entry = filteredBag[idx];
                  if (!entry) {
                    return (
                      <div
                        key={`empty-${idx}`}
                        className="aspect-square border border-[#241D33] bg-[#07050B]/90"
                      />
                    );
                  }
                  const selected = selectedItem.id === entry.id;
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      onClick={() => setSelectedId(entry.id)}
                      className={`relative flex aspect-square items-center justify-center border transition-all ${
                        selected
                          ? 'border-[#E6BE68] bg-[#221936] shadow-[0_0_12px_rgba(230,190,104,0.4)]'
                          : entry.unlocked
                          ? 'border-[#4D3F30] bg-[#110D1B] hover:border-[#C89B54]'
                          : 'border-[#261E36] bg-[#08060E] opacity-45 hover:opacity-80'
                      }`}
                      title={entry.name}
                    >
                      <SlotGlyphSvg
                        icon={entry.icon}
                        unlocked={entry.unlocked}
                        upgraded={entry.id === 'ab_blade' && hasBlade}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ================= ECOS ARCANOS & LÂMINA TAB ================= */}
        {mainTab === 'ecos' && (
          <div className="relative z-10 grid gap-3.5 lg:grid-cols-[1.2fr_1fr]">
            {/* Left: Ecos Arcanos & Slots */}
            <div className="flex flex-col border border-[#4D3F30]/80 bg-[#0D0A14]/95 p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#3B2E4E] pb-2.5">
                <div>
                  <h2 className="font-display text-xs font-semibold tracking-[0.16em] text-[#F5F0FF]">
                    ECOS ARCANOS EQUIPADOS
                  </h2>
                  <p className="mt-0.5 text-[11px] text-[#C4B5FD]/75">
                    Combine relíquias para despertar sinergias únicas durante a exploração.
                  </p>
                </div>

                {/* Slot sockets */}
                <div className="flex items-center gap-1.5" title={`Slots em uso: ${usedEcoSlots}/${maxEcoSlots}`}>
                  {Array.from({ length: 6 }).map((_, idx) => {
                    const isLockedSlot = idx >= maxEcoSlots;
                    const isUsed = idx < usedEcoSlots;
                    return (
                      <span
                        key={idx}
                        className={`flex h-5 w-5 items-center justify-center rounded-full border text-[9px] transition-all ${
                          isLockedSlot
                            ? 'border-[#2B223C] bg-[#07050C] text-[#5B4D75]'
                            : isUsed
                            ? 'border-[#E9DFFF] bg-[#8B5CF6] text-white shadow-[0_0_10px_rgba(139,92,246,0.65)]'
                            : 'border-[#7C3AED]/70 bg-[#140B29] text-[#A78BFA]'
                        }`}
                      >
                        {isLockedSlot ? '·' : isUsed ? '◆' : '◇'}
                      </span>
                    );
                  })}
                  <span className="ml-1 font-display text-xs text-[#E9DFFF] tabular-nums">
                    {usedEcoSlots}/{maxEcoSlots}
                  </span>
                </div>
              </div>

              <div className="mt-2.5 grid max-h-[50vh] gap-2 overflow-y-auto pr-1">
                {Object.values(ECOS_CATALOG).map((eco) => {
                  const unlocked = unlockedEcos.includes(eco.id);
                  const equipped = equippedEcos.includes(eco.id);
                  const fits = usedEcoSlots + eco.slots <= maxEcoSlots;
                  const canToggle = unlocked && (equipped || fits) && Boolean(onToggleEquipEco);

                  return (
                    <div
                      key={eco.id}
                      className={`flex items-center justify-between gap-3 border p-2.5 transition-colors ${
                        equipped
                          ? 'border-[#A78BFA] bg-[#1C1233]/90 shadow-[0_0_14px_rgba(139,92,246,0.22)]'
                          : unlocked
                          ? 'border-[#33274A] bg-[#090710]'
                          : 'border-[#201830] bg-[#07050B] opacity-65'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className="h-2.5 w-2.5 shrink-0 rounded-full"
                            style={{
                              backgroundColor: unlocked ? eco.accent : '#4B3E66',
                              boxShadow: unlocked ? `0 0 8px ${eco.accent}` : 'none',
                            }}
                          />
                          <span
                            className="font-display text-xs sm:text-sm font-semibold truncate"
                            style={{ color: unlocked ? eco.accent : '#8E7FA8' }}
                          >
                            {eco.name}
                          </span>
                          <span className="text-[10px] text-[#C4B5FD]/70 tabular-nums whitespace-nowrap">
                            · {eco.slots} slot{eco.slots > 1 ? 's' : ''}
                          </span>
                        </div>
                        <p className="mt-1 text-[11px] leading-relaxed text-[#E9DFFF]/85">
                          {unlocked ? eco.effectText : eco.unlockHint}
                        </p>
                      </div>

                      {unlocked ? (
                        <button
                          type="button"
                          disabled={!canToggle}
                          onClick={() => onToggleEquipEco?.(eco.id)}
                          className={`px-3 py-1.5 font-display text-[10px] tracking-wider transition-colors whitespace-nowrap shrink-0 ${
                            equipped
                              ? 'border border-[#6EE7B7]/80 bg-[#122621] text-[#6EE7B7] hover:bg-[#19362F]'
                              : fits
                              ? 'border border-[#8B5CF6]/70 bg-[#21143B] text-[#F5F0FF] hover:bg-[#7C3AED]/45'
                              : 'border border-[#2D2442] bg-[#0D0916] text-[#8E7FA8] cursor-not-allowed'
                          }`}
                        >
                          {equipped ? 'EQUIPADO' : fits ? 'EQUIPAR' : 'SEM SLOTS'}
                        </button>
                      ) : (
                        <span className="flex items-center gap-1 border border-[#2D2442] bg-[#090710] px-2.5 py-1 text-[10px] text-[#8E7FA8] whitespace-nowrap shrink-0">
                          <Lock className="h-3 w-3" />
                          <span>Selado</span>
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Sinergias & Evolução da Lâmina / Cores */}
            <div className="flex flex-col gap-3">
              {/* Sinergias */}
              <div className="border border-[#4D3F30]/80 bg-[#0D0A14]/95 p-3.5">
                <div className="flex items-center justify-between border-b border-[#3B2E4E] pb-2">
                  <h3 className="font-display text-xs font-semibold tracking-[0.14em] text-[#F5F0FF]">
                    SINERGIAS ATIVAS
                  </h3>
                  <span className="text-[11px] text-[#C4B5FD]/80 tabular-nums">
                    {activeSynergies.length}/{ECO_SYNERGIES.length}
                  </span>
                </div>
                <div className="mt-2.5 grid gap-2">
                  {ECO_SYNERGIES.map((syn) => {
                    const isActive = activeSynergies.some((s) => s.id === syn.id);
                    const ecoA = ECOS_CATALOG[syn.pair[0]]?.name ?? syn.pair[0];
                    const ecoB = ECOS_CATALOG[syn.pair[1]]?.name ?? syn.pair[1];
                    return (
                      <div
                        key={syn.id}
                        className={`border p-2.5 transition-colors ${
                          isActive
                            ? 'border-[#C89B54] bg-[#1B122C]'
                            : 'border-[#251D36] bg-[#08060D] opacity-65'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="font-display text-xs font-semibold"
                            style={{ color: isActive ? syn.accent : '#9D8EB8' }}
                          >
                            {syn.name}
                          </span>
                          <span className="text-[10px] font-display text-[#E6BE68]">
                            {isActive ? 'ATIVA' : 'INATIVA'}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[10px] text-[#C4B5FD]/70">
                          {ecoA} + {ecoB}
                        </p>
                        <p className="mt-1 text-[11px] text-[#E9DFFF]/85">{syn.description}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Evolução da Espada & Cores */}
              <div className="border border-[#4D3F30]/80 bg-[#0D0A14]/95 p-3.5">
                <div className="flex items-center justify-between border-b border-[#3B2E4E] pb-2">
                  <div className="flex items-center gap-2">
                    <Sword className="h-4 w-4 text-[#E6BE68]" />
                    <h3 className="font-display text-xs font-semibold tracking-[0.14em] text-[#F5F0FF]">
                      EVOLUÇÃO DA LÂMINA
                    </h3>
                  </div>
                  <span className="font-display text-xs text-[#6EE7B7]">
                    FORJA NV. {swordLevel}/3
                  </span>
                </div>
                <p className="mt-1.5 text-[11px] text-[#C4B5FD]/80">
                  Dano base atual: <strong className="text-white">{effectiveAttack}</strong> · Alcance:{' '}
                  <strong className="text-white">{effectiveReach}</strong>. A lanterna de Nox permanece violeta (Nv.{discoveryRank}).
                </p>

                <div className="mt-2.5 grid gap-1.5">
                  {Object.values(SWORD_COLORS).map((cDef) => {
                    const isUnlocked = unlockedSwordColors.includes(cDef.id);
                    const isSelected = swordColorId === cDef.id;
                    return (
                      <button
                        key={cDef.id}
                        type="button"
                        disabled={!isUnlocked || !onSelectSwordColor}
                        onClick={() => isUnlocked && onSelectSwordColor?.(cDef.id)}
                        className={`flex items-center justify-between gap-2 border px-2.5 py-2 text-left transition-colors ${
                          isSelected
                            ? 'border-[#E6BE68] bg-[#1E1630]'
                            : isUnlocked
                            ? 'border-[#33274A] bg-[#090710] hover:border-[#A78BFA]'
                            : 'border-[#1E172C] bg-[#07050B] opacity-55 cursor-not-allowed'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className="h-4 w-4 shrink-0 border border-white/40"
                            style={{
                              backgroundColor: cDef.primary,
                              boxShadow: isUnlocked ? `0 0 8px ${cDef.glow}` : 'none',
                            }}
                          />
                          <div className="min-w-0">
                            <p className="font-display text-xs font-semibold text-[#F5F0FF] truncate">
                              {cDef.name}
                            </p>
                            {!isUnlocked && (
                              <p className="text-[10px] text-[#C4B5FD]/70 truncate">{cDef.unlockHint}</p>
                            )}
                          </div>
                        </div>
                        <span className="font-display text-[10px] tracking-wider whitespace-nowrap shrink-0">
                          {isSelected ? (
                            <span className="text-[#6EE7B7]">ATIVA</span>
                          ) : isUnlocked ? (
                            <span className="text-[#C4B5FD]">EQUIPAR</span>
                          ) : (
                            <span className="flex items-center gap-1 text-[#8E7FA8]">
                              <Lock className="h-3 w-3" />
                              BLOQUEADA
                            </span>
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= QUEST JOURNAL TAB (DIÁRIO DE MISSÕES) ================= */}
        {mainTab === 'journal' && (
          <div className="relative z-10 grid gap-3.5 lg:grid-cols-[270px_1fr_270px]">
            {/* Left Column: Quest List (Main & Secondary) */}
            <div className="flex flex-col border border-[#4D3F30]/80 bg-[#0D0A14]/95 p-3">
              <div className="flex items-center justify-between border-b border-[#3B2E4E] pb-2">
                <h2 className="font-display text-xs font-semibold tracking-[0.16em] text-[#F5F0FF]">
                  DIÁRIO DE MISSÕES
                </h2>
                <span className="text-[11px] tabular-nums text-[#C4B5FD]/80">
                  {unlockedQuests.filter((q) => q.completed).length}/{unlockedQuests.length}
                </span>
              </div>

              <div className="my-2 flex items-center gap-1">
                {[
                  { id: 'all' as const, label: 'Todas' },
                  { id: 'main' as const, label: 'Principais' },
                  { id: 'side' as const, label: 'Secundárias' },
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setQuestFilter(f.id)}
                    className={`flex-1 py-1 font-display text-[10px] tracking-wider transition-colors ${
                      questFilter === f.id
                        ? 'border border-[#C89B54] bg-[#211833] text-[#F5F0FF]'
                        : 'border border-transparent text-[#A89BBF] hover:text-[#F5F0FF]'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              <div className="space-y-1.5 max-h-[50vh] overflow-y-auto pr-0.5">
                {filteredQuests.map((q) => {
                  const active = selectedQuest?.id === q.id;
                  const tracked = progress.activeQuestId === q.id;
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setSelectedQuestId(q.id)}
                      className={`w-full border px-3 py-2 text-left transition-colors ${
                        active
                          ? 'border-[#E6BE68] bg-[#1E1630]'
                          : 'border-[#2D2340] bg-[#09070F] hover:border-[#8B5CF6]/65'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-[10px] text-[#C4B5FD]/80">
                        <span>{q.kind === 'main' ? 'Principal' : 'Secundária'}</span>
                        <span>
                          {q.completed ? 'Concluída' : tracked ? 'Rastreada' : 'Em aberto'}
                        </span>
                      </div>
                      <p className="mt-0.5 font-display text-xs font-semibold text-[#F5F0FF]">
                        {q.title}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Center Column: Selected Quest Details & Step Checklist */}
            <div className="flex flex-col justify-between border border-[#4D3F30]/80 bg-[#0C0913]/95 p-4">
              {selectedQuest ? (
                <div>
                  <div className="flex items-start justify-between gap-3 border-b border-[#251C36] pb-3">
                    <div>
                      <p className="text-[11px] text-[#E6BE68]">
                        {selectedQuest.kind === 'main' ? 'Missão Principal' : 'Missão Secundária'} · {selectedQuest.region}
                      </p>
                      <h3 className="mt-1 font-display text-lg font-semibold text-[#F5F0FF]">
                        {selectedQuest.title}
                      </h3>
                    </div>
                    {onPinQuest && !selectedQuest.completed && (
                      <button
                        type="button"
                        onClick={() => onPinQuest(selectedQuest.id)}
                        className={`border px-3 py-1 font-display text-[10px] tracking-wider transition-colors whitespace-nowrap shrink-0 ${
                          progress.activeQuestId === selectedQuest.id
                            ? 'border-[#6EE7B7]/70 bg-[#122621] text-[#6EE7B7]'
                            : 'border-[#C89B54]/70 bg-[#191229] text-[#F5F0FF] hover:bg-[#2A1D42]'
                        }`}
                      >
                        {progress.activeQuestId === selectedQuest.id ? 'RASTREADA' : 'RASTREAR'}
                      </button>
                    )}
                  </div>

                  <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#E9DFFF]/88">
                    {selectedQuest.summary}
                  </p>

                  <div className="mt-4 border-t border-[#251C36] pt-3">
                    <p className="font-display text-[11px] tracking-[0.14em] text-[#C4B5FD]">
                      OBJETIVOS DESCOBERTOS
                    </p>
                    <ul className="mt-2 space-y-2">
                      {selectedQuest.steps.map((st) => (
                        <li
                          key={st.id}
                          className={`flex items-start gap-2.5 text-xs ${
                            st.done
                              ? 'text-[#6EE7B7]'
                              : st.revealed
                              ? 'text-[#F5F0FF]'
                              : 'text-[#A89BBF]/60 italic'
                          }`}
                        >
                          <span className="mt-0.5 shrink-0 font-display">
                            {st.done ? <Check className="h-3.5 w-3.5" /> : st.revealed ? '◇' : '?'}
                          </span>
                          <span>
                            {st.revealed
                              ? st.label
                              : 'Objetivo ainda oculto — continue explorando esta região.'}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-4 border border-[#3B2E4E] bg-[#08060D] p-3">
                    <p className="font-display text-[10px] tracking-[0.14em] text-[#E6BE68]">
                      PISTA ATUAL
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#E9DFFF]/90">
                      {selectedQuest.hint}
                    </p>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-[#C4B5FD]/80">Explore o Vale dos Esquecidos para registrar missões.</p>
              )}
            </div>

            {/* Right Column: Pistas & Descobertas */}
            <div className="flex flex-col border border-[#4D3F30]/80 bg-[#0D0A14]/95 p-3">
              <div className="flex items-center justify-between border-b border-[#3B2E4E] pb-2">
                <h3 className="font-display text-xs font-semibold tracking-[0.14em] text-[#F5F0FF]">
                  PISTAS E DESCOBERTAS
                </h3>
                <span className="text-[11px] tabular-nums text-[#C4B5FD]/80">
                  {discoveredClueDefs.length}
                </span>
              </div>

              <div className="mt-2.5 space-y-2 max-h-[50vh] overflow-y-auto pr-0.5">
                {discoveredClueDefs.length === 0 ? (
                  <p className="text-xs leading-relaxed text-[#B6A7D6]/75 p-2">
                    Inspecione inscrições, casulos, portões selados e converse com viajantes para registrar pistas sem revelar segredos ocultos.
                  </p>
                ) : (
                  discoveredClueDefs.map((cl) => (
                    <div key={cl.id} className="border border-[#2C223D] bg-[#09070F] p-2.5">
                      <p className="font-display text-xs font-semibold text-[#F5F0FF]">{cl.title}</p>
                      <p className="mt-0.5 text-[10px] text-[#E6BE68]">
                        {cl.source} · {cl.region}
                      </p>
                      <p className="mt-1.5 text-[11px] leading-relaxed text-[#E9DFFF]/85">
                        {cl.text}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* ================= INTERCONNECTED METROIDVANIA WORLD MAP TAB ================= */}
        {mainTab === 'map' && (
          <div className="relative z-10 grid gap-3.5 lg:grid-cols-[1fr_270px]">
            <div className="border border-[#4D3F30]/80 bg-[#08060D]/95 p-3">
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 border-b border-[#2C223D] pb-2 text-xs">
                <span className="font-display tracking-[0.14em] text-[#F5F0FF]">
                  MAPA DE NYMORA
                </span>
                <div className="flex items-center gap-3 text-[11px] text-[#C4B5FD]/80">
                  <span className="tabular-nums">Descobertas: {progress.discoveredRooms.length}/{totalRooms}</span>
                  <span>·</span>
                  <span>{progress.hasMap ? 'Mapa de Eren ativo' : 'Explorando sem mapa'}</span>
                </div>
              </div>

              <NymoraParchmentMap
                progress={progress}
                selectedRoomId={selectedMapRoom.id}
                onSelectRoom={setSelectedMapRoomId}
              />
            </div>

            {/* Right Column: Selected Room Inspector */}
            <div className="flex flex-col justify-between border border-[#4D3F30]/80 bg-[#0D0A14]/95 p-3.5">
              <div>
                <p className="text-[10px] font-display tracking-[0.14em] text-[#E6BE68]">
                  {selectedRoomDiscovered
                    ? selectedMapRoom.region.toUpperCase()
                    : 'TERRITÓRIO INEXPLORADO'}
                </p>
                <h3 className="mt-1 font-display text-base font-semibold text-[#F5F0FF]">
                  {selectedRoomDiscovered
                    ? selectedMapRoom.name
                    : 'Área Desconhecida'}
                </h3>
                <p className="mt-1 text-xs text-[#C4B5FD]/80">
                  {selectedMapRoom.id === progress.roomId
                    ? 'Localização Atual de Nox'
                    : selectedRoomDiscovered
                    ? 'Câmara já explorada'
                    : 'Explore as passagens para revelar esta área no mapa.'}
                </p>

                {selectedRoomDiscovered && (
                  <div className="mt-4 space-y-2 border-t border-[#251C36] pt-3 text-xs">
                    <p className="font-display text-[10px] tracking-[0.14em] text-[#C4B5FD]">
                      CONEXÕES VISÍVEIS
                    </p>
                    <ul className="space-y-1 text-[#E9DFFF]/85">
                      {selectedMapRoom.exits.map((ex) => {
                        const target = WORLD_ROOMS[ex.targetRoomId];
                        if (!target || (target.isSecretRoom && !progress.discoveredRooms.includes(target.id))) {
                          return null;
                        }
                        const tDisc = progress.discoveredRooms.includes(target.id);
                        return (
                          <li key={ex.id} className="flex items-center justify-between gap-2">
                            <span>{tDisc ? target.name : 'Área Desconhecida ???'}</span>
                            <span className="text-[10px] text-[#C4B5FD]/65 uppercase">{ex.direction}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}

                {selectedRoomDiscovered && (
                  <div className="mt-4 space-y-1.5 border-t border-[#251C36] pt-3 text-xs text-[#D8CCFF]">
                    {selectedMapRoom.id === 'room_2' && !progress.ruinsGateOpen && (
                      <p className="text-[#FDE68A]">◆ Portão Antigo trancado pelo Mecanismo.</p>
                    )}
                    {selectedMapRoom.id === 'room_5' && !progress.cathedralGateOpen && (
                      <p className="text-[#FDE68A]">◆ Portão Antigo da Catedral ainda selado.</p>
                    )}
                    {selectedMapRoom.id === 'room_6' && (
                      <p className={progress.defeatedAbyssKing ? 'text-[#6EE7B7]' : 'text-[#FDE68A]'}>
                        {progress.defeatedAbyssKing
                          ? '◆ Passagem leste aberta para a Fase 02 (Floresta dos Ecos).'
                          : '◆ Passagem leste selada pelo Rei do Abismo.'}
                      </p>
                    )}
                    {(selectedMapRoom.id === 'room_7' || selectedMapRoom.id === 'room_8') && (
                      <p className={progress.forestPurified ? 'text-[#6EE7B7]' : 'text-[#D8B4FE]'}>
                        {progress.forestPurified
                          ? '◆ Floresta purificada e criaturas libertas.'
                          : '◆ Névoa de corrupção paira sobre as raízes.'}
                      </p>
                    )}
                    {selectedMapRoom.id === 'room_10' && (
                      <p className={progress.defeatedRootGuardian ? 'text-[#6EE7B7]' : 'text-[#FDE68A]'}>
                        {progress.defeatedRootGuardian
                          ? '◆ Guardião das Raízes derrotado.'
                          : '◆ Pulso de Raízes e Guardião bloqueiam o avanço.'}
                      </p>
                    )}
                    {selectedMapRoom.id === 'room_12' && (
                      <p className={progress.mothPuzzleSolved ? 'text-[#6EE7B7]' : 'text-[#D8B4FE]'}>
                        {progress.mothPuzzleSolved
                          ? '◆ Melodia das quatro campânulas desvendada.'
                          : '◆ Campânulas luminosas aguardam a melodia do lago.'}
                      </p>
                    )}
                    {selectedMapRoom.id === 'room_13' && (
                      <p className={progress.miralQuestDone ? 'text-[#6EE7B7]' : 'text-[#D8B4FE]'}>
                        {progress.miralQuestDone
                          ? '◆ Cartas da vila devolvidas a Miral.'
                          : '◆ Miral aguarda ecos e cartas da antiga vila.'}
                      </p>
                    )}
                    {selectedMapRoom.id === 'room_14' && (
                      <p className={progress.defeatedMotherOfEchoes ? 'text-[#6EE7B7]' : 'text-[#FDE68A]'}>
                        {progress.defeatedMotherOfEchoes
                          ? '◆ A Mãe dos Ecos liberta · Primeira Raiz desperta.'
                          : '◆ O coração da Árvore Ancestral pulsa em alerta.'}
                      </p>
                    )}
                    {selectedMapRoom.id === 'room_16' && (
                      <p className={progress.defeatedTowerSentinel ? 'text-[#6EE7B7]' : 'text-[#FDE68A]'}>
                        {progress.defeatedTowerSentinel
                          ? '◆ Sentinela da Torre derrotada · Salto Ascensional desperto.'
                          : '◆ Sentinela da Torre Real guarda o Altar do Pináculo.'}
                      </p>
                    )}
                    {selectedMapRoom.id === 'room_18' && (
                      <p className={progress.defeatedSporeMatriarch ? 'text-[#6EE7B7]' : 'text-[#FDE68A]'}>
                        {progress.defeatedSporeMatriarch
                          ? '◆ Matriarca vencida · Vínculo das Raízes obtido.'
                          : '◆ Selo vivo exige Vínculo das Raízes para abrir aos Aquedutos.'}
                      </p>
                    )}
                    {selectedMapRoom.id === 'room_20' && (
                      <p className={progress.defeatedExcavatorColossus ? 'text-[#6EE7B7]' : 'text-[#FDE68A]'}>
                        {progress.defeatedExcavatorColossus
                          ? '◆ Colosso Escavador vencido · Chama Reveladora desperta.'
                          : '◆ Colosso Escavador patrulha a forja da Chama Reveladora.'}
                      </p>
                    )}
                    {selectedMapRoom.id === 'room_21' && (
                      <p className={progress.defeatedAbyssVessel ? 'text-[#6EE7B7]' : 'text-[#FDE68A]'}>
                        {progress.defeatedAbyssVessel
                          ? '◆ Vazio Primordial pacificado no fundo do Abismo.'
                          : '◆ Pontes espectrais exigem a Chama Reveladora [T].'}
                      </p>
                    )}
                    {selectedMapRoom.id === 'room_22' && (
                      <p className={progress.defeatedSunkenWarden ? 'text-[#6EE7B7]' : 'text-[#FDE68A]'}>
                        {progress.defeatedSunkenWarden
                          ? '◆ Carcereiro Submerso derrotado · Sinos libertos.'
                          : '◆ O Carcereiro Submerso guarda o sino pedido por Vespera.'}
                      </p>
                    )}
                    {selectedMapRoom.id === 'room_23' && (
                      <p className={progress.defeatedThreeSisters ? 'text-[#67E8F9]' : 'text-[#FDE68A]'}>
                        {progress.defeatedThreeSisters
                          ? '◆ Nerissa, Meliora e Thalassa pacificadas · Bênção das Três Marés obtida.'
                          : '◆ Santuário subaquático das Três Irmãs das Profundezas.'}
                      </p>
                    )}
                    {selectedMapRoom.id === 'room_24' && (
                      <p className={progress.defeatedForgottenLeviathan ? 'text-[#67E8F9]' : 'text-[#FDE68A]'}>
                        {progress.defeatedForgottenLeviathan
                          ? '◆ O Leviatã Esquecido derrotado nas fossas profundas.'
                          : '◆ Correntes intensas guardam O Leviatã Esquecido.'}
                      </p>
                    )}
                    {selectedMapRoom.id === 'p1_ancient_pass' && (
                      <p className={progress.defeatedCrystalWatcher ? 'text-[#6EE7B7]' : 'text-[#FDE68A]'}>
                        {progress.defeatedCrystalWatcher
                          ? '◆ Aracnídeo de Cristal derrotado · Altar do Salto Espectral ativo.'
                          : '◆ O Aracnídeo de Cristal guarda o Caminho Antigo.'}
                      </p>
                    )}
                    {selectedMapRoom.id === 'p1_memory_sanctuary' && (
                      <p className={progress.defeatedMemoryHerald ? 'text-[#6EE7B7]' : 'text-[#FDE68A]'}>
                        {progress.defeatedMemoryHerald
                          ? '◆ Espectro do Sino silenciado · Santuário em paz.'
                          : '◆ O Espectro do Sino protege o pavilhão estelar.'}
                      </p>
                    )}
                    {selectedMapRoom.id === 'p1_guardian_chamber' && (
                      <p className={progress.defeatedRunicSentinel ? 'text-[#6EE7B7]' : 'text-[#FDE68A]'}>
                        {progress.defeatedRunicSentinel
                          ? '◆ Sentinela Rúnica vencida · Runa da Torre disponível.'
                          : '◆ A Sentinela Rúnica guarda a entrada da Torre.'}
                      </p>
                    )}
                    {selectedMapRoom.id === 'p1_cartographer_tower' && (
                      <p className={progress.defeatedPhase1RootGuardian ? 'text-[#6EE7B7]' : 'text-[#FDE68A]'}>
                        {progress.defeatedPhase1RootGuardian
                          ? '◆ Colosso Esquecido derrotado · Caminho aberto ao Jardim dos Esporos.'
                          : '◆ O Colosso Esquecido aguarda no topo da Torre do Cartógrafo.'}
                      </p>
                    )}
                  </div>
                )}
              </div>

              <div className="mt-4 border-t border-[#2C223D] pt-2.5 text-[11px] text-[#C4B5FD]/75">
                Clique em qualquer câmara do mapa para inspecionar conexões e portões.
              </div>
            </div>
          </div>
        )}

        {/* ================= MEMORIES TAB ================= */}
        {mainTab === 'memories' && (
          <div className="relative z-10 space-y-2.5 p-2 max-h-[55vh] overflow-y-auto">
            {Object.values(LORE_MEMORIES).map((lore) => {
              const collected = progress.collectedLore.includes(lore.id);
              return (
                <div
                  key={lore.id}
                  className={`border p-3.5 ${
                    collected
                      ? 'border-[#8E764E] bg-[#130E20]'
                      : 'border-[#251E34] bg-[#08060D] opacity-60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm font-semibold text-[#F5F0FF]">
                      {collected ? lore.title : 'Memória Desconhecida'}
                    </span>
                    <span className="text-[11px] text-[#E6BE68]">{lore.region}</span>
                  </div>
                  <p className="mt-1.5 text-xs sm:text-sm italic leading-relaxed text-[#E9DFFF]/85">
                    {collected
                      ? lore.text
                      : 'Um fragmento esquecido aguarda em passagens ocultas desta região.'}
                  </p>
                </div>
              );
            })}
          </div>
        )}

        {/* ================= CONTROLS TAB ================= */}
        {mainTab === 'controls' && (
          <div className="relative z-10 p-2">
            <h3 className="font-display text-sm tracking-[0.16em] text-[#F5F0FF] border-b border-[#2C223D] pb-2 mb-3">
              COMANDOS DO VIAJANTE
            </h3>
            <div className="grid gap-2.5 sm:grid-cols-3 text-xs text-[#E9DFFF]">
              {[
                ['Mover / Nadar 4 Direções', 'W / A / S / D ou Setas'],
                ['Pular / Salto Duplo', 'Espaço / W / ↑'],
                ['Salto Ascensional', 'Segurar W/↑ + Espaço'],
                ['Combo Espada (3 Golpes)', 'J / Z / Clique'],
                ['Golpe Cima / Baixo (Pogo)', 'W + J / S + J'],
                ['Onda Carregada', 'Segurar J'],
                ['Esquiva / Quebrar Corrente', 'Shift / K'],
                ['Lança Etérea', 'F / C'],
                ['Pulso do Abismo', 'R / V'],
                ['Chama Reveladora', 'T'],
                ['Interagir / Descansar', 'E / Enter'],
                ['Curar (Última Lembrança)', 'H / Q'],
                ['Inventário / Diário / Mapa', 'Tab / L / M'],
              ].map(([action, key]) => (
                <div key={action} className="border border-[#3A304A] bg-[#0E0B16] px-3 py-2">
                  <p className="text-[11px] text-[#C4B5FD]/75">{action}</p>
                  <p className="mt-0.5 font-display text-xs font-semibold text-[#E6BE68]">{key}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </motion.div>

      <div className="mt-2.5 flex w-full max-w-5xl items-center justify-between px-2 text-xs text-[#E9DFFF]/85">
        <button
          type="button"
          onClick={onClose}
          className="flex items-center gap-2 hover:text-white transition-colors"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[#C89B54] bg-[#161022] font-display text-[10px] text-[#E6BE68]">
            Esc
          </span>
          <span>Fechar</span>
        </button>

        <div className="flex items-center gap-2 text-[#C4B5FD]/80">
          <CrystalIconSvg className="h-3.5 w-3.5" />
          <span className="font-display tabular-nums">{progress.fragments} Fragmentos</span>
        </div>
      </div>
    </motion.div>
  );
};
