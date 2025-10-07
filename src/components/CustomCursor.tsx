'use client';

import { useEffect, useState } from 'react';

export function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [trailPosition, setTrailPosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const updatePosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
    };

    const updateTrailPosition = () => {
      setTrailPosition(prev => ({
        x: prev.x + (position.x - prev.x) * 0.1,
        y: prev.y + (position.y - prev.y) * 0.1,
      }));
    };

    const hideCursor = () => setIsVisible(false);

    document.addEventListener('mousemove', updatePosition);
    document.addEventListener('mouseleave', hideCursor);
    
    const trailInterval = setInterval(updateTrailPosition, 16);

    return () => {
      document.removeEventListener('mousemove', updatePosition);
      document.removeEventListener('mouseleave', hideCursor);
      clearInterval(trailInterval);
    };
  }, [position.x, position.y]);

  if (!isVisible) return null;

  return (
    <>
      {/* Main cursor */}
      <div
        className="cursor"
        style={{
          transform: `translate(${position.x - 10}px, ${position.y - 10}px)`,
        }}
      />
      
      {/* Trail cursor */}
      <div
        className="cursor-trail"
        style={{
          transform: `translate(${trailPosition.x - 20}px, ${trailPosition.y - 20}px)`,
        }}
      />
      
      {/* Wave effect */}
      <div
        className="fixed pointer-events-none z-[9997]"
        style={{
          left: position.x - 30,
          top: position.y - 30,
          width: 60,
          height: 60,
        }}
      >
        <div className="w-full h-full border border-primary/30 rounded-full animate-ping" />
      </div>
    </>
  );
}