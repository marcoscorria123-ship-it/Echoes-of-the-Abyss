import React from 'react';

export const EchoesPointerArrow: React.FC<{
  flip?: boolean;
  active?: boolean;
  className?: string;
}> = ({ flip = false, active = true, className = 'h-4 w-8' }) => (
  <svg
    viewBox="0 0 40 20"
    fill="none"
    className={`shrink-0 transition-all duration-150 ${flip ? 'scale-x-[-1]' : ''} ${
      active
        ? 'opacity-100 translate-x-0 text-[#F5F0FF] drop-shadow-[0_0_8px_rgba(196,181,253,0.75)]'
        : 'opacity-0 -translate-x-1.5 text-[#C4B5FD]'
    } ${className}`}
    aria-hidden="true"
  >
    {/* Outer crescent wing curls */}
    <path
      d="M5 10 C11 10, 14 3.5, 22 3.5 C25 3.5, 26.5 6, 24 7.5 C22 8.5, 19.5 7.5, 20.5 5.5 M5 10 C11 10, 14 16.5, 22 16.5 C25 16.5, 26.5 14, 24 12.5 C22 11.5, 19.5 12.5, 20.5 14.5"
      stroke="#C4B5FD"
      strokeWidth="1.25"
      strokeLinecap="round"
    />
    {/* Crisp abyssal needle shaft & spear point */}
    <path d="M2 10 L35 10" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
    <path
      d="M27 5.5 L37.5 10 L27 14.5 L30 10 Z"
      fill="currentColor"
      stroke="#8B5CF6"
      strokeWidth="0.7"
      strokeLinejoin="round"
    />
    {/* Tiny lantern diamond accent */}
    <path d="M13 10 L15.5 7.5 L18 10 L15.5 12.5 Z" fill="#E9DFFF" />
  </svg>
);

export const EchoesDivider: React.FC<{ className?: string }> = ({
  className = 'mx-auto mt-2 w-72 sm:w-[400px] text-[#E9DFFF]/80',
}) => (
  <svg viewBox="0 0 440 28" fill="none" className={className} aria-hidden="true">
    <path d="M10 14 L182 14 M258 14 L430 14" stroke="currentColor" strokeWidth="1" strokeOpacity="0.65" />
    <path
      d="M188 14 C196 4, 208 4, 214 14 C208 24, 196 24, 188 14 Z"
      stroke="#C4B5FD"
      strokeWidth="1.2"
    />
    <path
      d="M252 14 C244 4, 232 4, 226 14 C232 24, 244 24, 252 14 Z"
      stroke="#C4B5FD"
      strokeWidth="1.2"
    />
    <path
      d="M220 5 L228 14 L220 23 L212 14 Z"
      fill="#24143E"
      stroke="#E9DFFF"
      strokeWidth="1.3"
    />
    <circle cx="176" cy="14" r="2" fill="#C4B5FD" />
    <circle cx="264" cy="14" r="2" fill="#C4B5FD" />
  </svg>
);

export const EchoesPauseCrestTop: React.FC = () => (
  <svg
    viewBox="0 0 340 62"
    fill="none"
    className="mx-auto w-72 sm:w-80 text-[#E9DFFF] drop-shadow-[0_0_14px_rgba(196,181,253,0.45)]"
    aria-hidden="true"
  >
    {/* Sweeping abyssal wing filigree */}
    <path
      d="M150 40 C122 40, 110 22, 82 28 C64 32, 52 46, 26 42 C14 40, 10 31, 18 26 C24 23, 30 28, 25 33"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M190 40 C218 40, 230 22, 258 28 C276 32, 288 46, 314 42 C326 40, 330 31, 322 26 C316 23, 310 28, 315 33"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M138 35 C124 22, 102 22, 95 34 C91 41, 100 46, 107 41"
      stroke="#C4B5FD"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <path
      d="M202 35 C216 22, 238 22, 245 34 C249 41, 240 46, 233 41"
      stroke="#C4B5FD"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    {/* Central Nox Abyss Lantern Spire Crown */}
    <path
      d="M170 6 L174 16 L184 12 L178 24 L183 34 L170 50 L157 34 L162 24 L156 12 L166 16 Z"
      fill="#190F30"
      stroke="#F5F0FF"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    {/* Lantern core flame */}
    <path
      d="M170 22 L175 31 L170 40 L165 31 Z"
      fill="#C4B5FD"
      stroke="#FFFFFF"
      strokeWidth="0.9"
    />
    <circle cx="170" cy="31" r="2" fill="#FFFFFF" />
    <circle cx="82" cy="28" r="2.2" fill="#C4B5FD" />
    <circle cx="258" cy="28" r="2.2" fill="#C4B5FD" />
  </svg>
);

export const EchoesPauseCrestBottom: React.FC = () => (
  <svg
    viewBox="0 0 340 34"
    fill="none"
    className="mx-auto w-64 sm:w-72 text-[#E9DFFF]/85"
    aria-hidden="true"
  >
    <path
      d="M28 14 C64 14, 92 26, 134 16 C148 12, 158 14, 165 20"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
    />
    <path
      d="M312 14 C276 14, 248 26, 206 16 C192 12, 182 14, 175 20"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
    />
    <path
      d="M126 17 C118 8, 105 9, 103 17 C102 22, 108 25, 113 21"
      stroke="#C4B5FD"
      strokeWidth="1.1"
      strokeLinecap="round"
    />
    <path
      d="M214 17 C222 8, 235 9, 237 17 C238 22, 232 25, 227 21"
      stroke="#C4B5FD"
      strokeWidth="1.1"
      strokeLinecap="round"
    />
    <path d="M170 11 L177 20 L170 29 L163 20 Z" fill="#190F30" stroke="#F5F0FF" strokeWidth="1.3" />
    <circle cx="170" cy="20" r="1.8" fill="#E9DFFF" />
  </svg>
);

export const EchoesScrollSpire: React.FC<{
  ratio: number; // 0..1
  onJumpToRatio?: (ratio: number) => void;
}> = ({ ratio, onJumpToRatio }) => {
  const clamped = Math.max(0, Math.min(1, ratio));
  const handlePointer = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!onJumpToRatio) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const y = Math.max(0, Math.min(rect.height, e.clientY - rect.top));
    onJumpToRatio(y / Math.max(1, rect.height));
  };

  return (
    <div
      onClick={handlePointer}
      className="relative hidden sm:flex h-[54vh] w-9 shrink-0 cursor-pointer flex-col items-center justify-center"
      aria-hidden="true"
    >
      {/* Vertical needle spine */}
      <div className="h-full w-px bg-gradient-to-b from-[#C4B5FD]/15 via-[#E9DFFF]/70 to-[#C4B5FD]/15" />

      {/* Sliding ornate Echoes lantern-spear finial */}
      <div
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 -translate-y-1/2 transition-transform duration-75"
        style={{ top: `${8 + clamped * 84}%` }}
      >
        <svg
          viewBox="0 0 36 52"
          fill="none"
          className="h-12 w-9 text-[#F5F0FF] drop-shadow-[0_0_10px_rgba(196,181,253,0.8)]"
        >
          <path d="M18 3 L23 16 L18 29 L13 16 Z" fill="#24143E" stroke="currentColor" strokeWidth="1.4" />
          <path d="M18 9 L20.5 16 L18 23 L15.5 16 Z" fill="#E9DFFF" />
          <path
            d="M8 24 C11 19, 14 20, 16 25 M28 24 C25 19, 22 20, 20 25"
            stroke="#C4B5FD"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path
            d="M11 33 L18 30 L25 33 M14 39 L18 47 L22 39"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
};

export const AchievementEmblemIcon: React.FC<{
  achievementId: string;
  unlocked: boolean;
}> = ({ achievementId, unlocked }) => {
  const stroke = unlocked ? '#E9DFFF' : '#524178';
  const accent = unlocked ? '#A78BFA' : '#32264D';
  const fill = unlocked ? '#1A0F33' : '#090612';

  const renderGlyph = () => {
    switch (achievementId) {
      case 'ach_awakening':
        return (
          <>
            <path d="M24 10 L30 22 L24 35 L18 22 Z" stroke={stroke} strokeWidth="1.7" fill={accent} fillOpacity="0.28" />
            <circle cx="24" cy="22" r="3" fill={stroke} />
          </>
        );
      case 'ach_cartographer':
        return (
          <>
            <circle cx="24" cy="24" r="11" stroke={stroke} strokeWidth="1.6" />
            <path d="M24 11 V37 M11 24 H37 M17 17 L31 31" stroke={accent} strokeWidth="1.4" />
          </>
        );
      case 'ach_spectral_leap':
        return (
          <path
            d="M12 32 C14 18, 22 14, 34 12 C30 22, 26 28, 14 34 M18 26 L31 19"
            stroke={stroke}
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        );
      case 'ach_secret_vault':
        return (
          <>
            <path d="M16 14 L24 10 L32 14 L34 32 L24 37 L14 32 Z" stroke={stroke} strokeWidth="1.6" />
            <path d="M24 11 L21 22 L26 26 L23 36" stroke={accent} strokeWidth="1.5" />
          </>
        );
      case 'ach_forest_purified':
      case 'ach_mother_of_echoes':
        return (
          <>
            <path d="M24 36 V18 M24 25 C17 24, 14 18, 17 13 C22 14, 24 19, 24 25 Z M24 22 C31 21, 34 15, 31 11 C26 12, 24 17, 24 22 Z" stroke={stroke} strokeWidth="1.6" fill={accent} fillOpacity="0.22" />
            <path d="M16 36 C19 32, 29 32, 32 36" stroke={accent} strokeWidth="1.4" strokeLinecap="round" />
          </>
        );
      case 'ach_echo_dash':
        return (
          <path
            d="M11 24 H34 M25 16 L35 24 L25 32 M13 18 H22 M13 30 H22"
            stroke={stroke}
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        );
      case 'ach_cathedral_seal':
      case 'ach_abyss_king':
        return (
          <>
            <path d="M13 30 L16 16 L21 22 L24 12 L27 22 L32 16 L35 30 Z" stroke={stroke} strokeWidth="1.7" fill={accent} fillOpacity="0.25" />
            <circle cx="24" cy="26" r="2.2" fill={stroke} />
          </>
        );
      case 'ach_root_guardian':
      case 'ach_spore_gardens':
        return (
          <>
            <path d="M14 29 C14 19, 34 19, 34 29 Z" stroke={stroke} strokeWidth="1.7" fill={accent} fillOpacity="0.28" />
            <path d="M20 29 V36 M28 29 V36 M17 22 L20 15 M31 22 L28 15" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
          </>
        );
      case 'ach_moth_sanctuary':
        return (
          <path
            d="M24 14 V34 M24 22 C17 14, 10 18, 13 26 C16 30, 21 28, 24 25 M24 22 C31 14, 38 18, 35 26 C32 30, 27 28, 24 25"
            stroke={stroke}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        );
      case 'ach_tower_ascend':
        return (
          <path
            d="M24 10 L29 19 V36 H19 V19 Z M15 36 H33 M24 10 V6"
            stroke={stroke}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        );
      case 'ach_silence_mines':
        return (
          <>
            <path d="M15 34 L33 14 M22 14 C27 12, 33 15, 34 21" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" />
            <circle cx="20" cy="20" r="3" fill={accent} />
          </>
        );
      case 'ach_sunken_city':
      case 'ach_three_sisters':
      case 'ach_forgotten_leviathan':
      case 'ach_abyssal_depths':
        return (
          <>
            <path
              d="M24 11 V35 M16 17 C16 24, 32 24, 32 17 M12 31 C16 28, 20 34, 24 31 C28 28, 32 34, 36 31"
              stroke={stroke}
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <circle cx="24" cy="14" r="2" fill={stroke} />
          </>
        );
      default:
        return (
          <path d="M24 11 L33 24 L24 37 L15 24 Z" stroke={stroke} strokeWidth="1.7" fill={accent} fillOpacity="0.25" />
        );
    }
  };

  return (
    <div
      className={`relative flex h-12 w-12 shrink-0 items-center justify-center border transition-all ${
        unlocked
          ? 'border-[#C4B5FD]/75 bg-[#1B1036] shadow-[0_0_16px_rgba(139,92,246,0.35)]'
          : 'border-[#2E1E4E] bg-[#090612] opacity-65'
      }`}
    >
      {/* Inner carved frame */}
      <div
        className={`pointer-events-none absolute inset-1 border ${
          unlocked ? 'border-[#8B5CF6]/45' : 'border-[#24143E]/70'
        }`}
      />
      <svg viewBox="0 0 48 48" fill="none" className="relative z-10 h-10 w-10" aria-hidden="true">
        <rect x="6" y="6" width="36" height="36" fill={fill} fillOpacity="0.45" />
        {renderGlyph()}
      </svg>
    </div>
  );
};
