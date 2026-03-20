import { useEffect, useState } from 'react';

export const PixelCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div
      className="fixed pointer-events-none z-[10000]"
      style={{
        left: position.x,
        top: position.y,
        transform: 'translate(-50%, -50%)',
      }}
    >
      {/* Crosshair cursor */}
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        style={{
          filter: 'drop-shadow(0 0 3px #00ffff) drop-shadow(0 0 6px #00ffff)',
        }}
      >
        {/* Horizontal line */}
        <line x1="0" y1="10" x2="8" y2="10" stroke="#00ffff" strokeWidth="1.5" />
        <line x1="12" y1="10" x2="20" y2="10" stroke="#00ffff" strokeWidth="1.5" />
        {/* Vertical line */}
        <line x1="10" y1="0" x2="10" y2="8" stroke="#00ffff" strokeWidth="1.5" />
        <line x1="10" y1="12" x2="10" y2="20" stroke="#00ffff" strokeWidth="1.5" />
        {/* Center dot */}
        <circle cx="10" cy="10" r="1.5" fill="#00ffff" />
      </svg>
    </div>
  );
};
