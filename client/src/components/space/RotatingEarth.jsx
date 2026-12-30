import React from 'react';

/**
 * Seamless single-tile stylized Earth surface (flat projection) rendered twice
 * side-by-side inside a circular sphere container and translated horizontally
 * (-50%) for smooth, continuous 60fps 3D-looking planet rotation.
 */
const EarthMapTile = ({ className = '' }) => (
  <svg
    viewBox="0 0 1000 500"
    preserveAspectRatio="none"
    className={`w-1/2 h-full shrink-0 block ${className}`}
    aria-hidden="true"
  >
    {/* Base Ocean */}
    <rect width="1000" height="500" fill="#1D6FF2" />

    {/* Sweeping lighter cyan ocean currents */}
    <path
      d="M-20,90 C140,40 280,140 460,85 C640,30 820,130 1020,90 L1020,180 C840,210 660,120 460,175 C260,230 120,130 -20,180 Z"
      fill="#2592FA"
      opacity="0.7"
    />
    <path
      d="M-20,250 C180,190 320,310 520,255 C720,200 860,310 1020,250 L1020,340 C860,390 700,290 500,345 C300,400 160,300 -20,340 Z"
      fill="#1A58DC"
      opacity="0.65"
    />
    <path
      d="M-20,30 C160,10 340,70 520,25 C700,-20 840,70 1020,30 L1020,85 C820,125 680,35 500,80 C320,125 140,65 -20,85 Z"
      fill="#38BDF8"
      opacity="0.5"
    />

    {/* Bright cyan inner wave highlights (wrap seamlessly around x=0/1000) */}
    <path
      d="M80,150 Q170,115 260,145 T420,130 T610,155 T790,120 T960,145"
      fill="none"
      stroke="#67E8F9"
      strokeWidth="12"
      strokeLinecap="round"
      opacity="0.28"
    />
    <path
      d="M0,310 Q110,275 220,315 T440,290 T660,320 T880,285 Q950,270 1000,310"
      fill="none"
      stroke="#38BDF8"
      strokeWidth="16"
      strokeLinecap="round"
      opacity="0.26"
    />
    <path
      d="M0,415 Q160,390 320,420 T640,405 T1000,415"
      fill="none"
      stroke="#22D3EE"
      strokeWidth="14"
      strokeLinecap="round"
      opacity="0.3"
    />

    {/* Bright turquoise coastal patches */}
    <ellipse cx="145" cy="185" rx="95" ry="42" fill="#22D3EE" opacity="0.34" />
    <ellipse cx="475" cy="135" rx="110" ry="50" fill="#22D3EE" opacity="0.3" />
    <ellipse cx="815" cy="230" rx="120" ry="55" fill="#22D3EE" opacity="0.32" />
    <ellipse cx="290" cy="365" rx="90" ry="38" fill="#38BDF8" opacity="0.28" />

    {/* Continents — Cel-shaded sage/olive vector landmasses matching the Figma style */}
    {/* Continent 1: North America inspired */}
    <path
      d="M72,118 C92,82 146,66 196,82 C232,94 252,126 232,158 C216,184 198,192 192,218 C186,244 162,256 142,242 C122,228 112,202 88,186 C64,170 54,152 72,118 Z"
      fill="#5C8A72"
    />
    <path
      d="M90,122 C110,95 152,82 192,95 C215,103 224,122 210,144 C192,172 162,164 146,184 C128,205 112,188 94,168 C78,150 76,142 90,122 Z"
      fill="#6EA284"
    />

    {/* Continent 2: South America inspired */}
    <path
      d="M196,262 C228,256 266,274 274,308 C280,336 262,368 242,402 C226,428 206,432 198,408 C188,378 176,348 172,318 C168,288 172,266 196,262 Z"
      fill="#547F68"
    />
    <path
      d="M206,276 C230,272 254,288 258,312 C262,334 244,358 228,382 C216,356 202,334 196,308 C192,288 194,278 206,276 Z"
      fill="#6C9E80"
    />

    {/* Continent 3: Eurasia / Europe & Asia inspired */}
    <path
      d="M388,112 C422,74 494,62 558,76 C622,90 676,82 718,110 C754,134 756,174 726,204 C698,232 652,226 622,248 C592,270 554,264 532,238 C510,212 496,192 464,196 C432,200 398,192 384,166 C372,144 370,132 388,112 Z"
      fill="#5C8A72"
    />
    <path
      d="M410,120 C442,90 502,78 558,92 C610,105 660,98 692,120 C720,140 714,168 688,190 C658,214 612,202 586,218 C562,232 536,210 504,186 C472,162 426,178 408,154 C394,136 396,132 410,120 Z"
      fill="#72A889"
    />

    {/* Continent 4: Africa inspired */}
    <path
      d="M430,226 C468,216 518,228 538,260 C556,288 552,324 532,356 C512,388 490,418 468,412 C446,406 436,374 422,344 C408,314 396,284 404,258 C410,238 416,230 430,226 Z"
      fill="#56826B"
    />
    <path
      d="M442,238 C472,230 508,242 522,268 C534,292 526,320 508,346 C492,368 476,386 462,374 C448,362 436,326 426,298 C418,274 422,244 442,238 Z"
      fill="#6BA081"
    />

    {/* Continent 5: Australia & Pacific islands inspired */}
    <path
      d="M748,292 C784,274 838,284 862,316 C884,346 872,388 836,402 C800,416 756,402 738,370 C720,338 724,304 748,292 Z"
      fill="#5C8A72"
    />
    <path
      d="M760,304 C790,290 828,298 846,324 C862,348 848,376 820,384 C792,392 762,380 750,356 C740,334 744,312 760,304 Z"
      fill="#73A98A"
    />

    {/* Scattered tropical islands */}
    <path d="M674,264 C690,256 712,264 714,278 C716,292 694,298 678,288 C666,280 662,270 674,264 Z" fill="#6AA082" />
    <ellipse cx="322" cy="198" rx="18" ry="11" fill="#6AA082" transform="rotate(-18 322 198)" />
    <ellipse cx="922" cy="158" rx="28" ry="16" fill="#639679" transform="rotate(14 922 158)" />
    <ellipse cx="948" cy="242" rx="16" ry="9" fill="#6AA082" transform="rotate(-12 948 242)" />
    <ellipse cx="52" cy="296" rx="22" ry="13" fill="#609175" transform="rotate(20 52 296)" />

    {/* Edge-spanning Arctic/Antarctic ice tips */}
    <path
      d="M0,0 L1000,0 L1000,34 C910,48 820,18 720,38 C620,58 510,20 400,36 C290,52 170,18 0,34 Z"
      fill="#93E5FA"
      opacity="0.6"
    />
    <path
      d="M0,468 C160,450 280,482 440,460 C600,438 740,478 880,456 C940,446 980,456 1000,468 L1000,500 L0,500 Z"
      fill="#7DD3FC"
      opacity="0.52"
    />

    {/* Crisp cyan splash specks & ocean details */}
    {[
      [115, 72, 4], [128, 66, 2.5], [278, 128, 5], [294, 138, 3], [344, 256, 4.5],
      [358, 246, 2.5], [588, 312, 5.5], [608, 326, 3], [656, 198, 4], [790, 148, 5],
      [812, 136, 2.5], [888, 206, 4], [912, 356, 5], [96, 378, 4], [122, 392, 2.5],
      [372, 396, 3.5], [612, 408, 4.5], [552, 152, 3], [228, 232, 3.5], [42, 182, 4],
      [964, 102, 3.5], [48, 412, 3], [842, 428, 4], [692, 108, 3], [312, 82, 3.5]
    ].map(([cx, cy, r], i) => (
      <circle key={i} cx={cx} cy={cy} r={r} fill="#BAE6FD" opacity="0.65" />
    ))}

    {/* Small bright starlight dots matching the reference planet */}
    {[
      [172, 294, 2], [398, 286, 2.5], [622, 142, 2], [728, 368, 2.5], [858, 178, 2],
      [252, 114, 2], [492, 192, 2], [932, 312, 2]
    ].map(([cx, cy, r], i) => (
      <circle key={`s-${i}`} cx={cx} cy={cy} r={r} fill="#E0F2FE" opacity="0.88" />
    ))}
  </svg>
);

const CloudBandTile = () => (
  <svg
    viewBox="0 0 1000 500"
    preserveAspectRatio="none"
    className="w-1/2 h-full shrink-0 block"
    aria-hidden="true"
  >
    <g fill="#E0F2FE" opacity="0.16">
      <rect x="60" y="96" width="170" height="16" rx="8" />
      <rect x="120" y="114" width="110" height="12" rx="6" />
      <rect x="340" y="176" width="210" height="18" rx="9" />
      <rect x="380" y="198" width="130" height="10" rx="5" />
      <rect x="640" y="118" width="180" height="14" rx="7" />
      <rect x="820" y="268" width="150" height="16" rx="8" />
      <rect x="20" y="268" width="90" height="16" rx="8" />
      <rect x="210" y="346" width="190" height="16" rx="8" />
      <rect x="520" y="330" width="160" height="14" rx="7" />
      <rect x="740" y="392" width="140" height="14" rx="7" />
    </g>
  </svg>
);

/**
 * Shared container height so every section displays the exact same half-Earth hemisphere.
 */
export const EARTH_DOME_CLASS =
  'relative w-full flex justify-center items-start overflow-hidden h-[340px] sm:h-[390px] lg:h-[430px] shrink-0';

/**
 * Reusable giant glowing rotating Earth dome anchored at the bottom-center
 * of each cosmic portfolio stage.
 */
const RotatingEarth = ({
  sizeClass = 'w-[700px] h-[700px] sm:w-[820px] sm:h-[820px] lg:w-[920px] lg:h-[920px]',
  speedSec = 34
}) => {
  return (
    <div
      className={`pointer-events-none select-none relative rounded-full overflow-hidden earth-sphere ${sizeClass}`}
      aria-hidden="true"
    >
      {/* Seamless rotating Earth continent & ocean map */}
      <div
        className="earth-map-track absolute inset-0"
        style={{ animationDuration: `${speedSec}s` }}
      >
        <EarthMapTile />
        <EarthMapTile />
      </div>

      {/* Subtle slower parallax cloud wisps */}
      <div
        className="earth-clouds-track absolute inset-0"
        style={{ animationDuration: `${Math.round(speedSec * 1.45)}s` }}
      >
        <CloudBandTile />
        <CloudBandTile />
      </div>

      {/* Spherical 3D lighting, terminator shadow & bright atmospheric rim */}
      <div className="earth-shading absolute inset-0 rounded-full" />

      {/* Crisp glowing cyan atmospheric edge ring */}
      <div className="absolute inset-0 rounded-full border-2 border-[#67E8F9]/60" />
    </div>
  );
};

export default RotatingEarth;
