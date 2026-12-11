import React, { useMemo } from 'react';
import { Flame, Lock, MapPin, Skull } from 'lucide-react';
import { SavedProgress } from '../game/types';
import { WORLD_ROOMS } from '../game/worldData';

interface NymoraParchmentMapProps {
  progress: SavedProgress;
  selectedRoomId: string;
  onSelectRoom: (roomId: string) => void;
}

interface MapNodeCoord {
  x: number;
  y: number;
  kind:
    | 'archway'
    | 'crystals'
    | 'citadel'
    | 'bridge'
    | 'cathedral'
    | 'throne'
    | 'forest'
    | 'roots'
    | 'vault'
    | 'lake'
    | 'moth'
    | 'village'
    | 'ancestral'
    | 'tower'
    | 'mines'
    | 'spore'
    | 'sunken'
    | 'abyss';
  labelOffsetY: number;
}

const NODE_COORDS: Record<string, MapNodeCoord> = {
  // Torre do Último Rei & Torre do Cartógrafo (Upper North)
  room_15: { x: 620, y: 86, kind: 'tower', labelOffsetY: 27 },
  room_16: { x: 780, y: 86, kind: 'tower', labelOffsetY: 27 },
  p1_cartographer_tower: { x: 1010, y: 120, kind: 'tower', labelOffsetY: 27 },

  // Passagem dos Cristais & Catedral (Upper-Mid)
  room_1: { x: 245, y: 142, kind: 'crystals', labelOffsetY: 27 },
  room_2: { x: 375, y: 138, kind: 'citadel', labelOffsetY: 27 },
  room_3: { x: 500, y: 145, kind: 'bridge', labelOffsetY: 27 },
  room_5: { x: 620, y: 162, kind: 'cathedral', labelOffsetY: 27 },
  room_6: { x: 780, y: 162, kind: 'throne', labelOffsetY: 27 },
  room_4: { x: 300, y: 192, kind: 'vault', labelOffsetY: 24 },

  // Fase 1 — O Cartógrafo Perdido (Eixo Central)
  room_0: { x: 92, y: 232, kind: 'archway', labelOffsetY: 27 },
  p1_ruins: { x: 205, y: 248, kind: 'archway', labelOffsetY: 27 },
  p1_village: { x: 330, y: 248, kind: 'village', labelOffsetY: 27 },
  p1_ancient_pass: { x: 455, y: 248, kind: 'crystals', labelOffsetY: 27 },
  p1_library: { x: 588, y: 248, kind: 'citadel', labelOffsetY: 27 },
  p1_memory_sanctuary: { x: 722, y: 248, kind: 'vault', labelOffsetY: 27 },
  p1_memory_lake: { x: 855, y: 248, kind: 'lake', labelOffsetY: 27 },
  p1_guardian_chamber: { x: 992, y: 248, kind: 'roots', labelOffsetY: 27 },

  // Cavernas Subterrâneas, Floresta Corrompida & Floresta dos Ecos
  room_7: { x: 118, y: 356, kind: 'forest', labelOffsetY: 27 },
  p1_under_roots: { x: 330, y: 354, kind: 'roots', labelOffsetY: 27 },
  room_9: { x: 520, y: 362, kind: 'forest', labelOffsetY: 27 },
  room_11: { x: 665, y: 342, kind: 'lake', labelOffsetY: 27 },
  room_12: { x: 798, y: 356, kind: 'moth', labelOffsetY: 27 },
  room_13: { x: 922, y: 366, kind: 'village', labelOffsetY: 27 },
  room_14: { x: 1038, y: 348, kind: 'ancestral', labelOffsetY: 27 },

  // Gruta das Raízes, Minas do Silêncio, Jardins dos Esporos & Cidade Afundada
  room_8: { x: 126, y: 474, kind: 'roots', labelOffsetY: 27 },
  room_17: { x: 290, y: 492, kind: 'mines', labelOffsetY: 27 },
  room_10: { x: 485, y: 478, kind: 'roots', labelOffsetY: 27 },
  room_18: { x: 662, y: 478, kind: 'spore', labelOffsetY: 27 },
  room_19: { x: 852, y: 486, kind: 'sunken', labelOffsetY: 27 },
  room_23: { x: 1002, y: 486, kind: 'sunken', labelOffsetY: 27 },

  // Estratos Profundos & Abismo
  room_20: { x: 290, y: 606, kind: 'mines', labelOffsetY: 27 },
  room_21: { x: 575, y: 616, kind: 'abyss', labelOffsetY: 27 },
  room_22: { x: 852, y: 602, kind: 'sunken', labelOffsetY: 27 },
  room_24: { x: 1002, y: 602, kind: 'sunken', labelOffsetY: 27 },
};

type RoadGateFlag =
  | 'ruinsGateOpen'
  | 'cathedralGateOpen'
  | 'defeatedAbyssKing'
  | 'towerShortcutOpen'
  | 'rootSwitchesOpen';

const PARCHMENT_ROADS: Array<{
  from: string;
  to: string;
  cpX: number;
  cpY: number;
  gateFlag?: RoadGateFlag;
}> = [
  // Fase 1 — O Cartógrafo Perdido
  { from: 'room_0', to: 'p1_ruins', cpX: 148, cpY: 242 },
  { from: 'p1_ruins', to: 'p1_village', cpX: 268, cpY: 240 },
  { from: 'p1_village', to: 'p1_ancient_pass', cpX: 392, cpY: 240 },
  { from: 'p1_ruins', to: 'p1_under_roots', cpX: 255, cpY: 312 },
  { from: 'p1_ancient_pass', to: 'p1_under_roots', cpX: 405, cpY: 312 },
  { from: 'p1_under_roots', to: 'room_0', cpX: 195, cpY: 310 },
  { from: 'p1_under_roots', to: 'p1_library', cpX: 468, cpY: 315 },
  { from: 'p1_ancient_pass', to: 'p1_library', cpX: 522, cpY: 240 },
  { from: 'p1_village', to: 'p1_library', cpX: 460, cpY: 215 },
  { from: 'p1_library', to: 'p1_memory_sanctuary', cpX: 655, cpY: 240 },
  { from: 'p1_memory_sanctuary', to: 'p1_memory_lake', cpX: 788, cpY: 240 },
  { from: 'p1_memory_lake', to: 'p1_guardian_chamber', cpX: 924, cpY: 240 },
  { from: 'p1_guardian_chamber', to: 'p1_cartographer_tower', cpX: 1010, cpY: 185 },
  { from: 'p1_ancient_pass', to: 'room_1', cpX: 350, cpY: 195 },
  { from: 'p1_memory_lake', to: 'room_9', cpX: 688, cpY: 304 },

  // Vale dos Esquecidos & Catedral
  { from: 'room_0', to: 'room_7', cpX: 96, cpY: 294 },
  { from: 'room_1', to: 'room_7', cpX: 175, cpY: 265 },
  { from: 'room_1', to: 'room_2', cpX: 310, cpY: 132 },
  { from: 'room_1', to: 'room_4', cpX: 274, cpY: 170 },
  { from: 'room_2', to: 'room_3', cpX: 438, cpY: 138, gateFlag: 'ruinsGateOpen' },
  { from: 'room_3', to: 'room_5', cpX: 560, cpY: 152 },
  { from: 'room_5', to: 'room_6', cpX: 700, cpY: 158, gateFlag: 'cathedralGateOpen' },
  { from: 'room_7', to: 'room_8', cpX: 118, cpY: 416 },
  { from: 'room_6', to: 'room_9', cpX: 645, cpY: 268, gateFlag: 'defeatedAbyssKing' },

  // Torre do Último Rei
  { from: 'room_5', to: 'room_15', cpX: 610, cpY: 124 },
  { from: 'room_15', to: 'room_16', cpX: 700, cpY: 78 },
  { from: 'room_16', to: 'room_6', cpX: 792, cpY: 124, gateFlag: 'towerShortcutOpen' },

  // Floresta dos Ecos
  { from: 'room_7', to: 'room_9', cpX: 318, cpY: 368 },
  { from: 'room_9', to: 'room_11', cpX: 592, cpY: 344 },
  { from: 'room_9', to: 'room_10', cpX: 495, cpY: 422 },
  { from: 'room_11', to: 'room_12', cpX: 732, cpY: 344 },
  { from: 'room_10', to: 'room_12', cpX: 645, cpY: 420 },
  { from: 'room_10', to: 'room_13', cpX: 710, cpY: 440 },
  { from: 'room_12', to: 'room_13', cpX: 862, cpY: 356 },
  { from: 'room_13', to: 'room_14', cpX: 980, cpY: 352 },

  // Minas do Silêncio, Jardins dos Esporos, Cidade Afundada & Abismo
  { from: 'room_8', to: 'room_17', cpX: 205, cpY: 486 },
  { from: 'room_17', to: 'room_10', cpX: 388, cpY: 484 },
  { from: 'room_17', to: 'room_20', cpX: 280, cpY: 548 },
  { from: 'room_10', to: 'room_18', cpX: 572, cpY: 472 },
  { from: 'room_11', to: 'room_18', cpX: 668, cpY: 410 },
  { from: 'room_18', to: 'room_19', cpX: 758, cpY: 480, gateFlag: 'rootSwitchesOpen' },
  { from: 'room_13', to: 'room_19', cpX: 892, cpY: 426 },
  { from: 'room_19', to: 'room_22', cpX: 858, cpY: 544 },
  { from: 'room_19', to: 'room_23', cpX: 928, cpY: 480 },
  { from: 'room_22', to: 'room_24', cpX: 928, cpY: 606 },
  { from: 'room_23', to: 'room_24', cpX: 1012, cpY: 544 },
  { from: 'room_20', to: 'room_21', cpX: 432, cpY: 618 },
  { from: 'room_22', to: 'room_21', cpX: 712, cpY: 616 },
];

const CompassRoseSvg: React.FC<{ cx: number; cy: number; scale?: number }> = ({
  cx,
  cy,
  scale = 1,
}) => (
  <g transform={`translate(${cx}, ${cy}) scale(${scale})`} filter="url(#violetGlow)">
    <circle cx="0" cy="0" r="26" stroke="#A855F7" strokeOpacity="0.55" strokeWidth="1" fill="none" />
    <circle cx="0" cy="0" r="20" stroke="#E9DFFF" strokeOpacity="0.4" strokeWidth="0.8" fill="none" />
    <polygon
      points="0,-16 4,-4 16,0 4,4 0,16 -4,4 -16,0 -4,-4"
      transform="rotate(45)"
      fill="#7C3AED"
      fillOpacity="0.7"
      stroke="#E9DFFF"
      strokeWidth="0.7"
    />
    <polygon points="0,-30 4.5,-5 0,0" fill="#F3E8FF" />
    <polygon points="0,-30 -4.5,-5 0,0" fill="#8B5CF6" />
    <polygon points="0,30 4.5,5 0,0" fill="#8B5CF6" />
    <polygon points="0,30 -4.5,5 0,0" fill="#E9DFFF" />
    <polygon points="30,0 5,4.5 0,0" fill="#8B5CF6" />
    <polygon points="30,0 5,-4.5 0,0" fill="#E9DFFF" />
    <polygon points="-30,0 -5,4.5 0,0" fill="#E9DFFF" />
    <polygon points="-30,0 -5,-4.5 0,0" fill="#8B5CF6" />
    <circle cx="0" cy="0" r="3" fill="#F5F3FF" stroke="#4C1D95" strokeWidth="1" />
  </g>
);

const LandmarkGlyph: React.FC<{
  kind: MapNodeCoord['kind'];
  revealed: boolean;
  purified?: boolean;
}> = ({ kind, revealed, purified }) => {
  if (!revealed) {
    return (
      <g opacity="0.78">
        <circle cx="0" cy="0" r="12" fill="#140D22" stroke="#8B5CF6" strokeDasharray="3 2" strokeWidth="1.2" />
        <text
          x="0"
          y="4"
          textAnchor="middle"
          fill="#C4B5FD"
          fontSize="11"
          fontFamily="serif"
          fontWeight="bold"
        >
          ?
        </text>
      </g>
    );
  }

  switch (kind) {
    case 'archway':
      return (
        <g>
          <path d="M-13 9 V-2 C-13 -11, 13 -11, 13 -2 V9 Z" fill="#1D1230" stroke="#E9DFFF" strokeWidth="1.3" />
          <path d="M-6 9 V1 C-6 -4, 6 -4, 6 1 V9 Z" fill="#090612" stroke="#A855F7" strokeWidth="1" />
          <circle cx="0" cy="2" r="2.3" fill="#C4B5FD" />
        </g>
      );
    case 'crystals':
      return (
        <g>
          <polygon points="-10,9 -6,-6 -1,9" fill="#7C3AED" stroke="#E9DFFF" strokeWidth="1" />
          <polygon points="-3,9 1,-12 6,9" fill="#A855F7" stroke="#F5F3FF" strokeWidth="1.1" />
          <polygon points="5,9 9,-4 13,9" fill="#6D28D9" stroke="#C4B5FD" strokeWidth="1" />
        </g>
      );
    case 'citadel':
      return (
        <g>
          <rect x="-14" y="-5" width="28" height="14" fill="#2A1C3D" stroke="#E9DFFF" strokeWidth="1.2" />
          <rect x="-15" y="-11" width="6" height="20" fill="#3B2754" stroke="#E9DFFF" strokeWidth="1" />
          <rect x="9" y="-11" width="6" height="20" fill="#3B2754" stroke="#E9DFFF" strokeWidth="1" />
          <rect x="-5" y="-14" width="10" height="23" fill="#462F66" stroke="#F5F3FF" strokeWidth="1.2" />
          <path d="M-3 9 V2 C-3 -1, 3 -1, 3 2 V9 Z" fill="#090612" />
        </g>
      );
    case 'bridge':
      return (
        <g>
          <path d="M-15 4 Q0 -5 15 4" stroke="#F3E8FF" strokeWidth="2.2" fill="none" />
          <path d="M-14 9 Q0 -1 14 9" stroke="#8B5CF6" strokeWidth="1.3" fill="none" />
          <line x1="-10" y1="0" x2="-10" y2="9" stroke="#C4B5FD" strokeWidth="1.1" />
          <line x1="10" y1="0" x2="10" y2="9" stroke="#C4B5FD" strokeWidth="1.1" />
        </g>
      );
    case 'cathedral':
      return (
        <g>
          <polygon points="-14,9 -14,-6 -8,-14 -2,-6 -2,9" fill="#2B1A42" stroke="#E9DFFF" strokeWidth="1.1" />
          <polygon points="2,9 2,-6 8,-14 14,-6 14,9" fill="#2B1A42" stroke="#E9DFFF" strokeWidth="1.1" />
          <rect x="-5" y="-4" width="10" height="13" fill="#3B245B" stroke="#E9DFFF" strokeWidth="1" />
          <circle cx="0" cy="2" r="2.8" fill="#0B0614" stroke="#C4B5FD" strokeWidth="1" />
        </g>
      );
    case 'throne':
      return (
        <g>
          <polygon points="-13,9 -11,-8 -5,-3 0,-15 5,-3 11,-8 13,9" fill="#3B1A5A" stroke="#F5F3FF" strokeWidth="1.2" />
          <circle cx="0" cy="-1" r="2.8" fill="#C4B5FD" />
        </g>
      );
    case 'tower':
      return (
        <g>
          <rect x="-7" y="-8" width="14" height="18" fill="#2E1A4A" stroke="#FDE68A" strokeWidth="1.1" />
          <polygon points="-10,-8 0,-17 10,-8" fill="#4C1D95" stroke="#F5F3FF" strokeWidth="1.1" />
          <circle cx="0" cy="-1" r="2.5" fill="#FDE68A" />
        </g>
      );
    case 'forest':
      return (
        <g>
          <polygon points="-12,9 -6,-6 0,9" fill={purified ? '#3B2C6E' : '#2C144A'} stroke={purified ? '#A7F3D0' : '#C4B5FD'} strokeWidth="1" />
          <polygon points="-3,9 3,-11 9,9" fill={purified ? '#4C368A' : '#3E1A66'} stroke={purified ? '#D8FFF0' : '#E9DFFF'} strokeWidth="1.1" />
          <polygon points="5,9 10,-4 15,9" fill={purified ? '#342763' : '#2A1245'} stroke={purified ? '#A7F3D0' : '#C4B5FD'} strokeWidth="1" />
        </g>
      );
    case 'roots':
      return (
        <g>
          <path d="M-14 5 Q-5 -5 0 4 Q6 -7 14 5" stroke={purified ? '#6EE7B7' : '#A855F7'} strokeWidth="2.1" fill="none" />
          <circle cx="0" cy="2" r="4.6" fill={purified ? '#34D399' : '#7E22CE'} stroke="#F5F3FF" strokeWidth="1.1" />
        </g>
      );
    case 'vault':
      return (
        <g>
          <polygon points="0,-12 11,0 0,12 -11,0" fill="#2A1645" stroke="#FDE68A" strokeWidth="1.2" />
          <circle cx="0" cy="0" r="3" fill="#FDE68A" />
        </g>
      );
    case 'lake':
      return (
        <g>
          <ellipse cx="0" cy="4" rx="15" ry="6.5" fill="#172554" stroke="#93C5FD" strokeWidth="1.2" />
          <path d="M-9 3 Q-3 0 4 3 Q9 5 11 3" stroke="#E0F2FE" strokeWidth="1" fill="none" />
          <circle cx="0" cy="-5" r="2.8" fill="#C4B5FD" fillOpacity="0.9" />
        </g>
      );
    case 'moth':
      return (
        <g>
          <path
            d="M0 -4 C-7 -12, -16 -6, -11 3 C-8 6, -4 4, 0 2 C4 4, 8 6, 11 3 C16 -6, 7 -12, 0 -4 Z"
            fill="#581C87"
            stroke="#E9DFFF"
            strokeWidth="1.1"
          />
          <line x1="0" y1="-8" x2="0" y2="8" stroke="#F5F3FF" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="-6" cy="-1.5" r="1.8" fill="#FDE68A" />
          <circle cx="6" cy="-1.5" r="1.8" fill="#FDE68A" />
        </g>
      );
    case 'village':
      return (
        <g>
          <polygon points="-14,9 -14,-1 -7,-7 0,-1 0,9" fill="#221738" stroke="#C4B5FD" strokeWidth="1" />
          <polygon points="1,9 1,-4 8,-11 14,-4 14,9" fill="#2C1D47" stroke="#E9DFFF" strokeWidth="1.1" />
          <rect x="6" y="3" width="3.5" height="6" fill="#090612" />
          <circle cx="-7" cy="2" r="1.4" fill="#6EE7B7" />
        </g>
      );
    case 'ancestral':
      return (
        <g>
          <path d="M-5 10 C-3 2, -4 -5, 0 -12 C4 -5, 3 2, 5 10 Z" fill="#2E1B4E" stroke="#E9DFFF" strokeWidth="1.1" />
          <circle cx="0" cy="-6" r="8" fill="#4C1D95" fillOpacity="0.65" stroke="#A78BFA" strokeWidth="1.1" />
          <circle cx="0" cy="-6" r="2.7" fill="#6EE7B7" />
        </g>
      );
    case 'mines':
      return (
        <g>
          <path d="M-13 9 L-9 -9 H9 L13 9 Z" fill="#1F172A" stroke="#F59E0B" strokeWidth="1.2" />
          <path d="M-7 9 L-5 -4 H5 L7 9" fill="#090610" stroke="#FDE68A" strokeWidth="0.9" />
          <line x1="-12" y1="9" x2="12" y2="9" stroke="#CBD5E1" strokeWidth="1.4" />
        </g>
      );
    case 'spore':
      return (
        <g>
          <path d="M-12 4 C-12 -9, 12 -9, 12 4 Z" fill="#065F46" stroke="#6EE7B7" strokeWidth="1.2" />
          <rect x="-3" y="4" width="6" height="6" fill="#A7F3D0" fillOpacity="0.4" stroke="#6EE7B7" strokeWidth="1" />
          <circle cx="-5" cy="-1" r="1.8" fill="#D1FAE5" />
          <circle cx="4" cy="-2" r="1.5" fill="#D1FAE5" />
        </g>
      );
    case 'sunken':
      return (
        <g>
          <path d="M-12 7 V-3 L0 -12 L12 -3 V7" fill="#164E63" stroke="#67E8F9" strokeWidth="1.2" />
          <path d="M-15 9 Q-5 5 0 9 Q6 12 15 9" stroke="#A5F3FC" strokeWidth="1.3" fill="none" />
          <circle cx="0" cy="-2" r="2.5" fill="#CFFAFE" />
        </g>
      );
    case 'abyss':
      return (
        <g>
          <polygon points="0,-14 13,0 0,14 -13,0" fill="#1E0836" stroke="#F472B6" strokeWidth="1.4" />
          <circle cx="0" cy="0" r="4.5" fill="#090412" stroke="#E879F9" strokeWidth="1.2" />
          <circle cx="0" cy="0" r="1.8" fill="#FDF4FF" />
        </g>
      );
  }
};

function hasActiveBossInNode(roomId: string, progress: SavedProgress): boolean {
  const rm = WORLD_ROOMS[roomId];
  if (!rm) return false;
  return rm.enemies.some((e) => {
    if (e.type === 'corrupted_commander') return !progress.defeatedBoss;
    if (e.type === 'abyss_king') return !progress.defeatedAbyssKing;
    if (e.type === 'root_guardian') return !progress.defeatedRootGuardian;
    if (e.type === 'mother_of_echoes') return !progress.defeatedMotherOfEchoes;
    if (e.type === 'tower_sentinel') return !progress.defeatedTowerSentinel;
    if (e.type === 'spore_matriarch') return !progress.defeatedSporeMatriarch;
    if (e.type === 'excavator_colossus') return !progress.defeatedExcavatorColossus;
    if (e.type === 'sunken_warden') return !progress.defeatedSunkenWarden;
    if (e.type === 'abyss_vessel') return !progress.defeatedAbyssVessel;
    if (e.type === 'forgotten_leviathan') return !progress.defeatedForgottenLeviathan;
    if (e.type === 'siren_nerissa' || e.type === 'siren_meliora' || e.type === 'siren_thalassa') {
      return !progress.defeatedThreeSisters;
    }
    if (e.type === 'crystal_watcher_miniboss') return !progress.defeatedCrystalWatcher;
    if (e.type === 'memory_herald_miniboss') return !progress.defeatedMemoryHerald;
    if (e.type === 'runic_sentinel_miniboss') return !progress.defeatedRunicSentinel;
    if (e.type === 'root_guardian_phase1') return !progress.defeatedPhase1RootGuardian;
    return false;
  });
}

export const NymoraParchmentMap: React.FC<NymoraParchmentMapProps> = ({
  progress,
  selectedRoomId,
  onSelectRoom,
}) => {
  const isVisibleRoom = (roomId: string) => {
    const r = WORLD_ROOMS[roomId];
    if (!r) return false;
    return progress.discoveredRooms.includes(roomId) || roomId === progress.roomId;
  };

  return (
    <div className="relative overflow-hidden border border-[#322449] bg-[#04030A] p-2 sm:p-3">
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            'radial-gradient(circle at 20% 20%, rgba(139,92,246,0.16), transparent 45%), radial-gradient(circle at 82% 80%, rgba(168,85,247,0.15), transparent 48%)',
        }}
      />

      <svg
        viewBox="0 0 1120 690"
        className="relative z-10 w-full h-auto max-h-[60vh] select-none"
        role="img"
        aria-label="Pergaminho Cartográfico de Nymora"
      >
        <defs>
          <radialGradient id="parchmentSheet" cx="50%" cy="48%" r="68%">
            <stop offset="0%" stopColor="#3B2E38" />
            <stop offset="55%" stopColor="#271E28" />
            <stop offset="88%" stopColor="#1A131E" />
            <stop offset="100%" stopColor="#100B14" />
          </radialGradient>

          <linearGradient id="mountainLit" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E9DFFF" />
            <stop offset="45%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#1E132B" />
          </linearGradient>

          <linearGradient id="forestShade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7E22CE" />
            <stop offset="100%" stopColor="#1C0F2E" />
          </linearGradient>

          <filter id="violetGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="2.6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="roadGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Faint cosmic backdrop stars */}
        {[
          [26, 26],
          [1088, 36],
          [38, 660],
          [1086, 658],
          [560, 14],
          [1102, 345],
          [16, 345],
        ].map(([sx, sy], i) => (
          <circle key={i} cx={sx} cy={sy} r="1.3" fill="#E9DFFF" fillOpacity="0.45" />
        ))}

        {/* Torn / Deckled Aged Dark-Fantasy Parchment Sheet */}
        <path
          d="M 24 28 L 195 18 L 385 24 L 560 16 L 755 24 L 930 18 L 1094 26
             L 1088 185 L 1098 345 L 1090 505 L 1096 662
             L 925 668 L 740 660 L 560 670 L 370 662 L 190 668 L 24 658
             L 30 490 L 20 335 L 30 165 Z"
          fill="url(#parchmentSheet)"
          stroke="#5C445D"
          strokeWidth="2"
        />

        {/* Arcane glowing double perimeter filigree border */}
        <rect
          x="38"
          y="34"
          width="1044"
          height="622"
          rx="4"
          fill="none"
          stroke="#A855F7"
          strokeOpacity="0.55"
          strokeWidth="1.2"
          filter="url(#violetGlow)"
        />
        <rect
          x="44"
          y="40"
          width="1032"
          height="610"
          rx="2"
          fill="none"
          stroke="#E9DFFF"
          strokeOpacity="0.24"
          strokeWidth="0.8"
          strokeDasharray="6 4"
        />

        {/* Subtle hand-drawn realm boundary outline */}
        <path
          d="M 68 125 C 160 58, 410 48, 630 56 C 855 48, 1015 72, 1062 155
             C 1082 240, 1088 465, 1052 560 C 990 638, 780 656, 560 658
             C 340 658, 145 632, 82 538 C 52 450, 48 185, 68 125 Z"
          fill="#120C18"
          fillOpacity="0.4"
          stroke="#09060E"
          strokeOpacity="0.7"
          strokeWidth="1.5"
        />

        {/* Region Title Watermarks */}
        <text x="700" y="54" textAnchor="middle" fill="#FDE68A" fillOpacity="0.42" fontSize="9.5" fontFamily="Cinzel, Georgia, serif" letterSpacing="3.5">
          TORRE DO ÚLTIMO REI · TORRE DO CARTÓGRAFO
        </text>
        <text x="415" y="108" textAnchor="middle" fill="#C4B5FD" fillOpacity="0.42" fontSize="9.5" fontFamily="Cinzel, Georgia, serif" letterSpacing="3.5">
          VALE DOS ESQUECIDOS · CATEDRAL
        </text>
        <text x="560" y="216" textAnchor="middle" fill="#E9DFFF" fillOpacity="0.38" fontSize="9" fontFamily="Cinzel, Georgia, serif" letterSpacing="3.5">
          FASE 1 — O CARTÓGRAFO PERDIDO
        </text>
        <text x="750" y="316" textAnchor="middle" fill="#6EE7B7" fillOpacity="0.38" fontSize="9.5" fontFamily="Cinzel, Georgia, serif" letterSpacing="3.5">
          FLORESTA DOS ECOS
        </text>
        <text x="200" y="548" textAnchor="middle" fill="#FDBA74" fillOpacity="0.38" fontSize="9" fontFamily="Cinzel, Georgia, serif" letterSpacing="3">
          MINAS DO SILÊNCIO
        </text>
        <text x="662" y="534" textAnchor="middle" fill="#6EE7B7" fillOpacity="0.36" fontSize="9" fontFamily="Cinzel, Georgia, serif" letterSpacing="3">
          JARDINS DOS ESPOROS
        </text>
        <text x="928" y="548" textAnchor="middle" fill="#67E8F9" fillOpacity="0.4" fontSize="9" fontFamily="Cinzel, Georgia, serif" letterSpacing="3">
          CIDADE AFUNDADA
        </text>
        <text x="575" y="662" textAnchor="middle" fill="#F472B6" fillOpacity="0.45" fontSize="9.5" fontFamily="Cinzel, Georgia, serif" letterSpacing="4">
          ABISMO PRIMORDIAL
        </text>

        {/* Illustrated Mountain Peaks */}
        <g opacity="0.82">
          <polygon points="120,124 156,78 192,124" fill="url(#mountainLit)" stroke="#120A1C" strokeWidth="1.1" />
          <polygon points="168,126 212,68 256,126" fill="url(#mountainLit)" stroke="#120A1C" strokeWidth="1.1" />
          <polygon points="924,142 962,92 1000,142" fill="url(#mountainLit)" stroke="#120A1C" strokeWidth="1.1" />
        </g>

        {/* Shimmering Lake & Sunken Water Basins */}
        <ellipse cx="855" cy="248" rx="44" ry="18" fill="#1E3A8A" fillOpacity="0.22" stroke="#60A5FA" strokeOpacity="0.3" strokeWidth="1" />
        <ellipse cx="928" cy="544" rx="106" ry="78" fill="#083344" fillOpacity="0.2" stroke="#22D3EE" strokeOpacity="0.24" strokeWidth="1" />

        {/* 4 Glowing Violet Corner Compass Roses */}
        <CompassRoseSvg cx={76} cy={72} scale={0.82} />
        <CompassRoseSvg cx={1044} cy={72} scale={0.82} />
        <CompassRoseSvg cx={76} cy={618} scale={0.82} />
        <CompassRoseSvg cx={1044} cy={618} scale={0.82} />

        {/* Glowing Violet Ley-Line Winding Roads connecting discovered locations */}
        {PARCHMENT_ROADS.map((road) => {
          const fromVisible = isVisibleRoom(road.from);
          const toVisible = isVisibleRoom(road.to);
          if (!fromVisible || !toVisible) return null;

          const a = NODE_COORDS[road.from];
          const b = NODE_COORDS[road.to];
          if (!a || !b) return null;

          const locked = road.gateFlag ? !progress[road.gateFlag] : false;
          const d = `M ${a.x} ${a.y} Q ${road.cpX} ${road.cpY} ${b.x} ${b.y}`;
          const midX = (a.x + 2 * road.cpX + b.x) / 4;
          const midY = (a.y + 2 * road.cpY + b.y) / 4;

          return (
            <g key={`${road.from}-${road.to}`}>
              <path
                d={d}
                fill="none"
                stroke={locked ? '#D97706' : '#A855F7'}
                strokeWidth={locked ? 3.2 : 4.5}
                strokeOpacity={locked ? 0.35 : 0.42}
                strokeDasharray={locked ? '6 5' : undefined}
                filter="url(#roadGlow)"
              />
              <path
                d={d}
                fill="none"
                stroke={locked ? '#FCD34D' : '#F3E8FF'}
                strokeWidth={locked ? 1.4 : 1.7}
                strokeOpacity={0.9}
                strokeDasharray={locked ? '5 4' : undefined}
              />
              {locked && (
                <g transform={`translate(${midX}, ${midY})`}>
                  <circle cx="0" cy="0" r="7.5" fill="#180D1F" stroke="#F59E0B" strokeWidth="1.2" />
                  <text x="0" y="3.2" textAnchor="middle" fill="#FCD34D" fontSize="8.5" fontWeight="bold">
                    ⚷
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {/* Interactive Location Landmarks (Only Discovered Rooms) */}
        {Object.values(WORLD_ROOMS).map((r) => {
          const coord = NODE_COORDS[r.id];
          if (!coord) return null;

          const discovered = progress.discoveredRooms.includes(r.id) || r.id === progress.roomId;
          if (!discovered) return null;

          const revealed = true;
          const isCurrent = r.id === progress.roomId;
          const isSelected = r.id === selectedRoomId;
          const hasLantern = r.saveLanterns.length > 0;
          const activeBoss = hasActiveBossInNode(r.id, progress);
          const shortTitle = r.name;

          return (
            <g
              key={r.id}
              transform={`translate(${coord.x}, ${coord.y})`}
              onClick={() => onSelectRoom(r.id)}
              className="cursor-pointer group"
            >
              {isSelected && (
                <circle
                  cx="0"
                  cy="0"
                  r="21"
                  fill="none"
                  stroke="#E6BE68"
                  strokeWidth="1.5"
                  strokeDasharray="4 2"
                />
              )}
              {isCurrent && (
                <circle
                  cx="0"
                  cy="0"
                  r="17"
                  fill="#A855F7"
                  fillOpacity="0.24"
                  stroke="#F5F3FF"
                  strokeWidth="1.3"
                  filter="url(#violetGlow)"
                />
              )}

              <circle cx="0" cy="0" r="22" fill="transparent" />

              <LandmarkGlyph
                kind={coord.kind}
                revealed={revealed}
                purified={progress.forestPurified}
              />

              {isCurrent && (
                <g transform="translate(0, -19)">
                  <polygon points="0,-5 4,0 0,5 -4,0" fill="#FFFFFF" stroke="#8B5CF6" strokeWidth="1" />
                </g>
              )}

              {/* Save Lantern Indicator */}
              {hasLantern && (
                <g transform="translate(-15, -13)">
                  <circle cx="0" cy="0" r="4.5" fill="#1C1024" stroke="#FBBF24" strokeWidth="1" />
                  <circle cx="0" cy="0" r="2" fill="#FDE68A" />
                </g>
              )}

              {/* Active Boss / Sealed Gate Marker */}
              {activeBoss && (
                <g transform="translate(15, -13)">
                  <circle cx="0" cy="0" r="5.5" fill="#2A0919" stroke="#FB7185" strokeWidth="1" />
                  <text x="0" y="2.8" textAnchor="middle" fill="#FECDD3" fontSize="7.5" fontWeight="bold">
                    !
                  </text>
                </g>
              )}

              <g transform={`translate(0, ${coord.labelOffsetY})`}>
                <rect
                  x="-52"
                  y="-8.5"
                  width="104"
                  height="13"
                  rx="2"
                  fill="#0A0612"
                  fillOpacity="0.88"
                  stroke={isSelected ? '#E6BE68' : '#3B2854'}
                  strokeWidth="0.7"
                />
                <text
                  x="0"
                  y="1"
                  textAnchor="middle"
                  fill={isCurrent ? '#FFFFFF' : revealed ? '#E9DFFF' : '#A89BBF'}
                  fontSize="7.8"
                  fontFamily="Cinzel, Georgia, serif"
                  fontWeight={isCurrent || isSelected ? '700' : '600'}
                >
                  {shortTitle.length > 21 ? `${shortTitle.slice(0, 20)}…` : shortTitle}
                </text>
              </g>
            </g>
          );
        })}
      </svg>

      {/* Quiet typographic legend */}
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] text-[#C4B5FD]/85">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3 w-3 text-white" /> Local de Nox
          </span>
          <span className="inline-flex items-center gap-1 text-[#FDE68A]">
            <Flame className="h-3 w-3" /> Lanterna de Descanso
          </span>
          <span className="inline-flex items-center gap-1 text-[#FB7185]">
            <Skull className="h-3 w-3" /> Chefe Ativo
          </span>
          <span className="inline-flex items-center gap-1 text-[#FCD34D]">
            <Lock className="h-3 w-3" /> Portão / Atalho Selado
          </span>
        </div>
        <span className="text-[#A89BBF]">Câmaras secretas surgem ao serem descobertas</span>
      </div>
    </div>
  );
};

