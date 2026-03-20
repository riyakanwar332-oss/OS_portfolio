import React from 'react';

interface NeonGlowProps {
  children: React.ReactNode;
  color?: 'cyan' | 'magenta' | 'yellow';
  intensity?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const NeonGlow: React.FC<NeonGlowProps> = ({ 
  children, 
  color = 'cyan',
  intensity = 'md',
  className = '' 
}) => {
  const colorMap = {
    cyan: '#00ffff',
    magenta: '#ff00ff',
    yellow: '#ffff00',
  };

  const intensityMap = {
    sm: '0 0 5px',
    md: '0 0 10px',
    lg: '0 0 20px',
  };

  const glowColor = colorMap[color];
  const glowIntensity = intensityMap[intensity];

  return (
    <span 
      className={className}
      style={{
        textShadow: `${glowIntensity} ${glowColor}, ${glowIntensity} ${glowColor}`,
      }}
    >
      {children}
    </span>
  );
};
