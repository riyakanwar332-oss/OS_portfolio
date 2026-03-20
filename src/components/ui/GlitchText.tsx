import React, { useState, useEffect } from 'react';

interface GlitchTextProps {
  text: string;
  className?: string;
  glitchInterval?: number;
}

export const GlitchText: React.FC<GlitchTextProps> = ({ 
  text, 
  className = '', 
  glitchInterval = 5000 
}) => {
  const [isGlitching, setIsGlitching] = useState(false);
  const [displayText, setDisplayText] = useState(text);

  useEffect(() => {
    const glitchChars = '!@#$%^&*()_+-=[]{}|;:,.<>?/~`';
    
    const triggerGlitch = () => {
      setIsGlitching(true);
      
      let iterations = 0;
      const maxIterations = 10;
      
      const glitchInterval = setInterval(() => {
        setDisplayText(
          text
            .split('')
            .map((char, index) => {
              if (char === ' ') return ' ';
              if (index < iterations) return text[index];
              return glitchChars[Math.floor(Math.random() * glitchChars.length)];
            })
            .join('')
        );
        
        iterations += 1 / 2;
        
        if (iterations >= maxIterations) {
          clearInterval(glitchInterval);
          setDisplayText(text);
          setIsGlitching(false);
        }
      }, 30);
    };

    const interval = setInterval(triggerGlitch, glitchInterval);
    
    return () => clearInterval(interval);
  }, [text, glitchInterval]);

  return (
    <span 
      className={`relative inline-block ${className} ${isGlitching ? 'glitch-text' : ''}`}
      style={{
        textShadow: isGlitching 
          ? '2px 0 #ff00ff, -2px 0 #00ffff' 
          : 'none',
      }}
    >
      {displayText}
    </span>
  );
};
