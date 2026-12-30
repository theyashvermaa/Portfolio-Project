import React, { useState, useEffect, useRef } from 'react';

const CustomCursor = () => {
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [exhaust, setExhaust] = useState([]);
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const posRef = useRef({ x: -100, y: -100 });
  const lastSpawnRef = useRef({ x: -100, y: -100 });

  // Cosmic Rocket Exhaust Trail (fading flame sparks & smoke puffs from tail)
  useEffect(() => {
    let animId;

    const animate = () => {
      setExhaust((prev) => {
        const updated = prev
          .map((p) => ({
            ...p,
            x: p.x + p.vx,
            y: p.y + p.vy,
            opacity: p.opacity - 0.048,
            size: p.size * (p.isSpark ? 0.92 : 1.04)
          }))
          .filter((p) => p.opacity > 0.04);

        const { x, y } = posRef.current;
        const dist = Math.hypot(x - lastSpawnRef.current.x, y - lastSpawnRef.current.y);

        if (x > 0 && y > 0 && dist > 6) {
          lastSpawnRef.current = { x, y };
          const isSpark = Math.random() > 0.45;
          // Tail sits ~26px down-right from the nose tip (rocket points up-left -45deg)
          const jitterX = (Math.random() - 0.5) * 6;
          const jitterY = (Math.random() - 0.5) * 6;
          updated.unshift({
            id: Math.random(),
            x: x + 22 + jitterX,
            y: y + 22 + jitterY,
            vx: 0.45 + Math.random() * 0.65,
            vy: 0.45 + Math.random() * 0.65,
            opacity: isSpark ? 0.92 : 0.55,
            size: isSpark ? 4 + Math.random() * 2.5 : 6 + Math.random() * 4,
            isSpark,
            color: isSpark
              ? (Math.random() > 0.45 ? '#FDBA74' : '#67E8F9')
              : '#DDD6FE'
          });
        }
        return updated.slice(0, 18);
      });

      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, []);

  useEffect(() => {
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;

    const handleMouseMove = (e) => {
      setIsVisible(true);
      posRef.current = { x: e.clientX, y: e.clientY };
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    const handleMouseDown = () => setIsClicked(true);
    const handleMouseUp = () => setIsClicked(false);
    const handleMouseLeave = () => setIsVisible(false);

    const handleMouseOver = (e) => {
      const target = e.target;
      const isInteractive = target.closest(
        'a, button, input, textarea, select, [role="button"], .space-skill-tile, .group'
      );
      setIsHovered(!!isInteractive);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <>
      {/* Subtle Ambient Cosmic Spotlight */}
      <div
        className="pointer-events-none fixed inset-0 z-[9998] hidden md:block transition-opacity duration-300"
        style={{
          background: `radial-gradient(380px circle at ${mousePos.x}px ${mousePos.y}px, rgba(167, 139, 250, 0.08) 0%, rgba(34, 211, 238, 0.05) 42%, transparent 75%)`
        }}
      />

      {/* Exhaust Puffs & Spark Trail */}
      {exhaust.map((p) => (
        <div
          key={p.id}
          className="pointer-events-none fixed z-[9999] hidden md:block rounded-full"
          style={{
            left: `${p.x}px`,
            top: `${p.y}px`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            transform: 'translate(-50%, -50%)',
            opacity: p.opacity,
            backgroundColor: p.color,
            boxShadow: p.isSpark ? `0 0 6px ${p.color}` : 'none'
          }}
        />
      ))}

      {/* Rocket Cursor — Nose tip pinned exactly at (mousePos.x, mousePos.y) */}
      <div
        className="pointer-events-none fixed z-[9999] hidden md:block will-change-transform"
        style={{
          left: `${mousePos.x}px`,
          top: `${mousePos.y}px`,
          transform: `translate(-4px, -4px) scale(${isClicked ? 0.88 : isHovered ? 1.14 : 1})`,
          transition: 'transform 130ms ease-out'
        }}
      >
        <svg
          width="38"
          height="38"
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-[0_0_8px_rgba(167,139,250,0.65)]"
        >
          {/* Rotate rocket so nose points cleanly to top-left hotspot */}
          <g transform="rotate(-45 24 24)">
            {/* Animated Thruster Flame */}
            <g className={isHovered || isClicked ? 'opacity-100' : 'opacity-90'}>
              {/* Outer flame */}
              <path
                d="M19 33 C19 40 24 46 24 46 C24 46 29 40 29 33 Z"
                fill={isClicked ? '#38BDF8' : '#F97316'}
              >
                <animate
                  attributeName="d"
                  values="M19 33 C19 39 24 45 24 45 C24 45 29 39 29 33 Z;M18.5 33 C19 41 24 48 24 48 C24 48 29 41 29.5 33 Z;M19 33 C19 39 24 45 24 45 C24 45 29 39 29 33 Z"
                  dur={isHovered || isClicked ? '0.16s' : '0.28s'}
                  repeatCount="indefinite"
                />
              </path>
              {/* Inner bright flame */}
              <path
                d="M21 33 C21 37 24 41 24 41 C24 41 27 37 27 33 Z"
                fill={isClicked ? '#E0F2FE' : '#FDE047'}
              >
                <animate
                  attributeName="d"
                  values="M21 33 C21 37 24 40 24 40 C24 40 27 37 27 33 Z;M21 33 C21 38 24 43 24 43 C24 43 27 38 27 33 Z;M21 33 C21 37 24 40 24 40 C24 40 27 37 27 33 Z"
                  dur="0.2s"
                  repeatCount="indefinite"
                />
              </path>
            </g>

            {/* Left & Right Tail Fins */}
            <path
              d="M16 25 L9 32 L16 32 Z"
              fill="#A78BFA"
              stroke="#1E0B4A"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M32 25 L39 32 L32 32 Z"
              fill="#A78BFA"
              stroke="#1E0B4A"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />

            {/* Engine Nozzle */}
            <rect
              x="19"
              y="31"
              width="10"
              height="4"
              rx="1.5"
              fill="#64748B"
              stroke="#1E0B4A"
              strokeWidth="2"
            />

            {/* Main Fuselage Body */}
            <path
              d="M24 3 C18 9 16 18 16 26 L16 32 L32 32 L32 26 C32 18 30 9 24 3 Z"
              fill="#FFFFFF"
              stroke="#1E0B4A"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />

            {/* Subtle Lavender Shading on Right Side */}
            <path
              d="M25 6 C29 12 30.5 20 30.5 30.5 L26 30.5 C26.5 21 26.5 13 25 6 Z"
              fill="#DDD6FE"
            />

            {/* Purple Nose Cone */}
            <path
              d="M24 3 C20.4 6.6 18.4 10.6 17.3 14 L30.7 14 C29.6 10.6 27.6 6.6 24 3 Z"
              fill="#7C3AED"
              stroke="#1E0B4A"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />

            {/* Center Fin */}
            <path
              d="M24 23 L24 32"
              stroke="#1E0B4A"
              strokeWidth="2.2"
              strokeLinecap="round"
            />

            {/* Glowing Cyan Porthole Window */}
            <circle
              cx="24"
              cy="20"
              r="4.2"
              fill="#38BDF8"
              stroke="#1E0B4A"
              strokeWidth="2"
            />
            <circle cx="22.8" cy="18.8" r="1.4" fill="#E0F2FE" />
          </g>
        </svg>
      </div>
    </>
  );
};

export default CustomCursor;
