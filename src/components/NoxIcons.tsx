import React from 'react';
import { motion } from 'motion/react';
import { DialogueExpression } from '../game/types';

export const NoxPortraitSvg: React.FC<{
  className?: string;
  expression?: DialogueExpression;
}> = ({ className = 'w-12 h-12', expression = 'neutral' }) => {
  const eyeRy = expression === 'surprised' ? 5.6 : expression === 'wise' ? 3.5 : 4.5;
  const eyeRx = expression === 'surprised' ? 2.7 : 2.3;
  const glowColor = expression === 'wrath' ? '#DDD6FE' : '#C4B5FD';

  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="noxEyeGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#E9DFFF" />
          <stop offset="70%" stopColor={glowColor} />
          <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Dark pointed hood */}
      <path
        d="M14 54 C14 34, 18 16, 34 10 C42 7, 50 4, 54 8 C48 16, 49 26, 51 38 L52 54 Z"
        fill="#1E1730"
        stroke="#6E52A8"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Inner hood void */}
      <ellipse cx="30" cy="34" rx="14" ry="16" fill="#06040D" />
      {/* Glowing luminous oval eyes */}
      <ellipse cx="25" cy="34" rx="3.4" ry={eyeRy + 1.5} fill="url(#noxEyeGlow)" />
      <ellipse cx="34" cy="34" rx="3.4" ry={eyeRy + 1.5} fill="url(#noxEyeGlow)" />
      <ellipse cx="25" cy="34" rx={eyeRx} ry={eyeRy} fill="#E9DFFF" />
      <ellipse cx="34" cy="34" rx={eyeRx} ry={eyeRy} fill="#E9DFFF" />

      {expression === 'somber' && (
        <>
          <path d="M21 28 L28 31" stroke="#06040D" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M38 28 L31 31" stroke="#06040D" strokeWidth="2.4" strokeLinecap="round" />
        </>
      )}
      {expression === 'wrath' && (
        <>
          <path d="M21 27 L28 32" stroke="#06040D" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M38 27 L31 32" stroke="#06040D" strokeWidth="2.6" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
};

export const NoxFaceHealthIcon: React.FC<{
  lit: boolean;
  feedback?: 'damage' | 'heal' | 'idle';
}> = ({ lit, feedback = 'idle' }) => {
  const animateProps =
    feedback === 'damage'
      ? { x: [0, -3, 3, -2, 0], scale: [1, 0.84, 1.04, 1], filter: ['brightness(1.5)', 'brightness(0.75)', 'brightness(1)'] }
      : feedback === 'heal'
      ? { scale: [1, 1.24, 1], y: [0, -3, 0], filter: ['brightness(1)', 'brightness(1.65)', 'brightness(1)'] }
      : { scale: lit ? 1 : 0.92, x: 0, y: 0 };

  return (
    <motion.div
      animate={animateProps}
      transition={{ duration: 0.36, ease: 'easeOut' }}
      className="relative flex items-center justify-center"
    >
      <svg
        viewBox="0 0 30 34"
        fill="none"
        className={`h-7 w-6 transition-all duration-200 ${
          lit ? 'drop-shadow-[0_0_6px_rgba(233,223,255,0.45)]' : 'opacity-75'
        }`}
        aria-hidden="true"
      >
        {/* Sculpted Hooded Mask Crest */}
        <path
          d="M15 2 C21 2, 26 7, 26 15 C26 23, 21 30, 15 32 C9 30, 4 23, 4 15 C4 7, 9 2, 15 2 Z"
          fill={lit ? '#EFE9FF' : '#120C22'}
          stroke={feedback === 'damage' && !lit ? '#FB7185' : lit ? '#FFFFFF' : '#43316B'}
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        {/* Inner shadow shading */}
        {lit && (
          <path
            d="M15 4 C19.5 4, 23.5 8.5, 23.5 15 C23.5 21.5, 19.5 27.5, 15 29.5 C17 24, 17.5 10, 15 4 Z"
            fill="#C4B5FD"
            fillOpacity="0.35"
          />
        )}
        {/* Dark Hollow Eye Cavities */}
        <ellipse
          cx="10.8"
          cy="16.5"
          rx="2.3"
          ry="3.7"
          transform="rotate(-8 10.8 16.5)"
          fill={lit ? '#070410' : '#090612'}
          stroke={lit ? 'none' : '#2D1E4D'}
          strokeWidth="0.9"
        />
        <ellipse
          cx="19.2"
          cy="16.5"
          rx="2.3"
          ry="3.7"
          transform="rotate(8 19.2 16.5)"
          fill={lit ? '#070410' : '#090612'}
          stroke={lit ? 'none' : '#2D1E4D'}
          strokeWidth="0.9"
        />
        {/* Subtle hairline fracture when damaged/empty */}
        {!lit && (
          <path
            d="M15 3 L13.5 9 L16 13 M15 24 L17 29"
            stroke="#3F2D66"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        )}
      </svg>
    </motion.div>
  );
};

export const ErenPortraitSvg: React.FC<{
  className?: string;
  expression?: DialogueExpression;
}> = ({ className = 'w-14 h-14', expression = 'neutral' }) => {
  const eyeRy = expression === 'surprised' ? 2.8 : expression === 'wise' ? 1.8 : 2.2;
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="erenRobeGrad" x1="12" y1="8" x2="52" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B2336" />
          <stop offset="55%" stopColor="#231424" />
          <stop offset="100%" stopColor="#120A16" />
        </linearGradient>
      </defs>
      {/* Hooded veteran cartographer cloak with ornate gold embroidery */}
      <path
        d="M9 58 C11 38, 16 14, 32 8 C48 14, 53 38, 55 58 Z"
        fill="url(#erenRobeGrad)"
        stroke="#D4AF37"
        strokeWidth="1.6"
      />
      <path d="M18 46 C23 51, 41 51, 46 46" stroke="#EAB308" strokeWidth="1.3" strokeDasharray="3 2" />
      <circle cx="24" cy="46" r="2.2" fill="#FDE047" stroke="#78350F" strokeWidth="0.9" />
      <circle cx="40" cy="46" r="2.2" fill="#FDE047" stroke="#78350F" strokeWidth="0.9" />
      {/* Deep shadowed hood opening */}
      <path d="M19 20 C24 13, 40 13, 45 20 C46 31, 43 41, 32 43 C21 41, 18 31, 19 20 Z" fill="#0B0610" />
      {/* Weathered human elder face */}
      <ellipse cx="32" cy="29" rx="9" ry="11" fill="#C49A82" stroke="#5C3A2E" strokeWidth="1" />
      <path d="M24 25 L30 27 M40 25 L34 27" stroke="#4A2C22" strokeWidth="1.4" strokeLinecap="round" />
      <ellipse cx="27.5" cy="29.5" rx="2.1" ry={eyeRy} fill="#1E1B2E" />
      <ellipse cx="36.5" cy="29.5" rx="2.1" ry={eyeRy} fill="#1E1B2E" />
      <circle cx="27.8" cy="29.2" r="0.8" fill="#BAE6FD" />
      <circle cx="36.8" cy="29.2" r="0.8" fill="#BAE6FD" />
      <path d="M29 36 Q32 35 35 36" stroke="#6E473B" strokeWidth="1.2" strokeLinecap="round" />
      {/* Glowing cyan/violet cartographer runes & crimson destiny threads */}
      <path d="M11 54 L31 49 L53 55" stroke="#F87171" strokeWidth="1.2" strokeOpacity="0.85" />
      <circle cx="15" cy="40" r="2.1" fill="#38BDF8" fillOpacity="0.85" />
      <circle cx="49" cy="39" r="2.1" fill="#C084FC" fillOpacity="0.85" />
    </svg>
  );
};

export const AbyssKingPortraitSvg: React.FC<{
  className?: string;
  expression?: DialogueExpression;
}> = ({ className = 'w-14 h-14', expression = 'wrath' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <defs>
      <radialGradient id="kingEyeGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#F5F3FF" />
        <stop offset="65%" stopColor="#A855F7" />
        <stop offset="100%" stopColor="#581C87" stopOpacity="0" />
      </radialGradient>
    </defs>
    {/* Shadow mantle */}
    <path
      d="M11 58 C11 36, 17 20, 32 16 C47 20, 53 36, 53 58 Z"
      fill="#0D0818"
      stroke="#7C3AED"
      strokeWidth="1.8"
    />
    {/* Broken floating crown */}
    <path
      d="M19 17 L22 7 L28 13 L32 4 L36 13 L42 7 L45 17 Z"
      fill="#1E1035"
      stroke="#C4B5FD"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    {/* Shadowed face void */}
    <ellipse cx="32" cy="35" rx="11" ry="13" fill="#040208" />
    {/* Glowing violet sovereign eyes */}
    <ellipse cx="26.5" cy="34" rx="4.2" ry="3.2" fill="url(#kingEyeGlow)" />
    <ellipse cx="37.5" cy="34" rx="4.2" ry="3.2" fill="url(#kingEyeGlow)" />
    <path
      d={expression === 'somber' ? 'M23 35 L29 33 M41 35 L35 33' : 'M23 32 L30 35 M41 32 L34 35'}
      stroke="#E9DFFF"
      strokeWidth="2.1"
      strokeLinecap="round"
    />
  </svg>
);

export const NoxHudProfilePortraitSvg: React.FC<{
  className?: string;
  damaged?: boolean;
}> = ({ className = 'w-14 h-14', damaged = false }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <defs>
      <radialGradient id="noxProfileEyeGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="65%" stopColor={damaged ? '#DDD6FE' : '#C7D2FE'} />
        <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="noxHoodFabric" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#352B4D" />
        <stop offset="55%" stopColor="#1A132C" />
        <stop offset="100%" stopColor="#090612" />
      </linearGradient>
    </defs>
    {/* Shoulder cloak */}
    <path
      d="M8 60 C11 47, 20 42, 31 42 C41 42, 49 48, 53 60 Z"
      fill="#120C21"
      stroke="#5C478F"
      strokeWidth="1.4"
    />
    {/* Side-profile pointed hood sweeping left, facing right */}
    <path
      d="M16 50 C14 34, 18 18, 30 12 C38 8, 46 8, 50 11 C46 15, 48 18, 49 23 C51 29, 51 37, 46 44 C41 48, 32 51, 20 51 Z"
      fill="url(#noxHoodFabric)"
      stroke="#7C64B8"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    {/* Hood inner rim fold */}
    <path
      d="M36 14 C44 18, 47 29, 43 40"
      stroke="#A78BFA"
      strokeOpacity="0.45"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    {/* Deep dark inner void facing right */}
    <path
      d="M27 20 C35 16, 46 21, 46 31 C46 40, 39 45, 30 44 C25 43, 23 36, 24 28 Z"
      fill="#040208"
    />
    {/* Pair of bright side-facing luminous white-blue eyes */}
    <ellipse cx="35.5" cy="31.5" rx="4.2" ry="3.4" fill="url(#noxProfileEyeGlow)" />
    <ellipse cx="42.4" cy="31" rx="3.4" ry="3.1" fill="url(#noxProfileEyeGlow)" />
    <ellipse
      cx="35.5"
      cy="31.5"
      rx={damaged ? 2.4 : 2.9}
      ry={damaged ? 1.7 : 2.3}
      transform="rotate(-12 35.5 31.5)"
      fill="#F8FAFC"
    />
    <ellipse
      cx="42.4"
      cy="31"
      rx={damaged ? 2.0 : 2.4}
      ry={damaged ? 1.5 : 2.1}
      transform="rotate(-8 42.4 31)"
      fill="#FFFFFF"
    />
  </svg>
);

export const CrystalIconSvg: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 26 30" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="hudCrystalGrad" x1="4" y1="2" x2="22" y2="28" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#E0F2FE" />
        <stop offset="45%" stopColor="#818CF8" />
        <stop offset="100%" stopColor="#5B21B6" />
      </linearGradient>
    </defs>
    <path
      d="M13 1.5 L22.5 11 L17.8 27 L13 29 L8.2 27 L3.5 11 Z"
      fill="url(#hudCrystalGrad)"
      stroke="#E9DFFF"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    <path d="M13 1.5 L13 29 L8.2 27 L3.5 11 Z" fill="#C7D2FE" fillOpacity="0.45" />
    <path d="M13 4.5 L18.5 11.5 L13 23.5 L7.5 11.5 Z" fill="#F8FAFC" fillOpacity="0.42" />
    <path d="M13 1.5 L18.5 11.5 L22.5 11" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="0.9" />
  </svg>
);

export const MiralPortraitSvg: React.FC<{
  className?: string;
  expression?: DialogueExpression;
}> = ({ className = 'w-14 h-14', expression = 'neutral' }) => {
  const eyeRy = expression === 'surprised' ? 4.8 : expression === 'wise' ? 3.1 : 3.9;
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="miralEyeGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F5F3FF" />
          <stop offset="70%" stopColor="#6EE7B7" />
          <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Woven echo-silk shawl & hood */}
      <path
        d="M11 58 C12 36, 17 15, 32 10 C47 15, 52 36, 53 58 Z"
        fill="#151029"
        stroke="#7C64B8"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      {/* Delicate moth-wing veil ornament */}
      <path
        d="M18 22 C13 18, 13 12, 20 13 M46 22 C51 18, 51 12, 44 13"
        stroke="#6EE7B7"
        strokeOpacity="0.65"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      {/* Carved crescent mask */}
      <ellipse cx="32" cy="34" rx="11.5" ry="15" fill="#1D1635" stroke="#C4B5FD" strokeWidth="1.4" />
      <path d="M32 21 L34 25 L32 29 L30 25 Z" fill="#6EE7B7" fillOpacity="0.85" />
      {/* Luminous emerald-lilac eyes */}
      <ellipse cx="26.5" cy="34.5" rx="3.4" ry={eyeRy + 1.2} fill="url(#miralEyeGlow)" />
      <ellipse cx="37.5" cy="34.5" rx="3.4" ry={eyeRy + 1.2} fill="url(#miralEyeGlow)" />
      <ellipse cx="26.5" cy="34.5" rx="2.1" ry={eyeRy} fill="#ECFDF5" />
      <ellipse cx="37.5" cy="34.5" rx="2.1" ry={eyeRy} fill="#ECFDF5" />
      {expression === 'somber' && (
        <>
          <path d="M22.5 30 L29.5 32.5" stroke="#A78BFA" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M41.5 30 L34.5 32.5" stroke="#A78BFA" strokeWidth="1.4" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
};

export const MotherOfEchoesPortraitSvg: React.FC<{
  className?: string;
  expression?: DialogueExpression;
}> = ({ className = 'w-14 h-14', expression = 'somber' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <defs>
      <radialGradient id="motherEyeGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#F5F3FF" />
        <stop offset="60%" stopColor="#C084FC" />
        <stop offset="100%" stopColor="#4C1D95" stopOpacity="0" />
      </radialGradient>
    </defs>
    {/* Entwined ancestral branch antlers */}
    <path
      d="M22 22 C16 14, 14 7, 19 4 M24 18 C20 12, 23 7, 27 6 M42 22 C48 14, 50 7, 45 4 M40 18 C44 12, 41 7, 37 6"
      stroke="#A78BFA"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    {/* Ancient root mantle */}
    <path
      d="M10 58 C12 37, 19 19, 32 17 C45 19, 52 37, 54 58 Z"
      fill="#10091F"
      stroke="#8B5CF6"
      strokeWidth="1.8"
    />
    {/* Pale bark-carved visage */}
    <ellipse cx="32" cy="36" rx="12" ry="15" fill="#1C1232" stroke="#C4B5FD" strokeWidth="1.4" />
    <path d="M32 23 V30 M28 45 L32 49 L36 45" stroke="#8B5CF6" strokeWidth="1.3" strokeLinecap="round" />
    {/* Soft glowing tear-lit eyes */}
    <ellipse cx="26.5" cy="35" rx="4.2" ry="3.2" fill="url(#motherEyeGlow)" />
    <ellipse cx="37.5" cy="35" rx="4.2" ry="3.2" fill="url(#motherEyeGlow)" />
    <path
      d={expression === 'wrath' ? 'M23 32 L29 35.5 M41 32 L35 35.5' : 'M23 35.5 L29 34 M41 35.5 L35 34'}
      stroke="#F5F3FF"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

export const VesperaPortraitSvg: React.FC<{
  className?: string;
  expression?: DialogueExpression;
}> = ({ className = 'w-14 h-14', expression = 'neutral' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <defs>
      <radialGradient id="vesperaEyeGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#ECFEFF" />
        <stop offset="65%" stopColor="#2DD4BF" />
        <stop offset="100%" stopColor="#0F766E" stopOpacity="0" />
      </radialGradient>
    </defs>
    {/* Deep-sea veiled mantle */}
    <path
      d="M11 58 C12 36, 18 16, 32 12 C46 16, 52 36, 53 58 Z"
      fill="#0B1F24"
      stroke="#2DD4BF"
      strokeWidth="1.8"
    />
    {/* Pearl bell-crown halo */}
    <path
      d="M18 22 C24 10, 40 10, 46 22"
      stroke="#99F6E4"
      strokeWidth="1.5"
      strokeDasharray="3 3"
    />
    <ellipse cx="32" cy="35" rx="11" ry="14" fill="#0F2D33" stroke="#A7F3D0" strokeWidth="1.4" />
    <ellipse cx="26.5" cy="34" rx="3.8" ry="3" fill="url(#vesperaEyeGlow)" />
    <ellipse cx="37.5" cy="34" rx="3.8" ry="3" fill="url(#vesperaEyeGlow)" />
    <ellipse cx="26.5" cy="34" rx="2.1" ry={expression === 'surprised' ? 3.2 : 2.3} fill="#F0FDFA" />
    <ellipse cx="37.5" cy="34" rx="2.1" ry={expression === 'surprised' ? 3.2 : 2.3} fill="#F0FDFA" />
  </svg>
);

export const KaelPortraitSvg: React.FC<{
  className?: string;
  expression?: DialogueExpression;
}> = ({ className = 'w-14 h-14', expression = 'neutral' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <defs>
      <radialGradient id="kaelEyeGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FEF3C7" />
        <stop offset="65%" stopColor="#F59E0B" />
        <stop offset="100%" stopColor="#92400E" stopOpacity="0" />
      </radialGradient>
    </defs>
    {/* Heavy miner's bronze collar & hood */}
    <path
      d="M10 58 C12 37, 17 18, 32 14 C47 18, 52 37, 54 58 Z"
      fill="#1C1410"
      stroke="#D97706"
      strokeWidth="1.9"
    />
    {/* Forged iron visor mask */}
    <path
      d="M21 25 L32 19 L43 25 L41 44 L32 49 L23 44 Z"
      fill="#261B16"
      stroke="#FCD34D"
      strokeWidth="1.4"
    />
    <path d="M32 19 V32" stroke="#D97706" strokeWidth="1.5" />
    <ellipse cx="26.5" cy="34" rx="3.8" ry="2.8" fill="url(#kaelEyeGlow)" />
    <ellipse cx="37.5" cy="34" rx="3.8" ry="2.8" fill="url(#kaelEyeGlow)" />
    <path
      d={expression === 'wrath' ? 'M23 32 L29 35 M41 32 L35 35' : 'M23 34 H29 M35 34 H41'}
      stroke="#FEF3C7"
      strokeWidth="2.1"
      strokeLinecap="round"
    />
  </svg>
);

export const SirenPortraitSvg: React.FC<{
  className?: string;
  expression?: DialogueExpression;
  sister?: 'nerissa' | 'meliora' | 'thalassa';
}> = ({ className = 'w-14 h-14', expression = 'neutral', sister = 'nerissa' }) => {
  const glowColor =
    sister === 'meliora' ? '#C084FC' : sister === 'thalassa' ? '#38BDF8' : '#22D3EE';
  const strokeColor =
    sister === 'meliora' ? '#E9D5FF' : sister === 'thalassa' ? '#BAE6FD' : '#A5F3FC';

  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={`sirenGlow_${sister}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F8FAFC" />
          <stop offset="65%" stopColor={glowColor} />
          <stop offset="100%" stopColor="#083344" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Flowing abyssal fin-crests */}
      <path
        d="M14 26 C8 16, 14 7, 24 14 M50 26 C56 16, 50 7, 40 14"
        stroke={glowColor}
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M11 58 C13 36, 19 16, 32 12 C45 16, 51 36, 53 58 Z"
        fill="#081C26"
        stroke={glowColor}
        strokeWidth="1.8"
      />
      {/* Porcelain sea-shell mask */}
      <ellipse cx="32" cy="34" rx="11" ry="14.5" fill="#102B38" stroke={strokeColor} strokeWidth="1.4" />
      <path d="M32 19 L34.5 24 L32 28 L29.5 24 Z" fill={glowColor} />
      <ellipse cx="26.5" cy="34" rx="3.7" ry="2.9" fill={`url(#sirenGlow_${sister})`} />
      <ellipse cx="37.5" cy="34" rx="3.7" ry="2.9" fill={`url(#sirenGlow_${sister})`} />
      <ellipse
        cx="26.5"
        cy="34"
        rx="2.1"
        ry={expression === 'wrath' ? 1.8 : 2.6}
        fill="#F8FAFC"
      />
      <ellipse
        cx="37.5"
        cy="34"
        rx="2.1"
        ry={expression === 'wrath' ? 1.8 : 2.6}
        fill="#F8FAFC"
      />
    </svg>
  );
};

export const LeviathanPortraitSvg: React.FC<{
  className?: string;
  expression?: DialogueExpression;
}> = ({ className = 'w-14 h-14', expression = 'wrath' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <defs>
      <radialGradient id="leviathanEyeGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#ECFEFF" />
        <stop offset="65%" stopColor="#22D3EE" />
        <stop offset="100%" stopColor="#0E7490" stopOpacity="0" />
      </radialGradient>
    </defs>
    {/* Horned armored skull silhouette */}
    <path
      d="M10 18 L20 26 L32 10 L44 26 L54 18 L48 48 L32 58 L16 48 Z"
      fill="#06141B"
      stroke="#38BDF8"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path d="M22 30 L32 22 L42 30 L39 46 L32 51 L25 46 Z" fill="#0B222E" stroke="#A5F3FC" strokeWidth="1.2" />
    <ellipse cx="26" cy="35" rx="4.2" ry="3.2" fill="url(#leviathanEyeGlow)" />
    <ellipse cx="38" cy="35" rx="4.2" ry="3.2" fill="url(#leviathanEyeGlow)" />
    <path
      d={expression === 'somber' ? 'M22 36 L29 34 M42 36 L35 34' : 'M22 33 L29 36.5 M42 33 L35 36.5'}
      stroke="#E0F2FE"
      strokeWidth="2.1"
      strokeLinecap="round"
    />
  </svg>
);

export const TrissPortraitSvg: React.FC<{
  className?: string;
  expression?: DialogueExpression;
}> = ({ className = 'w-14 h-14', expression = 'neutral' }) => {
  const eyeRy = expression === 'surprised' ? 3.1 : expression === 'wise' ? 2.0 : 2.5;
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="trissEyeGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ECFDF5" />
          <stop offset="65%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#047857" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="trissHairGrad" x1="14" y1="6" x2="50" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="45%" stopColor="#EA580C" />
          <stop offset="100%" stopColor="#9A3412" />
        </linearGradient>
        <linearGradient id="trissCloakGrad" x1="12" y1="40" x2="52" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7F1D1D" />
          <stop offset="50%" stopColor="#4C1D95" />
          <stop offset="100%" stopColor="#0F766E" />
        </linearGradient>
      </defs>
      {/* Billowing fiery golden-orange curly locks */}
      <path
        d="M9 58 C9 34, 13 12, 32 7 C51 12, 55 34, 55 58 C49 53, 47 45, 45 36 L19 36 C17 45, 15 53, 9 58 Z"
        fill="url(#trissHairGrad)"
        stroke="#FDE68A"
        strokeOpacity="0.7"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Ornate gold-embroidered crimson & violet sorceress shoulders */}
      <path
        d="M14 58 C17 45, 24 41, 32 41 C40 41, 47 45, 50 58 Z"
        fill="url(#trissCloakGrad)"
        stroke="#FACC15"
        strokeWidth="1.5"
      />
      <path d="M25 43 L32 55 L39 43" fill="#1A0B24" stroke="#FDE047" strokeWidth="1.1" />
      {/* Gold choker & violet gem */}
      <path d="M26 39 Q32 42 38 39" stroke="#FACC15" strokeWidth="2" strokeLinecap="round" />
      <polygon points="32,42 34.5,45.5 32,49 29.5,45.5" fill="#C084FC" stroke="#FDE047" strokeWidth="0.9" />
      {/* Porcelain face */}
      <ellipse cx="32" cy="28.5" rx="10" ry="12" fill="#FDE6D2" stroke="#C27858" strokeWidth="1" />
      {/* Parted curly golden-orange fringe */}
      <path d="M21 25 C24 15, 32 14, 32 18 C32 14, 40 15, 43 25 C38 20, 26 20, 21 25 Z" fill="#EA580C" />
      {/* Green eyes */}
      <ellipse cx="27.4" cy="28.2" rx="3.2" ry={eyeRy + 0.9} fill="url(#trissEyeGlow)" />
      <ellipse cx="36.6" cy="28.2" rx="3.2" ry={eyeRy + 0.9} fill="url(#trissEyeGlow)" />
      <ellipse cx="27.4" cy="28.2" rx="1.9" ry={eyeRy} fill="#10B981" />
      <ellipse cx="36.6" cy="28.2" rx="1.9" ry={eyeRy} fill="#10B981" />
      <circle cx="27.7" cy="27.8" r="0.8" fill="#ECFDF5" />
      <circle cx="36.9" cy="27.8" r="0.8" fill="#ECFDF5" />
      {/* Crimson lips */}
      <path
        d={expression === 'somber' ? 'M29 35.5 Q32 34.5 35 35.5' : 'M28.6 35 Q32 37.3 35.4 35'}
        stroke="#DC2626"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
};

export const KuroPortraitSvg: React.FC<{
  className?: string;
  expression?: DialogueExpression;
}> = ({ className = 'w-14 h-14', expression = 'neutral' }) => {
  const eyeRy = expression === 'surprised' ? 3.5 : expression === 'wise' ? 2.1 : 2.6;
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="kuroEyeGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FAF5FF" />
          <stop offset="65%" stopColor="#C084FC" />
          <stop offset="100%" stopColor="#6D28D9" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* All-purple merchant backpack silhouette behind shoulders */}
      <rect x="10" y="34" width="44" height="24" rx="6" fill="#2E1065" stroke="#8B5CF6" strokeWidth="1.4" />
      {/* Purple ninja cowl & scarf */}
      <path
        d="M14 58 C14 35, 18 14, 32 10 C46 14, 50 35, 50 58 Z"
        fill="#3B0764"
        stroke="#A855F7"
        strokeWidth="1.8"
      />
      {/* Purple face mask & headband */}
      <path
        d="M19 32 C24 30, 40 30, 45 32 L43 49 C38 53, 26 53, 21 49 Z"
        fill="#1E0B36"
        stroke="#7C3AED"
        strokeWidth="1.3"
      />
      <path d="M21 20 H43" stroke="#C084FC" strokeWidth="2.2" strokeLinecap="round" />
      {/* Mask slit showing glowing purple ninja eyes */}
      <path d="M21 25 C27 23, 37 23, 43 25 L41 31 C36 30, 28 30, 23 31 Z" fill="#090412" />
      <ellipse cx="27" cy="28" rx="3.4" ry={eyeRy + 0.9} fill="url(#kuroEyeGlow)" />
      <ellipse cx="37" cy="28" rx="3.4" ry={eyeRy + 0.9} fill="url(#kuroEyeGlow)" />
      <path
        d="M24 27.5 L29.5 29 M40 27.5 L34.5 29"
        stroke="#F3E8FF"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Merchant shoulder pouch strap */}
      <path d="M18 40 L44 58" stroke="#A855F7" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="31" cy="49" r="2.2" fill="#E9DFFF" />
    </svg>
  );
};




