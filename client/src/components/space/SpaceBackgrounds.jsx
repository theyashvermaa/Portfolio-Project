import React from 'react';

const Stars = ({ count = 48, seed = 1, tint = '#E0F2FE' }) => {
  const dots = Array.from({ length: count }, (_, i) => {
    const x = ((i * 73 + seed * 37) % 97) + 1.5;
    const y = ((i * 41 + seed * 53) % 72) + 2;
    const r = (i % 4 === 0 ? 2.4 : i % 3 === 0 ? 1.8 : 1.2);
    const delay = ((i * 0.43) % 4).toFixed(2);
    return { x, y, r, delay };
  });

  return (
    <g>
      {dots.map((d, idx) => (
        <circle
          key={idx}
          cx={`${d.x}%`}
          cy={`${d.y}%`}
          r={d.r}
          fill={idx % 5 === 0 ? '#67E8F9' : idx % 7 === 0 ? '#E9D5FF' : tint}
          className="star-twinkle"
          style={{ animationDelay: `${d.delay}s`, opacity: 0.7 }}
        />
      ))}
    </g>
  );
};

export const HeroSpaceBg = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">
    {/* Deep purple-indigo alien night sky */}
    <div
      className="absolute inset-0"
      style={{
        background: 'linear-gradient(180deg, #0D0521 0%, #1F0B4A 38%, #2E1363 68%, #0E1842 100%)'
      }}
    />

    <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice" viewBox="0 0 1440 900">
      <defs>
        <radialGradient id="heroPlanet" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#6D3B9E" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#261052" stopOpacity="0.35" />
        </radialGradient>
        <linearGradient id="shootGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FDE68A" stopOpacity="0" />
          <stop offset="70%" stopColor="#F9A8D4" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="1" />
        </linearGradient>
      </defs>

      <Stars count={64} seed={3} />

      {/* Giant translucent planet upper-left */}
      <circle cx="190" cy="155" r="145" fill="url(#heroPlanet)" />
      <path d="M82,110 Q190,155 310,98" stroke="#A78BFA" strokeWidth="6" opacity="0.2" fill="none" />
      <path d="M72,175 Q195,215 322,158" stroke="#C084FC" strokeWidth="10" opacity="0.14" fill="none" />

      {/* Smaller faint planet upper-right */}
      <circle cx="1215" cy="245" r="68" fill="#3B1D73" opacity="0.48" />
      <circle cx="1235" cy="228" r="12" fill="#5B339E" opacity="0.3" />
      <circle cx="1192" cy="264" r="18" fill="#2A1156" opacity="0.38" />

      {/* Animated shooting stars */}
      <g className="shooting-star" style={{ transformOrigin: '340px 95px' }}>
        <line x1="340" y1="95" x2="155" y2="210" stroke="url(#shootGrad)" strokeWidth="4" strokeLinecap="round" />
        <circle cx="155" cy="210" r="5" fill="#FDE68A" />
      </g>
      <g className="shooting-star" style={{ animationDelay: '3.2s', transformOrigin: '1320px 140px' }}>
        <line x1="1320" y1="140" x2="1190" y2="220" stroke="url(#shootGrad)" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="1190" cy="220" r="3" fill="#F9A8D4" />
      </g>

      {/* Distant dark jagged cliff silhouettes */}
      <path
        d="M0,490 L90,460 L120,390 L165,430 L215,510 L320,500 L355,390 L385,390 L405,495 L540,560 L0,640 Z"
        fill="#130D36"
        opacity="0.92"
      />
      <path
        d="M1440,260 L1350,330 L1305,455 L1250,480 L1215,540 L1080,520 L1020,440 L970,560 L900,620 L1440,680 Z"
        fill="#110A2E"
        opacity="0.95"
      />
      {/* Horizon glowing mist ridge */}
      <rect x="0" y="610" width="1440" height="290" fill="#0B1330" opacity="0.55" />
      <ellipse cx="720" cy="700" rx="680" ry="180" fill="#1D4ED8" opacity="0.16" />

      {/* Left floating glowing pink crystals */}
      <g className="astro-float" style={{ animationDuration: '5.5s' }}>
        <polygon points="155,615 215,610 198,642 162,646" fill="#1E103C" />
        <polygon points="160,615 210,610 195,629 166,631" fill="#F472B6" opacity="0.88" />
        <ellipse cx="185" cy="618" rx="44" ry="18" fill="#F472B6" opacity="0.24" />
      </g>
      <g className="astro-float" style={{ animationDuration: '6.4s', animationDelay: '1.2s' }}>
        <polygon points="24,695 82,690 68,722 30,726" fill="#1E103C" />
        <polygon points="28,695 78,690 66,708 32,711" fill="#FB7185" opacity="0.9" />
      </g>

      {/* Right floating pink crystals */}
      <g className="astro-float" style={{ animationDuration: '5s', animationDelay: '0.6s' }}>
        <polygon points="1308,450 1372,445 1358,488 1318,492" fill="#1E103C" />
        <polygon points="1312,450 1368,445 1355,468 1318,470" fill="#F9A8D4" opacity="0.88" />
        <ellipse cx="1340" cy="458" rx="46" ry="22" fill="#F472B6" opacity="0.25" />
      </g>
      <g className="astro-float" style={{ animationDuration: '6.2s', animationDelay: '1.8s' }}>
        <polygon points="1246,668 1322,662 1304,704 1258,708" fill="#1E103C" />
        <polygon points="1250,668 1318,662 1302,684 1258,686" fill="#FDA4AF" opacity="0.9" />
      </g>
    </svg>
  </div>
);

export const SkillsSpaceBg = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">
    {/* Moody olive-slate-purple alien sky matching Skills screenshot */}
    <div
      className="absolute inset-0"
      style={{
        background: 'linear-gradient(180deg, #2D2C4D 0%, #3E4756 32%, #5C6B5B 62%, #29183B 100%)'
      }}
    />

    <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice" viewBox="0 0 1440 900">
      <defs>
        <radialGradient id="towerGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#D9F99D" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#84CC16" stopOpacity="0" />
        </radialGradient>
      </defs>

      <Stars count={42} seed={9} tint="#E2E8F0" />

      {/* Distant alien mesas */}
      <path d="M0,450 L110,430 L170,390 L260,390 L310,500 L430,520 L0,620 Z" fill="#6B8269" opacity="0.52" />
      <path d="M1440,420 L1330,440 L1250,360 L1120,410 L1020,560 L1440,620 Z" fill="#3B3A5E" opacity="0.55" />

      {/* Left Mushroom Hover-Tower */}
      <g>
        <line x1="215" y1="310" x2="215" y2="560" stroke="#2D1C44" strokeWidth="4" />
        <line x1="245" y1="330" x2="225" y2="620" stroke="#2D1C44" strokeWidth="2.5" opacity="0.7" />
        <path d="M175,300 Q245,420 390,480" fill="none" stroke="#1E1630" strokeWidth="2.5" opacity="0.65" />
        <path d="M150,275 C170,65 360,55 445,215 L360,260 C275,285 200,290 150,275 Z" fill="#2F2347" />
        <path d="M195,180 Q290,115 415,185" fill="none" stroke="#FDE047" strokeWidth="4" opacity="0.75" />
        <path d="M170,225 Q285,155 430,225" fill="none" stroke="#F472B6" strokeWidth="5" opacity="0.45" />
        {/* Glowing yellow underbelly */}
        <ellipse cx="290" cy="272" rx="140" ry="42" fill="#231938" />
        <ellipse cx="290" cy="278" rx="92" ry="22" fill="url(#towerGlow)" />
      </g>

      {/* Right Ringed Dome Tower */}
      <g>
        <rect x="1202" y="255" width="38" height="340" fill="#292442" opacity="0.85" />
        <ellipse cx="1220" cy="185" rx="145" ry="28" fill="none" stroke="#BEF264" strokeWidth="3.5" opacity="0.55" transform="rotate(-14 1220 185)" />
        <path d="M1110,235 C1125,85 1295,60 1355,220 C1285,268 1175,265 1110,235 Z" fill="#323B54" />
        <ellipse cx="1232" cy="238" rx="122" ry="30" fill="#1F2438" />
        <circle cx="1210" cy="145" r="9" fill="#FEF08A" opacity="0.75" />
        <circle cx="1256" cy="148" r="6" fill="#BEF264" opacity="0.65" />
        {/* Small hovering saucer beneath */}
        <ellipse cx="1262" cy="545" rx="74" ry="18" fill="#2A2444" />
        <ellipse cx="1262" cy="548" rx="44" ry="9" fill="#FDE047" opacity="0.45" />
        <path d="M1210,555 L1170,740 M1262,560 L1262,740 M1314,555 L1358,740" stroke="#1F1936" strokeWidth="4" opacity="0.7" />
      </g>

      {/* Dark plum foreground alien terrain */}
      <path d="M0,715 Q380,680 720,730 Q1060,780 1440,685 L1440,900 L0,900 Z" fill="#231234" />
      <path d="M0,775 Q360,735 720,780 Q1080,820 1440,730 L1440,900 L0,900 Z" fill="#140A24" />

      {/* Tiny glowing alien wildflowers right corner */}
      {[[1218, 725], [1252, 742], [1288, 718], [1330, 748], [1365, 722]].map(([x, y], i) => (
        <g key={i}>
          <line x1={x} y1={y} x2={x} y2={y + 42} stroke="#4C325B" strokeWidth="2" />
          <circle cx={x} cy={y} r="5" fill="#FDE047" opacity="0.85" />
        </g>
      ))}

      {/* Small silhouette mushrooms left foreground */}
      {[[235, 650, 14], [272, 620, 20], [308, 658, 12]].map(([x, y, r], i) => (
        <g key={i}>
          <rect x={x - 2} y={y} width="4" height="80" fill="#1D1230" />
          <ellipse cx={x} cy={y} rx={r} ry={r * 0.48} fill="#2A1A42" />
        </g>
      ))}
    </svg>
  </div>
);

export const ExperienceSpaceBg = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">
    {/* Royal purple cosmic canyon sky */}
    <div
      className="absolute inset-0"
      style={{
        background: 'linear-gradient(180deg, #1E0D4B 0%, #3E1A78 40%, #271E5C 72%, #130A2B 100%)'
      }}
    />

    <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice" viewBox="0 0 1440 900">
      <Stars count={58} seed={14} tint="#E9D5FF" />

      {/* Huge translucent moon upper-left */}
      <circle cx="155" cy="95" r="155" fill="#3B3A7A" opacity="0.55" />
      <circle cx="105" cy="65" r="24" fill="#2A245E" opacity="0.45" />
      <circle cx="205" cy="145" r="18" fill="#2A245E" opacity="0.38" />

      {/* Small cratered moon upper-right */}
      <circle cx="1395" cy="165" r="78" fill="#46337B" opacity="0.52" />
      <circle cx="1365" cy="142" r="12" fill="#2A1D54" opacity="0.5" />

      {/* Pale misty horizon moon */}
      <circle cx="885" cy="480" r="145" fill="#A78BFA" opacity="0.18" />
      <circle cx="885" cy="480" r="118" fill="#FEF08A" opacity="0.12" />

      {/* Angular floating asteroids & rocks */}
      <g className="astro-float" style={{ animationDuration: '6s' }}>
        <polygon points="405,275 460,262 492,315 440,348 392,320" fill="#20113E" />
        <polygon points="405,275 460,262 442,298 392,320" fill="#331E62" />
      </g>
      <g className="astro-float" style={{ animationDuration: '5.4s', animationDelay: '1s' }}>
        <polygon points="1030,225 1135,210 1168,265 1118,308 1018,288" fill="#211240" />
        <polygon points="1030,225 1135,210 1102,258 1018,288" fill="#382266" />
      </g>
      <g className="astro-float" style={{ animationDuration: '6.8s', animationDelay: '0.5s' }}>
        <polygon points="1220,285 1280,272 1300,345 1235,365" fill="#1E103A" />
      </g>

      {/* Left rocky monolith cliffs */}
      <path d="M0,330 L95,380 L118,520 L210,580 L235,840 L0,900 Z" fill="#1A0E34" />
      <path d="M295,620 L380,455 L465,470 L495,680 L300,760 Z" fill="#221244" />

      {/* Right rocky monolith cliffs */}
      <path d="M1440,370 L1320,420 L1275,540 L1150,590 L1115,820 L1440,900 Z" fill="#1A0E34" />
      <path d="M1085,595 L1180,455 L1255,475 L1265,670 L1085,720 Z" fill="#251548" />

      {/* Glowing golden-amber crystal puddles */}
      <g>
        <ellipse cx="105" cy="702" rx="34" ry="52" fill="#FDE047" opacity="0.2" />
        <ellipse cx="105" cy="705" rx="22" ry="38" fill="#EAB308" opacity="0.82" />
        <ellipse cx="168" cy="792" rx="32" ry="10" fill="#FACC15" opacity="0.65" />
      </g>
      <g>
        <ellipse cx="1318" cy="682" rx="52" ry="26" fill="#FACC15" opacity="0.22" />
        <polygon points="1285,682 1320,660 1365,682 1345,705 1295,702" fill="#EAB308" opacity="0.82" />
        <ellipse cx="1222" cy="738" rx="44" ry="12" fill="#FDE047" opacity="0.6" />
      </g>
    </svg>
  </div>
);

export const ProjectsSpaceBg = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">
    {/* Deep teal-indigo monolith sky */}
    <div
      className="absolute inset-0"
      style={{
        background: 'linear-gradient(180deg, #09061A 0%, #161448 35%, #16365A 68%, #071226 100%)'
      }}
    />

    <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice" viewBox="0 0 1440 900">
      <Stars count={52} seed={21} tint="#BAE6FD" />

      {/* Pale misty planet behind towers */}
      <circle cx="480" cy="290" r="108" fill="#67E8F9" opacity="0.16" />
      <circle cx="710" cy="400" r="165" fill="#38BDF8" opacity="0.12" />

      {/* Tall angled dark obsidian futuristic monolith towers */}
      <g fill="#0D1126">
        {/* Left floating block */}
        <polygon points="175,260 292,240 315,342 225,368" className="astro-float" style={{ animationDuration: '7s' }} />
        {/* Mid-left spire */}
        <polygon points="528,160 638,145 612,560 510,560" opacity="0.85" />
        {/* Left foreground tower */}
        <polygon points="190,415 315,392 375,780 230,780" />
        {/* Right huge angled monolith */}
        <polygon points="1245,175 1440,128 1440,510 1315,535" />
        <line x1="1252" y1="215" x2="1430" y2="178" stroke="#67E8F9" strokeWidth="3" opacity="0.65" />
        {/* Mid-right monolith */}
        <polygon points="948,295 1030,278 1068,690 980,710" opacity="0.92" />
        {/* Far-right bottom tower */}
        <polygon points="1310,600 1440,580 1440,880 1285,880" />
      </g>

      {/* Subtle violet-cyan energy seams on monoliths */}
      <line x1="538" y1="455" x2="628" y2="442" stroke="#A78BFA" strokeWidth="3" opacity="0.65" />
      <ellipse cx="755" cy="462" rx="180" ry="6" fill="#A78BFA" opacity="0.28" />
      <line x1="196" y1="470" x2="318" y2="448" stroke="#38BDF8" strokeWidth="2.5" opacity="0.45" />

      {/* Ground horizon glow */}
      <rect x="0" y="720" width="1440" height="180" fill="#060E20" opacity="0.6" />
    </svg>
  </div>
);

export const ContactSpaceBg = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">
    <div
      className="absolute inset-0"
      style={{
        background: 'linear-gradient(180deg, #09061B 0%, #1B0D44 45%, #11163F 80%, #070515 100%)'
      }}
    />
    <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice" viewBox="0 0 1440 900">
      <Stars count={68} seed={31} tint="#E0F2FE" />
      <circle cx="1220" cy="210" r="145" fill="#4C1D95" opacity="0.28" />
      <ellipse cx="1220" cy="210" rx="220" ry="38" fill="none" stroke="#67E8F9" strokeWidth="3" opacity="0.22" transform="rotate(-16 1220 210)" />
      <circle cx="180" cy="680" r="190" fill="#0891B2" opacity="0.12" />
      <circle cx="720" cy="450" r="320" fill="#6D28D9" opacity="0.1" />
    </svg>
  </div>
);
