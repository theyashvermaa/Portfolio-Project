import React from 'react';
import astroDabPng from '../../assets/space/astro-dab.png';
import astroWavePng from '../../assets/space/astro-wave.png';

/**
 * Cute chibi cartoon astronauts perched on top of the rotating Earth.
 * Uses transparent chroma-keyed PNG sprites for Wave & Dab poses, and
 * style-matched cel-shaded vector SVGs for Sitting+Laptop & Thumbs-Up+Coin.
 */

export const AstronautLaptop = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => (
  <svg
    viewBox="0 0 180 175"
    className={`astro-float drop-shadow-[0_8px_18px_rgba(34,211,238,0.28)] select-none ${className}`}
    aria-label="Astronaut working on laptop"
  >
    {/* Backpack */}
    <rect x="92" y="76" width="38" height="44" rx="10" fill="#E9E5F8" stroke="#221142" strokeWidth="4.5" />
    <rect x="108" y="84" width="16" height="16" rx="4" fill="#D4CCF0" stroke="#221142" strokeWidth="3" />

    {/* Sitting Legs & Boots */}
    <path
      d="M72 132 C56 132 52 150 68 156 L98 156 C108 156 112 146 106 138 L94 132 Z"
      fill="#FFFFFF"
      stroke="#221142"
      strokeWidth="4.5"
      strokeLinejoin="round"
    />
    {/* Left Boot */}
    <ellipse cx="96" cy="153" rx="18" ry="10" fill="#FFFFFF" stroke="#221142" strokeWidth="4.5" />
    <path d="M84 156 Q96 161 108 155" fill="none" stroke="#C4B5FD" strokeWidth="4" strokeLinecap="round" />

    {/* Right Bent Leg */}
    <path
      d="M84 128 C98 124 118 126 122 142 C125 152 114 160 100 156 L82 148 Z"
      fill="#F5F3FF"
      stroke="#221142"
      strokeWidth="4.5"
      strokeLinejoin="round"
    />

    {/* Torso */}
    <path
      d="M66 86 C64 76 74 70 86 70 C98 70 108 76 110 88 L112 128 C112 136 102 140 88 140 C74 140 66 136 66 126 Z"
      fill="#FFFFFF"
      stroke="#221142"
      strokeWidth="4.5"
    />
    {/* Lavender body shadow */}
    <path d="M98 78 Q108 98 106 134 C102 137 94 137 88 136 Q98 110 92 76 Z" fill="#DDD6FE" opacity="0.65" />

    {/* Chest panel */}
    <rect x="74" y="96" width="22" height="16" rx="4" fill="#F5F3FF" stroke="#221142" strokeWidth="3.2" />
    <circle cx="80" cy="104" r="3" fill="#38BDF8" />
    <rect x="86" y="102" width="6" height="4" rx="1" fill="#F59E0B" />

    {/* Arms reaching to laptop */}
    <path
      d="M72 90 C58 96 52 112 62 120 L74 122"
      fill="#FFFFFF"
      stroke="#221142"
      strokeWidth="4.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M104 92 C110 104 102 118 90 120"
      fill="#F5F3FF"
      stroke="#221142"
      strokeWidth="4.5"
      strokeLinecap="round"
    />

    {/* Laptop Base & Lid with Orange Saturn Sticker */}
    <g transform="translate(22, 92) rotate(-8)">
      {/* Lid */}
      <rect x="0" y="0" width="46" height="32" rx="4" fill="#CBD5E1" stroke="#221142" strokeWidth="4" />
      <rect x="3" y="3" width="40" height="26" rx="2" fill="#E2E8F0" />
      {/* Tiny orange ringed-planet sticker */}
      <ellipse cx="23" cy="16" rx="11" ry="4" fill="none" stroke="#FDBA74" strokeWidth="2.4" transform="rotate(-18 23 16)" />
      <circle cx="23" cy="16" r="6" fill="#F97316" stroke="#221142" strokeWidth="2" />
      {/* Base */}
      <path d="M2 32 L46 32 L54 40 L10 40 Z" fill="#94A3B8" stroke="#221142" strokeWidth="3.5" strokeLinejoin="round" />
    </g>

    {/* Helmet */}
    <circle cx="88" cy="48" r="36" fill="#FFFFFF" stroke="#221142" strokeWidth="4.8" />
    {/* Helmet top seam & shading */}
    <path d="M62 24 C74 13 102 13 114 26" fill="none" stroke="#221142" strokeWidth="3" strokeLinecap="round" />
    <path d="M112 22 C126 36 124 66 104 78 C114 62 116 38 106 20 Z" fill="#DDD6FE" opacity="0.65" />

    {/* Side earpods */}
    <rect x="116" y="39" width="12" height="20" rx="6" fill="#FFFFFF" stroke="#221142" strokeWidth="4" />
    <rect x="120" y="43" width="5" height="12" rx="2.5" fill="#DDD6FE" />

    {/* Glossy Dark Purple Reflective Visor */}
    <ellipse cx="78" cy="50" rx="25" ry="22" fill="#23113D" stroke="#221142" strokeWidth="4" />
    {/* Visor Shine */}
    <path d="M62 42 C66 33 76 31 85 34 C76 37 69 42 66 49 Z" fill="#A78BFA" opacity="0.62" />
    <circle cx="91" cy="58" r="3.5" fill="#DDD6FE" opacity="0.45" />
    <circle cx="85" cy="64" r="2" fill="#DDD6FE" opacity="0.4" />
  </svg>
);

export const AstronautWave = ({ className = 'w-24 h-24 sm:w-28 sm:h-28' }) => (
  <img
    src={astroWavePng}
    alt="Astronaut waving with laptop"
    className={`object-contain astro-float drop-shadow-[0_8px_18px_rgba(34,211,238,0.28)] select-none pointer-events-none ${className}`}
  />
);

export const AstronautDab = ({ className = 'w-24 h-24 sm:w-28 sm:h-28' }) => (
  <img
    src={astroDabPng}
    alt="Astronaut dabbing"
    className={`object-contain astro-float drop-shadow-[0_8px_18px_rgba(34,211,238,0.28)] select-none pointer-events-none ${className}`}
  />
);

export const AstronautThumbsUp = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => (
  <svg
    viewBox="0 0 180 180"
    className={`astro-float drop-shadow-[0_8px_18px_rgba(34,211,238,0.28)] select-none ${className}`}
    aria-label="Astronaut giving thumbs up next to golden coin"
  >
    {/* Backpack */}
    <rect x="64" y="84" width="60" height="44" rx="12" fill="#E9E5F8" stroke="#221142" strokeWidth="4.5" />

    {/* Legs & Boots */}
    <path
      d="M72 126 L72 156 C72 162 88 162 90 156 L92 138 L98 138 L100 156 C102 162 118 162 118 156 L118 126 Z"
      fill="#FFFFFF"
      stroke="#221142"
      strokeWidth="4.5"
      strokeLinejoin="round"
    />
    <ellipse cx="78" cy="158" rx="13" ry="7" fill="#FFFFFF" stroke="#221142" strokeWidth="4" />
    <ellipse cx="112" cy="158" rx="13" ry="7" fill="#FFFFFF" stroke="#221142" strokeWidth="4" />

    {/* Torso */}
    <rect x="68" y="84" width="54" height="48" rx="20" fill="#FFFFFF" stroke="#221142" strokeWidth="4.5" />
    <path d="M106 88 Q118 108 112 128 C108 131 100 131 98 130 Q108 108 100 88 Z" fill="#DDD6FE" opacity="0.65" />

    {/* Chest control box */}
    <rect x="81" y="100" width="26" height="18" rx="5" fill="#F5F3FF" stroke="#221142" strokeWidth="3.5" />
    <circle cx="98" cy="109" r="3.5" fill="#38BDF8" />
    <line x1="86" y1="106" x2="91" y2="106" stroke="#221142" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="86" y1="112" x2="91" y2="112" stroke="#221142" strokeWidth="2.5" strokeLinecap="round" />

    {/* Left Arm (resting down near coin) */}
    <path
      d="M70 96 C58 102 54 114 60 124 C64 128 72 126 74 118"
      fill="#FFFFFF"
      stroke="#221142"
      strokeWidth="4.5"
      strokeLinecap="round"
    />

    {/* Right Arm (cheerful thumbs up!) */}
    <path
      d="M120 96 C132 96 140 88 142 78"
      fill="none"
      stroke="#221142"
      strokeWidth="18"
      strokeLinecap="round"
    />
    <path
      d="M120 96 C132 96 140 88 142 78"
      fill="none"
      stroke="#FFFFFF"
      strokeWidth="10"
      strokeLinecap="round"
    />
    {/* Glove + Thumb */}
    <circle cx="144" cy="76" r="8" fill="#FFFFFF" stroke="#221142" strokeWidth="4" />
    <path d="M142 69 L142 58" stroke="#221142" strokeWidth="9" strokeLinecap="round" />
    <path d="M142 69 L142 58" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />

    {/* Helmet */}
    <circle cx="95" cy="52" r="37" fill="#FFFFFF" stroke="#221142" strokeWidth="4.8" />
    <path d="M68 27 C80 15 110 15 122 27" fill="none" stroke="#221142" strokeWidth="3" strokeLinecap="round" />
    <rect x="50" y="42" width="11" height="20" rx="5.5" fill="#FFFFFF" stroke="#221142" strokeWidth="4" />
    <rect x="129" y="42" width="11" height="20" rx="5.5" fill="#FFFFFF" stroke="#221142" strokeWidth="4" />

    {/* Glossy Visor */}
    <ellipse cx="95" cy="54" rx="28" ry="23" fill="#23113D" stroke="#221142" strokeWidth="4" />
    <path d="M74 46 C78 36 89 33 99 36 C88 39 81 44 77 52 Z" fill="#A78BFA" opacity="0.62" />
    <circle cx="111" cy="60" r="4" fill="#DDD6FE" opacity="0.48" />
    <circle cx="104" cy="68" r="2.2" fill="#DDD6FE" opacity="0.4" />

    {/* Shiny Golden Coin / Star Emblem beside waist */}
    <g transform="translate(36, 122)">
      <circle cx="20" cy="20" r="19" fill="#F59E0B" stroke="#92400E" strokeWidth="3.5" />
      <circle cx="20" cy="20" r="13.5" fill="#FBBF24" stroke="#FEF08A" strokeWidth="2" />
      <text
        x="20"
        y="25"
        textAnchor="middle"
        fontFamily="Orbitron, sans-serif"
        fontWeight="900"
        fontSize="15"
        fill="#92400E"
      >
        ★
      </text>
    </g>
  </svg>
);
