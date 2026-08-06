import React, { useState, useEffect } from 'react';

const CustomCursor = () => {
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [trail, setTrail] = useState([]);
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Blue Glowing Trail Generator: ○ • ○ • ○
  useEffect(() => {
    let animId;

    const animate = () => {
      setTrail((prevTrail) => {
        const updated = prevTrail
          .map((t) => ({ ...t, opacity: t.opacity - 0.05, size: t.size * 0.94 }))
          .filter((t) => t.opacity > 0.05);

        if (mousePos.x > 0 && mousePos.y > 0) {
          const lastItem = updated[0];
          if (!lastItem || Math.hypot(lastItem.x - mousePos.x, lastItem.y - mousePos.y) > 10) {
            // Alternate between ring (○) and solid dot (•)
            const isRing = updated.length % 2 === 0;
            updated.unshift({
              id: Date.now() + Math.random(),
              x: mousePos.x,
              y: mousePos.y,
              isRing,
              opacity: 0.85,
              size: isRing ? 10 : 5
            });
          }
        }
        return updated.slice(0, 10);
      });

      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, [mousePos]);

  useEffect(() => {
    // Only activate on desktop devices
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;

    const handleMouseMove = (e) => {
      setIsVisible(true);
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    const handleMouseDown = () => setIsClicked(true);
    const handleMouseUp = () => setIsClicked(false);
    const handleMouseLeave = () => setIsVisible(false);

    const handleMouseOver = (e) => {
      const target = e.target;
      const isInteractive = target.closest(
        'a, button, input, textarea, select, [role="button"], .glass-panel, .group'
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
      {/* 1. Subtle Ambient Background Spotlight (Royal Blue & Cyan) */}
      <div
        className="pointer-events-none fixed inset-0 z-[9998] hidden md:block transition-opacity duration-300"
        style={{
          background: `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, rgba(0, 240, 255, 0.07) 0%, rgba(0, 35, 102, 0.12) 40%, transparent 75%)`
        }}
      />

      {/* 2. Blue Glowing Particle Trail (○ • ○ • ○) */}
      {trail.map((item) => (
        <div
          key={item.id}
          className="pointer-events-none fixed z-[9999] hidden md:block"
          style={{
            left: `${item.x}px`,
            top: `${item.y}px`,
            transform: 'translate(-50%, -50%)',
            opacity: item.opacity
          }}
        >
          {item.isRing ? (
            /* Ring particle: ○ */
            <div
              className="rounded-full border border-[#00F0FF]/80 bg-transparent shadow-[0_0_4px_#00F0FF]"
              style={{ width: `${item.size}px`, height: `${item.size}px` }}
            />
          ) : (
            /* Dot particle: • */
            <div
              className="rounded-full bg-[#38BDF8]/90 shadow-[0_0_3px_#38BDF8]"
              style={{ width: `${item.size}px`, height: `${item.size}px` }}
            />
          )}
        </div>
      ))}

      {/* 3. Iron Man Arc Reactor Cursor Core with 4-Pointed White Star Center Core (Subtle Ambient Glow) */}
      <div
        className={`pointer-events-none fixed z-[9999] hidden md:flex items-center justify-center transition-transform duration-150 ease-out ${
          isHovered ? 'scale-125' : isClicked ? 'scale-85' : 'scale-100'
        }`}
        style={{
          left: `${mousePos.x}px`,
          top: `${mousePos.y}px`,
          transform: 'translate(-50%, -50%)'
        }}
      >
        <div className="relative w-8 h-8 flex items-center justify-center">
          
          {/* Subtle Ambient Inner Cyan Glow Aura */}
          <div className="absolute inset-0 rounded-full bg-[#00F0FF] blur-[6px] opacity-40 animate-pulse" />

          {/* Outer Ring → Silver / Cyan Metallic Rim */}
          <div className="relative w-7.5 h-7.5 rounded-full border-2 border-cyan-200/90 bg-[#09090B]/90 shadow-[0_0_6px_rgba(0,240,255,0.6)] flex items-center justify-center p-0.5">
            
            {/* Inner Glow → Cyan Segment Ring */}
            <div className="w-full h-full rounded-full border border-[#00F0FF]/70 bg-[#00F0FF]/20 shadow-[0_0_4px_rgba(0,240,255,0.5)] flex items-center justify-center relative overflow-hidden">
              
              {/* Arc Reactor Tri-Vane Radial Lines */}
              <div className="absolute inset-0 border-t border-b border-[#00F0FF]/50 rotate-45" />
              <div className="absolute inset-0 border-l border-r border-[#00F0FF]/50 -rotate-45" />

              {/* Center Core → 4-Pointed Brilliant White Star (✦) */}
              <div className="relative z-10 flex items-center justify-center animate-pulse">
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="filter drop-shadow-[0_0_4px_#FFFFFF] drop-shadow-[0_0_6px_#00F0FF]"
                >
                  <path
                    d="M12 2L13.8 9.2L21 11L13.8 12.8L12 20L10.2 12.8L3 11L10.2 9.2L12 2Z"
                    fill="#FFFFFF"
                    stroke="#00F0FF"
                    strokeWidth="0.8"
                  />
                </svg>
              </div>

            </div>
          </div>

          {/* Tiny Rotating Orbital Cyan & White Sparks (✦ ◎ ✦) */}
          <div className={`absolute inset-0 animate-spin-slow pointer-events-none ${isHovered ? 'scale-110' : ''}`}>
            {/* Top Spark ✦ */}
            <div className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#FFFFFF] shadow-[0_0_4px_#00F0FF]" />
            {/* Bottom Spark ◎ */}
            <div className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full border border-[#00F0FF] bg-transparent shadow-[0_0_4px_#00F0FF]" />
            {/* Right Spark ✦ */}
            <div className="absolute top-1/2 -right-0.5 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#00F0FF] shadow-[0_0_4px_#00F0FF]" />
            {/* Left Spark ✦ */}
            <div className="absolute top-1/2 -left-0.5 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#FFFFFF] shadow-[0_0_4px_#FFFFFF]" />
          </div>

        </div>
      </div>
    </>
  );
};

export default CustomCursor;
